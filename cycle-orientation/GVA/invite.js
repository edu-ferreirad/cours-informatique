// élèves d'autres classes : ils jouent pour le plaisir
(()=>{
const d=el('div',''),msg=el('p','');
if(S.invite){d.append(el('p','🎟️ Invité d’honneur : ici, rien à gagner… à part le fun et le droit de frimer ! 😉'),el('button','Quitter le mode invité',()=>{S.invite=false;S.cl='';S.ps='';save();location.reload()}));
 ['envoi','mail','prix'].forEach(i=>{const e=$(i);if(e)e.hidden=true});const dp=$('prix')&&$('prix').closest('details');if(dp)dp.hidden=true}
else if(!S.cl){const cl=el('input',''),ps=el('input',''),an=el('select','');cl.placeholder='Ta classe';cl.maxLength=8;ps.placeholder='Tes initiales';ps.maxLength=4;
 an.append(...['10','11'].map(n=>{const o=el('option',n+'e');o.value=n;return o}));[[cl,'Ta classe'],[ps,'Tes initiales'],[an,'Ton année']].forEach(([e,t])=>e.setAttribute('aria-label',t));
 const det=el('details','');det.append(el('summary','🎟️ Je viens d’une autre classe'),el('p','Bienvenue ! Ici, pas de prix : juste le fun, la gloire et quelques neurones en plus 😉'),cl,ps,an,el('button','Entrer dans la ville',()=>{const c=cl.value.replace(/[^\w]/g,'').toUpperCase(),p=ps.value.replace(/[^\p{L}\d]/gu,'').toUpperCase();
  if(!c||p.length<2||/(SEX|PUT|CUL|FDP|NIK)/.test(p+c)){msg.textContent='Indique une classe et des initiales correctes.';return}S.invite=true;S.cl='Invité '+c;S.ps=p;S.lv=an.value;save();location.reload()}),msg);d.append(det)}
$('moi').after(d);
})();
