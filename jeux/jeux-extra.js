/* Jeux supplémentaires pour mes-jeux.html (à placer dans le même dossier) */
(function(){
var X=window.MJX=window.MJX||[],H;
function reg(l,f){X.push(function(h){H=h;return[l,f]})}
function parse(s){var p=s.split("|");return{q:p[0],a:p.slice(1)}}

/* ---- données des quiz (la bonne réponse est toujours la première) ---- */
var EXT=["Que contient le fichier selfie.jpg ?|Une photo|Un son|Un programme|Un tableau","Quel fichier est une chanson ?|musique.mp3|devoir.docx|photo.png|calcul.xlsx","Quel fichier est un document Word ?|rapport.docx|notes.mp4|logo.svg|jeu.exe","Que signifie un fichier .zip ?|Un dossier compressé|Une vidéo|Une page web|Un son","Quel fichier est une page web ?|index.html|cours.pdf|chanson.mp3|image.gif","Quel fichier est un tableur ?|budget.xlsx|lettre.docx|film.mp4|photo.jpg","Un fichier .exe sert à…|Lancer un programme|Écouter de la musique|Écrire une lettre|Compresser un dossier","Quel fichier est une vidéo ?|film.mp4|cv.pdf|note.txt|musique.wav"];
var RAC=["Ctrl + C sert à…|Copier|Coller|Couper|Annuler","Ctrl + V sert à…|Coller|Copier|Enregistrer|Imprimer","Ctrl + Z sert à…|Annuler|Refaire|Fermer|Tout sélectionner","Ctrl + S sert à…|Enregistrer|Supprimer|Ouvrir|Rechercher","Ctrl + A sert à…|Tout sélectionner|Tout supprimer|Ajouter|Agrandir","Ctrl + X sert à…|Couper|Copier|Coller|Fermer","F5 sert souvent à…|Actualiser la page|Éteindre|Imprimer|Zoomer","Alt + Tab sert à…|Changer de fenêtre|Fermer la fenêtre|Éteindre|Copier"];
var APP=["Comment s’appelle cet objet : 🖱️ ?|Une souris|Un clavier|Une manette|Un micro","Comment s’appelle cet objet : ⌨️ ?|Un clavier|Une souris|Une tablette|Un écran","Comment s’appelle cet objet : 🖨️ ?|Une imprimante|Un scanner|Un projecteur|Un routeur","Comment s’appelle cet objet : 🎧 ?|Un casque audio|Un micro|Une webcam|Un haut-parleur","Comment s’appelle cet objet : 🖥️ ?|Un ordinateur de bureau|Une tablette|Un smartphone|Une imprimante","Comment s’appelle cet objet : 📱 ?|Un smartphone|Une tablette|Une montre|Une manette","Comment s’appelle cet objet : 🕹️ ?|Un joystick|Une souris|Un clavier|Un scanner","Comment s’appelle cet objet : 💾 ?|Une disquette|Une clé USB|Un CD|Une carte SD"];

function quiz(label,L){reg(label,function(el){var qs=L.map(parse);H.qcm(el,qs,function(){return{shuf:1,head:function(i,s){return label+" — "+(i+1)+" / "+qs.length+" — score "+s},end:function(i,s){return"Score : "+s+" / "+qs.length}}})})}
quiz("📁 Extensions de fichiers",EXT);
quiz("⌨️ Raccourcis clavier",RAC);
quiz("🔍 Quel est cet appareil ?",APP);

/* ---- jeux « classer » : deux boutons, explication à chaque réponse ---- */
function classer(label,labels,items){reg(label,function(el){var o=H.sh(items),i=0,sc=0;(function n(){el.innerHTML="";
if(i>=o.length){el.append(H.$("h3","","Score : "+sc+" / "+o.length));var r=H.$("button","","Rejouer");r.onclick=function(){classer.run(el)};el.append(r);classer.run=function(e){i=0;sc=0;o=H.sh(items);n()};return}
el.append(H.$("div","m",label+" — "+(i+1)+" / "+o.length));el.append(H.$("h3","",o[i][0]));var f=H.$("p","m","");
labels.forEach(function(t,k){var b=H.$("button","o",t);b.onclick=function(){var ok=o[i][1]==k;if(ok)sc++;el.querySelectorAll(".o").forEach(function(x){x.disabled=true});b.classList.add(ok?"g":"r");f.textContent=(ok?"✔ ":"✘ ")+(o[i][2]||"");var nx=H.$("button","","Suivant");nx.onclick=function(){i++;n()};el.append(nx)};el.append(b)});el.append(f)})()})}
classer("🔐 Mot de passe fort ou faible ?",["Fort 💪","Faible 😬"],[["123456",1,"Trop court et le plus courant de tous."],["azerty",1,"Une suite de touches : très facile à deviner."],["MonChat2010",1,"Un nom + une année : prévisible."],["Pa$$w0rd",1,"Remplacer des lettres par des symboles ne suffit pas : ce mot de passe est connu."],["Genève2025",1,"Un lieu + une année : facile à deviner."],["rouge-Pomme-47-Soleil!",0,"Long, avec des mots, des chiffres et un symbole."],["tr0mbone-LAMPE-nuage-91",0,"Une phrase de passe longue et originale."],["j’aime2Manger3Pizzas!",0,"Longue phrase avec chiffres et symbole."]]);
classer("🎣 Arnaque ou message sûr ?",["Arnaque 🚨","Sûr ✅"],[["Votre colis est bloqué ! Cliquez vite sur bit.ly/xz9 et payez 1 CHF.",0,"Lien raccourci + urgence + paiement : arnaque."],["Rappel de ton prof : le cours de demain est déplacé à 10 h (message dans l’espace de classe).",1,"Message attendu, venant de l’école, sans lien suspect."],["Ta banque : ton compte sera fermé ! Entre ton mot de passe sur banque-secure.xyz",0,"Une vraie banque ne demande jamais ton mot de passe par message."],["Tu as gagné un iPhone ! Donne ton adresse et ta carte bancaire.",0,"Gain que tu n’as pas demandé + données bancaires : arnaque."],["Ton ami partage la photo de classe via le dossier partagé de l’école.",1,"Contexte connu et canal habituel."],["Microsoft : virus détecté ! Appelle vite le +00 123 456.",0,"Fausse alerte pour te faire peur."]]);
classer("🔧 Matériel ou logiciel ?",["Matériel 🔧","Logiciel 💿"],[["Clavier",0,"On peut le toucher : c’est du matériel."],["Chrome",1,"C’est un programme : un logiciel."],["Souris",0,"Matériel."],["Word",1,"Logiciel."],["Écran",0,"Matériel."],["Windows",1,"Système d’exploitation : un logiciel."],["Disque dur",0,"Matériel."],["Minecraft",1,"Un jeu est un logiciel."],["Imprimante",0,"Matériel."],["Scratch",1,"Logiciel de programmation."]]);

/* ---- Remets dans l'ordre ---- */
reg("🧩 Remets dans l’ordre",function(el){var T=[["Envoyer un email",["Ouvrir sa messagerie","Cliquer sur « Nouveau message »","Écrire l’adresse et le texte","Cliquer sur « Envoyer »"]],["Enregistrer une image d’Internet",["Chercher l’image","Clic droit sur l’image","Choisir « Enregistrer l’image sous »","Choisir le dossier et valider"]],["Ce que fait un ordinateur",["Tu tapes sur le clavier (entrée)","Le processeur calcule (traitement)","Le résultat s’affiche à l’écran (sortie)"]],["Créer un mot de passe sûr",["Choisir plusieurs mots","Ajouter des chiffres et un symbole","Vérifier qu’il est long","Ne le dire à personne"]]],t=H.sh(T),i=0;
(function n(){el.innerHTML="";if(i>=t.length){el.append(H.$("h3","","Bravo, tout est dans l’ordre !"));var r=H.$("button","","Rejouer");r.onclick=function(){i=0;t=H.sh(T);n()};el.append(r);return}
var S=t[i][1],nx=0;el.append(H.$("div","m","Clique les étapes dans le bon ordre — "+(i+1)+" / "+t.length));el.append(H.$("h3","",t[i][0]));
H.sh(S).forEach(function(s){var b=H.$("button","o",s);b.onclick=function(){if(s==S[nx]){b.classList.add("g");b.disabled=true;if(++nx==S.length)setTimeout(function(){i++;n()},900)}else{b.classList.add("r");setTimeout(function(){b.classList.remove("r")},500)}};el.append(b)})})()});

/* ---- Anagrammes ---- */
reg("🔀 Anagrammes",function(el){var W=["ORDINATEUR","CLAVIER","SOURIS","ECRAN","INTERNET","LOGICIEL","FICHIER","DOSSIER","TABLETTE","ROBOT","ALGORITHME","IMPRIMANTE"],o=H.sh(W),i=0,sc=0;
function mel(w){var a,k=0;do{a=H.sh(w.split("")).join("")}while(a==w&&k++<20);return a}
(function n(){el.innerHTML="";if(i>=o.length){el.append(H.$("h3","","Score : "+sc+" / "+o.length));var r=H.$("button","","Rejouer");r.onclick=function(){i=sc=0;o=H.sh(W);n()};el.append(r);return}
el.append(H.$("div","m","Remets les lettres dans l’ordre — "+(i+1)+" / "+o.length));el.append(H.$("h3","",mel(o[i]).split("").join(" ")));
var inp=H.$("input");inp.placeholder="Ta réponse";var msg=H.$("p","m",""),ok=H.$("button","","Valider"),pass=H.$("button","","Passer (voir la réponse)"),hint=H.$("button","","Indice");
function nx(t){msg.textContent=t;ok.disabled=pass.disabled=hint.disabled=true;setTimeout(function(){i++;n()},1300)}
ok.onclick=function(){if(H.nm(inp.value).replace(/[^A-Z]/g,"")==o[i]){sc++;nx("✔ Bravo !")}else msg.textContent="✘ Essaie encore"};
pass.onclick=function(){nx("Réponse : "+o[i])};hint.onclick=function(){msg.textContent="Ça commence par : "+o[i][0]};inp.onkeydown=function(e){if(e.key=="Enter")ok.onclick()};
el.append(inp,H.$("br"),ok,hint,pass,msg);inp.focus()})()});

/* ---- Morpion quiz (2 joueurs) ---- */
reg("❌⭕ Morpion quiz (2 joueurs)",function(el){var Q=H.sh(EXT.concat(RAC,APP)).map(parse),qi=0,b=[],pl=0,S=["❌","⭕"],L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]],fin="";
for(var k=0;k<9;k++)b.push("");
function win(){for(var k=0;k<8;k++){var l=L[k];if(b[l[0]]&&b[l[0]]==b[l[1]]&&b[l[1]]==b[l[2]])return b[l[0]]}return b.indexOf("")<0?"=":""}
function draw(){el.innerHTML="";el.append(H.$("div","m",fin?(fin=="="?"Égalité !":"Victoire de "+fin+" !"):"Joueur "+(pl+1)+" ("+S[pl]+") : choisis une case, réponds juste pour la gagner"));var g=H.$("div","");g.style.cssText="max-width:370px;margin:0 auto";
b.forEach(function(v,c){var x=H.$("button","mc",v||"?");x.style.fontSize="2em";x.disabled=!!(v||fin);x.onclick=function(){ask(c)};g.append(x)});el.append(g);
if(fin){var r=H.$("button","","Rejouer");r.onclick=function(){b=b.map(function(){return""});pl=0;fin="";draw()};el.append(r)}}
function ask(c){var q=Q[qi++%Q.length];el.innerHTML="";el.append(H.$("div","m","Joueur "+(pl+1)+" ("+S[pl]+")"));el.append(H.$("h3","",q.q));
H.sh(q.a.map(function(t,k){return[t,k]})).forEach(function(p){var x=H.$("button","o",p[0]);x.onclick=function(){var ok=p[1]==0;el.querySelectorAll(".o").forEach(function(y){y.disabled=true});x.classList.add(ok?"g":"r");
setTimeout(function(){if(ok){b[c]=S[pl];fin=win()}pl=1-pl;draw()},900)};el.append(x)})}
draw()});

