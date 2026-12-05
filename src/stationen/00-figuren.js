/* ===== Figuren-Porträts für WP7 (Talib 04.12.: Figuren sollen wie Charaktere aussehen, nicht wie Emojis) =====
   Ein Stil für alle: rundes Abzeichen, Brustbild, flache Farben aus der Palette, dunkle Kontur (#1f2340).
   figurBild(name) liefert das SVG; ohne Porträt fällt es auf das Emoji aus TIERE zurück. */
const FG_K='stroke="#1f2340" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
const FG_HAUT="#e9b48c",FG_HAUT2="#d39a70";
/* Augen: x,y Mitte links, Abstand a; wut = Brauen schräg */
const fgAugen=(x,y,a,{iris="#1f2340",weiss="#fff",brau=true,wut=2.5,gl=false}={})=>{const e=(cx,s)=>`<path d="M${cx-3.6} ${y}q3.6-3 7.2 0q-3.6 2.6-7.2 0z" fill="${weiss}" ${FG_K} stroke-width="1.5"/><circle cx="${cx+s*.4}" cy="${y}" r="1.6" fill="${iris}"/>${gl?`<circle cx="${cx+s*.4}" cy="${y}" r="2.6" fill="${iris}" opacity=".35"/>`:""}`;
  const b=(cx,s)=>brau?`<path d="M${cx-4} ${y-4.5-(s<0?wut:0)}L${cx+4} ${y-4.5-(s>0?wut:0)}" ${FG_K} stroke-width="2.4"/>`:"";
  return e(x,1)+e(x+a,-1)+b(x,1)+b(x+a,-1)};
