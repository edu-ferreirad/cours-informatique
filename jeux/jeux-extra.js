/* Jeux supplémentaires pour mes-jeux.html (à placer dans le même dossier) */
(function(){
var X=window.MJX=window.MJX||[],H;
function reg(l,f){X.push(function(h){H=h;return[l,f]})}
function parse(s){var p=s.split("|");return{q:p[0],a:p.slice(1)}}

/* ---- données des quiz (la bonne réponse est toujours la première) ---- */
var EXT=["Que contient le fichier selfie.jpg ?|Une photo|Un son|Un programme|Un tableau","Quel fichier est une chanson ?|musique.mp3|devoir.docx|photo.png|calcul.xlsx","Quel fichier est un document Word ?|rapport.docx|notes.mp4|logo.svg|jeu.exe","Que signifie un fichier .zip ?|Un dossier compressé|Une vidéo|Une page web|Un son","Quel fichier est une page web ?|index.html|cours.pdf|chanson.mp3|image.gif","Quel fichier est un tableur ?|budget.xlsx|lettre.docx|film.mp4|photo.jpg","Un fichier .exe sert à…|Lancer un programme|Écouter de la musique|Écrire une lettre|Compresser un dossier","Quel fichier est une vidéo ?|film.mp4|cv.pdf|note.txt|musique.wav","Quel fichier est une image ?|photo.png|musique.mp3|texte.docx|jeu.exe","Que contient un fichier .pdf ?|Un document qu’on lit|Une chanson|Un programme|Une vidéo","Quelle extension a une présentation PowerPoint ?|.pptx|.mp3|.zip|.exe","Quel fichier contient du texte simple ?|notes.txt|film.mp4|photo.jpg|musique.mp3","Que signifie un fichier .jpg ?|Une image|Une vidéo|Un tableau|Un son","Quel fichier faut-il ouvrir avec prudence s’il vient d’un inconnu ?|installer.exe|photo.jpg|notes.txt|chanson.mp3"];
var RAC=["Ctrl + C sert à…|Copier|Coller|Couper|Annuler","Ctrl + V sert à…|Coller|Copier|Enregistrer|Imprimer","Ctrl + Z sert à…|Annuler|Refaire|Fermer|Tout sélectionner","Ctrl + S sert à…|Enregistrer|Supprimer|Ouvrir|Rechercher","Ctrl + A sert à…|Tout sélectionner|Tout supprimer|Ajouter|Agrandir","Ctrl + X sert à…|Couper|Copier|Coller|Fermer","F5 sert souvent à…|Actualiser la page|Éteindre|Imprimer|Zoomer","Alt + Tab sert à…|Changer de fenêtre|Fermer la fenêtre|Éteindre|Copier","Ctrl + P sert à…|Imprimer|Copier|Fermer|Coller","Ctrl + F sert à…|Rechercher un mot|Fermer la page|Imprimer|Zoomer","Ctrl + N sert à…|Ouvrir un nouveau document|Imprimer|Supprimer|Enregistrer","Windows + D sert à…|Afficher le bureau|Éteindre|Copier|Zoomer","Ctrl + Y sert à…|Refaire ce qu’on a annulé|Copier|Supprimer|Imprimer"];
var APP=["Comment s’appelle cet objet : 🖱️ ?|Une souris|Un clavier|Une manette|Un micro","Comment s’appelle cet objet : ⌨️ ?|Un clavier|Une souris|Une tablette|Un écran","Comment s’appelle cet objet : 🖨️ ?|Une imprimante|Un scanner|Un projecteur|Un routeur","Comment s’appelle cet objet : 🎧 ?|Un casque audio|Un micro|Une webcam|Un haut-parleur","Comment s’appelle cet objet : 🖥️ ?|Un ordinateur de bureau|Une tablette|Un smartphone|Une imprimante","Comment s’appelle cet objet : 📱 ?|Un smartphone|Une tablette|Une montre|Une manette","Comment s’appelle cet objet : 🕹️ ?|Un joystick|Une souris|Un clavier|Un scanner","Comment s’appelle cet objet : 💾 ?|Une disquette|Une clé USB|Un CD|Une carte SD","Comment s’appelle cet objet : ⌚ ?|Une montre connectée|Un smartphone|Une tablette|Un casque","Comment s’appelle cet objet : 📷 ?|Un appareil photo|Une webcam|Un scanner|Une imprimante","Comment s’appelle cet objet : 🔋 ?|Une batterie|Une prise|Un câble|Un écran","Comment s’appelle cet objet : 🔌 ?|Une prise électrique|Un câble réseau|Une batterie|Un routeur","Comment s’appelle cet objet : 💿 ?|Un CD|Une disquette|Une clé USB|Une carte SD","Comment s’appelle cet objet : 🎤 ?|Un micro|Un casque audio|Une webcam|Un haut-parleur","Comment s’appelle cet objet : 💻 ?|Un ordinateur portable|Une tablette|Un smartphone|Un écran","Comment s’appelle cet objet : 📡 ?|Une antenne parabolique|Une webcam|Un micro|Un scanner"];

function quiz(label,L){reg(label,function(el){var qs=L.map(parse);H.qcm(el,qs,function(){return{shuf:1,head:function(i,s){return label+" — "+(i+1)+" / "+qs.length+" — score "+s},end:function(i,s){return"Score : "+s+" / "+qs.length}}})})}
quiz("📁 Extensions de fichiers",EXT);
quiz("⌨️ Raccourcis clavier",RAC);
quiz("🔍 Quel est cet appareil ?",APP);

/* ---- jeux « classer » : deux boutons, explication à chaque réponse ---- */
function classer(label,labels,items){reg(label,function(el){var o=H.sh(items),i=0,sc=0;(function n(){el.innerHTML="";
if(i>=o.length){el.append(H.$("h3","","Score : "+sc+" / "+o.length));var r=H.$("button","","Rejouer");r.onclick=function(){classer.run(el)};el.append(r);classer.run=function(e){i=0;sc=0;o=H.sh(items);n()};return}
el.append(H.$("div","m",label+" — "+(i+1)+" / "+o.length));el.append(H.$("h3","",o[i][0]));var f=H.$("p","m","");
labels.forEach(function(t,k){var b=H.$("button","o",t);b.onclick=function(){var ok=o[i][1]==k;if(ok)sc++;el.querySelectorAll(".o").forEach(function(x){x.disabled=true});b.classList.add(ok?"g":"r");f.textContent=(ok?"✔ ":"✘ ")+(o[i][2]||"");var nx=H.$("button","","Suivant");nx.onclick=function(){i++;n()};el.append(nx)};el.append(b)});el.append(f)})()})}
classer("🔐 Mot de passe fort ou faible ?",["Fort 💪","Faible 😬"],[["123456",1,"Trop court et le plus courant de tous."],["azerty",1,"Une suite de touches : très facile à deviner."],["MonChat2010",1,"Un nom + une année : prévisible."],["Pa$$w0rd",1,"Remplacer des lettres par des symboles ne suffit pas : ce mot de passe est connu."],["Genève2025",1,"Un lieu + une année : facile à deviner."],["rouge-Pomme-47-Soleil!",0,"Long, avec des mots, des chiffres et un symbole."],["tr0mbone-LAMPE-nuage-91",0,"Une phrase de passe longue et originale."],["j’aime2Manger3Pizzas!",0,"Longue phrase avec chiffres et symbole."],["password", 1, "L’un des mots de passe les plus utilisés au monde."],["Soleil123", 1, "Un mot + des chiffres à la suite : facile à deviner."],["bleu-Cheval-92-Pluie!", 0, "Phrase de passe longue : mots, chiffres et symbole."],["M0nPr3n0m!", 1, "Remplacer des lettres par des chiffres reste prévisible."],["café-vélo-LUNE-58-train", 0, "Quatre mots au hasard + chiffres : long et difficile à deviner."],["qwertyuiop", 1, "Une ligne du clavier : testée en premier par les pirates."]]);
classer("🎣 Arnaque ou message sûr ?",["Arnaque 🚨","Sûr ✅"],[["Votre colis est bloqué ! Cliquez vite sur bit.ly/xz9 et payez 1 CHF.",0,"Lien raccourci + urgence + paiement : arnaque."],["Rappel de ton prof : le cours de demain est déplacé à 10 h (message dans l’espace de classe).",1,"Message attendu, venant de l’école, sans lien suspect."],["Ta banque : ton compte sera fermé ! Entre ton mot de passe sur banque-secure.xyz",0,"Une vraie banque ne demande jamais ton mot de passe par message."],["Tu as gagné un iPhone ! Donne ton adresse et ta carte bancaire.",0,"Gain que tu n’as pas demandé + données bancaires : arnaque."],["Ton ami partage la photo de classe via le dossier partagé de l’école.",1,"Contexte connu et canal habituel."],["Microsoft : virus détecté ! Appelle vite le +00 123 456.",0,"Fausse alerte pour te faire peur."],["Ton abonnement est expiré ! Reconnecte-toi vite : abo-netflix.help/login", 0, "Site qui imite un vrai service + urgence : arnaque."],["Ta mère : « Passe prendre du pain en rentrant ».", 1, "Message normal d’un proche, sans lien ni demande d’argent."],["Banque : validez votre identité en envoyant une photo de votre carte et son code.", 0, "Une banque ne demande jamais le code de ta carte."],["Un inconnu : « Clique ici pour gagner des V-bucks gratuits ! »", 0, "Cadeau trop beau pour être vrai : arnaque."],["Notification de l’application officielle de ton club de sport : horaires du match modifiés.", 1, "Message attendu, envoyé par l’application officielle."],["URGENT : paie 2 CHF de douane pour recevoir ton colis : douane-suisse.click", 0, "Faux frais + adresse étrange : arnaque."]]);
classer("🔧 Matériel ou logiciel ?",["Matériel 🔧","Logiciel 💿"],[["Clavier",0,"On peut le toucher : c’est du matériel."],["Chrome",1,"C’est un programme : un logiciel."],["Souris",0,"Matériel."],["Word",1,"Logiciel."],["Écran",0,"Matériel."],["Windows",1,"Système d’exploitation : un logiciel."],["Disque dur",0,"Matériel."],["Minecraft",1,"Un jeu est un logiciel."],["Imprimante",0,"Matériel."],["Scratch",1,"Logiciel de programmation."],["Webcam", 0, "Matériel."],["Firefox", 1, "Un navigateur est un logiciel."],["Casque audio", 0, "Matériel."],["Excel", 1, "Un tableur est un logiciel."],["Clé USB", 0, "Matériel."],["Android", 1, "Système d’exploitation de smartphone : un logiciel."]]);

/* ---- Remets dans l'ordre ---- */
reg("🧩 Remets dans l’ordre",function(el){var T=[["Envoyer un email",["Ouvrir sa messagerie","Cliquer sur « Nouveau message »","Écrire l’adresse et le texte","Cliquer sur « Envoyer »"]],["Enregistrer une image d’Internet",["Chercher l’image","Clic droit sur l’image","Choisir « Enregistrer l’image sous »","Choisir le dossier et valider"]],["Ce que fait un ordinateur",["Tu tapes sur le clavier (entrée)","Le processeur calcule (traitement)","Le résultat s’affiche à l’écran (sortie)"]],["Créer un mot de passe sûr",["Choisir plusieurs mots","Ajouter des chiffres et un symbole","Vérifier qu’il est long","Ne le dire à personne"]],["Copier un fichier sur une clé USB",["Brancher la clé USB","Ouvrir le dossier de la clé","Glisser le fichier dans la clé","Éjecter la clé en sécurité"]],["Se connecter avec la double authentification",["Entrer son identifiant","Entrer son mot de passe","Saisir le code reçu","Accéder à son compte"]],["Faire une recherche sur Internet",["Ouvrir le navigateur","Écrire sa question dans la barre de recherche","Lire les résultats","Vérifier la source du site"]],["Réagir à un message suspect",["Ne pas cliquer sur le lien","Vérifier l’expéditeur","En parler à un adulte","Supprimer ou signaler le message"]],["Allumer un ordinateur",["Appuyer sur le bouton d’alimentation","Le système démarre","Entrer son mot de passe","Le bureau s’affiche"]],["Programmer un robot",["Comprendre le but","Écrire les instructions","Lancer le programme","Corriger les erreurs"]],["Ouvrir un site web",["Tu tapes l’adresse du site","Le DNS donne l’adresse IP du serveur","Le serveur envoie la page","Ton navigateur affiche la page"]],["Le voyage d’un e-mail",["Tu envoies le message","Le serveur d’envoi le transmet","Le serveur du destinataire le stocke","Le destinataire le lit"]],["Se protéger d’un virus",["Ne pas ouvrir la pièce jointe suspecte","Lancer l’antivirus","Mettre en quarantaine ou supprimer le fichier","Changer ses mots de passe si besoin"]]],t=H.sh(T),i=0;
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
function draw(){el.innerHTML="";el.append(H.$("div","m",fin?(fin=="="?"Égalité !":"Victoire de "+fin+" !"):"Joueur "+(pl+1)+" ("+S[pl]+") : choisis une case, réponds juste pour la gagner"));var g=H.$("div","");g.style.cssText="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:370px;margin:0 auto";
b.forEach(function(v,c){var x=H.$("button","mc",v||"?");x.style.fontSize="2em";x.style.setProperty("width","100%","important");x.style.margin="0";x.disabled=!!(v||fin);x.onclick=function(){ask(c)};g.append(x)});el.append(g);
if(fin){var r=H.$("button","","Rejouer");r.onclick=function(){b=b.map(function(){return""});pl=0;fin="";draw()};el.append(r)}}
function ask(c){var q=Q[qi++%Q.length];el.innerHTML="";el.append(H.$("div","m","Joueur "+(pl+1)+" ("+S[pl]+")"));el.append(H.$("h3","",H.big(q.q)));
H.sh(q.a.map(function(t,k){return[t,k]})).forEach(function(p){var x=H.$("button","o",p[0]);x.onclick=function(){var ok=p[1]==0;el.querySelectorAll(".o").forEach(function(y){y.disabled=true});x.classList.add(ok?"g":"r");
setTimeout(function(){if(ok){b[c]=S[pl];fin=win()}pl=1-pl;draw()},900)};el.append(x)})}
draw()});

/* ---- Pluie de périphériques (animé) ---- */
function rain(el,LVL){if(LVL==null){H.niv(el,"🌧️ Pluie de périphériques",["🟢 Facile","🟡 Moyen","🔴 Difficile"],function(l){rain(el,l)});return}var A=["Clavier","Souris","Écran","Imprimante","Webcam","Micro","Casque","Scanner","Manette"],B=["Windows","Chrome","Word","Scratch","Internet","Wi-Fi","Minecraft","Email"],sc=0,vie=3,over=0,T;
el.innerHTML="";el.append(H.$("div","m","Clique sur le MATÉRIEL (périphériques) avant qu’il touche le sol. Ne clique pas sur les logiciels !"));var hud=H.$("p","m",""),z=H.$("div","");
z.style.cssText="position:relative;height:380px;overflow:hidden;border:1px solid #0ff;border-radius:6px;background:linear-gradient(#050914,#0a2a6a);margin:8px auto;max-width:560px";el.append(hud,z);
function upd(){hud.textContent="Score : "+sc+"   "+"❤️".repeat(Math.max(vie,0))}upd();
function end(){over=1;clearInterval(T);z.innerHTML="";var d=H.$("h3","","Partie terminée ! Score : "+sc);d.style.marginTop="110px";var r=H.$("button","","Rejouer");r.onclick=function(){rain(el)};z.append(d,r)}
function spawn(){var hw=Math.random()<.6,L=hw?A:B,b=H.$("button","k",L[Math.floor(Math.random()*L.length)]);
b.style.cssText="position:absolute;width:auto;padding:10px 18px;font-size:1.3em;left:"+(3+Math.random()*68)+"%;top:0;animation:drop "+Math.max([3,2.4,1.9][LVL],[6,5,4][LVL]-sc*.1)+"s linear forwards";
b.onclick=function(){if(over)return;if(hw)sc++;else vie--;b.className="k "+(hw?"g":"r");b.onclick=null;setTimeout(function(){b.remove()},300);upd();if(vie<=0)end()};
b.addEventListener("animationend",function(ev){if(ev.animationName!="drop"||over)return;if(b.onclick&&hw){vie--;upd();if(vie<=0)end()}b.remove()});z.append(b)}
T=setInterval(function(){if(!z.isConnected){clearInterval(T);return}if(!over)spawn()},[1300,950,700][LVL])}
reg("🌧️ Pluie de périphériques",rain);

/* ---- Robot : programme-le ! (12 niveaux, boucles à partir du niveau 9) ---- */
reg("🤖 Robot : programme-le !",function(el){var LV=[{"g": ["S....", "###.#", "....B"]}, {"g": ["S.#..", ".##.B", "....."]}, {"g": ["S.#...", ".##.#.", "...#..", "##...B"]}, {"g": ["S..##.", "....##", ".#....", "#..#..", "#.##B#"]}, {"g": ["S#.###", "....#.", ".....#", ".##...", "....#.", "....B."]}, {"g": ["S...##.", "..#.#..", ".......", "..#.#.#", ".....B#"]}, {"g": ["S.#..#.", "...##..", ".#...##", "##....#", ".....#.", "......B"]}, {"g": ["S...#.#..", "....##..#", ".....#..#", "....####.", ".#.#..#.#", ".........", ".###...#.", "#.##..B.#"]}, {"g": ["S.......", ".######.", "##.####.", "####.##.", "#######B"], "loops": 1, "max": 8}, {"g": ["S.##.#.#", "#..#.###", ".#..###.", "#....###", "####..##", "#.#.#..B"], "loops": 1, "max": 8}, {"g": ["S..###.##", "##...###.", "###....#.", ".##.##...", "#####.##B"], "loops": 1, "max": 8}, {"g": ["S....", "#.##.", ".....", ".####", ".....", "####.", ".....", ".####", "B####"], "loops": 1, "max": 14}],done={},ARR={"⬆️":[0,-1],"⬇️":[0,1],"⬅️":[-1,0],"➡️":[1,0]};
function menu(){el.innerHTML="";el.append(H.$("div","m","Mène le robot 🤖 jusqu’à la batterie 🔋. "+LV.length+" niveaux : les 8 premiers avec des flèches, les 4 derniers avec des boucles 🔁 (le nombre de blocs est limité !)."));
var bar=H.$("div","");LV.forEach(function(L,k){var b=H.$("button","k",(done[k]?"✔ ":"")+(k+1));b.style.cssText="width:auto;min-width:56px;padding:12px 16px;font-size:1.2em"+(L.loops?";border-color:#fc0":"");if(done[k])b.classList.add("g");b.onclick=function(){play(k)};bar.append(b)});el.append(bar);
var nd=Object.keys(done).length;el.append(H.$("p","m",nd+" / "+LV.length+" niveaux réussis"+(nd==LV.length?" — 🏆 Bravo, tu es un(e) vrai(e) programmeur(se) !":"")))}
function play(lv){var L=LV[lv],M=L.g,R=M.length,C=M[0].length,max=L.max||20,prog=[],run=0,sx=0,sy=0,rx,ry,cells=[];
for(var y=0;y<R;y++)for(var x=0;x<C;x++)if(M[y][x]=="S"){sx=x;sy=y}
rx=sx;ry=sy;el.innerHTML="";
el.append(H.$("div","m","Niveau "+(lv+1)+" / "+LV.length+(L.loops?" — 🔁 avec boucles : maximum "+max+" blocs":" — flèches : maximum "+max+" blocs")));
var g=H.$("div","");g.style.cssText="display:grid;gap:4px;grid-template-columns:repeat("+C+",1fr);width:min(100%,"+C*66+"px);margin:8px auto";
for(var y=0;y<R;y++)for(var x=0;x<C;x++){var c=H.$("div","","");c.style.cssText="aspect-ratio:1;display:flex;align-items:center;justify-content:center;font-size:clamp(22px,7vw,40px);transition:background .3s;border-radius:6px;background:"+(M[y][x]=="#"?"#444":"#0a2a6a");cells.push(c);g.append(c)}
function put(){cells.forEach(function(c,k){var ch=M[Math.floor(k/C)][k%C];c.textContent=ch=="#"?"🧱":ch=="B"?"🔋":""});cells[ry*C+rx].textContent="🤖"}put();
var pv=H.$("div","m",""),msg=H.$("h3",""),bar=H.$("div",""),ctl=H.$("div",""),nav=H.$("div","");
function show(){pv.textContent="Programme ("+prog.length+" / "+max+") : "+(prog.length?prog.map(function(t){return t=="E"?"]":t.charAt(0)=="L"?"🔁"+t.slice(1)+"[":t}).join(" "):"(vide)")}show();
function add(t){if(run||prog.length>=max)return;prog.push(t);show()}
Object.keys(ARR).forEach(function(a){var b=H.$("button","k",a);b.style.cssText="width:78px;height:62px;font-size:1.8em";b.onclick=function(){add(a)};bar.append(b)});
if(L.loops){[2,3,4,5,6,7,8].forEach(function(n){var b=H.$("button","k","🔁 ×"+n);b.style.cssText="width:auto;height:52px;padding:0 14px;font-size:1.2em;border-color:#fc0";b.onclick=function(){add("L"+n)};ctl.append(b)});var fe=H.$("button","k","⏹ fin de boucle");fe.style.cssText="width:auto;height:52px;padding:0 14px;font-size:1.2em;border-color:#fc0";fe.onclick=function(){add("E")};ctl.append(fe)}
function flat(){var st=[[1,[]]],i,t,f,q;for(i=0;i<prog.length;i++){t=prog[i];if(t=="E"){if(st.length<2)return null;f=st.pop();for(q=0;q<f[0];q++)st[st.length-1][1]=st[st.length-1][1].concat(f[1])}else if(t.charAt(0)=="L")st.push([+t.slice(1),[]]);else st[st.length-1][1].push(t)}return st.length==1?st[0][1]:null}
var go=H.$("button","","▶ Lancer"),back=H.$("button","","⌫ Retirer le dernier"),cl=H.$("button","","↺ Tout effacer"),lst=H.$("button","","📋 Niveaux");
go.style.fontSize=back.style.fontSize=cl.style.fontSize=lst.style.fontSize="1.1em";
back.onclick=function(){if(run)return;prog.pop();show()};
cl.onclick=function(){if(run)return;prog=[];rx=sx;ry=sy;put();msg.textContent="";nav.innerHTML="";show()};
lst.onclick=function(){if(!run)menu()};
go.onclick=function(){if(run||!prog.length)return;var F=flat();if(!F){msg.textContent="⚠️ Une boucle 🔁 n’est pas fermée : ajoute ⏹ à la fin du bloc.";return}if(!F.length){msg.textContent="⚠️ Ta boucle est vide.";return}
run=1;rx=sx;ry=sy;put();msg.textContent="";nav.innerHTML="";var i=0;(function st(){
if(i>=F.length){run=0;if(M[ry][rx]=="B"){done[lv]=1;msg.textContent="⚡ Réussi ! Niveau "+(lv+1)+" terminé.";if(lv+1<LV.length){var nx=H.$("button","","▶ Niveau suivant");nx.style.fontSize="1.1em";nx.onclick=function(){play(lv+1)};nav.append(nx)}else msg.textContent+=" 🏆 Tous les niveaux sont réussis !"}else msg.textContent="Le robot n’est pas arrivé. Corrige ton programme et réessaie !";return}
var d=ARR[F[i++]],nx=rx+d[0],ny=ry+d[1];if(nx<0||ny<0||nx>=C||ny>=R||M[ny][nx]=="#"){run=0;msg.textContent="💥 Le robot a heurté un mur ! Efface et corrige.";return}rx=nx;ry=ny;put();setTimeout(st,380)})()};
el.append(g,bar);if(L.loops)el.append(ctl);el.append(pv,go,back,cl,lst,msg,nav)}
menu()});

/* ---- Snake binaire ---- */
reg("🐍 Snake binaire",function(el){var N=15,C=26,SP=130,sn,dir,nd,food,sc,T,over;
el.innerHTML="";var hud=H.$("div","m",""),cv=document.createElement("canvas");cv.width=cv.height=N*C;cv.style.cssText="border:2px solid #0ff;border-radius:6px;touch-action:none;max-width:100%";
function put(){do{food=[Math.floor(Math.random()*N),Math.floor(Math.random()*N)]}while(sn.some(function(s){return s[0]==food[0]&&s[1]==food[1]}))}
function init(){sn=[[7,7],[6,7],[5,7]];dir=nd=[1,0];sc=0;over=0;put();clearInterval(T);T=setInterval(tick,SP);draw()}
function tick(){if(!cv.isConnected){clearInterval(T);return}dir=nd;var h=[sn[0][0]+dir[0],sn[0][1]+dir[1]];
if(h[0]<0||h[1]<0||h[0]>=N||h[1]>=N||sn.some(function(s){return s[0]==h[0]&&s[1]==h[1]})){over=1;clearInterval(T);draw();return}
sn.unshift(h);if(h[0]==food[0]&&h[1]==food[1]){sc++;put()}else sn.pop();draw()}
function draw(){var x=cv.getContext("2d");x.fillStyle="#050914";x.fillRect(0,0,N*C,N*C);x.font="22px Arial";x.textAlign="center";x.textBaseline="middle";
sn.forEach(function(s,k){x.fillStyle=k?"#0c8":"#0ff";x.fillRect(s[0]*C+1,s[1]*C+1,C-2,C-2)});x.fillText("💾",food[0]*C+C/2,food[1]*C+C/2);
hud.innerHTML="Octets collectés : "+sc+" = <b>"+sc.toString(2)+"</b> en binaire"+(over?" — 💥 Perdu !":"")}
function turn(d){if(d[0]+dir[0]||d[1]+dir[1])nd=d}
var M={ArrowUp:[0,-1],w:[0,-1],z:[0,-1],ArrowDown:[0,1],s:[0,1],ArrowLeft:[-1,0],a:[-1,0],q:[-1,0],ArrowRight:[1,0],d:[1,0]};
function kf(e){if(!cv.isConnected){document.removeEventListener("keydown",kf);return}if(M[e.key]){e.preventDefault();turn(M[e.key])}}document.addEventListener("keydown",kf);
var pad=H.$("div","");[["⬅️",[-1,0]],["⬆️",[0,-1]],["⬇️",[0,1]],["➡️",[1,0]]].forEach(function(a){var b=H.$("button","k",a[0]);b.style.cssText="width:74px;height:58px;font-size:1.6em";b.onclick=function(){turn(a[1])};pad.append(b)});
var r=H.$("button","","Rejouer");r.onclick=init;var sp=H.$("div","");[["🐢 Lent",180],["🐍 Normal",130],["🐇 Rapide",85]].forEach(function(a){var b=H.$("button","",a[0]);b.onclick=function(){SP=a[1];init()};sp.append(b)});el.append(H.$("div","m","Mange les 💾 : chaque octet grandit ton serpent. Flèches ou ZQSD. Choisis la vitesse :"),hud,cv,pad,r,sp);init()});

/* ---- Chasse aux virus ---- */
reg("🦠 Chasse aux virus",function(el){var sc=0,vie=3,tps=30,T1,T2,cur=-1,v=0,over=0,LVL=1;el.innerHTML="";
var hud=H.$("div","m",""),g=H.$("div","");g.style.cssText="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;max-width:410px;margin:10px auto";var hs=[];
function upd(){hud.textContent="Score : "+sc+"   ❤️ "+vie+"   ⏱ "+tps+" s"}
for(var k=0;k<9;k++)(function(k){var b=H.$("button","mc","");b.style.cssText="width:100%!important;height:112px!important;margin:0;font-size:3.9em;line-height:1;padding:0;background:#0a2a6a;border-radius:50% 50% 14px 14px";
b.onclick=function(){if(over||cur!=k||!b.textContent)return;if(v){sc++;b.textContent="💥"}else{vie--;b.textContent="😱"}cur=-1;upd();if(vie<=0)end()};hs.push(b);g.append(b)})(k);
function clr(){hs.forEach(function(b){b.textContent=""})}
function end(){over=1;clearInterval(T1);clearInterval(T2);clr();hud.textContent="Terminé ! Score : "+sc+" virus détruits";var r=H.$("button","","Rejouer");r.onclick=function(){choisir()};el.append(r)}
function rejouer(){el.innerHTML="";sc=0;vie=3;tps=30;over=0;cur=-1;hs.forEach(function(b){b.textContent=""});el.append(H.$("div","m","Clique sur les virus 🦠 ! Protège tes dossiers 📁 : ne clique pas dessus."),hud,g);upd();
T1=setInterval(function(){if(!g.isConnected){clearInterval(T1);clearInterval(T2);return}if(over)return;clr();cur=Math.floor(Math.random()*9);v=Math.random()<.7;hs[cur].textContent=v?"🦠":"📁";var c=cur;setTimeout(function(){if(cur==c&&!over){if(v){vie--;upd();if(vie<=0)end()}hs[c].textContent="";cur=-1}},Math.max(500,[1300,900,650][LVL]-sc*15))},[1100,850,650][LVL]);
T2=setInterval(function(){if(over)return;tps--;upd();if(tps<=0)end()},1000)}
function choisir(){el.innerHTML="";el.append(H.$("h3","","🦠 Chasse aux virus"),H.$("p","m","Choisis ton niveau"));[["🟢 Facile",0],["🟡 Moyen",1],["🔴 Difficile",2]].forEach(function(a){var b=H.$("button","",a[0]);b.onclick=function(){LVL=a[1];rejouer()};el.append(b)})}
choisir()});

/* ---- Devine qui je suis (indices) ---- */
reg("🕵️ Devine qui je suis",function(el){var D=[["Un processeur",["Je suis le cerveau de l’ordinateur.","Je fais des milliards de calculs par seconde.","Je suis posé sur la carte mère, sous un ventilateur."],["Un processeur","Une souris","Un écran","Une imprimante"]],["Le Wi-Fi",["Je suis invisible.","Je relie ton téléphone à Internet sans câble.","Ta box m’envoie dans toute la maison."],["Le Wi-Fi","Un virus","Un écran","Une clé USB"]],["Un navigateur",["On m’ouvre pour visiter des sites.","Chrome, Firefox et Safari sont mes noms.","J’affiche des pages web."],["Un navigateur","Un clavier","Un antivirus","Une imprimante"]],["Un mot de passe",["Je dois rester secret.","Plus je suis long, plus je suis solide.","Je te permet d’ouvrir un compte."],["Un mot de passe","Un dossier","Un écran","Un câble"]],["Un virus",["Je me cache dans un fichier.","Je peux abîmer un ordinateur.","Un antivirus me chasse."],["Un virus","Une webcam","Un clavier","Un site web"]],["Une clé USB", ["Je suis petite et je tiens dans une poche.", "Je transporte des fichiers d’un ordinateur à un autre.", "On me branche sur un port USB."], ["Une clé USB", "Une souris", "Un écran", "Un câble réseau"]],["La RAM", ["Je suis la mémoire de travail.", "Quand on éteint l’ordinateur, je m’efface.", "Plus j’en ai, plus l’ordinateur gère de choses en même temps."], ["La RAM", "Le disque dur", "Le clavier", "Le Wi-Fi"]],["Un algorithme", ["Je suis une suite d’instructions.", "Une recette de cuisine me ressemble.", "Un robot me suit pour résoudre un problème."], ["Un algorithme", "Un virus", "Un écran", "Un fichier"]],["Un pixel", ["Je suis un tout petit point.", "Des millions de mes semblables forment une photo.", "Je change de couleur sur un écran."], ["Un pixel", "Un clavier", "Un câble", "Un mot de passe"]],["Un octet", ["Je suis une unité de mémoire.", "Je contiens 8 bits.", "On me compte en Ko, Mo ou Go."], ["Un octet", "Un pixel", "Un virus", "Une souris"]],["Une box Internet", ["Je distribue Internet dans la maison.", "J’ai souvent des lumières qui clignotent.", "Je diffuse le Wi-Fi."], ["Une box Internet", "Une imprimante", "Un scanner", "Une webcam"]],["Un pare-feu", ["Je surveille ce qui entre et sort du réseau.", "Je bloque les connexions dangereuses.", "Mon nom évoque un mur contre le feu."], ["Un pare-feu", "Un écran", "Un jeu vidéo", "Une souris"]],["Le cloud", ["Mes données sont stockées sur des serveurs.", "On m’utilise par Internet.", "Google Drive ou iCloud me ressemblent."], ["Le cloud", "Une clé USB", "Un clavier", "Un câble"]]],o=H.sh(D),i=0,sc=0;
(function n(){el.innerHTML="";if(i>=o.length){el.append(H.$("h3","","Score : "+sc+" / "+o.length*3));var r=H.$("button","","Rejouer");r.onclick=function(){i=sc=0;o=H.sh(D);n()};el.append(r);return}
var d=o[i],k=1;el.append(H.$("div","m","Qui suis-je ? — "+(i+1)+" / "+o.length+" — moins d’indices = plus de points (3, 2 ou 1)"));var hs=H.$("div","");el.append(hs);
function hints(){hs.innerHTML="";for(var q=0;q<k;q++)hs.append(H.$("h3","","💡 "+d[1][q]))}hints();
H.sh(d[2]).forEach(function(t){var b=H.$("button","o",t);b.onclick=function(){if(t==d[0]){sc+=4-k;b.classList.add("g");el.querySelectorAll(".o").forEach(function(x){x.disabled=true});setTimeout(function(){i++;n()},1000)}else{b.classList.add("r");b.disabled=true;if(k<3){k++;hints()}else{el.querySelectorAll(".o").forEach(function(x){x.disabled=true;if(x.textContent==d[0])x.classList.add("g")});setTimeout(function(){i++;n()},1500)}}};el.append(b)})})()});

/* ---- Trouve le bug ---- */
reg("🐛 Trouve le bug",function(el){var S=[[["for i in range(3):","    print('Salut'","print('Fin')"],1,"Il manque la parenthèse fermante )."],[["age = 15","if age >= 18","    print('Adulte')"],1,"Il manque les deux-points « : » après la condition."],[["nom = 'Léa'","print(Nom)"],1,"« Nom » avec une majuscule n’est pas « nom » : l’ordinateur fait la différence."],[["x = 5","y = x + '2'","print(y)"],1,"On ne peut pas additionner un nombre et du texte."],[["while True:","    print('Bonjour')"],0,"Cette boucle ne s’arrête jamais : c’est une boucle infinie."],[["for i in range(5)","    print(i)"],0,"Il manque les deux-points « : » à la fin de la ligne du for."],[["nombre = input('Un nombre ?')","print(nombre + 1)"],1,"input() renvoie du texte : il faut le convertir avec int() avant d’ajouter 1."],[["x = 10","if x = 10:","    print('Dix')"],1,"Pour comparer, on écrit « == » et non « = »."],[["print('Bonjour')","print('Au revoir)"],1,"Il manque l’apostrophe fermante : le texte n’est pas fermé."],[["liste = [1, 2, 3]","print(liste[3])"],1,"Une liste de 3 éléments va de 0 à 2 : l’indice 3 n’existe pas."],[["def dire():","print('Salut')","dire()"],1,"Après le « : » d’une fonction, la ligne suivante doit être décalée (indentée)."],[["total = 0","for i in range(3):","total = total + i","print(total)"],2,"La ligne dans la boucle doit être indentée (décalée)."],[["prenom = 'Léa'","print('Bonjour ' prenom)"],1,"Il manque le « + » (ou une virgule) pour assembler le texte et la variable."]],o=H.sh(S),i=0,sc=0;
(function n(){el.innerHTML="";if(i>=o.length){el.append(H.$("h3","","Bugs trouvés : "+sc+" / "+o.length));var r=H.$("button","","Rejouer");r.onclick=function(){i=sc=0;o=H.sh(S);n()};el.append(r);return}
var s=o[i];el.append(H.$("div","m","Clique sur la ligne qui contient le bug — "+(i+1)+" / "+o.length));var f=H.$("p","m","");
s[0].forEach(function(l,k){var b=H.$("button","o",l.replace(/ /g,"&nbsp;"));b.style.cssText+=";font-family:monospace;text-align:left";b.onclick=function(){var ok=k==s[1];if(ok)sc++;el.querySelectorAll(".o").forEach(function(x){x.disabled=true});b.classList.add(ok?"g":"r");f.textContent=(ok?"✔ ":"✘ La ligne fautive était la n°"+(s[1]+1)+". ")+s[2];var nx=H.$("button","","Suivant");nx.onclick=function(){i++;n()};el.append(nx)};el.append(b)});el.append(f)})()});

/* ---- Buzzer à 2 joueurs ---- */
reg("🔔 Buzzer (2 joueurs)",function(el){var Q=H.sh(EXT.concat(RAC,APP)).slice(0,10).map(parse),i=0,sc=[0,0],lock=0;
(function n(){el.innerHTML="";if(i>=Q.length){H.kd(null);el.append(H.$("h3","",sc[0]==sc[1]?"Égalité "+sc[0]+" – "+sc[1]:"🏆 Joueur "+(sc[0]>sc[1]?1:2)+" gagne ! "+sc[0]+" – "+sc[1]));var r=H.$("button","","Rejouer");r.onclick=function(){i=0;sc=[0,0];Q=H.sh(EXT.concat(RAC,APP)).slice(0,10).map(parse);n()};el.append(r);return}
var q=Q[i];lock=0;el.append(H.$("div","m","Question "+(i+1)+" / "+Q.length+" — J1 : "+sc[0]+"  |  J2 : "+sc[1]));el.append(H.$("h3","",H.big(q.q)));var zone=H.$("div","");el.append(zone);
var bz=H.$("div","");["J1 (touche A)","J2 (touche L)"].forEach(function(t,p){var b=H.$("button","",t);b.style.cssText="font-size:1.3em;padding:18px 24px;background:"+(p?"#c0392b":"#2980b9");b.onclick=function(){buzz(p)};bz.append(b)});zone.append(bz);
function buzz(p){if(lock)return;lock=1;zone.innerHTML="";zone.append(H.$("h3","","🔔 Joueur "+(p+1)+" répond !"));
H.sh(q.a.map(function(t,k){return[t,k]})).forEach(function(a){var b=H.$("button","o",a[0]);b.onclick=function(){var ok=a[1]==0;zone.querySelectorAll(".o").forEach(function(x){x.disabled=true});b.classList.add(ok?"g":"r");sc[ok?p:1-p]++;setTimeout(function(){i++;n()},1100)};zone.append(b)})}
H.kd(function(k){k=k.toLowerCase();if(k=="a")buzz(0);if(k=="l")buzz(1)})})()});

/* ---- Pixel art binaire ---- */
reg("👾 Dessine en binaire",function(el){var P=[["Smiley",["00111100","01000010","10100101","10000001","10100101","10011001","01000010","00111100"]],["Cœur",["00000000","01100110","11111111","11111111","11111111","01111110","00111100","00011000"]],["Alien",["00100100","00011000","00111100","01111110","11011011","11111111","10100101","01000010"]],["Maison", ["00011000", "00111100", "01111110", "11111111", "11111111", "11100111", "11100111", "11111111"]],["Fusée", ["00011000", "00111100", "00111100", "00111100", "00111100", "01111110", "11011011", "10011001"]],["Arbre", ["00011000", "00111100", "01111110", "00111100", "01111110", "11111111", "00011000", "00011000"]],["Étoile", ["00011000", "00011000", "11111111", "01111110", "00111100", "00111100", "01100110", "11000011"]],["Robot", ["00111100", "01111110", "01011010", "01111110", "00111100", "11111111", "10111101", "00100100"]]],i=0;
(function n(){el.innerHTML="";if(i>=P.length){el.append(H.$("h3","","🎉 Tu sais dessiner avec des 0 et des 1 !"));var r=H.$("button","","Rejouer");r.onclick=function(){i=0;n()};el.append(r);return}
var T=P[i][1],g=[];for(var y=0;y<8;y++){g.push([0,0,0,0,0,0,0,0])}
el.append(H.$("div","m","Image "+(i+1)+" / "+P.length+" — Chaque 1 = case allumée, chaque 0 = case éteinte. Reproduis le code !"));
var w=H.$("div","");w.style.cssText="display:flex;gap:24px;justify-content:center;flex-wrap:wrap;align-items:flex-start";
var tg=H.$("pre","m",T.join("\n"));tg.style.cssText="font-size:1.3em;margin:0;color:#fc0";var gr=H.$("div",""),cur=H.$("pre","m","");cur.style.cssText="font-size:1.1em;margin:0";
gr.style.cssText="display:grid;grid-template-columns:repeat(8,40px);gap:3px";var cs=[],msg=H.$("h3","","");
function ref(){var rows=g.map(function(r){return r.join("")});cur.textContent="Ton code :\n"+rows.join("\n");if(rows.join()==T.join()){msg.textContent="✔ C’est un "+P[i][0].toLowerCase()+" !";setTimeout(function(){i++;n()},1300)}}
for(y=0;y<8;y++)for(var x=0;x<8;x++)(function(x,y){var c=H.$("button","","");c.style.cssText="width:40px;height:40px;padding:0;margin:0;background:#0a2a6a;border-radius:3px";c.onclick=function(){g[y][x]^=1;c.style.background=g[y][x]?"#0ff":"#0a2a6a";ref()};cs.push(c);gr.append(c)})(x,y);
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
function draw(){el.innerHTML="";el.append(H.$("div","m","Objet mystère n°"+(i+1)+" — échanges : "+mv));var g=H.$("div","");g.style.cssText="display:grid;gap:0;margin:10px auto;width:"+S+"px;grid-template-columns:repeat("+n+",1fr)";
ord.forEach(function(v,p){var t=H.$("div","");t.dataset.k=v;t.style.cssText="height:"+S/n+"px;cursor:pointer;background:url('"+src+"') "+(-(v%n)*S/n)+"px "+(-Math.floor(v/n)*S/n)+"px/"+S+"px "+S+"px;outline:2px solid "+(p==sel?"#fc0":v==p?"#4f9":"#0a2a6a")+";outline-offset:-2px";
t.onclick=function(){if(sel<0){sel=p;draw();return}var a=ord[sel];ord[sel]=ord[p];ord[p]=a;sel=-1;mv++;if(ord.every(function(x,q){return x==q}))win();else draw()};g.append(t)});el.append(g);var b=H.$("button","","⬅ Retour aux objets");b.onclick=menu;el.append(b)}
function win(){done[o[0]]=1;el.innerHTML="";var im=H.$("img");im.src=src;im.style.cssText="width:"+S+"px;max-width:100%;border-radius:8px;border:2px solid #4f9";
el.append(H.$("h3","","🎉 "+o[1]+" — "+o[2]),im,H.$("p","m",o[6]),H.$("p","s",real?"Photo : Wikimedia Commons, fichier <a target='_blank' href='https://commons.wikimedia.org/wiki/File:"+o[5]+"'>"+o[5].replace(/_/g," ")+"</a> (auteur et licence sur la page du fichier).":"Image provisoire : ajoute la photo images/histoire/"+o[0]+".jpg pour la remplacer."));
var b=H.$("button","","Retour aux objets");b.onclick=menu;el.append(b)}
draw()}
menu()});
/* ---- Cherche et trouve (inspiré de « Où est le père Noël ? ») ---- */
reg("🔍 Cherche et trouve",function(el){
if(!document.getElementById("ct-style")){var sy=document.createElement("style");sy.id="ct-style";sy.textContent="@keyframes ctpulse{0%,100%{box-shadow:0 0 0 0 #ff0}50%{box-shadow:0 0 0 14px rgba(255,255,0,0)}}.cth{animation:ctpulse .6s 3;border-radius:50%;background:rgba(255,255,0,.35)}@keyframes ctshake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}.ctm{animation:ctshake .3s}";document.head.appendChild(sy)}
var NIV=[
{n:"La salle info",t:["🖱️","⌨️","🖥️","🖨️","💾"],d:["🍎","🎈","⚽","🚗","🐶","🌳","🎸","📚","✏️","🧸","🍕","🎁","🎲","🚲","🥕","🍄","🦋","🐢","⭐","🔔","🪑","🧦","🕶️","🍩","🌸","🎺","🪁","🐱","🍌","🧩"],c:34,s:9,par:40},
{n:"Le bureau du pirate (cybersécurité)",t:["🔑","🔒","🛡️","🦠","🎣","📧"],d:["🗝️","🔓","🐛","🪲","🪝","📨","💌","🎯","🍎","🎈","⚽","🚗","🐶","🌳","📚","✏️","🧸","🍕","🎁","🎲","🥕","🍄","🦋","⭐","🔔","🧦","🕶️","🍩","🌸"],c:42,s:8,par:60},
{n:"L’atelier de réparation",t:["🔧","🔌","🔋","💿","📷","🎧","📱"],d:["🪛","🔩","🪫","📀","📸","🎤","📲","📞","🔦","🧲","⚙️","🪚","🔨","🍎","🎈","⚽","🚗","🐶","🌳","📚","🧸","🍕","🎁","🎲","🥕","🦋","⭐","🔔"],c:48,s:7,par:70},
{n:"La salle des serveurs (réseau)",t:["📡","🌐","📶","☁️","🗄️","💽","🔗","🧱"],d:["☀️","⛅","🌍","📻","📺","🗃️","🧲","🌧️","🗺️","⚡","🪢","⛓️","🧊","🏗️","🍎","🎈","⚽","🚗","🐶","🌳","📚","🧸","🍕","🎁","🥕","🦋","⭐","🔔"],c:56,s:6,par:80},
{n:"Le grand défi",t:["🖱️","⌨️","💾","🔑","🦠","🔌","📡","🛡️","🎣","🤖"],d:["🐭","🎹","💿","🗝️","🐛","🔋","📻","🛟","🪝","👾","🍎","🎈","⚽","🚗","🐶","🌳","📚","🧸","🍕","🎁","🥕","🦋","⭐","🔔","🔦","📞","🧲","⚙️","🔓","📨"],c:70,s:5.2,par:100}];
var best={};
function fmt(t){return Math.floor(t/60)+":"+("0"+(t%60)).slice(-2)}
function menu(){el.innerHTML="";el.append(H.$("div","m","Trouve tous les objets informatiques cachés dans le dessin, le plus vite possible, sans te tromper ! 5 niveaux : les objets deviennent de plus en plus petits."));
var bar=H.$("div","");NIV.forEach(function(L,k){var b=H.$("button","k",(best[k]?"✔ ":"")+(k+1)+" · "+L.n+(best[k]?" "+best[k]:""));b.style.cssText="width:auto;max-width:96%;padding:12px 16px;margin:4px;font-size:1.05em";if(best[k])b.classList.add("g");b.onclick=function(){play(k)};bar.append(b)});el.append(bar)}
function play(lv){var L=NIV[lv],T=L.t.slice(),found={},err=0,hints=3,t0=Date.now(),sec=0,over=0,tm;
el.innerHTML="";el.append(H.$("div","m","Niveau "+(lv+1)+" / "+NIV.length+" — "+L.n));
var lst=H.$("div","");lst.style.cssText="font-size:2.2em;margin:6px 0;line-height:1.3";el.append(lst);
var hud=H.$("div","m","");el.append(hud);
var sc=H.$("div","");sc.style.cssText="position:relative;width:min(100%,760px);aspect-ratio:16/10;margin:8px auto;container-type:inline-size;border:2px solid #0cf;border-radius:12px;overflow:hidden;background:linear-gradient(135deg,#0a2a6a,#06143a);touch-action:manipulation";el.append(sc);
var tg={},items=[];
var ds=L.d.filter(function(x){return T.indexOf(x)<0});
var pos=[];
function far(x,y){return pos.every(function(p){var dx=(p[0]-x)*1.6,dy=p[1]-y;return Math.sqrt(dx*dx+dy*dy)>L.s*1.3})}
T.forEach(function(e){var x,y,n=0;do{x=4+Math.random()*(92-L.s*0.7);y=5+Math.random()*(84-L.s);n++}while(!far(x,y)&&n<300);pos.push([x,y]);items.push({e:e,x:x,y:y,t:1})});
for(var i=0;i<L.c;i++)items.push({e:ds[i%ds.length],x:2+Math.random()*(94-L.s*0.7),y:3+Math.random()*(86-L.s),t:0});
sh2(items).forEach(function(o){var d=H.$("div","",o.e);d.style.cssText="position:absolute;left:"+o.x+"%;top:"+o.y+"%;font-size:"+L.s+"cqw;line-height:1;cursor:pointer;user-select:none;transform:rotate("+(Math.random()*40-20)+"deg);z-index:"+(o.t?2:1);if(o.t)tg[o.e]=d;d.onclick=function(ev){ev.stopPropagation();if(over)return;if(o.t){if(found[o.e])return;found[o.e]=1;d.style.opacity=".35";d.style.filter="drop-shadow(0 0 10px #4f9)";d.textContent=o.e+"✅";draw();if(Object.keys(found).length==T.length)fin()}else{err++;d.classList.remove("ctm");void d.offsetWidth;d.classList.add("ctm");draw()}};sc.append(d)});
function sh2(a){return H.sh(a)}
sc.onclick=function(){if(over)return;err++;sc.classList.remove("ctm");void sc.offsetWidth;sc.classList.add("ctm");draw()};
function draw(){lst.innerHTML=T.map(function(e){return found[e]?"<span style='opacity:.35'>"+e+"✅</span>":e}).join(" ");hud.innerHTML="⏱ "+fmt(sec)+" · trouvés : "+Object.keys(found).length+" / "+T.length+" · ❌ erreurs : "+err}
draw();tm=setInterval(function(){if(!el.contains(sc)){clearInterval(tm);return}sec=Math.round((Date.now()-t0)/1000);draw()},1000);
var hb=H.$("button","","💡 Indice (3)");hb.onclick=function(){if(over||hints<1)return;var r=T.filter(function(e){return!found[e]});if(!r.length)return;hints--;hb.textContent="💡 Indice ("+hints+")";var d=tg[r[0]];d.classList.add("cth");setTimeout(function(){d.classList.remove("cth")},1900);t0-=5000;sec+=5;draw()};
var lb=H.$("button","","📋 Niveaux");lb.onclick=function(){clearInterval(tm);over=1;menu()};
el.append(hb,lb,H.$("div","s","L’indice coûte 5 secondes."));
function fin(){over=1;clearInterval(tm);sec=Math.round((Date.now()-t0)/1000);var s=sec+err*3<=L.par*0.6?3:sec+err*3<=L.par?2:1,st="";for(var i=0;i<3;i++)st+=i<s?"⭐":"☆";if(!best[lv]||best[lv].length<st.replace(/☆/g,"").length)best[lv]=st;
var r=H.$("div","");r.style.cssText="margin:10px";r.append(H.$("h3","","🎉 Bravo ! "+st),H.$("p","m","Temps : "+fmt(sec)+" · erreurs : "+err+" (chaque erreur ajoute 3 s au calcul des étoiles)"));
var b1=H.$("button","","🔁 Rejouer (nouvelle scène)");b1.onclick=function(){play(lv)};r.append(b1);
if(lv+1<NIV.length){var b2=H.$("button","","▶ Niveau suivant");b2.onclick=function(){play(lv+1)};r.append(b2)}
var b3=H.$("button","","📋 Niveaux");b3.onclick=menu;r.append(b3);el.append(r)}}
menu()});

/* ---- Atelier de calcul informatique (inspiré de jeuxmaths.fr et jaicompris.com) ---- */
reg("🧮 Atelier de calcul info",function(el){
var ri=function(a,b){return a+Math.floor(Math.random()*(b-a+1))},pick=function(a){return a[ri(0,a.length-1)]};
function nb(s){return parseFloat(String(s).replace(/\s/g,"").replace(",","."))}
function fm(n){return String(Math.round(n*1e6)/1e6).replace(".",",")}
function zb(s){s=String(s).replace(/\s/g,"");return s.replace(/^0+(?=.)/,"")}
function zh(s){s=String(s).replace(/\s/g,"").toUpperCase().replace(/^0X|^#/,"");return s.replace(/^0+(?=.)/,"")}
function bin(n,L){var s=n.toString(2);while(s.length<(L||0))s="0"+s;return s}
var PW=[1,2,4,8,16,32,64,128];
var EX=[
{n:"Du binaire au décimal",d:"Convertis un nombre binaire en nombre décimal.",k:"num",g:function(lv){var L=[4,6,8][lv],n=ri(1,Math.pow(2,L)-1),b=bin(n,L),pw=[],tm=[];for(var i=0;i<L;i++){var p=Math.pow(2,L-1-i);pw.push(p);if(b.charAt(i)=="1")tm.push(p)}
return{q:"Convertis le nombre binaire <b>"+b+"</b> en décimal.",a:String(n),ex:"Écris les puissances de 2 au-dessus de chaque chiffre :<br><code>"+pw.join(" · ")+"</code><br>Chiffres du nombre : <code>"+b.split("").join(" · ")+"</code><br>On additionne les puissances qui sont sous un 1 : "+tm.join(" + ")+" = <b>"+n+"</b>."}}},
{n:"Du décimal au binaire",d:"Convertis un nombre décimal en nombre binaire.",k:"bin",g:function(lv){var L=[4,6,8][lv],n=ri(1,Math.pow(2,L)-1),r=n,b="",st=[];for(var i=L-1;i>=0;i--){var p=Math.pow(2,i);if(r>=p){st.push(p+" ≤ "+r+" → <b>1</b> (il reste "+(r-p)+")");r-=p;b+="1"}else{st.push(p+" > "+r+" → <b>0</b>");b+="0"}}
return{q:"Convertis <b>"+n+"</b> en binaire.",a:b.replace(/^0+(?=.)/,""),ex:"On teste les puissances de 2, de la plus grande à la plus petite :<br>"+st.join("<br>")+"<br>Résultat : <b>"+b+"</b> (les 0 à gauche sont facultatifs)."}}},
{n:"Additionner en binaire",d:"Additionne deux nombres binaires.",k:"bin",g:function(lv){var L=[3,4,5][lv],a=ri(1,Math.pow(2,L)-1),b=ri(1,Math.pow(2,L)-1),s=a+b;return{q:"Additionne en binaire : <b>"+bin(a,L)+" + "+bin(b,L)+"</b>",a:bin(s),ex:"Méthode sûre : passe par le décimal.<br>"+bin(a,L)+" = "+a+" et "+bin(b,L)+" = "+b+"<br>"+a+" + "+b+" = "+s+" et "+s+" en binaire = <b>"+bin(s)+"</b>.<br>Rappel : 1 + 1 = 10 en binaire (on écrit 0 et on retient 1)."}}},
{n:"L’hexadécimal",d:"Passe de l’hexadécimal (0–9, A–F) au décimal et inversement.",k:"mix",g:function(lv){
if(lv==0){var n=ri(10,15),h="ABCDEF".charAt(n-10);if(Math.random()<.5)return{q:"Convertis l’hexadécimal <b>"+h+"</b> en décimal.",a:String(n),kd:"num",ex:"En hexadécimal : A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.<br>Donc "+h+" → <b>"+n+"</b>."};return{q:"Écris <b>"+n+"</b> en hexadécimal (un seul caractère).",a:h,kd:"hex",ex:"En hexadécimal : 10 = A, 11 = B, 12 = C, 13 = D, 14 = E, 15 = F.<br>Donc "+n+" → <b>"+h+"</b>."}}
if(lv==1){var n=ri(17,255),h=n.toString(16).toUpperCase(),c1=h.charAt(0),c2=h.charAt(1),v1=parseInt(c1,16),v2=parseInt(c2,16);return{q:"Convertis l’hexadécimal <b>"+h+"</b> en décimal.",a:String(n),kd:"num",ex:"Chaque chiffre hexadécimal vaut : A=10, B=11, C=12, D=13, E=14, F=15.<br>"+h+" = "+c1+"×16 + "+c2+" = "+v1+"×16 + "+v2+" = "+v1*16+" + "+v2+" = <b>"+n+"</b>."}}
var n=ri(32,255),h=n.toString(16).toUpperCase(),q1=Math.floor(n/16),r1=n%16;return{q:"Convertis <b>"+n+"</b> en hexadécimal (2 caractères).",a:h,kd:"hex",ex:"Divise par 16 : "+n+" = "+q1+" × 16 + "+r1+".<br>"+q1+" s’écrit "+q1.toString(16).toUpperCase()+" et "+r1+" s’écrit "+r1.toString(16).toUpperCase()+".<br>Résultat : <b>"+h+"</b>."}}},
{n:"Les unités de stockage",d:"Octets, Ko, Mo, Go (ici 1 Ko = 1 000 octets, 1 Mo = 1 000 Ko, 1 Go = 1 000 Mo).",k:"num",g:function(lv){
if(lv==0){var t=pick([["Go","Mo"],["Mo","Ko"],["Ko","octets"]]),n=ri(2,9);return{q:"Convertis : <b>"+n+" "+t[0]+"</b> = ? "+t[1],a:String(n*1000),ex:"1 "+t[0]+" = 1 000 "+t[1]+".<br>Donc "+n+" × 1 000 = <b>"+n*1000+"</b>."}}
if(lv==1){var t=pick([["Mo","Go"],["Ko","Mo"],["octets","Ko"]]),n=pick([500,1500,2500,3500,4200,7500,250]);return{q:"Convertis : <b>"+fm(n)+" "+t[0]+"</b> = ? "+t[1],a:fm(n/1000),dec:1,ex:"Pour passer à l’unité supérieure, on divise par 1 000.<br>"+fm(n)+" ÷ 1 000 = <b>"+fm(n/1000)+"</b>."}}
var a=ri(1,4),b=pick([200,300,500,800]),c=pick([0.5,1.5,2.5]),tot=a*1000+b+c*1000;return{q:"Un dossier contient 3 fichiers : <b>"+a+" Mo</b>, <b>"+b+" Ko</b> et <b>"+fm(c)+" Mo</b>. Quelle est sa taille totale en <b>Ko</b> ?",a:fm(tot),dec:1,ex:"Convertis tout en Ko :<br>"+a+" Mo = "+a*1000+" Ko ; "+fm(c)+" Mo = "+c*1000+" Ko ; "+b+" Ko.<br>Total : "+a*1000+" + "+b+" + "+c*1000+" = <b>"+fm(tot)+" Ko</b>."}}},
{n:"La taille d’une image",d:"Calcule la place prise par une image selon les pixels et les couleurs.",k:"num",g:function(lv){var w=pick([8,10,16,20,32]),h=pick([8,10,12,16,20]),p=w*h;
if(lv==0)return{q:"Une image noir et blanc de <b>"+w+" × "+h+"</b> pixels utilise 1 bit par pixel. Combien de <b>bits</b> au total ?",a:String(p),ex:"Nombre de pixels : "+w+" × "+h+" = "+p+".<br>1 bit par pixel → "+p+" × 1 = <b>"+p+" bits</b>."};
if(lv==1)return{q:"Une image en niveaux de gris de <b>"+w+" × "+h+"</b> pixels utilise 8 bits (= 1 octet) par pixel. Combien d’<b>octets</b> au total ?",a:String(p),ex:"Nombre de pixels : "+w+" × "+h+" = "+p+".<br>1 octet par pixel → <b>"+p+" octets</b>."};
return{q:"Une image en couleur de <b>"+w+" × "+h+"</b> pixels utilise 24 bits (= 3 octets) par pixel. Combien d’<b>octets</b> au total ?",a:String(p*3),ex:"Nombre de pixels : "+w+" × "+h+" = "+p+".<br>3 octets par pixel → "+p+" × 3 = <b>"+p*3+" octets</b>."}}},
{n:"Combien de valeurs avec n bits ?",d:"Puissances de 2 : le nombre de combinaisons possibles.",k:"num",g:function(lv){
if(lv<2){var n=lv==0?ri(1,6):ri(5,10),l=[];for(var i=1;i<=n;i++)l.push(i+" bit"+(i>1?"s":"")+" → "+Math.pow(2,i));return{q:"Combien de valeurs différentes peut-on coder avec <b>"+n+" bit"+(n>1?"s":"")+"</b> ?",a:String(Math.pow(2,n)),ex:"Chaque bit supplémentaire double le nombre de possibilités :<br>"+l.join("<br>")+"<br>Donc 2<sup>"+n+"</sup> = <b>"+Math.pow(2,n)+"</b>."}}
var N=pick([3,5,10,20,60,100,200,300]),k=0;while(Math.pow(2,k)<N)k++;var l=[];for(var i=1;i<=k;i++)l.push("2<sup>"+i+"</sup> = "+Math.pow(2,i));return{q:"Combien de <b>bits</b> faut-il au minimum pour coder <b>"+N+"</b> valeurs différentes ?",a:String(k),ex:"On cherche le plus petit k tel que 2<sup>k</sup> ≥ "+N+" :<br>"+l.join(" ; ")+"<br>Donc <b>"+k+"</b> bits."}}},
{n:"Le temps de téléchargement",d:"Temps = taille en Mbit ÷ débit (1 octet = 8 bits).",k:"num",g:function(lv){var D=[[8,16,40,80],[20,50,100],[50,100,200]][lv],d,s,t,u=0,G=[0.5,1,1.5,2,2.5,3],n=0;
do{d=pick(D);if(lv==2){var g=pick(G);s=g*1000}else s=lv==0?ri(2,200):ri(10,500);t=s*8/d;n++}while(((s*8)%d!=0||t<2||t>(lv==0?30:lv==1?120:400))&&n<500);
var ss=lv==2?fm(s/1000)+" Go":s+" Mo";
return{q:"Un fichier de <b>"+ss+"</b> est téléchargé avec un débit de <b>"+d+" Mbit/s</b>. Combien de <b>secondes</b> faut-il ?",a:String(t),ex:(lv==2?"1 Go = 1 000 Mo, donc "+ss+" = "+s+" Mo.<br>":"")+"1 octet = 8 bits, donc "+s+" Mo = "+s+" × 8 = "+s*8+" Mbit.<br>Temps = "+s*8+" ÷ "+d+" = <b>"+t+" s</b>."}}}
];
var prog={},LB=["🟢 Facile","🟡 Moyen","🔴 Difficile"];
function ok(q,s){s=String(s).trim();if(!s)return false;var k=q.kd||q.k;if(k=="num")return Math.abs(nb(s)-nb(q.a))<1e-6;if(k=="bin")return zb(s)==zb(q.a);if(k=="hex")return zh(s)==zh(q.a);return false}
function maitrise(i){return[0,1,2].some(function(l){var r=prog[i+"-"+l];return r&&r.s/r.n>=.85})}
function menu(){el.innerHTML="";el.append(H.$("h3","","🧮 Atelier de calcul informatique"));
var m=EX.filter(function(e,i){return maitrise(i)}).length;
el.append(H.$("p","m","Séries de 8 questions (parfois moins aux niveaux faciles) tirées au hasard, avec la méthode expliquée après chaque réponse. Un exercice est maîtrisé à partir de 85 % de bonnes réponses."));
var pb=H.$("div","");pb.style.cssText="width:min(100%,420px);height:14px;background:#0a2a6a;border:1px solid #0cf;border-radius:8px;margin:6px auto;overflow:hidden";var fl=H.$("div","");fl.style.cssText="height:100%;background:#4f9;width:"+m/EX.length*100+"%";pb.append(fl);el.append(pb,H.$("p","m","Ma progression : "+m+" / "+EX.length+" exercices maîtrisés"));
EX.forEach(function(e,i){var bx=H.$("div","");bx.style.cssText="border:1px solid #0cf;border-radius:10px;padding:10px;margin:8px auto;max-width:660px;text-align:left";
bx.append(H.$("div","","<b>"+(maitrise(i)?"✅ ":"")+(i+1)+". "+e.n+"</b>"),H.$("div","m",e.d));
var row=H.$("div","");row.style.textAlign="center";LB.forEach(function(l,k){var b=H.$("button","",l+(prog[i+"-"+k]!=null?" · "+prog[i+"-"+k].s+"/"+prog[i+"-"+k].n:""));b.style.cssText="width:auto;padding:10px 14px;font-size:1em;margin:4px";b.onclick=function(){serie(i,k)};row.append(b)});bx.append(row);el.append(bx)})}
function serie(i,lv){var E=EX[i],Q=[],seen={},g=0;while(Q.length<8&&g++<300){var q=E.g(lv);q.k=E.k;if(!seen[q.q]){seen[q.q]=1;Q.push(q)}}
var k=0,sc=0,N=Q.length;
function show(){el.innerHTML="";var q=Q[k],done=0;
el.append(H.$("div","m",E.n+" — "+LB[lv]+" — question "+(k+1)+" / "+N+" — score : "+sc));
var h=H.$("h3","",q.q);h.style.fontSize="1.35em";el.append(h);
var inp=H.$("input","");inp.type="text";inp.autocomplete="off";inp.setAttribute("inputmode",(q.kd||q.k)=="hex"||q.dec?"text":"numeric");inp.style.cssText="width:min(80%,260px);font-size:1.6em;text-align:center;padding:8px;background:#0a2a6a;color:#fff;border:2px solid #0cf;border-radius:8px";inp.setAttribute("aria-label","Ta réponse");
var fb=H.$("div","");fb.style.cssText="margin:12px auto;max-width:640px;text-align:left";
var bt=H.$("button","","Valider ✔");bt.style.fontSize="1.15em";
function go(){if(!done){var s=inp.value;if(!s.trim())return;done=1;inp.disabled=true;var good=ok(q,s);
if(good){sc++;fb.innerHTML="<div style='color:#4f9;font-size:1.2em'><b>✅ Bravo !</b></div><div class='m' style='margin-top:6px'><b>Méthode :</b><br>"+q.ex+"</div>"}
else fb.innerHTML="<div style='color:#f66;font-size:1.2em'><b>❌ Pas tout à fait.</b> La bonne réponse est : <b style='color:#fff'>"+q.a+"</b></div><div class='m' style='margin-top:6px'><b>Comment faire :</b><br>"+q.ex+"</div>";
bt.textContent=k<N-1?"Question suivante ▶":"Voir mon score 🏁"}
else{k++;if(k<N)show();else fin()}}
bt.onclick=go;inp.onkeydown=function(e){if(e.key=="Enter")go()};
var qu=H.$("button","","⬅ Quitter");qu.onclick=menu;
el.append(inp,H.$("br"),bt,H.$("br"),fb,qu);try{inp.focus()}catch(e){}}
function fin(){var key=i+"-"+lv;if(prog[key]==null||prog[key].s/prog[key].n<sc/N)prog[key]={s:sc,n:N};el.innerHTML="";
el.append(H.$("h3","",(sc==N?"🏆 Parfait ! ":sc/N>=.85?"🎉 Exercice maîtrisé ! ":sc/N>=.6?"👏 Bien joué ! ":sc/N>=.35?"💪 Encore un effort ! ":"📚 Relis les méthodes et réessaie ! ")+sc+" / "+N));
var b=H.$("button","","🔁 Rejouer ce niveau");b.onclick=function(){serie(i,lv)};el.append(b);
if(lv<2){var n=H.$("button","","▶ Niveau suivant ("+LB[lv+1]+")");n.onclick=function(){serie(i,lv+1)};el.append(n)}else if(i+1<EX.length){var n2=H.$("button","","▶ Exercice suivant");n2.onclick=function(){serie(i+1,0)};el.append(n2)}
var m=H.$("button","","📋 Tous les exercices");m.onclick=menu;el.append(m)}
show()}
menu()});

/* ====== Jeux inspirés de Santa Tracker : Code Boogie, Code a Snowflake, Hello World, Present Drop ====== */
function cbFlat(pr){var st=[[1,[]]],i,t,f,q;for(i=0;i<pr.length;i++){t=pr[i];if(t=="E"){if(st.length<2)return null;f=st.pop();for(q=0;q<f[0];q++)st[st.length-1][1]=st[st.length-1][1].concat(f[1])}else if(t.indexOf("Rep")==0)st.push([+t.slice(3),[]]);else st[st.length-1][1].push(t)}return st.length==1?st[0][1]:null}
function cbEditor(o){var pr=[],lock=0,box=H.$("div",""),pv=H.$("div","m","");
function show(){pv.innerHTML="Programme ("+pr.length+" / "+o.max+") :<br><b style='font-size:1.15em'>"+(pr.length?pr.map(function(t){return t=="E"?"]":t.indexOf("Rep")==0?"🔁"+t.slice(3)+" [":(o.lab[t]||t)}).join(" "):"(vide)")+"</b>"}
function add(t){if(lock||pr.length>=o.max)return;pr.push(t);show()}
var pal=H.$("div",""),lp=H.$("div",""),ct=H.$("div","");
o.pal.forEach(function(p){var b=H.$("button","k",p[1]);b.style.cssText="width:auto;min-width:64px;height:58px;padding:0 14px;font-size:1.25em";b.onclick=function(){add(p[0])};pal.append(b)});
o.loops.forEach(function(n){var b=H.$("button","k","🔁 ×"+n);b.style.cssText="width:auto;height:50px;padding:0 12px;font-size:1.1em;border-color:#fc0";b.onclick=function(){add("Rep"+n)};lp.append(b)});
var fe=H.$("button","k","⏹ fin de boucle");fe.style.cssText="width:auto;height:50px;padding:0 12px;font-size:1.1em;border-color:#fc0";fe.onclick=function(){add("E")};lp.append(fe);
var bk=H.$("button","","⌫ Retirer le dernier");bk.onclick=function(){if(!lock){pr.pop();show()}};
var cl=H.$("button","","↺ Tout effacer");cl.onclick=function(){if(!lock){pr=[];show();if(o.onclear)o.onclear()}};ct.append(bk,cl);
box.append(pal,lp,pv,ct);show();return{el:box,get:function(){return pr},lock:function(v){lock=v}}}
function cbPy(pr,map){var out=[],d=0,V="ijk";pr.forEach(function(t){if(t=="E"){d--;return}var pad=Array(d+1).join("    ");if(t.indexOf("Rep")==0){out.push(pad+"for "+V.charAt(d%3)+" in range("+t.slice(3)+"):");d++}else out.push(pad+map(t))});return out.join("\n")}
function cbPre(c){return"<pre style='text-align:left;background:#000;color:#4f9;padding:10px 14px;border-radius:8px;display:inline-block;max-width:100%;overflow:auto;font-size:.9em;margin:8px 0'>"+c+"</pre>"}
function cbSerie(el,title,qs,again,o){o=o||{};qs=o.ord?qs:H.sh(qs);var i=0,sc=0;(function n(){el.innerHTML="";
if(i>=qs.length){el.append(H.$("h3","","Score : "+sc+" / "+qs.length+(sc==qs.length?" 🏆":"")));if(o.extra)o.extra(el,sc,qs.length);var r=H.$("button","","Rejouer");r.onclick=again;el.append(r);return}
var q=qs[i];el.append(H.$("div","m",title+" — "+(i+1)+" / "+qs.length+" — score "+sc));el.append(H.$("h3","",H.big(q.q)));
var fb=H.$("div","");fb.style.cssText="margin:10px auto;max-width:640px;text-align:left";
H.sh(q.a.map(function(t,k){return[t,k]})).forEach(function(p){var b=H.$("button","o",p[0]);if(p[1]==0)b.dataset.c=1;b.onclick=function(){var ok=p[1]==0;el.querySelectorAll(".o").forEach(function(x){x.disabled=true;if(!ok&&x.dataset.c)x.classList.add("g")});b.classList.add(ok?"g":"r");if(ok)sc++;fb.innerHTML=(ok?"<b style='color:#4f9'>✅ Bravo !</b> ":"<b style='color:#f66'>❌ Pas tout à fait.</b> ")+q.e;var nx=H.$("button","",i<qs.length-1?"Suivant ▶":"Voir mon score 🏁");nx.onclick=function(){i++;n()};fb.append(H.$("br"),nx)};el.append(b)});el.append(fb)})()}

/* ---- Code Boogie : programme la danse (boucles) ---- */
reg("💃 Code Boogie : programme la danse",function(el){
var LV=[{ref:["Rep4","👏","E"]},{ref:["Rep3","⬆️","👏","E"]},{ref:["Rep2","⬅️","⬅️","➡️","➡️","E"]},{ref:["Rep3","🔄","Rep2","⬆️","E","E","👏"]},{ref:["Rep3","Rep2","👏","E","⬅️","➡️","E","Rep2","🔄","E"]},{ref:["Rep2","Rep3","⬆️","E","⬅️","Rep2","👏","E","➡️","E","🔄"]}],done={};
var PY={"⬅️":"pas_a_gauche()","➡️":"pas_a_droite()","⬆️":"saute()","👏":"clap()","🔄":"tourne()"};
function menu(){el.innerHTML="";el.append(H.$("div","m","Les elfes veulent une danse ! Reproduis la chorégraphie avec le <b>moins de blocs possible</b> : les boucles 🔁 répètent des pas. Choisis un niveau :"));
var bar=H.$("div","");LV.forEach(function(L,k){var b=H.$("button","k",(done[k]?"✔ ":"")+(k+1));b.style.cssText="width:auto;min-width:56px;padding:12px 16px;font-size:1.2em"+(k>2?";border-color:#fc0":"");if(done[k])b.classList.add("g");b.onclick=function(){lvl(k)};bar.append(b)});el.append(bar);
el.append(H.$("p","m",Object.keys(done).length+" / "+LV.length+" niveaux réussis"))}
function lvl(k){var L=LV[k],T=cbFlat(L.ref),max=L.ref.length,run=0,x=0,rot=0,jump=0;el.innerHTML="";
el.append(H.$("div","m","Niveau "+(k+1)+" / "+LV.length+" — reproduis cette danse (<b>"+T.length+" pas</b>) avec au maximum <b>"+max+" blocs</b> !"));
var tg=H.$("div","",T.join(" "));tg.style.cssText="font-size:1.7em;line-height:1.5;margin:6px;word-break:break-word";el.append(tg);
var sc=H.$("div","");sc.style.cssText="position:relative;height:170px;width:min(100%,440px);margin:8px auto;border:2px solid #0cf;border-radius:12px;background:linear-gradient(#10104a,#050914);overflow:hidden";
var dn=H.$("div","","🕺");dn.style.cssText="position:absolute;left:50%;bottom:10px;font-size:64px;line-height:1;margin-left:-32px;transition:transform .3s";
var fx=H.$("div","");fx.style.cssText="position:absolute;left:50%;top:8px;font-size:42px;margin-left:-21px";sc.append(dn,fx);el.append(sc);
function pose(){dn.style.transform="translate("+x*46+"px,"+(jump?-60:0)+"px) rotate("+rot+"deg)"}
function dance(seq,cb){var i=0;(function s(){if(i>=seq.length){cb();return}var m=seq[i++];if(m=="⬅️")x=Math.max(-3,x-1);else if(m=="➡️")x=Math.min(3,x+1);else if(m=="🔄")rot+=360;else if(m=="⬆️")jump=1;else if(m=="👏")fx.textContent="👏";pose();setTimeout(function(){jump=0;fx.textContent="";pose();setTimeout(s,140)},360)})()}
var msg=H.$("h3",""),code=H.$("div",""),nav=H.$("div","");
var ed=cbEditor({pal:[["⬅️","⬅️"],["➡️","➡️"],["⬆️","⬆️"],["👏","👏"],["🔄","🔄"]],loops:[2,3,4,5,6],max:max,lab:{}});el.append(ed.el);
var go=H.$("button","","▶ Danser !"),dm=H.$("button","","👀 Voir la danse à reproduire"),ls=H.$("button","","📋 Niveaux");
go.style.fontSize=dm.style.fontSize=ls.style.fontSize="1.1em";
dm.onclick=function(){if(run)return;run=1;ed.lock(1);msg.textContent="";dance(T,function(){run=0;ed.lock(0)})};
ls.onclick=function(){if(!run)menu()};
go.onclick=function(){if(run)return;var P=ed.get(),F=cbFlat(P);if(!P.length)return;if(!F){msg.textContent="⚠️ Une boucle 🔁 n’est pas fermée : ajoute ⏹ à la fin du bloc.";return}if(!F.length){msg.textContent="⚠️ Ta boucle est vide.";return}
run=1;ed.lock(1);msg.textContent="";code.innerHTML="";nav.innerHTML="";
dance(F,function(){run=0;ed.lock(0);
if(F.join("|")==T.join("|")){done[k]=1;msg.textContent="🎉 Bravo ! "+max+" blocs (ou moins) au lieu de "+T.length+" pas.";code.innerHTML="<div class='m'>Le même programme en Python :</div>"+cbPre(cbPy(P,function(t){return PY[t]}));
if(k+1<LV.length){var nx=H.$("button","","▶ Niveau suivant");nx.style.fontSize="1.1em";nx.onclick=function(){lvl(k+1)};nav.append(nx)}else msg.textContent+=" 🏆 Tous les niveaux sont réussis !"}
else{var d=0;while(d<F.length&&d<T.length&&F[d]==T[d])d++;msg.textContent="Pas encore : ta danse a "+F.length+" pas, la danse à reproduire en a "+T.length+". "+(d<Math.min(F.length,T.length)?"Le premier pas différent est le n° "+(d+1)+".":"Il "+(F.length<T.length?"manque la fin de la danse.":"y a des pas en trop à la fin."))}})};
el.append(go,dm,ls,msg,code,nav)}
menu()});

/* ---- Dessine avec du code (inspiré de « Code a Snowflake » : tortue Python) ---- */
reg("✏️ Dessine avec du code",function(el){
var U=50,LB={F:"⬆ avancer",D90:"↻ droite 90°",G90:"↺ gauche 90°",D60:"↻ droite 60°",D120:"↻ droite 120°",D144:"↻ droite 144°",D45:"↻ droite 45°"},
LV=[{n:"Le carré",ref:["Rep4","F","D90","E"]},{n:"Le triangle",ref:["Rep3","F","D120","E"]},{n:"L’hexagone",ref:["Rep6","F","D60","E"]},{n:"L’étoile",ref:["Rep5","F","D144","E"]},{n:"L’escalier",ref:["Rep4","F","D90","F","G90","E"]},{n:"La fleur à 6 pétales",ref:["Rep6","Rep2","F","D60","F","D120","E","D60","E"]},{n:"Les carrés tournés",ref:["Rep8","Rep4","F","D90","E","D45","E"]}],done={};
function trace(F){var x=0,y=0,h=0,segs=[],pts=[[0,0]];F.forEach(function(t){if(t=="F"){var nx=x+U*Math.cos(h*Math.PI/180),ny=y+U*Math.sin(h*Math.PI/180);segs.push([x,y,nx,ny]);x=nx;y=ny;pts.push([x,y])}else{var a=+t.slice(1);h+=t.charAt(0)=="D"?a:-a}});return{segs:segs,pts:pts}}
function key(s){var a=Math.round(s[0])+","+Math.round(s[1]),b=Math.round(s[2])+","+Math.round(s[3]);return a<b?a+"|"+b:b+"|"+a}
function same(A,B){var a={},b={};A.forEach(function(s){a[key(s)]=1});B.forEach(function(s){b[key(s)]=1});var ka=Object.keys(a),kb=Object.keys(b);return ka.length==kb.length&&ka.every(function(k){return b[k]})}
function py(t){return t=="F"?"forward("+U+")":(t.charAt(0)=="D"?"right(":"left(")+t.slice(1)+")"}
function menu(){el.innerHTML="";el.append(H.$("div","m","Comme avec la tortue de Python : combine <b>avancer</b>, <b>tourner</b> et <b>répéter</b> 🔁 pour reproduire le dessin avec le moins de blocs possible."));
var bar=H.$("div","");LV.forEach(function(L,k){var b=H.$("button","k",(done[k]?"✔ ":"")+(k+1)+" · "+L.n);b.style.cssText="width:auto;max-width:96%;padding:12px 16px;margin:4px;font-size:1.05em";if(done[k])b.classList.add("g");b.onclick=function(){lvl(k)};bar.append(b)});el.append(bar);el.append(H.$("p","m",Object.keys(done).length+" / "+LV.length+" dessins réussis"))}
function lvl(k){var L=LV[k],R=trace(cbFlat(L.ref)),max=L.ref.length,run=0,xs=R.pts.map(function(p){return p[0]}),ys=R.pts.map(function(p){return p[1]}),mnx=Math.min.apply(0,xs),mny=Math.min.apply(0,ys),bw=Math.max.apply(0,xs)-mnx,bh=Math.max.apply(0,ys)-mny,s=Math.min(2.2,200/Math.max(bw,bh,1)),ox=130-(mnx+bw/2)*s,oy=130-(mny+bh/2)*s;
el.innerHTML="";el.append(H.$("div","m","Niveau "+(k+1)+" / "+LV.length+" — <b>"+L.n+"</b> : reproduis le modèle avec au maximum <b>"+max+" blocs</b>."));
var wrap=H.$("div","");wrap.style.cssText="display:flex;justify-content:center;gap:12px;flex-wrap:wrap";
function cv(t){var d=H.$("div","");d.style.cssText="text-align:center;font-size:.9em";var c=document.createElement("canvas");c.width=c.height=260;c.style.cssText="width:min(46vw,260px);aspect-ratio:1;background:#061029;border:2px solid #0cf;border-radius:10px";d.append(t,H.$("br"),c);wrap.append(d);return c}
var c1=cv("Modèle"),c2=cv("Ton dessin");
function draw(c,segs,col,n){var g=c.getContext("2d");g.clearRect(0,0,260,260);g.strokeStyle=col;g.lineWidth=3;g.lineCap="round";g.beginPath();for(var i=0;i<segs.length&&i<n;i++){g.moveTo(segs[i][0]*s+ox,segs[i][1]*s+oy);g.lineTo(segs[i][2]*s+ox,segs[i][3]*s+oy)}g.stroke()}
draw(c1,R.segs,"#0cf",1e9);draw(c2,[],"#fc0",0);el.append(wrap);
var pal=[["F",LB.F]];["D90","G90","D60","D120","D144","D45"].forEach(function(t){pal.push([t,LB[t]])});
var ed=cbEditor({pal:pal,loops:[2,3,4,5,6,8],max:max,lab:LB,onclear:function(){draw(c2,[],"#fc0",0)}});el.append(ed.el);
var msg=H.$("h3",""),code=H.$("div",""),nav=H.$("div","");
var go=H.$("button","","▶ Dessiner !"),ls=H.$("button","","📋 Niveaux");go.style.fontSize=ls.style.fontSize="1.1em";ls.onclick=function(){if(!run)menu()};
go.onclick=function(){if(run)return;var P=ed.get(),F=cbFlat(P);if(!P.length)return;if(!F){msg.textContent="⚠️ Une boucle 🔁 n’est pas fermée : ajoute ⏹ à la fin du bloc.";return}if(!F.length){msg.textContent="⚠️ Ta boucle est vide.";return}
var S=trace(F);run=1;ed.lock(1);msg.textContent="";code.innerHTML="";nav.innerHTML="";var i=0,dl=Math.max(8,Math.min(60,1500/Math.max(1,S.segs.length)));
(function st(){draw(c2,S.segs,"#fc0",i);if(i<S.segs.length){i++;setTimeout(st,dl);return}run=0;ed.lock(0);
if(same(S.segs,R.segs)){done[k]=1;msg.textContent="🎉 Bravo ! Le dessin est identique au modèle.";code.innerHTML="<div class='m'>Le même programme avec la tortue de Python :</div>"+cbPre("from turtle import *\n"+cbPy(P,py));
if(k+1<LV.length){var nx=H.$("button","","▶ Dessin suivant");nx.style.fontSize="1.1em";nx.onclick=function(){lvl(k+1)};nav.append(nx)}else msg.textContent+=" 🏆 Tous les dessins sont réussis !"}
else msg.textContent="Pas encore : ton dessin ne ressemble pas au modèle. Observe les angles et le nombre de répétitions."})()};
el.append(go,ls,msg,code,nav)}
menu()});

/* ---- Hello World : quel langage ? (inspiré de « Traditions du monde ») ---- */
var HWQ=[
["Quel langage est utilisé ici ?"+cbPre('print("Bonjour")'),"Python","JavaScript","C","HTML","print() est l’instruction Python qui affiche du texte."],
["Quel langage est utilisé ici ?"+cbPre('console.log("Bonjour");'),"JavaScript","Python","Java","SQL","console.log() écrit un message dans la console du navigateur : c’est du JavaScript."],
["Quel langage est utilisé ici ?"+cbPre('#include &lt;stdio.h&gt;\nint main() {\n  printf("Bonjour");\n}'),"C","Python","Scratch","HTML","#include, stdio.h et printf() sont typiques du langage C."],
["Quel langage est utilisé ici ?"+cbPre('System.out.println("Bonjour");'),"Java","C","Python","JavaScript","System.out.println() est l’instruction Java pour afficher du texte."],
["Quel langage est utilisé ici ?"+cbPre('&lt;h1&gt;Bonjour&lt;/h1&gt;'),"HTML","Python","SQL","C","Les balises &lt; &gt; décrivent la structure d’une page web : c’est du HTML."],
["Quel langage est utilisé ici ?"+cbPre('SELECT nom FROM eleves\nWHERE age &gt; 14;'),"SQL","Python","HTML","Scratch","SELECT … FROM … WHERE … sert à interroger une base de données : c’est du SQL."],
["Quel langage est utilisé ici ?"+cbPre('for i in range(3):\n    print(i)'),"Python","C","HTML","SQL","range() et le décalage (indentation) après les deux-points sont typiques de Python."],
["Quel langage est utilisé ici ?"+cbPre('let age = 14;\nalert(age);'),"JavaScript","SQL","HTML","Python","let et alert() sont du JavaScript : alert ouvre une fenêtre dans le navigateur."],
["Quel langage est utilisé ici ?"+cbPre('p {\n  color: red;\n}'),"CSS","HTML","Python","SQL","Le CSS décrit l’apparence d’une page : couleurs, tailles, polices."],
["Quel langage est utilisé ici ?"+cbPre('nom = input("Ton nom ? ")'),"Python","C","SQL","CSS","input() lit ce que l’utilisateur tape au clavier en Python."],
["Quel langage est utilisé ici ? Des blocs « quand le drapeau vert est cliqué » puis « dire Bonjour pendant 2 secondes ».","Scratch","Python","SQL","C","Scratch se programme en assemblant des blocs colorés."],
["Quel langage décrit la <b>structure</b> d’une page web ?","HTML","Python","SQL","Scratch","Le HTML place les titres, paragraphes, images et liens."],
["Quel langage met en <b>forme</b> une page web (couleurs, polices) ?","CSS","SQL","C","Java","Le CSS s’occupe de l’apparence."],
["Quel langage sert à <b>interroger une base de données</b> ?","SQL","CSS","HTML","Scratch","SQL signifie « Structured Query Language » : langage de requêtes."],
["Quel langage rend une page web <b>interactive</b> (boutons, jeux, animations) ?","JavaScript","HTML","CSS","SQL","Le JavaScript s’exécute dans le navigateur et réagit aux clics."],
["Quel langage de programmation est fait de <b>blocs à assembler</b> ?","Scratch","C","SQL","Java","Scratch est idéal pour débuter, sans écrire de code."]
].map(function(r){return{q:r[0],a:[r[1],r[2],r[3],r[4]],e:r[5]}});
reg("💬 Hello World : quel langage ?",function(el){(function j(){cbSerie(el,"💬 Quel langage ?",HWQ,j)})()});

/* ---- Livraison de paquets réseau (inspiré de « Present Drop ») ---- */
reg("📦 Livraison de paquets réseau",function(el){
var ri=function(a,b){return a+Math.floor(Math.random()*(b-a+1))},pick=function(a){return a[ri(0,a.length-1)]};
var NA="🖥️ Salle info (192.168.1.x)",NB="👩‍🏫 Salle des profs (192.168.2.x)",NC="🌍 Internet (adresse publique)";
var PUB=["8.8.8.8","8.8.4.4","1.1.1.1","1.0.0.1","9.9.9.9","208.67.222.222","185.199.108.153","151.101.1.69"];
var PORTS=[[80,"HTTP","le web (non sécurisé)"],[443,"HTTPS","le web sécurisé (cadenas)"],[22,"SSH","la connexion sécurisée à distance"],[25,"SMTP","l’envoi des e-mails"],[53,"DNS","la traduction des noms de sites en adresses IP"],[21,"FTP","le transfert de fichiers"],[110,"POP3","la réception des e-mails"],[3306,"MySQL","les bases de données MySQL"]];
function uniq(f,n){var o=[],s={},g=0;while(o.length<n&&g++<500){var q=f();if(!s[q.q]){s[q.q]=1;o.push(q)}}return o}
function lv1(){return uniq(function(){var t=ri(0,2),ip=t==0?"192.168.1."+ri(2,250):t==1?"192.168.2."+ri(2,250):pick(PUB),c=[NA,NB,NC][t],w=[NA,NB,NC].filter(function(x){return x!=c});
return{q:"📦 Un paquet doit être livré à l’adresse <b>"+ip+"</b>. Où le routeur l’envoie-t-il ?",a:[c].concat(w),e:t<2?"Les trois premiers nombres ("+ip.split(".").slice(0,3).join(".")+") sont ceux du réseau "+(t==0?"de la salle info":"de la salle des profs")+" : le paquet reste dans le réseau local.":"Cette adresse n’appartient à aucun réseau local de l’école : le routeur l’envoie vers Internet."}},10)}
function priv(ip){var p=ip.split(".").map(Number);return p[0]==10||(p[0]==172&&p[1]>=16&&p[1]<=31)||(p[0]==192&&p[1]==168)}
function lv2(){return uniq(function(){var t=ri(0,5),ip;if(t==0)ip="192.168."+ri(0,255)+"."+ri(1,254);else if(t==1)ip="10."+ri(0,255)+"."+ri(0,255)+"."+ri(1,254);else if(t==2)ip="172."+ri(16,31)+"."+ri(0,255)+"."+ri(1,254);else if(t==3)ip="172."+pick([15,32,33,12])+"."+ri(0,255)+"."+ri(1,254);else if(t==4)ip="192."+pick([167,169])+"."+ri(0,255)+"."+ri(1,254);else ip=pick(PUB);
var p=priv(ip);return{q:"🏠 L’adresse <b>"+ip+"</b> est-elle privée (réseau local) ou publique (Internet) ?",a:p?["Privée (réseau local)","Publique (Internet)"]:["Publique (Internet)","Privée (réseau local)"],e:"Les adresses privées sont : de 10.0.0.0 à 10.255.255.255, de 172.16.0.0 à 172.31.255.255 et de 192.168.0.0 à 192.168.255.255. "+ip+" est "+(p?"dans l’une de ces plages : elle est privée.":"en dehors de ces plages : elle est publique.")}},10)}
function lv3(){return uniq(function(){var r=pick(PORTS),w=PORTS.filter(function(x){return x!=r});w=H.sh(w).slice(0,3);
if(Math.random()<.5)return{q:"📦 Un paquet arrive sur le port <b>"+r[0]+"</b>. Quel service est visé ?",a:[r[1]+" — "+r[2]].concat(w.map(function(x){return x[1]+" — "+x[2]})),e:"Le port "+r[0]+" est celui de "+r[1]+" : "+r[2]+"."};
return{q:"📦 Quel port utilise le service <b>"+r[1]+"</b> ("+r[2]+") ?",a:[String(r[0])].concat(w.map(function(x){return String(x[0])})),e:r[1]+" utilise le port "+r[0]+"."}},10)}
function start(){H.niv(el,"📦 Livraison de paquets réseau",["🟢 1 · Dans quel réseau ?","🟡 2 · Adresse privée ou publique ?","🔴 3 · Quel port, quel service ?"],function(l){var T=["Niveau 1","Niveau 2","Niveau 3"][l];(function jouer(){cbSerie(el,"📦 "+T,[lv1,lv2,lv3][l](),jouer)})()})}
start()});

/* ---- Tour du monde de l'informatique (inspiré de « Traditions du monde ») ---- */
var TMQ=[
["Où a été inventé le <b>Web</b> en 1989 ?","Au CERN, près de Genève (Suisse)","À Paris (France)","À Tokyo (Japon)","À Berlin (Allemagne)","Tim Berners-Lee a proposé le World Wide Web au CERN en 1989, à la frontière franco-suisse, près de Genève."],
["Dans quel pays a été créé le langage <b>Pascal</b> (Niklaus Wirth, ETH Zurich) ?","En Suisse","En France","En Italie","Au Canada","Niklaus Wirth, informaticien suisse, a créé le langage Pascal vers 1970 pour enseigner la programmation."],
["Dans quel pays Linus Torvalds a-t-il commencé à écrire <b>Linux</b> en 1991 ?","En Finlande","Aux États-Unis","Au Japon","En Allemagne","Linus Torvalds était étudiant à l’université d’Helsinki, en Finlande."],
["Quel pays a vu naître la <b>Pascaline</b> (1642), une des premières machines à calculer ?","La France","L’Allemagne","L’Angleterre","L’Italie","Blaise Pascal, français, l’a construite à 19 ans pour aider son père, collecteur d’impôts."],
["Qui est souvent considérée comme la <b>première programmeuse</b> de l’histoire (années 1840) ?","Ada Lovelace","Grace Hopper","Marie Curie","Hedy Lamarr","Ada Lovelace (Royaume-Uni) a décrit un programme pour la machine analytique de Charles Babbage."],
["Où l’ordinateur <b>ENIAC</b> a-t-il été construit (1945-1946) ?","Aux États-Unis (Pennsylvanie)","En France","Au Japon","En Russie","ENIAC, un des premiers ordinateurs électroniques, a été construit à l’université de Pennsylvanie."],
["Dans quel pays Konrad Zuse a-t-il construit le <b>Z3</b>, un des premiers ordinateurs programmables (1941) ?","En Allemagne","Aux États-Unis","En Suisse","En Italie","Konrad Zuse, ingénieur allemand, a construit le Z3 à Berlin."],
["Quel langage a été créé aux Pays-Bas par Guido van Rossum en 1991 ?","Python","Java","C","Scratch","Python, très utilisé pour apprendre à programmer et pour l’intelligence artificielle."],
["Quelle entreprise, fondée en 1981 dans le canton de Vaud, est célèbre pour ses <b>souris</b> et ses claviers ?","Logitech","Nokia","Samsung","Dell","Logitech est une entreprise suisse (fondée à Apples, dans le canton de Vaud)."],
["Dans quel pays est née la carte <b>Arduino</b>, très utilisée pour apprendre l’électronique ?","En Italie","En Chine","Au Canada","Au Brésil","Arduino a été imaginée à Ivrea, en Italie, pour des étudiants en design."],
["Quel pays a conçu le petit ordinateur <b>Raspberry Pi</b> ?","Le Royaume-Uni","L’Inde","L’Australie","La Corée du Sud","La fondation Raspberry Pi est britannique : l’objectif était de rendre l’informatique accessible aux élèves."],
["Où a été développé <b>Scratch</b>, le langage de programmation à blocs ?","Au MIT (États-Unis)","À l’EPFL (Suisse)","À Oxford (Royaume-Uni)","À Pékin (Chine)","Scratch vient du laboratoire Media Lab du MIT, près de Boston."],
["Quel mathématicien britannique a imaginé la « <b>machine de Turing</b> » en 1936 ?","Alan Turing","Charles Babbage","Tim Berners-Lee","Bill Gates","Alan Turing a défini ce qu’un ordinateur peut calculer, bien avant les premiers ordinateurs modernes."],
["Dans quel pays a été envoyé le premier e-mail avec le symbole <b>@</b> (1971) ?","Aux États-Unis","En France","Au Japon","En Suisse","Ray Tomlinson l’a envoyé sur ARPANET, l’ancêtre d’Internet."]
].map(function(r){return{q:r[0],a:[r[1],r[2],r[3],r[4]],e:r[5]}});
reg("🌍 Tour du monde de l’informatique",function(el){(function j(){cbSerie(el,"🌍 Tour du monde",TMQ,j)})()});

/* ---- Crée ton profil en ligne (inspiré de « Elf Maker ») ---- */
reg("🧝 Crée ton profil en ligne",function(el){
var F=["😀","😎","🤖","🦊","🐼","🐵"],A=["🎧","🎩","🕶️","🧢","🎀","👑"],C=["#0a2a6a","#0a6a2a","#6a0a2a","#6a5a0a","#4a0a6a"],sel={f:0,a:0,c:0};
var QS=[
{q:"1️⃣ Choisis ton <b>pseudo</b> pour un nouveau jeu en ligne :",a:["Étoile42","LeaDupont_2010","Léa_Collège_de_Staël","lea.dupont@mail.com"],e:"Un bon pseudo ne contient ni ton nom, ni ta date de naissance, ni ton école, ni ton adresse e-mail : on pourrait te retrouver."},
{q:"2️⃣ Quelle <b>photo de profil</b> choisis-tu ?",a:["Mon avatar (comme celui que je viens de créer)","Un selfie devant mon école","Ma photo de classe","Une photo de ma maison"],e:"Un avatar protège ton identité. Une photo peut révéler ton visage, ton école ou ton adresse."},
{q:"3️⃣ Quel <b>mot de passe</b> choisis-tu ?",a:["rouge-Pomme-47-Soleil!","lea2010","12345678","Le même que mon compte e-mail"],e:"Une phrase de passe longue et unique est difficile à deviner. Réutiliser un mot de passe met tous tes comptes en danger si un seul fuite."},
{q:"4️⃣ Qui peut voir ton profil ?",a:["Seulement mes amis que je connais dans la vraie vie","Tout le monde","Les amis de mes amis","Tout le monde, avec ma position"],e:"Plus ton profil est public, plus il est facile de te cibler. Garde-le privé et limité à des personnes que tu connais vraiment."},
{q:"5️⃣ Un inconnu de ton âge te demande en ami. Que fais-tu ?",a:["Je refuse, et je le signale si ça me semble bizarre","J’accepte, il a l’air sympa","J’accepte pour avoir plus d’amis","Je lui demande son adresse pour être sûr"],e:"On ne peut pas vérifier qui est derrière un profil. Un inconnu peut mentir sur son âge et son identité."},
{q:"6️⃣ Quelles informations affiches-tu <b>publiquement</b> ?",a:["Rien de personnel : seulement mon pseudo et mon avatar","Mon prénom et mon école","Mon anniversaire complet","Mon numéro de téléphone"],e:"Prénom, école, date de naissance et téléphone permettent de te retrouver ou de te piéger (arnaques, harcèlement)."},
{q:"7️⃣ Que fais-tu avec la <b>localisation</b> de ton téléphone ?",a:["Je la désactive pour ce jeu","Elle reste toujours activée","Je la partage avec les amis de mes amis","Je l’affiche sur mon profil"],e:"Ta position montre où tu habites, où tu étudies et tes horaires. Désactive-la quand une application n’en a pas besoin."},
{q:"8️⃣ Quelqu’un te harcèle en ligne. Que fais-tu ?",a:["J’en parle à un adulte de confiance, je garde des captures d’écran et je bloque","Je réponds par des insultes","Je supprime mon compte sans en parler","Je publie ses coordonnées"],e:"Ne reste pas seul(e) : les captures d’écran servent de preuves, et le blocage et le signalement existent pour ça."}
];
function build(){el.innerHTML="";el.append(H.$("h3","","🧝 Crée ton profil en ligne"));el.append(H.$("div","m","D’abord, crée ton personnage. Ensuite, réponds à 8 questions : saura-tu protéger ta vie privée ?"));
var card=H.$("div","");card.style.cssText="width:170px;margin:10px auto;padding:12px;border-radius:16px;border:2px solid #0cf;background:"+C[sel.c]+";text-align:center";
card.innerHTML="<div style='font-size:3em;line-height:1'>"+A[sel.a]+"</div><div style='font-size:5em;line-height:1.1'>"+F[sel.f]+"</div>";el.append(card);
function row(t,L,key,col){var r=H.$("div","");r.append(H.$("span","m",t+" "));L.forEach(function(v,k){var b=H.$("button","k",col?"&nbsp;":v);b.style.cssText="width:auto;min-width:46px;height:46px;padding:0 10px;font-size:1.4em;margin:3px"+(col?";background:"+v:"")+(sel[key]==k?";outline:3px solid #fc0":"");b.onclick=function(){sel[key]=k;build()};r.append(b)});el.append(r)}
row("Visage",F,"f");row("Accessoire",A,"a");row("Couleur",C,"c",1);
var go=H.$("button","","▶ Créer mon profil et commencer");go.style.fontSize="1.15em";go.onclick=function(){cbSerie(el,"🧝 Ton profil",QS,build,{ord:1,extra:function(e,sc,n){var c=H.$("div","");var lvl=sc==n?["🛡️ Profil blindé","#4f9"]:sc>=n-2?["🔒 Bon profil","#4f9"]:sc>=n/2?["⚠️ Profil à améliorer","#fc0"]:["🚨 Profil risqué","#f66"];
c.style.cssText="width:200px;margin:8px auto;padding:12px;border-radius:16px;border:3px solid "+lvl[1]+";background:"+C[sel.c]+";text-align:center";c.innerHTML="<div style='font-size:2.4em;line-height:1'>"+A[sel.a]+"</div><div style='font-size:4em;line-height:1.1'>"+F[sel.f]+"</div><div style='color:"+lvl[1]+";font-weight:bold;margin-top:6px'>"+lvl[0]+"</div>";e.append(c)}})};el.append(go)}
build()});

})();
