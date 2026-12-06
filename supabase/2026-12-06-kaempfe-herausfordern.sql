-- Zufallskämpfe, Teil 3: Auf dem Spielplatz einen Mitschüler gezielt herausfordern.
-- Einmal im Supabase SQL-Editor ausführen (gilt für Info5 und Info7). Kann gefahrlos mehrmals laufen.
-- Nur Kinder, deren Spielplatz offen ist (Station geschafft), erscheinen in der Liste. Die Lehrkraft-Schalter gelten weiter:
-- Kämpfe aus = keine Herausforderungen. Eigener Schalter: arten->'platz' (fehlt = erlaubt). Keine Namen, nur Figuren.

alter table kampf_kind add column if not exists platz_bis timestamptz;

create table if not exists kampf_forderung(
  id uuid primary key default gen_random_uuid(),
  klasse text not null,
  von uuid not null references kinder on delete cascade,
  an uuid not null references kinder on delete cascade,
  art text not null check (art ~ '^[a-z]{2,12}$'),
  erstellt timestamptz not null default now(),
  status text not null default 'offen' check (status in ('offen','ja','nein')),
  kampf uuid);
create index if not exists kampf_forderung_an on kampf_forderung(an, erstellt desc);
create index if not exists kampf_forderung_von on kampf_forderung(von, erstellt desc);
alter table kampf_forderung enable row level security;   -- nur über die Funktionen unten
drop policy if exists l_lesen on kampf_forderung;
create policy l_lesen on kampf_forderung for select to authenticated using (meine_klasse(klasse));

-- Kurzer Tages-Code statt Kind-ID (andere Kinder sehen keine IDs)
create or replace function kampf_h(p_kind uuid) returns text language sql stable as $$
  select left(md5(p_kind::text || ((now() at time zone 'Europe/Berlin')::date)::text), 12) $$;
revoke all on function kampf_h(uuid) from public, anon, authenticated;

-- Puls auf dem Spielplatz (alle 2–3 Sekunden). p_da: Spielplatz ist offen und sichtbar.
create or replace function kampf_platz(p_token uuid, p_da boolean, p_arten text[]) returns json
language plpgsql security definer set search_path=public as $$
declare k kinder; r kampf_regel; kk kampf_kind; f kampf_forderung; m kampf_forderung; liste json;
begin
  if p_token is null or coalesce(array_length(p_arten,1),0)>12 then return json_build_object('an',false); end if;
  select * into k from kinder where token=p_token;
  if not found then return json_build_object('an',false); end if;
  select * into r from kampf_regel where klasse=k.klasse;
  insert into kampf_kind(kind_id,klasse) values(k.id,k.klasse) on conflict (kind_id) do nothing;
  update kampf_kind set gesehen=now(),
    platz_bis=case when coalesce(p_da,false) then now()+interval '8 seconds' else null end,
    arten=coalesce((select array_agg(a) from unnest(p_arten) a where a ~ '^[a-z]{2,12}$'),arten)
    where kind_id=k.id returning * into kk;
  if r.klasse is null or not r.an or not coalesce((r.arten->>'platz')::boolean,true) then return json_build_object('an',false); end if;
  -- Läuft schon ein Kampf (z. B. Herausforderung angenommen)?
  if kk.kampf is not null and exists(select 1 from kaempfe x where x.id=kk.kampf and x.erstellt>now()-interval '3 minutes' and not (x.ergebnis ? k.id::text)) then
    return json_build_object('an',true,'kampf',kampf_info(kk.kampf,k.id));
  end if;
  select coalesce(json_agg(json_build_object('h',kampf_h(c.kind_id),'tier',ki.tier) order by ki.tier),'[]') into liste
    from kampf_kind c join kinder ki on ki.id=c.kind_id
    where c.klasse=k.klasse and c.kind_id<>k.id and c.platz_bis>now() and c.kampf is null;
  select * into f from kampf_forderung where an=k.id and status='offen' and erstellt>now()-interval '16 seconds' order by erstellt desc limit 1;
  select * into m from kampf_forderung where von=k.id and erstellt>now()-interval '20 seconds' order by erstellt desc limit 1;
  return json_build_object('an',true,'liste',liste,
    'frage',case when f.id is null then null else json_build_object('id',f.id,'art',f.art,'tier',(select tier from kinder where id=f.von)) end,
    'meine',case when m.id is null then null else json_build_object('id',m.id,'status',m.status,'tier',(select tier from kinder where id=m.an)) end);