/* ---- Pluie de périphériques (animé) ---- */
function rain(el){var A=["Clavier","Souris","Écran","Imprimante","Webcam","Micro","Casque","Scanner","Manette"],B=["Windows","Chrome","Word","Scratch","Internet","Wi-Fi","Minecraft","Email"],sc=0,vie=3,over=0,T;
el.innerHTML="";el.append(H.$("div","m","Clique sur le MATÉRIEL (périphériques) avant qu’il touche le sol. Ne clique pas sur les logiciels !"));var hud=H.$("p","m",""),z=H.$("div","");
z.style.cssText="position:relative;height:300px;overflow:hidden;border:1px solid #0ff;border-radius:6px;background:linear-gradient(#050914,#0a2a6a);margin:8px auto;max-width:560px";el.append(hud,z);
function upd(){hud.textContent="Score : "+sc+"   "+"❤️".repeat(Math.max(vie,0))}upd();
function end(){over=1;clearInterval(T);z.innerHTML="";var d=H.$("h3","","Partie terminée ! Score : "+sc);d.style.marginTop="110px";var r=H.$("button","","Rejouer");r.onclick=function(){rain(el)};z.append(d,r)}
function spawn(){var hw=Math.random()<.6,L=hw?A:B,b=H.$("button","k",L[Math.floor(Math.random()*L.length)]);
b.style.cssText="position:absolute;width:auto;padding:6px 10px;left:"+(3+Math.random()*68)+"%;top:0;animation:drop "+Math.max(2.4,5-sc*.1)+"s linear forwards";
b.onclick=function(){if(over)return;if(hw)sc++;else vie--;b.className="k "+(hw?"g":"r");b.onclick=null;setTimeout(function(){b.remove()},300);upd();if(vie<=0)end()};
b.addEventListener("animationend",function(ev){if(ev.animationName!="drop"||over)return;if(b.onclick&&hw){vie--;upd();if(vie<=0)end()}b.remove()});z.append(b)}
T=setInterval(function(){if(!z.isConnected){clearInterval(T);return}if(!over)spawn()},950)}
reg("🌧️ Pluie de périphériques",rain);

