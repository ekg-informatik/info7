-- Zufallskämpfe, Stand 06.12.2026 – diese Datei enthält ALLES (kann gefahrlos mehrmals laufen).
-- Behebt einen Fehler der ersten Fassung (Variable „heute“ hieß wie eine Spalte → Paarung brach ab)
-- und erlaubt neue Spiele ohne weitere Datenbank-Änderung.

-- Zufallskämpfe (05.12.2026): Paarung, Lehrer-Schalter, Ergebnisse.
-- Kinder sprechen nur über Funktionen (Token), nie direkt mit den Tabellen. Der Kampf selbst läuft über Supabase Realtime
-- (Broadcast-Kanal „if7k-<kampf-id>“, nur Zahlen, kein Text).

create table if not exists kampf_regel(
  klasse text primary key,
  an boolean not null default false,
  takt text not null default 'normal' check (takt in ('selten','normal','viel')),
  arten jsonb not null default '{"sprint":true,"klinge":true,"boss":true}'::jsonb check (jsonb_typeof(arten)='object' and length(arten::text)<=400),
  boss_bis timestamptz, boss_kampf uuid,
  stopp_ab timestamptz,
  geaendert timestamptz not null default now());

create table if not exists kampf_kind(
  kind_id uuid primary key references kinder on delete cascade,
  klasse text not null,
  gesehen timestamptz,
  bereit_bis timestamptz,
  stand int not null default 0,
  stoff text[] not null default '{}',
  hinten boolean not null default false,
  staerke int not null default 1000,
  letzter timestamptz,
  tag date, heute int not null default 0, nein_tag date,
  kampf uuid,
  siege int not null default 0, kaempfe int not null default 0, boss_siege int not null default 0);

create table if not exists kaempfe(
  id uuid primary key default gen_random_uuid(),
  klasse text not null,
  art text not null check (art in ('sprint','klinge','boss')),
  fuer_alle boolean not null default false,
  teilnehmer jsonb not null default '[]'::jsonb,   -- [{kid, tier, slot, bonus}]
  stoff text[] not null default '{}',
  seed int not null,
  start timestamptz not null,
  erstellt timestamptz not null default now(),
  ergebnis jsonb not null default '{}'::jsonb);
create index if not exists kaempfe_klasse on kaempfe(klasse, erstellt desc);

alter table kampf_regel enable row level security;
alter table kampf_kind enable row level security;
alter table kaempfe enable row level security;
drop policy if exists l_eigene on kampf_regel;
create policy l_eigene on kampf_regel for all to authenticated using (meine_klasse(klasse)) with check (meine_klasse(klasse));
drop policy if exists l_lesen on kampf_kind;
create policy l_lesen on kampf_kind for select to authenticated using (meine_klasse(klasse));
drop policy if exists l_lesen on kaempfe;
create policy l_lesen on kaempfe for select to authenticated using (meine_klasse(klasse));

-- Was ein Kind über seinen Kampf erfährt: keine Kind-IDs anderer Kinder, nur Figuren und Plätze.
create or replace function kampf_info(p_kampf uuid, p_kind uuid) returns json language sql stable security definer set search_path=public as $$
  select json_build_object('id',k.id,'art',k.art,'alle',k.fuer_alle,'seed',k.seed,'stoff',k.stoff,
    'in',greatest(0,(extract(epoch from k.start-now())*1000)::int),
    'ich',(select (t->>'slot')::int from jsonb_array_elements(k.teilnehmer) t where t->>'kid'=p_kind::text limit 1),
    'wer',(select coalesce(json_agg(json_build_object('tier',t->>'tier','slot',(t->>'slot')::int,'bonus',coalesce((t->>'bonus')::int,0),'hinten',coalesce((t->>'hinten')::boolean,false)) order by (t->>'slot')::int),'[]') from jsonb_array_elements(k.teilnehmer) t))
  from kaempfe k where k.id=p_kampf $$;
revoke all on function kampf_info(uuid,uuid) from public, anon, authenticated;

-- Puls des Kindes (alle paar Sekunden, solange die Seite offen ist).
-- p_bereit: hat gerade einen Teil geschafft und darf gezogen werden. p_stand: gelöste Teile insgesamt. p_stoff: fertige Stationen.
create or replace function kampf_puls(p_token uuid, p_bereit boolean, p_stand int, p_stoff text[], p_hinten boolean) returns json
language plpgsql security definer set search_path=public as $$
declare
  k kinder; r kampf_regel; kk kampf_kind; v_heute date := (now() at time zone 'Europe/Berlin')::date;
  abstand interval; grenze int; im_kampf int; gesamt int; neu uuid; partner record; art text; gruppe uuid[]; n int; diff int; bon int;