const fgSchultern=(f,extra="")=>`<path d="M6 66c2-12 12-17 26-17s24 5 26 17z" fill="${f}" ${FG_K}/>${extra}`;
const fgKopf=(f=FG_HAUT)=>`<path d="M20 30c0-9 5-15 12-15s12 6 12 15c0 9-5 15-12 15s-12-6-12-15z" fill="${f}" ${FG_K}/>`;
const FIGUREN={
  Drache:{bg:"#f2643b",svg:`<path d="M18 22l-6-12 12 7M46 22l6-12-12 7" fill="#ffd23f" ${FG_K}/>${fgSchultern("#0f7a5f")}
    <path d="M16 30c0-11 7-17 16-17s16 6 16 17c0 6-2 9-4 12l-2 8H22l-2-8c-2-3-4-6-4-12z" fill="#19b48f" ${FG_K}/>
    <path d="M22 40c2 6 6 9 10 9s8-3 10-9z" fill="#8fe0a8" ${FG_K}/><circle cx="28" cy="44" r="1.2" fill="#1f2340"/><circle cx="36" cy="44" r="1.2" fill="#1f2340"/>
    <path d="M26 16l2-5 2 4 2-5 2 5 2-4 2 5" fill="none" ${FG_K} stroke-width="1.6"/>${fgAugen(24,30,16,{iris:"#1f2340",weiss:"#ffd23f",wut:3})}`},
  Phönix:{bg:"#7a5af5",svg:`<path d="M32 4l4 10 6-8-1 11 9-5-5 10" fill="#ffd23f" ${FG_K}/><path d="M32 4l-4 10-6-8 1 11-9-5 5 10" fill="#ffbf7a" ${FG_K}/>
    <path d="M4 66c4-14 14-20 28-20s24 6 28 20z" fill="#f2643b" ${FG_K}/><path d="M14 66l6-14 4 14M50 66l-6-14-4 14" fill="#ffd23f" ${FG_K} stroke-width="1.6"/>
    <path d="M18 30c0-10 6-16 14-16s14 6 14 16c0 8-5 14-14 16-9-2-14-8-14-16z" fill="#f2643b" ${FG_K}/>
    <path d="M28 34h8l-4 10z" fill="#ffd23f" ${FG_K}/>${fgAugen(23.5,29,17,{weiss:"#fff1c4",wut:3})}`},
  Hai:{bg:"#2f6fd6",svg:`<path d="M30 4l10 14H24z" fill="#6f8db5" ${FG_K}/>${fgSchultern("#4a6a99")}
    <path d="M12 34c0-12 9-20 20-20s20 8 20 20c0 9-8 16-20 16s-20-7-20-16z" fill="#7d9cc4" ${FG_K}/>
    <path d="M17 38c4 7 9 10 15 10s11-3 15-10z" fill="#fff" ${FG_K}/><path d="M19 38l2 3 2-3 2 3 2-3 2 3 2-3 2 3 2-3 2 3 2-3 2 3 2-3 2 3" fill="none" stroke="#1f2340" stroke-width="1.4"/>
    <path d="M19 26l4 2M45 26l-4 2" ${FG_K}/>${fgAugen(21,30,22,{iris:"#1f2340",wut:3})}`},
  Löwe:{bg:"#19b48f",svg:`<path d="M32 6l5 5 7-2 2 7 7 2-2 7 5 6-5 6 2 7-7 2-2 7-7-2-5 5-5-5-7 2-2-7-7-2 2-7-5-6 5-6-2-7 7-2 2-7 7 2z" fill="#c94a24" ${FG_K}/>
    ${fgSchultern("#a0522d")}<circle cx="21" cy="19" r="4.5" fill="#e0a500" ${FG_K}/><circle cx="43" cy="19" r="4.5" fill="#e0a500" ${FG_K}/>
    <path d="M17 31c0-9 6-14 15-14s15 5 15 14c0 8-6 14-15 14s-15-6-15-14z" fill="#ffbf7a" ${FG_K}/>
    <circle cx="28.5" cy="38" r="4.2" fill="#fff1c4" ${FG_K} stroke-width="1.5"/><circle cx="35.5" cy="38" r="4.2" fill="#fff1c4" ${FG_K} stroke-width="1.5"/>
    <path d="M29 32.5h6l-3 3.5z" fill="#1f2340" ${FG_K} stroke-width="1.2"/>${fgAugen(24.5,28.5,15,{weiss:"#ffd23f",iris:"#1f2340",wut:2.5})}`},
  Vampir:{bg:"#5a3fd6",svg:`<path d="M8 66l4-18 20 6 20-6 4 18z" fill="#1f2340" ${FG_K}/><path d="M12 48l8-10 12 16 12-16 8 10-20 8z" fill="#c23b2e" ${FG_K}/>
    <path d="M22 30c0-9 4-14 10-14s10 5 10 14c0 8-4 14-10 14s-10-6-10-14z" fill="#e6e1f3" ${FG_K}/>
    <path d="M21 26c0-8 5-13 11-13s11 5 11 13l-4-3-7 6-7-6z" fill="#1f2340" ${FG_K}/>
    <path d="M28 38q4 2 8 0" fill="none" ${FG_K} stroke-width="1.6"/><path d="M29 38.6l1 3 1-2.6M33 38.6l1 2.6 1-3" fill="#fff" stroke="#1f2340" stroke-width="1"/>${fgAugen(25.5,30,13,{iris:"#c23b2e",wut:3})}`},
  Hacker:{bg:"#1b1e33",svg:`<path d="M4 66c2-14 12-22 28-22s26 8 28 22z" fill="#3a3f5c" ${FG_K}/><path d="M24 50v16M40 50v16" stroke="#8fe0a8" stroke-width="2"/>
    <path d="M14 36c0-14 8-24 18-24s18 10 18 24c0 6-2 10-4 12H18c-2-2-4-6-4-12z" fill="#4a4f7a" ${FG_K}/>
    <path d="M21 34c0-8 5-13 11-13s11 5 11 13c0 6-4 12-11 12s-11-6-11-12z" fill="#262a45" ${FG_K}/>
    <rect x="22" y="29" width="8" height="5" rx="2" fill="#19d4a0" ${FG_K} stroke-width="1.5"/><rect x="34" y="29" width="8" height="5" rx="2" fill="#19d4a0" ${FG_K} stroke-width="1.5"/><path d="M30 31h4" ${FG_K} stroke-width="1.5"/>
    <text x="32" y="43" text-anchor="middle" font-family="monospace" font-size="5" font-weight="700" fill="#19d4a0">&lt;/&gt;</text>`},
  Zauberer:{bg:"#7a5af5",svg:`${fgSchultern("#2f6fd6")}<path d="M32 2l14 26H18z" fill="#2f6fd6" ${FG_K}/><path d="M14 28h36" ${FG_K} stroke-width="3"/>
    <path d="M30 12l1.4 2.8 3 .4-2.2 2 .6 3-2.8-1.4-2.8 1.4.6-3-2.2-2 3-.4z" fill="#ffd23f" stroke="#1f2340" stroke-width="1"/>
    <path d="M21 32c0-2 4-3 11-3s11 1 11 3v4c0 4-4 7-11 7s-11-3-11-7z" fill="${FG_HAUT}" ${FG_K}/>
    <path d="M19 38c2 10 7 16 13 20 6-4 11-10 13-20-4 3-8 4-13 4s-9-1-13-4z" fill="#f6f5fb" ${FG_K}/>${fgAugen(25.5,34,13,{wut:1.5})}`},
  Magier:{bg:"#1f2340",svg:`<path d="M4 66c2-12 12-20 28-20s26 8 28 20z" fill="#5a3fd6" ${FG_K}/>
    <path d="M12 44c0-20 9-34 20-34s20 14 20 34l-6 6H18z" fill="#7a5af5" ${FG_K}/><path d="M20 42c0-11 5-19 12-19s12 8 12 19c0 3-2 5-4 6H24c-2-1-4-3-4-6z" fill="#1b1e33" ${FG_K}/>
    ${fgAugen(25.5,35,13,{iris:"#c3a6ff",weiss:"#c3a6ff",brau:false,gl:true})}
    <circle cx="49" cy="54" r="6" fill="#c3a6ff" ${FG_K}/><circle cx="49" cy="54" r="10" fill="#c3a6ff" opacity=".3"/><circle cx="47" cy="52" r="1.6" fill="#fff"/>`},
  Detektiv:{bg:"#e0a500",svg:`<path d="M4 66c2-12 12-18 28-18s26 6 28 18z" fill="#a0522d" ${FG_K}/><path d="M24 48l8 10 8-10" fill="none" ${FG_K}/>
    ${fgKopf()}<path d="M14 26c0-1 6-2 18-2s18 1 18 2-6 3-18 3-18-1-18-3z" fill="#5b3a1e" ${FG_K}/><path d="M21 25c0-8 5-12 11-12s11 4 11 12z" fill="#7a4a24" ${FG_K}/><path d="M21 22h22" stroke="#1f2340" stroke-width="3"/>
    ${fgAugen(25.5,32,13,{wut:3})}<path d="M29 40q3 1.5 6 0" fill="none" ${FG_K} stroke-width="1.6"/>
    <circle cx="48" cy="52" r="5" fill="#bfe3ff" ${FG_K}/><path d="M44.5 55.5l-4 4" ${FG_K} stroke-width="3"/>`},
  Ritter:{bg:"#2f6fd6",svg:`<path d="M32 6c4 0 10 2 12 6-6-2-8 2-12 2" fill="#ff5a4f" ${FG_K}/>${fgSchultern("#9a98b0",`<path d="M18 52h28" stroke="#1f2340" stroke-width="1.6"/>`)}
    <path d="M18 32c0-12 6-20 14-20s14 8 14 20v12c0 3-3 5-6 5H24c-3 0-6-2-6-5z" fill="#c9c6dc" ${FG_K}/>
    <path d="M20 30h24v6H20z" fill="#1f2340"/><path d="M32 14v16" stroke="#9a98b0" stroke-width="2"/>
    <circle cx="26" cy="33" r="1.4" fill="#19d4a0"/><circle cx="38" cy="33" r="1.4" fill="#19d4a0"/>
    <path d="M24 40h2M28 40h2M34 40h2M38 40h2M24 43h2M28 43h2M34 43h2M38 43h2" stroke="#1f2340" stroke-width="1.6"/>`},
  Kapitän:{bg:"#4a8fe6",svg:`<path d="M4 66c2-12 12-18 28-18s26 6 28 18z" fill="#1f2340" ${FG_K}/><circle cx="26" cy="58" r="1.6" fill="#ffd23f"/><circle cx="38" cy="58" r="1.6" fill="#ffd23f"/>
    ${fgKopf()}<path d="M20 34c0 10 5 16 12 16s12-6 12-16c-3 3-7 4-12 4s-9-1-12-4z" fill="#3d2a1e" ${FG_K}/>
    <path d="M14 22c0-6 8-10 18-10s18 4 18 10l-4 4H18z" fill="#f6f5fb" ${FG_K}/><path d="M17 23h30v4H17z" fill="#1f2340" ${FG_K}/>
    <path d="M30 15h4v5h-4z" fill="#ffd23f" stroke="#1f2340" stroke-width="1"/>${fgAugen(25.5,31,13,{wut:2})}<path d="M28 40q4 1 8 0" fill="none" stroke="#e9b48c" stroke-width="1.6" stroke-linecap="round"/>`},
  Basilisk:{bg:"#e0a500",svg:`${fgSchultern("#0f7a5f",`<path d="M14 58l6-4 6 4 6-4 6 4 6-4 6 4" fill="none" stroke="#19b48f" stroke-width="1.6"/>`)}
    <path d="M20 16l4 6 4-9 4 9 4-9 4 9 4-6v8H20z" fill="#ffd23f" ${FG_K}/>
    <path d="M16 34c0-8 7-12 16-12s16 4 16 12c0 5-2 8-6 10l-10 4-10-4c-4-2-6-5-6-10z" fill="#19b48f" ${FG_K}/>
    <path d="M24 44q8 4 16 0" fill="none" ${FG_K} stroke-width="1.6"/><path d="M32 46v5l-2 2M32 51l2 2" fill="none" stroke="#ff5a4f" stroke-width="1.6" stroke-linecap="round"/>
    ${fgAugen(23,32,18,{weiss:"#ffd23f",iris:"#1f2340",wut:3})}`},
  Krieger:{bg:"#f2643b",svg:`<path d="M14 22c2-12 10-18 18-18s16 6 18 18c-4-4-8-6-18-6s-14 2-18 6z" fill="#c23b2e" ${FG_K}/>
    ${fgSchultern("#a0522d",`<path d="M10 58l10-6M54 58l-10-6" stroke="#e0a500" stroke-width="3"/>`)}
    <path d="M18 30c0-10 6-16 14-16s14 6 14 16v10c0 5-4 9-8 10l-1-8h-10l-1 8c-4-1-8-5-8-10z" fill="#e0a500" ${FG_K}/>
    <path d="M22 30h20l-6 4v8h-8v-8z" fill="#1f2340"/>${fgAugen(24,31,16,{weiss:"#fff",wut:3,brau:false})}`},
  Skorpion:{bg:"#c94a24",svg:`<path d="M32 40c-12-4-14-18-6-26 6-6 16-4 18 2 2 5-2 9-6 8" fill="none" stroke="#1f2340" stroke-width="8" stroke-linecap="round"/><path d="M32 40c-12-4-14-18-6-26 6-6 16-4 18 2 2 5-2 9-6 8" fill="none" stroke="#e0a500" stroke-width="5" stroke-linecap="round"/>
    <path d="M24 15l3 3M30 10l1 4M38 10l-1 4" stroke="#a06a10" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M38 24l6 6-2-8z" fill="#ff5a4f" ${FG_K} stroke-width="1.6"/>
    <path d="M14 46l-6-8c-2-4 0-8 4-8l3 4-2 2 5 4M50 46l6-8c2-4 0-8-4-8l-3 4 2 2-5 4" fill="#e0a500" ${FG_K}/>
    <path d="M6 66c2-10 12-16 26-16s24 6 26 16z" fill="#a06a10" ${FG_K}/>
    <path d="M18 46c0-7 6-11 14-11s14 4 14 11-6 10-14 10-14-3-14-10z" fill="#e0a500" ${FG_K}/><path d="M22 52h20M24 56h16" stroke="#a06a10" stroke-width="1.6"/>
    <path d="M26 44q2-2 4 0q-2 2-4 0zM34 44q2-2 4 0q-2 2-4 0z" fill="#ff5a4f" ${FG_K} stroke-width="1.2"/><path d="M25 40.5l6 1.6M39 40.5l-6 1.6" ${FG_K} stroke-width="2"/>
    <path d="M28 50l1.5 2 1.5-2M33 50l1.5 2 1.5-2" fill="none" stroke="#1f2340" stroke-width="1.4"/>`},
  Astronaut:{bg:"#1b1e33",svg:`<circle cx="12" cy="14" r="1" fill="#fff"/><circle cx="52" cy="10" r="1.2" fill="#fff"/><circle cx="50" cy="40" r=".8" fill="#fff"/><circle cx="10" cy="44" r=".8" fill="#fff"/>
    ${fgSchultern("#f6f5fb",`<rect x="26" y="54" width="12" height="8" rx="2" fill="#2f6fd6" ${FG_K} stroke-width="1.5"/><circle cx="29" cy="58" r="1.2" fill="#ff5a4f"/><circle cx="35" cy="58" r="1.2" fill="#19d4a0"/>`)}
    <circle cx="32" cy="30" r="17" fill="#f6f5fb" ${FG_K}/><path d="M19 30c0-7 6-11 13-11s13 4 13 11-6 10-13 10-13-3-13-10z" fill="#2f6fd6" ${FG_K}/>
    <path d="M23 26c3-3 7-4 10-3" fill="none" stroke="#bfe3ff" stroke-width="2.4" stroke-linecap="round"/><path d="M38 34l3-2" stroke="#bfe3ff" stroke-width="2" stroke-linecap="round"/>
    <rect x="12" y="26" width="4" height="8" rx="1.5" fill="#c9c6dc" ${FG_K} stroke-width="1.5"/><rect x="48" y="26" width="4" height="8" rx="1.5" fill="#c9c6dc" ${FG_K} stroke-width="1.5"/>`},
  Cyborg:{bg:"#19b48f",svg:`${fgSchultern("#3a3f5c",`<path d="M32 50v16" stroke="#19d4a0" stroke-width="2"/>`)}${fgKopf()}
    <path d="M32 15c7 0 12 6 12 15s-5 15-12 15z" fill="#9a98b0" ${FG_K}/><path d="M34 22h6M36 40h6M34 22v4" stroke="#1f2340" stroke-width="1.4"/><circle cx="41" cy="22" r="1" fill="#1f2340"/>
    <path d="M20 22c0-5 5-8 12-8v6c-5 0-9 1-12 2z" fill="#3d2a1e" ${FG_K}/>
    ${fgAugen(25.5,30,13,{wut:2})}<circle cx="39.3" cy="30" r="3.6" fill="#ff5a4f" ${FG_K} stroke-width="1.5"/><circle cx="39.3" cy="30" r="6" fill="#ff5a4f" opacity=".3"/>
    <path d="M28 39h4" ${FG_K} stroke-width="1.6"/>`},
  Alchemist:{bg:"#0f7a5f",svg:`<path d="M4 66c2-12 12-18 28-18s26 6 28 18z" fill="#6b4a8a" ${FG_K}/>
    ${fgKopf()}<path d="M18 26c0-9 6-14 14-14s14 5 14 14l-4-4H22z" fill="#5b3a1e" ${FG_K}/>
    <path d="M20 37c3 2 7 3 12 3s9-1 12-3v6c-3 3-7 5-12 5s-9-2-12-5z" fill="#c3a6ff" ${FG_K}/>
    <path d="M18 27h28" stroke="#1f2340" stroke-width="2.4"/><circle cx="26" cy="30" r="4.6" fill="#ffd23f" ${FG_K}/><circle cx="38" cy="30" r="4.6" fill="#ffd23f" ${FG_K}/><circle cx="26" cy="30" r="2" fill="#19d4a0"/><circle cx="38" cy="30" r="2" fill="#19d4a0"/>
    <path d="M47 48h6M48 48v4l-3 8h10l-3-8v-4" fill="#19d4a0" ${FG_K} stroke-width="1.6"/><circle cx="50" cy="44" r="1.4" fill="#19d4a0"/>`},
  Roboter:{bg:"#f2643b",svg:`<path d="M32 12V6" ${FG_K}/><circle cx="32" cy="5" r="2.6" fill="#ffd23f" ${FG_K} stroke-width="1.6"/>
    ${fgSchultern("#9a98b0",`<rect x="24" y="54" width="16" height="6" rx="2" fill="#1b1e33" ${FG_K} stroke-width="1.5"/><path d="M27 57h2M31 57h2M35 57h2" stroke="#19d4a0" stroke-width="1.6"/>`)}
    <rect x="16" y="12" width="32" height="32" rx="8" fill="#c9c6dc" ${FG_K}/><rect x="20" y="20" width="24" height="12" rx="5" fill="#1b1e33" ${FG_K}/>
    <rect x="23" y="23" width="6" height="6" rx="2" fill="#19d4a0"/><rect x="35" y="23" width="6" height="6" rx="2" fill="#19d4a0"/>
    <path d="M24 38h16" ${FG_K} stroke-width="1.6"/><path d="M28 36v4M32 36v4M36 36v4" stroke="#1f2340" stroke-width="1.4"/>
    <rect x="12" y="22" width="4" height="10" rx="2" fill="#9a98b0" ${FG_K} stroke-width="1.5"/><rect x="48" y="22" width="4" height="10" rx="2" fill="#9a98b0" ${FG_K} stroke-width="1.5"/>`},
  "T-Rex":{bg:"#ffd23f",svg:`${fgSchultern("#0f7a5f")}
    <path d="M14 30c0-12 8-18 18-18 12 0 20 6 20 14v10c0 4-3 6-6 6H22l-4 4c-3-3-4-8-4-16z" fill="#19b48f" ${FG_K}/>
    <path d="M24 36h26v4c0 3-2 5-5 5H26z" fill="#0f7a5f" ${FG_K}/><path d="M26 36l2 3 2-3 2 3 2-3 2 3 2-3 2 3 2-3 2 3 2-3" fill="#fff" stroke="#1f2340" stroke-width="1.2" stroke-linejoin="round"/>
    <circle cx="47" cy="21" r="1.2" fill="#1f2340"/><path d="M20 16l4 3M28 13l1 4" stroke="#0f7a5f" stroke-width="2" stroke-linecap="round"/>
    <path d="M24 25q4-3 8 0q-4 3-8 0z" fill="#ffd23f" ${FG_K} stroke-width="1.5"/><circle cx="28.4" cy="25" r="1.5" fill="#1f2340"/><path d="M23 21l9 1" ${FG_K} stroke-width="2.4"/>`},
  Krokodil:{bg:"#2f6fd6",svg:`${fgSchultern("#0f7a5f",`<path d="M20 54l4 4 4-4 4 4 4-4 4 4 4-4" fill="none" stroke="#19b48f" stroke-width="1.6"/>`)}
    <path d="M16 26c0-6 4-10 8-10 3 0 5 2 6 4h4c1-2 3-4 6-4 4 0 8 4 8 10v18c0 4-4 6-16 6s-16-2-16-6z" fill="#19b48f" ${FG_K}/>
    <path d="M22 36h20v12c-3 1-6 2-10 2s-7-1-10-2z" fill="#8fe0a8" ${FG_K}/><path d="M22 40l2 3 2-3 2 3 2-3 2 3 2-3 2 3 2-3 2 3 2-3" fill="#fff" stroke="#1f2340" stroke-width="1.2" stroke-linejoin="round"/>
    <circle cx="28" cy="38" r="1" fill="#1f2340"/><circle cx="36" cy="38" r="1" fill="#1f2340"/>${fgAugen(20.5,24,19.5,{weiss:"#ffd23f",wut:2.5})}`},
  Raptor:{bg:"#4a8fe6",svg:`${fgSchultern("#5a3fd6")}
    <path d="M16 44c-2-12 2-26 14-30 10-3 20 2 22 10l2 8c0 3-2 5-5 5H34l-4 10z" fill="#7a5af5" ${FG_K}/>
    <path d="M22 20l6 4M20 28l6 2M24 36l6 0" stroke="#c3a6ff" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M34 37h20v2c0 2-2 4-5 4H36z" fill="#5a3fd6" ${FG_K}/><path d="M36 37l1.6 2.6 1.6-2.6 1.6 2.6 1.6-2.6 1.6 2.6 1.6-2.6 1.6 2.6 1.6-2.6 1.6 2.6 1.6-2.6" fill="#fff" stroke="#1f2340" stroke-width="1.1" stroke-linejoin="round"/>
    <path d="M36 24q4-3 8 0q-4 3-8 0z" fill="#ffd23f" ${FG_K} stroke-width="1.5"/><circle cx="40.6" cy="24" r="1.5" fill="#1f2340"/><path d="M35 19.5l10 2" ${FG_K} stroke-width="2.4"/><circle cx="51" cy="29" r="1" fill="#1f2340"/>`},
  Ninja:{bg:"#ff5a4f",svg:`<path d="M44 20l12-6-4 8 8 2" fill="#c23b2e" ${FG_K}/>${fgSchultern("#1f2340",`<path d="M20 52l24 12" stroke="#4a4f7a" stroke-width="3"/>`)}
    <path d="M18 30c0-11 6-17 14-17s14 6 14 17c0 9-6 15-14 15s-14-6-14-15z" fill="#262a45" ${FG_K}/>
    <path d="M18 22c4-3 9-4 14-4s10 1 14 4v4H18z" fill="#c23b2e" ${FG_K}/>
    <path d="M20 28h24c0 3-1 6-3 7H23c-2-1-3-4-3-7z" fill="${FG_HAUT}" ${FG_K}/>${fgAugen(25.5,31,13,{wut:3.2})}`},
  Wikinger:{bg:"#2f6fd6",svg:`<path d="M18 22c-6-2-9-8-8-14 4 4 8 6 12 6zM46 22c6-2 9-8 8-14-4 4-8 6-12 6z" fill="#f6f5fb" ${FG_K}/>
    ${fgSchultern("#a0522d",`<path d="M8 60l10-8 6 4M56 60l-10-8-6 4" fill="none" stroke="#6b6880" stroke-width="3"/>`)}${fgKopf()}
    <path d="M18 26c0-9 6-14 14-14s14 5 14 14z" fill="#9a98b0" ${FG_K}/><path d="M18 26h28" stroke="#1f2340" stroke-width="3"/><path d="M32 12v14" stroke="#1f2340" stroke-width="1.6"/><path d="M30.5 26h3v9h-3z" fill="#9a98b0" ${FG_K} stroke-width="1.5"/>
    <path d="M20 36c0 8 5 13 12 13s12-5 12-13c-3 2-7 3-12 3s-9-1-12-3z" fill="#f2643b" ${FG_K}/><path d="M28 46l4 12 4-12" fill="#f2643b" ${FG_K}/>
    ${fgAugen(24.5,31,15,{wut:3})}`}
};
const figurBild=(name,px=48)=>{const f=FIGUREN[name];if(!f)return null;
  return`<svg class="fig-svg" viewBox="0 0 64 64" width="${px}" height="${px}" aria-hidden="true"><defs><clipPath id="fgc"><circle cx="32" cy="32" r="30"/></clipPath></defs>
    <circle cx="32" cy="32" r="30" fill="${f.bg}"/><circle cx="32" cy="26" r="22" fill="#fff" opacity=".12"/><g clip-path="url(#fgc)">${f.svg}</g><circle cx="32" cy="32" r="30" fill="none" stroke="#1f2340" stroke-width="2.5"/></svg>`};