/* ---- Robot : programme-le ! ---- */
reg("🤖 Robot : programme-le !",function(el){var LV=[["S....","###.#","....B"],["S.#..",".##.B","....."],["S.#...",".##.#.","...#..","##...B"]],lv=0;
(function n(){el.innerHTML="";if(lv>=LV.length){el.append(H.$("h3","","🎉 Bravo, tes 3 programmes fonctionnent !"));var r=H.$("button","","Rejouer");r.onclick=function(){lv=0;n()};el.append(r);return}
var M=LV[lv],R=M.length,C=M[0].length,prog=[],run=0,rx=0,ry=0,cells=[];el.append(H.$("div","m","Niveau "+(lv+1)+" / "+LV.length+" — Mène le robot 🤖 jusqu’à la batterie 🔋 : ajoute des flèches, puis lance le programme."));
var g=H.$("div","");g.style.cssText="display:inline-grid;gap:3px;grid-template-columns:repeat("+C+",48px);margin:8px";
for(var y=0;y<R;y++)for(var x=0;x<C;x++){var ch=M[y][x],c=H.$("div","",ch=="#"?"🧱":ch=="B"?"🔋":"");c.style.cssText="width:48px;height:48px;line-height:48px;font-size:28px;transition:background .3s;background:"+(ch=="#"?"#444":"#0a2a6a")+";border-radius:5px";cells.push(c);g.append(c)}
function put(){cells.forEach(function(c,k){c.textContent=M[Math.floor(k/C)][k%C]=="#"?"🧱":M[Math.floor(k/C)][k%C]=="B"?"🔋":""});cells[ry*C+rx].textContent="🤖"}put();
var pv=H.$("div","m","Programme : (vide)"),msg=H.$("h3",""),D={"⬆️":[0,-1],"⬇️":[0,1],"⬅️":[-1,0],"➡️":[1,0]},bar=H.$("div","");
function show(){pv.textContent="Programme : "+(prog.length?prog.join(" "):"(vide)")}
Object.keys(D).forEach(function(a){var b=H.$("button","k",a);b.style.width="56px";b.onclick=function(){if(!run&&prog.length<20){prog.push(a);show()}};bar.append(b)});
var go=H.$("button","","▶ Lancer"),cl=H.$("button","","↺ Effacer");
cl.onclick=function(){if(run)return;prog=[];rx=ry=0;put();msg.textContent="";show()};
go.onclick=function(){if(run||!prog.length)return;run=1;rx=ry=0;put();msg.textContent="";var i=0;(function st(){
if(i>=prog.length){run=0;if(M[ry][rx]=="B"){msg.textContent="⚡ Réussi !";setTimeout(function(){lv++;n()},1300)}else msg.textContent="Le robot n’est pas arrivé. Efface et réessaie !";return}
var d=D[prog[i++]],nx=rx+d[0],ny=ry+d[1];if(nx<0||ny<0||nx>=C||ny>=R||M[ny][nx]=="#"){run=0;msg.textContent="💥 Le robot a heurté un mur ! Efface et corrige.";return}rx=nx;ry=ny;put();setTimeout(st,450)})()};
el.append(g,H.$("br"),bar,pv,go,cl,msg)})()});

