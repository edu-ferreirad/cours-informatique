const CACHE_ID={};
const $=i=>document.getElementById(i)||CACHE_ID[i]; // retrouve aussi un bloc rangé hors de la page
const el=(t,x,f)=>{const e=document.createElement(t);e.textContent=x;if(f)e.onclick=f;return e};
const SIMU=new URLSearchParams(location.search||'').get('date');
const jour=()=>SIMU||new Date().toLocaleDateString('sv');
const lire=(k,v)=>{try{return JSON.parse(localStorage.getItem(k))||v}catch(e){return v}};
const ecrire=(k,v)=>{if(SIMU)return;try{localStorage.setItem(k,JSON.stringify(v))}catch(e){alert('Enregistrement impossible : exporte une copie.')}};
const somme=t=>[...t].reduce((a,c)=>(a*31+c.charCodeAt(0))%1000003,7);
// fins de quinzaine B 2026-2027
const QB=['2026-08-28','2026-09-11','2026-09-25','2026-10-09','2026-10-30','2026-11-13','2026-11-27','2026-12-11','2026-12-23','2027-01-22','2027-02-05','2027-02-26','2027-03-12','2027-03-26','2027-04-23','2027-05-07','2027-05-21','2027-06-04','2027-06-18','2027-07-02'];
const quinzaine=()=>QB.find(d=>d>=jour())||QB.at(-1);

const codeJour=(cl,j)=>{let h=7;for(const c of 'mission'+cl+j)h=(h*31+c.charCodeAt(0))%100003;return String(1000+h%9000)};