begin
  if p_token is null or coalesce(array_length(p_stoff,1),0)>40 then return json_build_object('an',false); end if;
  select * into k from kinder where token=p_token;
  if not found then return json_build_object('an',false); end if;
  select * into r from kampf_regel where klasse=k.klasse;
  insert into kampf_kind(kind_id,klasse) values(k.id,k.klasse) on conflict (kind_id) do nothing;
  select * into kk from kampf_kind where kind_id=k.id for update;
  if kk.tag is distinct from v_heute then update kampf_kind set tag=v_heute, heute=0 where kind_id=k.id; kk.heute:=0; end if;
  update kampf_kind set gesehen=now(), stand=greatest(0,least(coalesce(p_stand,0),9999)), stoff=coalesce(p_stoff,'{}'),
    hinten=coalesce(coalesce(p_hinten,false) or coalesce(p_stand,0) < 0.7*(select avg(stand) from kampf_kind where klasse=k.klasse and gesehen>now()-interval '2 minutes') - 3, false)
    where kind_id=k.id returning hinten into p_hinten;

  -- Stopp-Knopf: laufende Kämpfe brechen ab, 30 Sekunden lang kein neuer
  if r.klasse is not null and r.stopp_ab is not null and r.stopp_ab>now()-interval '30 seconds' then
    update kampf_kind set kampf=null, bereit_bis=null where kind_id=k.id;
    return json_build_object('an',true,'takt',coalesce(r.takt,'normal'),'stopp',true);
  end if;

  -- Boss für alle (Knopf der Lehrkraft): jedes Kind, das sich meldet, steigt ein
  if r.klasse is not null and r.boss_bis is not null and r.boss_bis>now() and r.boss_kampf is not null then
    perform pg_advisory_xact_lock(hashtext('if7kampf:'||k.klasse));
    if not exists(select 1 from kaempfe x, jsonb_array_elements(x.teilnehmer) t where x.id=r.boss_kampf and t->>'kid'=k.id::text) then
      update kaempfe set teilnehmer=teilnehmer||jsonb_build_array(jsonb_build_object('kid',k.id,'tier',k.tier,'slot',jsonb_array_length(teilnehmer),'hinten',coalesce(p_hinten,false)))
        where id=r.boss_kampf;
      update kampf_kind set kampf=r.boss_kampf, bereit_bis=null where kind_id=k.id;
      return json_build_object('an',true,'takt',coalesce(r.takt,'normal'),'kampf',kampf_info(r.boss_kampf,k.id));
    end if;
  end if;

  if r.klasse is null or not r.an then
    update kampf_kind set kampf=null, bereit_bis=null where kind_id=k.id;
    return json_build_object('an',false);
  end if;
  -- Laufender Kampf (höchstens 3 Minuten alt)
  if kk.kampf is not null then
    if exists(select 1 from kaempfe x where x.id=kk.kampf and x.erstellt>now()-interval '3 minutes' and not (x.ergebnis ? k.id::text)) then
      return json_build_object('an',true,'takt',r.takt,'kampf',kampf_info(kk.kampf,k.id));
    end if;
    update kampf_kind set kampf=null where kind_id=k.id;
  end if;

  if not coalesce(p_bereit,false) then return json_build_object('an',true,'takt',r.takt); end if;

  -- Darf dieses Kind gerade gezogen werden?
  abstand := case r.takt when 'selten' then interval '20 minutes' when 'viel' then interval '6 minutes' else interval '12 minutes' end;
  grenze := case r.takt when 'selten' then 2 when 'viel' then 5 else 3 end;
  if coalesce(p_hinten,false) then grenze:=1; end if;
  if kk.heute>=grenze or (kk.letzter is not null and kk.letzter>now()-abstand) then
    return json_build_object('an',true,'takt',r.takt);
  end if;
  update kampf_kind set bereit_bis=now()+interval '3 minutes' where kind_id=k.id;

  perform pg_advisory_xact_lock(hashtext('if7kampf:'||k.klasse));
  -- Höchstens ein Drittel der Anwesenden gleichzeitig im Kampf
  select count(*) filter (where kampf is not null), count(*) into im_kampf, gesamt from kampf_kind where klasse=k.klasse and gesehen>now()-interval '30 seconds';
  if im_kampf+2 > greatest(2, ceil(gesamt/3.0)::int) then return json_build_object('an',true,'takt',r.takt); end if;

  -- Wer ist sonst noch bereit?
  create temp table if not exists _bereit(kind_id uuid, tier text, stand int, staerke int, stoff text[], hinten boolean) on commit drop;
  truncate _bereit;
  insert into _bereit select c.kind_id, ki.tier, c.stand, c.staerke, c.stoff, c.hinten from kampf_kind c join kinder ki on ki.id=c.kind_id
    where c.klasse=k.klasse and c.kind_id<>k.id and c.kampf is null and c.bereit_bis>now() and c.gesehen>now()-interval '15 seconds';
  select count(*) into n from _bereit;
  if n=0 then return json_build_object('an',true,'takt',r.takt); end if;

  -- Kampfart: Boss, wenn genug da sind (und erlaubt), sonst Duell. Etwas Zufall, damit es sich nie gleich anfühlt.
  art := case
    when n>=2 and coalesce((r.arten->>'boss')::boolean,true) and (random()<0.4 or not (coalesce((r.arten->>'sprint')::boolean,true) or coalesce((r.arten->>'klinge')::boolean,true))) then 'boss'
    when coalesce((r.arten->>'sprint')::boolean,true) and coalesce((r.arten->>'klinge')::boolean,true) then case when random()<0.5 then 'sprint' else 'klinge' end
    when coalesce((r.arten->>'sprint')::boolean,true) then 'sprint'
    when coalesce((r.arten->>'klinge')::boolean,true) then 'klinge'
    when coalesce((r.arten->>'boss')::boolean,true) then 'boss' else null end;
  if art is null then return json_build_object('an',true,'takt',r.takt); end if;
  neu := gen_random_uuid();

  if art in ('sprint','klinge') then
    -- Ähnlicher Stand und ähnliche Stärke zuerst, mit etwas Zufall
    select * into partner from _bereit b order by abs(b.stand-p_stand)*3 + abs(b.staerke-kk.staerke)/25 + random()*6 limit 1;
    diff := p_stand - partner.stand;
    bon := least(8, greatest(0, (abs(diff)-2)));   -- Sekunden Vorsprung für den, der hinten liegt (ab 3 Teilen Abstand)
    insert into kaempfe(id,klasse,art,teilnehmer,stoff,seed,start) values(neu,k.klasse,art,
      jsonb_build_array(
        jsonb_build_object('kid',k.id,'tier',k.tier,'slot',0,'bonus',case when diff<0 then bon else 0 end,'hinten',coalesce(p_hinten,false)),
        jsonb_build_object('kid',partner.kind_id,'tier',partner.tier,'slot',1,'bonus',case when diff>0 then bon else 0 end,'hinten',partner.hinten)),
      (select coalesce(array_agg(x),'{}') from unnest(coalesce(p_stoff,'{}')) x where x = any(partner.stoff)),
      (random()*2000000000)::int, now()+interval '9 seconds');
    gruppe := array[k.id, partner.kind_id];
  else
    select array_agg(kind_id) into gruppe from (select kind_id from _bereit order by random() limit 5) s;
    gruppe := array_prepend(k.id, gruppe);
    insert into kaempfe(id,klasse,art,teilnehmer,stoff,seed,start)
    select neu,k.klasse,'boss',
      (select jsonb_agg(jsonb_build_object('kid',c.kind_id,'tier',ki.tier,'slot',g.o-1,'hinten',c.hinten) order by g.o)
         from unnest(gruppe) with ordinality g(id,o) join kampf_kind c on c.kind_id=g.id join kinder ki on ki.id=g.id),
      (select coalesce(array_agg(x),'{}') from unnest(coalesce(p_stoff,'{}')) x
         where (select bool_and(x = any(c.stoff)) from kampf_kind c where c.kind_id = any(gruppe))),
      (random()*2000000000)::int, now()+interval '9 seconds';
  end if;
  update kampf_kind set kampf=neu, bereit_bis=null, letzter=now(), heute=heute+1, kaempfe=kaempfe+1 where kind_id = any(gruppe);
  return json_build_object('an',true,'takt',r.takt,'kampf',kampf_info(neu,k.id));