/* ---- Snake binaire ---- */
reg("🐍 Snake binaire",function(el){var N=15,C=20,sn,dir,nd,food,sc,T,over;
el.innerHTML="";var hud=H.$("div","m",""),cv=document.createElement("canvas");cv.width=cv.height=N*C;cv.style.cssText="border:2px solid #0ff;border-radius:6px;touch-action:none;max-width:100%";
function put(){do{food=[Math.floor(Math.random()*N),Math.floor(Math.random()*N)]}while(sn.some(function(s){return s[0]==food[0]&&s[1]==food[1]}))}
function init(){sn=[[7,7],[6,7],[5,7]];dir=nd=[1,0];sc=0;over=0;put();clearInterval(T);T=setInterval(tick,130);draw()}
function tick(){if(!cv.isConnected){clearInterval(T);return}dir=nd;var h=[sn[0][0]+dir[0],sn[0][1]+dir[1]];
if(h[0]<0||h[1]<0||h[0]>=N||h[1]>=N||sn.some(function(s){return s[0]==h[0]&&s[1]==h[1]})){over=1;clearInterval(T);draw();return}
sn.unshift(h);if(h[0]==food[0]&&h[1]==food[1]){sc++;put()}else sn.pop();draw()}
function draw(){var x=cv.getContext("2d");x.fillStyle="#050914";x.fillRect(0,0,N*C,N*C);x.font="16px Arial";x.textAlign="center";x.textBaseline="middle";
sn.forEach(function(s,k){x.fillStyle=k?"#0c8":"#0ff";x.fillRect(s[0]*C+1,s[1]*C+1,C-2,C-2)});x.fillText("💾",food[0]*C+C/2,food[1]*C+C/2);
hud.innerHTML="Octets collectés : "+sc+" = <b>"+sc.toString(2)+"</b> en binaire"+(over?" — 💥 Perdu !":"")}
function turn(d){if(d[0]+dir[0]||d[1]+dir[1])nd=d}
var M={ArrowUp:[0,-1],w:[0,-1],z:[0,-1],ArrowDown:[0,1],s:[0,1],ArrowLeft:[-1,0],a:[-1,0],q:[-1,0],ArrowRight:[1,0],d:[1,0]};
function kf(e){if(!cv.isConnected){document.removeEventListener("keydown",kf);return}if(M[e.key]){e.preventDefault();turn(M[e.key])}}document.addEventListener("keydown",kf);
var pad=H.$("div","");[["⬅️",[-1,0]],["⬆️",[0,-1]],["⬇️",[0,1]],["➡️",[1,0]]].forEach(function(a){var b=H.$("button","k",a[0]);b.style.width="56px";b.onclick=function(){turn(a[1])};pad.append(b)});
var r=H.$("button","","Rejouer");r.onclick=init;el.append(H.$("div","m","Mange les 💾 : chaque octet grandit ton serpent. Flèches ou ZQSD."),hud,cv,pad,r);init()});