end $$;

-- Herausfordern: p_h = Tages-Code aus der Liste, p_art = Spiel oder null (Zufall)
create or replace function kampf_fordern(p_token uuid, p_h text, p_art text) returns json
language plpgsql security definer set search_path=public as $$
declare k kinder; r kampf_regel; ziel kampf_kind; meine text[]; spiele text[]; a text;
begin
  select * into k from kinder where token=p_token;
  if not found then return json_build_object('ok',false); end if;
  select * into r from kampf_regel where klasse=k.klasse;
  if r.klasse is null or not r.an or not coalesce((r.arten->>'platz')::boolean,true) then return json_build_object('ok',false,'grund','aus'); end if;
  if exists(select 1 from kampf_forderung where von=k.id and erstellt>now()-interval '15 seconds' and status='offen') then return json_build_object('ok',false,'grund','warte'); end if;
  select c.* into ziel from kampf_kind c where c.klasse=k.klasse and c.kind_id<>k.id and c.platz_bis>now() and c.kampf is null and kampf_h(c.kind_id)=p_h limit 1;
  if ziel.kind_id is null then return json_build_object('ok',false,'grund','weg'); end if;
  if exists(select 1 from kampf_forderung where an=ziel.kind_id and status='offen' and erstellt>now()-interval '15 seconds') then return json_build_object('ok',false,'grund','besetzt'); end if;
  select arten into meine from kampf_kind where kind_id=k.id;
  spiele := array(select x from unnest(coalesce(meine,'{}')) x where x<>'boss' and x = any(ziel.arten) and coalesce((r.arten->>x)::boolean,true));
  if coalesce(array_length(spiele,1),0)=0 then return json_build_object('ok',false,'grund','spiel'); end if;
  a := case when p_art = any(spiele) then p_art else spiele[1+floor(random()*array_length(spiele,1))::int] end;
  insert into kampf_forderung(klasse,von,an,art) values(k.klasse,k.id,ziel.kind_id,a);
  return json_build_object('ok',true,'art',a);
end $$;

-- Antwort auf eine Herausforderung. Ja: Kampf startet für beide in 8 Sekunden.
create or replace function kampf_antwort(p_token uuid, p_id uuid, p_ja boolean) returns json
language plpgsql security definer set search_path=public as $$
declare k kinder; f kampf_forderung; neu uuid := gen_random_uuid(); von kinder;
begin
  select * into k from kinder where token=p_token;
  if not found then return json_build_object('ok',false); end if;
  select * into f from kampf_forderung where id=p_id and an=k.id and status='offen' and erstellt>now()-interval '20 seconds' for update;
  if f.id is null then return json_build_object('ok',false); end if;
  if not coalesce(p_ja,false) then update kampf_forderung set status='nein' where id=f.id; return json_build_object('ok',true); end if;
  perform pg_advisory_xact_lock(hashtext('if7kampf:'||k.klasse));
  if exists(select 1 from kampf_kind where kind_id in (f.von,f.an) and kampf is not null
            and exists(select 1 from kaempfe x where x.id=kampf_kind.kampf and x.erstellt>now()-interval '3 minutes' and not (x.ergebnis ? kampf_kind.kind_id::text))) then
    update kampf_forderung set status='nein' where id=f.id; return json_build_object('ok',false);
  end if;
  select * into von from kinder where id=f.von;
  insert into kaempfe(id,klasse,art,teilnehmer,stoff,seed,start) values(neu,k.klasse,f.art,
    jsonb_build_array(jsonb_build_object('kid',von.id,'tier',von.tier,'slot',0,'bonus',0,'hinten',false),
                      jsonb_build_object('kid',k.id,'tier',k.tier,'slot',1,'bonus',0,'hinten',false)),
    '{}',(random()*2000000000)::int, now()+interval '8 seconds');
  update kampf_kind set kampf=neu, bereit_bis=null where kind_id in (von.id,k.id);
  update kampf_forderung set status='ja', kampf=neu where id=f.id;
  return json_build_object('ok',true,'kampf',kampf_info(neu,k.id));
end $$;
grant execute on function kampf_platz(uuid,boolean,text[]) to anon, authenticated;
grant execute on function kampf_fordern(uuid,text,text) to anon, authenticated;
grant execute on function kampf_antwort(uuid,uuid,boolean) to anon, authenticated;