end $$;

-- „Nicht jetzt“ (einmal pro Tag) oder Kampf zu Ende: Ergebnis eintragen, Stärke anpassen.
create or replace function kampf_ende(p_token uuid, p_kampf uuid, p_nein boolean, p_sieg boolean, p_wert int) returns boolean
language plpgsql security definer set search_path=public as $$
declare k kinder; v_heute date := (now() at time zone 'Europe/Berlin')::date; x kaempfe;
begin
  select * into k from kinder where token=p_token; if not found then return false; end if;
  select * into x from kaempfe where id=p_kampf; if not found then return false; end if;
  if not exists(select 1 from jsonb_array_elements(x.teilnehmer) t where t->>'kid'=k.id::text) then return false; end if;
  if x.ergebnis ? k.id::text then return true; end if;
  if coalesce(p_nein,false) then
    if exists(select 1 from kampf_kind where kind_id=k.id and nein_tag=v_heute) then return false; end if;
    update kampf_kind set nein_tag=v_heute, kampf=null, heute=greatest(0,heute-1), kaempfe=greatest(0,kaempfe-1) where kind_id=k.id;
  else
    update kampf_kind set kampf=null,
      siege=siege+case when p_sieg then 1 else 0 end,
      boss_siege=boss_siege+case when p_sieg and x.art='boss' then 1 else 0 end,
      staerke=greatest(600,least(1600,staerke+case when x.art='boss' then 0 when p_sieg then 16 else -16 end))
    where kind_id=k.id;
  end if;
  update kaempfe set ergebnis=ergebnis||jsonb_build_object(k.id::text,jsonb_build_object('nein',coalesce(p_nein,false),'sieg',coalesce(p_sieg,false),'wert',least(greatest(coalesce(p_wert,0),0),100000)))
    where id=p_kampf;
  return true;