/* ---- Chasse aux virus ---- */
reg("🦠 Chasse aux virus",function(el){var sc=0,vie=3,tps=30,T1,T2,cur=-1,v=0,over=0;el.innerHTML="";
var hud=H.$("div","m",""),g=H.$("div","");g.style.cssText="display:inline-grid;grid-template-columns:repeat(3,92px);gap:8px;margin:10px";var hs=[];
function upd(){hud.textContent="Score : "+sc+"   ❤️ "+vie+"   ⏱ "+tps+" s"}
for(var k=0;k<9;k++)(function(k){var b=H.$("button","mc","");b.style.cssText="width:92px;height:80px;font-size:2.2em;background:#0a2a6a;border-radius:50% 50% 12px 12px";
b.onclick=function(){if(over||cur!=k||!b.textContent)return;if(v){sc++;b.textContent="💥"}else{vie--;b.textContent="😱"}cur=-1;upd();if(vie<=0)end()};hs.push(b);g.append(b)})(k);
function clr(){hs.forEach(function(b){b.textContent=""})}
function end(){over=1;clearInterval(T1);clearInterval(T2);clr();hud.textContent="Terminé ! Score : "+sc+" virus détruits";var r=H.$("button","","Rejouer");r.onclick=function(){el.innerHTML="";X[0]&&0;rejouer()};el.append(r)}
function rejouer(){el.innerHTML="";sc=0;vie=3;tps=30;over=0;cur=-1;hs.forEach(function(b){b.textContent=""});el.append(H.$("div","m","Clique sur les virus 🦠 ! Protège tes dossiers 📁 : ne clique pas dessus."),hud,g);upd();
T1=setInterval(function(){if(!g.isConnected){clearInterval(T1);clearInterval(T2);return}if(over)return;clr();cur=Math.floor(Math.random()*9);v=Math.random()<.7;hs[cur].textContent=v?"🦠":"📁";var c=cur;setTimeout(function(){if(cur==c&&!over){if(v){vie--;upd();if(vie<=0)end()}hs[c].textContent="";cur=-1}},Math.max(500,900-sc*15))},850);
T2=setInterval(function(){if(over)return;tps--;upd();if(tps<=0)end()},1000)}
rejouer()});

