// réorganise la page élève sans rien supprimer
(()=>{
const bloc=id=>$(id)&&$(id).closest('section');
const garder=e=>e.querySelectorAll('[id]').forEach(x=>CACHE_ID[x.id]=x);
const plier=(titre,...elements)=>{const s=el('section',''),d=el('details','');d.append(el('summary',titre),...elements);s.append(d);return s};
const vider=s=>{const d=el('div','');d.append(...s.childNodes);s.remove();return d};
const frise=$('frise'),carte=document.querySelector('.monde'),points=bloc('xp');
// téléphone : la mission du jour arrive comme un message
const tel=el('div','');tel.className='tel';tel.append(el('small','📱 Nouveau message de Kira, ta guide à Genève'),$('obj'));
// points, réputation et jauge dans un seul bloc ; les prix sont pliés
const rep=el('div',''),dp=el('details','');rep.id='reput';dp.append(el('summary','🏆 Prix de classe'),$('prix'));
const jauge=bloc('majauge');points.append(rep,$('majauge'),dp);jauge.remove();
// chemin vers le stage + défi du calendrier
const stage=bloc('stage'),cal=bloc('dc');stage.append(...vider(cal).childNodes);
// pays « Mon QG » et énigme dans le pays « Enquête »
const qg=el('div','');qg.id='qg';[bloc('forces'),bloc('passeport')].forEach(s=>qg.append(s));
const alb=document.querySelector('[onclick="album()"]');qg.append(alb.closest('section'));
const enq=el('div','');enq.append(boiteEnquete,bloc('enigme'));
// le reste, plié
const envoi=plier('📤 Mon envoi et ma sauvegarde',...['envoi','bilan','zero'].map(i=>vider(bloc(i))));
const rappels=document.querySelector('[onclick="ajouterAgenda(true)"]').closest('section');
const lecture=[...document.querySelectorAll('section')].find(s=>s.textContent.includes('Silence, on lit'));
const autres=plier('➕ Rappels et lecture',vider(rappels),...(lecture?[vider(lecture)]:[]));
const ordre=[$('rap'),frise,tel,points,$('defi'),carte.previousElementSibling,carte,$('retour'),$('zone'),stage,bloc('idee'),bloc('pa'),envoi,autres].filter(Boolean);
const repere=el('div','');$('salut').nextElementSibling.after(repere);repere.after(...ordre);repere.remove();
const cache=el('div','');cache.hidden=true;cache.append(qg,enq);document.body.append(cache);[qg,enq,envoi].forEach(garder);
window.QG=qg;window.ENQ=enq;
// réputation et écran « Mission accomplie »
const RANGS=[[0,'Nouveau en ville'],[200,'Habitué du quartier'],[600,'Connu à Carouge'],[1200,'Figure de Plainpalais'],[2500,'Légende de GVA']];
function reputation(){const i=RANGS.filter(r=>S.xp>=r[0]).length-1,suivant=RANGS[i+1],b=el('progress','');b.max=100;b.value=suivant?Math.round(100*(S.xp-RANGS[i][0])/(suivant[0]-RANGS[i][0])):100;
 rep.replaceChildren(el('div','⭐ Réputation : '+RANGS[i][1]+(suivant?' · encore '+(suivant[0]-S.xp)+' points':'')),b)}
let avant=S.xp;reputation();
setInterval(()=>{if(S.xp>avant){const m=el('div','');m.className='accompli';m.append(el('h2','MISSION ACCOMPLIE'),el('h2','★'.repeat(S.xp-avant>=15?3:S.xp-avant>=8?2:1)),el('p','+'+(S.xp-avant)+' points'));document.body.append(m);setTimeout(()=>m.remove(),2200)}if(S.xp!==avant){avant=S.xp;reputation()}},400);
carte_();function carte_(){window.dispatchEvent(new Event('rangement'))}
})();