end $$;

-- Lehrkraft: „Boss für alle“ und „Stopp“
create or replace function kampf_boss_alle(p_klasse text) returns uuid language plpgsql security definer set search_path=public as $$
declare neu uuid := gen_random_uuid();
begin
  if not meine_klasse(p_klasse) then raise exception 'nicht erlaubt'; end if;
  insert into kaempfe(id,klasse,art,fuer_alle,seed,start) values(neu,p_klasse,'boss',true,(random()*2000000000)::int,now()+interval '20 seconds');
  insert into kampf_regel(klasse) values(p_klasse) on conflict (klasse) do nothing;
  update kampf_regel set boss_bis=now()+interval '16 seconds', boss_kampf=neu, geaendert=now() where klasse=p_klasse;
  return neu;
end $$;
create or replace function kampf_stopp(p_klasse text) returns void language plpgsql security definer set search_path=public as $$
begin
  if not meine_klasse(p_klasse) then raise exception 'nicht erlaubt'; end if;
  update kampf_regel set stopp_ab=now(), boss_bis=null, geaendert=now() where klasse=p_klasse;
  update kampf_kind set kampf=null, bereit_bis=null where klasse=p_klasse;
end $$;

revoke all on function kampf_puls(uuid,boolean,int,text[],boolean), kampf_ende(uuid,uuid,boolean,boolean,int), kampf_boss_alle(text), kampf_stopp(text) from public;
grant execute on function kampf_puls(uuid,boolean,int,text[],boolean), kampf_ende(uuid,uuid,boolean,boolean,int) to anon, authenticated;
grant execute on function kampf_boss_alle(text), kampf_stopp(text) to authenticated;


-- Zufallskämpfe, Erweiterung 06.12.2026: neue Spiele ohne neue Datenbank-Änderung.
-- Jedes Gerät meldet, welche Spiele es kennt (p_arten); die Datenbank wählt nur Spiele, die beide kennen und die Lehrkraft erlaubt.
alter table kaempfe drop constraint if exists kaempfe_art_check;
alter table kaempfe add constraint kaempfe_art_check check (art ~ '^[a-z]{2,12}$');
alter table kampf_kind add column if not exists arten text[] not null default '{sprint,klinge,boss}';

create or replace function kampf_puls(p_token uuid, p_bereit boolean, p_stand int, p_stoff text[], p_hinten boolean, p_arten text[]) returns json
language plpgsql security definer set search_path=public as $$
declare
  k kinder; r kampf_regel; kk kampf_kind; v_heute date := (now() at time zone 'Europe/Berlin')::date;
  abstand interval; duelle text[]; spiele text[]; grenze int; im_kampf int; gesamt int; neu uuid; partner record; art text; gruppe uuid[]; n int; diff int; bon int;
