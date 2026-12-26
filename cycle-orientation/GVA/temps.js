// frise de l’année : vacances et échéances (calendrier Drize 2026-2027)
function frise(cible,qui){const A=Date.parse('2026-08-17'),B=Date.parse('2027-07-05'),p=d=>Math.max(0,Math.min(100,(Date.parse(d)-A)/(B-A)*100));
 const V=[['2026-10-19','2026-10-23'],['2026-12-24','2027-01-08'],['2027-02-15','2027-02-19'],['2027-03-26','2027-04-09']];
 const E=[['2026-11-23','💼 Stage 11e','11'],['2026-11-25','📋 Conseils T1'],['2027-01-22','📤 Bilan de quinzaine'],['2027-03-09','✏️ TAF 11e','11'],['2027-03-17','📋 Conseils T2'],['2027-04-15','💼 Stage 1011CT','1011CT'],['2027-05-24','💼 Stage 1013CT','1013CT'],['2027-05-31','💼 Stage 1012CT','1012CT'],['2027-05-31','🎓 EVACOM 11e','11'],['2027-06-28','📋 Conseils T3'],['2027-07-05','☀️ Vacances d’été']];
 if(typeof ECHEANCES!=='undefined')E.push(...ECHEANCES);E.sort((a,b)=>a[0].localeCompare(b[0]));
 if(qui)E.splice(0,E.length,...E.filter(e=>!e[2]||qui.startsWith(e[2])));
 const t=el('div','');t.className='frise';
 V.forEach(([a,b])=>{const i=el('i','');i.style.left=p(a)+'%';i.style.width=(p(b)-p(a)+.8)+'%';t.append(i)});
 E.forEach(([d,n])=>{const s=el('s','');s.style.left=p(d)+'%';s.title=n;t.append(s)});
 const ici=el('b','🚃');ici.style.setProperty('--x',p(jour())+'%');t.append(ici);
 const suite=E.filter(e=>e[0]>=jour()).slice(0,3).map(([d,n])=>n+' dans '+Math.round((Date.parse(d)-Date.parse(jour()))/864e5)+' j');
 cible.replaceChildren(el('h3','📅 '+new Date(jour()+'T12:00').toLocaleDateString('fr-CH',{weekday:'long',day:'numeric',month:'long',year:'numeric'})),t,el('p',suite.join(' · ')))}
// la page se renouvelle quand la date change
const AUJ=jour();setInterval(()=>{if(jour()!==AUJ)location.reload()},60000);
