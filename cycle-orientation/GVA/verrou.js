async function empreinte(mdp){
 const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(mdp),'PBKDF2',false,['deriveBits']);
 const b=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:new TextEncoder().encode('cap-mission'),iterations:300000},k,256);
 return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
}
// roles : liste des rôles acceptés, par ex. ['mc'] ou ['prof','mc']
function demander(titre,roles){
 if(!roles.some(r=>ACCES[r]))return Promise.resolve(true);
 return new Promise(fin=>{
  const d=document.createElement('dialog'),i=el('input',''),m=el('p','');i.type='password';i.setAttribute('aria-label','Mot de passe');
  const ferme=v=>{d.close();d.remove();fin(v)};
  d.append(el('p',titre),i,el('button','Valider',async()=>{const h=await empreinte(i.value);if(roles.some(r=>ACCES[r]===h))ferme(true);else m.textContent='Mot de passe incorrect.'}),el('button','Annuler',()=>ferme(false)),m);
  d.oncancel=()=>fin(false);document.body.append(d);d.showModal();
 });
}