begin
  if p_token is null or coalesce(array_length(p_stoff,1),0)>40 or coalesce(array_length(p_arten,1),0)>12 then return json_build_object('an',false); end if;
  select * into k from kinder where token=p_token;
  if not found then return json_build_object('an',false); end if;
  select * into r from kampf_regel where klasse=k.klasse;
  insert into kampf_kind(kind_id,klasse) values(k.id,k.klasse) on conflict (kind_id) do nothing;
  select * into kk from kampf_kind where kind_id=k.id for update;
  if kk.tag is distinct from v_heute then update kampf_kind set tag=v_heute, heute=0 where kind_id=k.id; kk.heute:=0; end if;
  update kampf_kind set gesehen=now(), stand=greatest(0,least(coalesce(p_stand,0),9999)), stoff=coalesce(p_stoff,'{}'),
    hinten=coalesce(coalesce(p_hinten,false) or coalesce(p_stand,0) < 0.7*(select avg(stand) from kampf_kind where klasse=k.klasse and gesehen>now()-interval '2 minutes') - 3, false)
    , arten=coalesce((select array_agg(a) from unnest(p_arten) a where a ~ '^[a-z]{2,12}$'),'{}')
    where kind_id=k.id returning hinten into p_hinten;

  -- Stopp-Knopf: laufende Kämpfe brechen ab, 30 Sekunden lang kein neuer
  if r.klasse is not null and r.stopp_ab is not null and r.stopp_ab>now()-interval '30 seconds' then
    update kampf_kind set kampf=null, bereit_bis=null where kind_id=k.id;
    return json_build_object('an',true,'takt',coalesce(r.takt,'normal'),'stopp',true);
  end if;

  -- Boss für alle (Knopf der Lehrkraft): jedes Kind, das sich meldet, steigt ein
  if r.klasse is not null and r.boss_bis is not null and r.boss_bis>now() and r.boss_kampf is not null then
    perform pg_advisory_xact_lock(hashtext('if7kampf:'||k.klasse));
    if not exists(select 1 from kaempfe x, jsonb_array_elements(x.teilnehmer) t where x.id=r.boss_kampf and t->>'kid'=k.id::text) then
      update kaempfe set teilnehmer=teilnehmer||jsonb_build_array(jsonb_build_object('kid',k.id,'tier',k.tier,'slot',jsonb_array_length(teilnehmer),'hinten',coalesce(p_hinten,false)))
        where id=r.boss_kampf;
      update kampf_kind set kampf=r.boss_kampf, bereit_bis=null where kind_id=k.id;
      return json_build_object('an',true,'takt',coalesce(r.takt,'normal'),'kampf',kampf_info(r.boss_kampf,k.id));
    end if;
  end if;

  if r.klasse is null or not r.an then
    update kampf_kind set kampf=null, bereit_bis=null where kind_id=k.id;
    return json_build_object('an',false);
  end if;
  -- Laufender Kampf (höchstens 3 Minuten alt)
  if kk.kampf is not null then
    if exists(select 1 from kaempfe x where x.id=kk.kampf and x.erstellt>now()-interval '3 minutes' and not (x.ergebnis ? k.id::text)) then
      return json_build_object('an',true,'takt',r.takt,'kampf',kampf_info(kk.kampf,k.id));
    end if;
    update kampf_kind set kampf=null where kind_id=k.id;
  end if;

  if not coalesce(p_bereit,false) then return json_build_object('an',true,'takt',r.takt); end if;

  -- Darf dieses Kind gerade gezogen werden?
  abstand := case r.takt when 'selten' then interval '20 minutes' when 'viel' then interval '6 minutes' else interval '12 minutes' end;
  grenze := case r.takt when 'selten' then 2 when 'viel' then 5 else 3 end;
  if coalesce(p_hinten,false) then grenze:=1; end if;
  if kk.heute>=grenze or (kk.letzter is not null and kk.letzter>now()-abstand) then
    return json_build_object('an',true,'takt',r.takt);
  end if;
  update kampf_kind set bereit_bis=now()+interval '3 minutes' where kind_id=k.id;

  perform pg_advisory_xact_lock(hashtext('if7kampf:'||k.klasse));
  -- Höchstens ein Drittel der Anwesenden gleichzeitig im Kampf
  select count(*) filter (where kampf is not null), count(*) into im_kampf, gesamt from kampf_kind where klasse=k.klasse and gesehen>now()-interval '30 seconds';
  if im_kampf+2 > greatest(2, ceil(gesamt/3.0)::int) then return json_build_object('an',true,'takt',r.takt); end if;

  -- Wer ist sonst noch bereit?
  create temp table if not exists _bereit(kind_id uuid, tier text, stand int, staerke int, stoff text[], hinten boolean, arten text[]) on commit drop;
  truncate _bereit;
  insert into _bereit select c.kind_id, ki.tier, c.stand, c.staerke, c.stoff, c.hinten, c.arten from kampf_kind c join kinder ki on ki.id=c.kind_id
    where c.klasse=k.klasse and c.kind_id<>k.id and c.kampf is null and c.bereit_bis>now() and c.gesehen>now()-interval '15 seconds';
  select count(*) into n from _bereit;
  if n=0 then return json_build_object('an',true,'takt',r.takt); end if;

  -- Kampfart: Boss, wenn genug da sind (und erlaubt), sonst Duell. Etwas Zufall, damit es sich nie gleich anfühlt.
  -- Welche Spiele kennt dieses Gerät und hat die Lehrkraft erlaubt? (fehlender Schalter = erlaubt)
  spiele := array(select a from unnest(coalesce(p_arten,'{}')) a where coalesce((r.arten->>a)::boolean,true));
  duelle := array(select a from unnest(spiele) a where a<>'boss');
  art := case when n>=2 and 'boss'=any(spiele) and (random()<0.35 or coalesce(array_length(duelle,1),0)=0) then 'boss'
              when coalesce(array_length(duelle,1),0)>0 then 'duell' else null end;
  if art is null then return json_build_object('an',true,'takt',r.takt); end if;
  neu := gen_random_uuid();

  if art='duell' then
    -- Ähnlicher Stand und ähnliche Stärke zuerst, mit etwas Zufall
    select * into partner from _bereit b where b.arten && duelle order by abs(b.stand-p_stand)*3 + abs(b.staerke-kk.staerke)/25 + random()*6 limit 1;
    if partner.kind_id is null then return json_build_object('an',true,'takt',r.takt); end if;
    select a into art from unnest(duelle) a where a = any(partner.arten) order by random() limit 1;
    diff := p_stand - partner.stand;
    bon := least(8, greatest(0, (abs(diff)-2)));   -- Sekunden Vorsprung für den, der hinten liegt (ab 3 Teilen Abstand)
    insert into kaempfe(id,klasse,art,teilnehmer,stoff,seed,start) values(neu,k.klasse,art,
      jsonb_build_array(
        jsonb_build_object('kid',k.id,'tier',k.tier,'slot',0,'bonus',case when diff<0 then bon else 0 end,'hinten',coalesce(p_hinten,false)),
        jsonb_build_object('kid',partner.kind_id,'tier',partner.tier,'slot',1,'bonus',case when diff>0 then bon else 0 end,'hinten',partner.hinten)),
      (select coalesce(array_agg(x),'{}') from unnest(coalesce(p_stoff,'{}')) x where x = any(partner.stoff)),
      (random()*2000000000)::int, now()+interval '9 seconds');
    gruppe := array[k.id, partner.kind_id];
  else
    select array_agg(kind_id) into gruppe from (select kind_id from _bereit where 'boss'=any(arten) order by random() limit 5) s;
    if gruppe is null then return json_build_object('an',true,'takt',r.takt); end if;
    gruppe := array_prepend(k.id, gruppe);
    insert into kaempfe(id,klasse,art,teilnehmer,stoff,seed,start)
    select neu,k.klasse,'boss',
      (select jsonb_agg(jsonb_build_object('kid',c.kind_id,'tier',ki.tier,'slot',g.o-1,'hinten',c.hinten) order by g.o)
         from unnest(gruppe) with ordinality g(id,o) join kampf_kind c on c.kind_id=g.id join kinder ki on ki.id=g.id),
      (select coalesce(array_agg(x),'{}') from unnest(coalesce(p_stoff,'{}')) x
         where (select bool_and(x = any(c.stoff)) from kampf_kind c where c.kind_id = any(gruppe))),
      (random()*2000000000)::int, now()+interval '9 seconds';
  end if;
  update kampf_kind set kampf=neu, bereit_bis=null, letzter=now(), heute=heute+1, kaempfe=kaempfe+1 where kind_id = any(gruppe);
  return json_build_object('an',true,'takt',r.takt,'kampf',kampf_info(neu,k.id));
end $$;

revoke all on function kampf_puls(uuid,boolean,int,text[],boolean,text[]) from public;
grant execute on function kampf_puls(uuid,boolean,int,text[],boolean,text[]) to anon, authenticated;