/* ---- Devine qui je suis (indices) ---- */
reg("🕵️ Devine qui je suis",function(el){var D=[["Un processeur",["Je suis le cerveau de l’ordinateur.","Je fais des milliards de calculs par seconde.","Je suis posé sur la carte mère, sous un ventilateur."],["Un processeur","Une souris","Un écran","Une imprimante"]],["Le Wi-Fi",["Je suis invisible.","Je relie ton téléphone à Internet sans câble.","Ta box m’envoie dans toute la maison."],["Le Wi-Fi","Un virus","Un écran","Une clé USB"]],["Un navigateur",["On m’ouvre pour visiter des sites.","Chrome, Firefox et Safari sont mes noms.","J’affiche des pages web."],["Un navigateur","Un clavier","Un antivirus","Une imprimante"]],["Un mot de passe",["Je dois rester secret.","Plus je suis long, plus je suis solide.","Je te permet d’ouvrir un compte."],["Un mot de passe","Un dossier","Un écran","Un câble"]],["Un virus",["Je me cache dans un fichier.","Je peux abîmer un ordinateur.","Un antivirus me chasse."],["Un virus","Une webcam","Un clavier","Un site web"]]],o=H.sh(D),i=0,sc=0;
(function n(){el.innerHTML="";if(i>=o.length){el.append(H.$("h3","","Score : "+sc+" / "+o.length*3));var r=H.$("button","","Rejouer");r.onclick=function(){i=sc=0;o=H.sh(D);n()};el.append(r);return}
var d=o[i],k=1;el.append(H.$("div","m","Qui suis-je ? — "+(i+1)+" / "+o.length+" — moins d’indices = plus de points (3, 2 ou 1)"));var hs=H.$("div","");el.append(hs);
function hints(){hs.innerHTML="";for(var q=0;q<k;q++)hs.append(H.$("h3","","💡 "+d[1][q]))}hints();
H.sh(d[2]).forEach(function(t){var b=H.$("button","o",t);b.onclick=function(){if(t==d[0]){sc+=4-k;b.classList.add("g");el.querySelectorAll(".o").forEach(function(x){x.disabled=true});setTimeout(function(){i++;n()},1000)}else{b.classList.add("r");b.disabled=true;if(k<3){k++;hints()}else{el.querySelectorAll(".o").forEach(function(x){x.disabled=true;if(x.textContent==d[0])x.classList.add("g")});setTimeout(function(){i++;n()},1500)}}};el.append(b)})})()});

/* ---- Trouve le bug ---- */
reg("🐛 Trouve le bug",function(el){var S=[[["for i in range(3):","    print('Salut'","print('Fin')"],1,"Il manque la parenthèse fermante )."],[["age = 15","if age >= 18","    print('Adulte')"],1,"Il manque les deux-points « : » après la condition."],[["nom = 'Léa'","print(Nom)"],1,"« Nom » avec une majuscule n’est pas « nom » : l’ordinateur fait la différence."],[["x = 5","y = x + '2'","print(y)"],1,"On ne peut pas additionner un nombre et du texte."],[["while True:","    print('Bonjour')"],0,"Cette boucle ne s’arrête jamais : c’est une boucle infinie."]],o=H.sh(S),i=0,sc=0;
(function n(){el.innerHTML="";if(i>=o.length){el.append(H.$("h3","","Bugs trouvés : "+sc+" / "+o.length));var r=H.$("button","","Rejouer");r.onclick=function(){i=sc=0;o=H.sh(S);n()};el.append(r);return}
var s=o[i];el.append(H.$("div","m","Clique sur la ligne qui contient le bug — "+(i+1)+" / "+o.length));var f=H.$("p","m","");
s[0].forEach(function(l,k){var b=H.$("button","o",l.replace(/ /g,"&nbsp;"));b.style.cssText+=";font-family:monospace;text-align:left";b.onclick=function(){var ok=k==s[1];if(ok)sc++;el.querySelectorAll(".o").forEach(function(x){x.disabled=true});b.classList.add(ok?"g":"r");f.textContent=(ok?"✔ ":"✘ La ligne fautive était la n°"+(s[1]+1)+". ")+s[2];var nx=H.$("button","","Suivant");nx.onclick=function(){i++;n()};el.append(nx)};el.append(b)});el.append(f)})()});

/* ---- Buzzer à 2 joueurs ---- */
reg("🔔 Buzzer (2 joueurs)",function(el){var Q=H.sh(EXT.concat(RAC,APP)).slice(0,10).map(parse),i=0,sc=[0,0],lock=0;
(function n(){el.innerHTML="";if(i>=Q.length){H.kd(null);el.append(H.$("h3","",sc[0]==sc[1]?"Égalité "+sc[0]+" – "+sc[1]:"🏆 Joueur "+(sc[0]>sc[1]?1:2)+" gagne ! "+sc[0]+" – "+sc[1]));var r=H.$("button","","Rejouer");r.onclick=function(){i=0;sc=[0,0];Q=H.sh(EXT.concat(RAC,APP)).slice(0,10).map(parse);n()};el.append(r);return}
var q=Q[i];lock=0;el.append(H.$("div","m","Question "+(i+1)+" / "+Q.length+" — J1 : "+sc[0]+"  |  J2 : "+sc[1]));el.append(H.$("h3","",q.q));var zone=H.$("div","");el.append(zone);
var bz=H.$("div","");["J1 (touche A)","J2 (touche L)"].forEach(function(t,p){var b=H.$("button","",t);b.style.cssText="font-size:1.3em;padding:18px 24px;background:"+(p?"#c0392b":"#2980b9");b.onclick=function(){buzz(p)};bz.append(b)});zone.append(bz);
function buzz(p){if(lock)return;lock=1;zone.innerHTML="";zone.append(H.$("h3","","🔔 Joueur "+(p+1)+" répond !"));
H.sh(q.a.map(function(t,k){return[t,k]})).forEach(function(a){var b=H.$("button","o",a[0]);b.onclick=function(){var ok=a[1]==0;zone.querySelectorAll(".o").forEach(function(x){x.disabled=true});b.classList.add(ok?"g":"r");sc[ok?p:1-p]++;setTimeout(function(){i++;n()},1100)};zone.append(b)})}
H.kd(function(k){k=k.toLowerCase();if(k=="a")buzz(0);if(k=="l")buzz(1)})})()});

/* ---- Pixel art binaire ---- */
reg("👾 Dessine en binaire",function(el){var P=[["Smiley",["00111100","01000010","10100101","10000001","10100101","10011001","01000010","00111100"]],["Cœur",["00000000","01100110","11111111","11111111","11111111","01111110","00111100","00011000"]],["Alien",["00100100","00011000","00111100","01111110","11011011","11111111","10100101","01000010"]]],i=0;
(function n(){el.innerHTML="";if(i>=P.length){el.append(H.$("h3","","🎉 Tu sais dessiner avec des 0 et des 1 !"));var r=H.$("button","","Rejouer");r.onclick=function(){i=0;n()};el.append(r);return}
var T=P[i][1],g=[];for(var y=0;y<8;y++){g.push([0,0,0,0,0,0,0,0])}
el.append(H.$("div","m","Image "+(i+1)+" / "+P.length+" — Chaque 1 = case allumée, chaque 0 = case éteinte. Reproduis le code !"));
var w=H.$("div","");w.style.cssText="display:flex;gap:24px;justify-content:center;flex-wrap:wrap;align-items:flex-start";
var tg=H.$("pre","m",T.join("\n"));tg.style.cssText="font-size:1.3em;margin:0;color:#fc0";var gr=H.$("div",""),cur=H.$("pre","m","");cur.style.cssText="font-size:1.1em;margin:0";
gr.style.cssText="display:grid;grid-template-columns:repeat(8,34px);gap:2px";var cs=[],msg=H.$("h3","","");
function ref(){var rows=g.map(function(r){return r.join("")});cur.textContent="Ton code :\n"+rows.join("\n");if(rows.join()==T.join()){msg.textContent="✔ C’est un "+P[i][0].toLowerCase()+" !";setTimeout(function(){i++;n()},1300)}}
for(y=0;y<8;y++)for(var x=0;x<8;x++)(function(x,y){var c=H.$("button","","");c.style.cssText="width:34px;height:34px;padding:0;margin:0;background:#0a2a6a;border-radius:3px";c.onclick=function(){g[y][x]^=1;c.style.background=g[y][x]?"#0ff":"#0a2a6a";ref()};cs.push(c);gr.append(c)})(x,y);
var a=H.$("div","");a.append(H.$("div","m","Code à reproduire :"),tg);w.append(a,gr,cur);el.append(w,msg);ref()})()});

/* ---- Puzzles d'objets historiques ---- */
reg("🏛️ Puzzles historiques",function(el){
var O=[["pascaline","La Pascaline",1642,"🧮","#8e5a2b","Arts_et_Metiers_Pascaline_dsc03869.jpg","Blaise Pascal l’invente à 19 ans pour aider son père, collecteur d’impôts. Elle additionne et soustrait grâce à des roues crantées."],
["jacquard","Le métier à tisser à cartes perforées",1801,"🎴","#a03a5a","","Les trous des cartes disent au métier quels fils lever : c’est l’une des premières machines programmables."],
["eniac","L’ENIAC",1946,"💡","#555f77","Eniac.jpg","L’un des premiers ordinateurs électroniques : des milliers de tubes à vide et des tonnes de métal."],
["transistor","Le transistor",1947,"🔬","#2f6f6f","Replica-of-first-transistor.jpg","Inventé aux laboratoires Bell, il remplace les tubes à vide. Un processeur actuel en contient des milliards."],
["intel4004","L’Intel 4004",1971,"🧠","#6b4c9a","Intel_C4004.jpg","Le premier microprocesseur commercial : tout un processeur sur une seule puce."],
["ibmpc","L’IBM PC",1981,"🖥️","#3b5d8a","IBM_PC_5150.jpg","L’IBM PC 5150 popularise l’ordinateur personnel dans les bureaux et les maisons."],
["macintosh","Le Macintosh",1984,"💻","#7a7a7a","Macintosh_128k_transparency.png","Le Macintosh d’Apple fait connaître au grand public l’écran graphique et la souris."],
["disquette","La disquette",1971,"💾","#2b6cb0","","Elle a longtemps servi à transporter des fichiers. Son dessin est encore l’icône « Enregistrer »."],
["souris","La première souris",1964,"🖱️","#8a6d3b","","Douglas Engelbart construit en 1964 une souris en bois ; elle est présentée au public en 1968."],
["iphone","Le premier iPhone",2007,"📱","#444","","Il met un écran tactile et Internet dans la poche et change notre façon d’utiliser le numérique."]],done={},N=3;
function fb(o){return"data:image/svg+xml;utf8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="360" height="360"><rect width="360" height="360" fill="'+o[4]+'"/><text x="180" y="235" font-size="190" text-anchor="middle">'+o[3]+"</text></svg>")}
function img(o,cb){var fin=0,go=function(s,r){if(!fin){fin=1;cb(s,r)}},im=new Image();
im.onload=function(){try{var c=document.createElement("canvas");c.width=c.height=360;var s=Math.min(im.width,im.height);c.getContext("2d").drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,360,360);go(c.toDataURL("image/jpeg",.85),1)}catch(x){go(fb(o),0)}};
im.onerror=function(){go(fb(o),0)};setTimeout(function(){go(fb(o),0)},1500);im.src="images/histoire/"+o[0]+".jpg"}
function menu(){el.innerHTML="";el.append(H.$("div","m","Reconstitue la photo d’un objet qui a marqué l’histoire de l’informatique : clique deux pièces pour les échanger."));
var lv=H.$("div","");[3,4].forEach(function(n){var b=H.$("button","",n+" × "+n+(n==3?" (facile)":" (difficile)"));if(n==N)b.style.outline="2px solid #fff";b.onclick=function(){N=n;menu()};lv.append(b)});el.append(lv);
O.forEach(function(o,i){var b=H.$("button","o",done[o[0]]?"✔ "+o[1]+" ("+o[2]+")":o[3]+" Objet mystère n°"+(i+1));b.onclick=function(){img(o,function(s,r){board(o,i,s,r)})};el.append(b)});
if(Object.keys(done).length==O.length)el.append(H.$("h3","","🏆 Musée complet : bravo !"))}
function board(o,i,src,real){var n=N,T=n*n,S=300,ord=[],sel=-1,mv=0;for(var k=0;k<T;k++)ord.push(k);
do{ord=H.sh(ord)}while(ord.every(function(v,k){return v==k}));
function draw(){el.innerHTML="";el.append(H.$("div","m","Objet mystère n°"+(i+1)+" — échanges : "+mv));var g=H.$("div","");g.style.cssText="display:grid;gap:2px;margin:10px auto;width:"+S+"px;grid-template-columns:repeat("+n+",1fr)";
ord.forEach(function(v,p){var t=H.$("div","");t.dataset.k=v;t.style.cssText="height:"+S/n+"px;cursor:pointer;background:url('"+src+"') "+(-(v%n)*S/n)+"px "+(-Math.floor(v/n)*S/n)+"px/"+S+"px "+S+"px;border:2px solid "+(p==sel?"#fc0":v==p?"#4f9":"#0a2a6a");
t.onclick=function(){if(sel<0){sel=p;draw();return}var a=ord[sel];ord[sel]=ord[p];ord[p]=a;sel=-1;mv++;if(ord.every(function(x,q){return x==q}))win();else draw()};g.append(t)});el.append(g);var b=H.$("button","","⬅ Retour aux objets");b.onclick=menu;el.append(b)}
function win(){done[o[0]]=1;el.innerHTML="";var im=H.$("img");im.src=src;im.style.cssText="width:"+S+"px;max-width:100%;border-radius:8px;border:2px solid #4f9";
el.append(H.$("h3","","🎉 "+o[1]+" — "+o[2]),im,H.$("p","m",o[6]),H.$("p","s",real?"Photo : Wikimedia Commons, fichier <a target='_blank' href='https://commons.wikimedia.org/wiki/File:"+o[5]+"'>"+o[5].replace(/_/g," ")+"</a> (auteur et licence sur la page du fichier).":"Image provisoire : ajoute la photo images/histoire/"+o[0]+".jpg pour la remplacer."));
var b=H.$("button","","Retour aux objets");b.onclick=menu;el.append(b)}
draw()}
menu()});
})();
