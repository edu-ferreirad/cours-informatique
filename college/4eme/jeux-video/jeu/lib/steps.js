(function(){
var $=function(i){return document.getElementById(i);},C=window.COURS,S=C.steps,K="jeu_"+C.key,cur=0,done=[];
try{done=JSON.parse(localStorage.getItem(K)||"[]");}catch(e){}
function save(){try{localStorage.setItem(K,JSON.stringify(done));}catch(e){}}
function msg(c,t){$("fb").innerHTML="<div class='msg "+c+"'>"+t+"</div>";}
function nav(){var nv=$("nav");if(!nv){nv=document.createElement("div");nv.id="nav";nv.className="row";$("lesson").parentNode.insertBefore(nv,$("intro"));}
var h="<span class='tag'>Aller à l'étape :</span>";
for(var i=0;i<S.length;i++){var ok=i===0||done.indexOf(i)>=0||done.indexOf(i-1)>=0,on=(i===cur&&$("lesson").style.display!=="none");
h+="<button class='btn"+(on?"":" sec")+"' data-i='"+i+"'"+(ok?"":" disabled")+">"+(done.indexOf(i)>=0?"✓ ":"")+(i+1)+"</button>";}
h+="<button class='btn sec' id='rz'>↺ Effacer ma progression</button>";nv.innerHTML=h;
[].forEach.call(nv.querySelectorAll("button[data-i]"),function(b){b.onclick=function(){cur=+b.getAttribute("data-i");render();};});
$("rz").onclick=function(){if(!confirm("Effacer ta progression et ton code enregistré dans ce navigateur ?"))return;for(var i=0;i<S.length;i++){try{localStorage.removeItem(K+"_c"+i);}catch(e){}}done=[];save();cur=0;$("lesson").style.display="none";$("fin").style.display="none";$("intro").style.display="";bar();};}
function bar(){nav();$("go").textContent=done.length?"Reprendre à l'étape "+Math.min(done.length+1,S.length)+" →":"Commencer l'étape 1 →";$("prog").style.width=(100*done.length/S.length)+"%";$("etat").textContent=done.length+" / "+S.length+" étapes";}
function render(){var s=S[cur];$("intro").style.display="none";$("fin").style.display="none";$("lesson").style.display="";
$("num").textContent="Étape "+(cur+1)+" sur "+S.length;$("t").textContent=s.t;$("txt").innerHTML=s.txt;$("ex").textContent=s.ex;
$("q").innerHTML=s.q;var sv="";try{sv=localStorage.getItem(K+"_c"+cur)||"";}catch(e){}$("ed").value=sv||s.start;$("fb").innerHTML="";run(s.ex);
$("next").disabled=done.indexOf(cur)<0;$("next").textContent=cur===S.length-1?"Terminer 🎉":"Étape suivante →";$("prev").disabled=cur===0;bar();}
var ready=false,pend=null;
var ALT="Impossible de charger Python en ligne (réseau de l'école ?). Solutions : 1) Thonny : clique « Copier pour Thonny » ; 2) demande à l'informatique d'autoriser cdn.jsdelivr.net ; 3) voir « Démarrer ton projet ».";
function esc(t){var d=document.createElement("div");d.textContent=t;return d.innerHTML;}
function badge(t){var b=$("pysrc");if(!b){b=document.createElement("p");b.id="pysrc";b.style.cssText="color:var(--mut);font-size:.85rem;margin:6px 0";$("view").parentNode.insertBefore(b,$("view").nextSibling);}b.textContent=t;}
function sendPy(){if(pend===null)return;$("view").contentWindow.postMessage({code:pend},"*");pend=null;}
function runPy(code){var v=$("view");if(location.protocol==="file:"){msg("info","ℹ️ Tu as ouvert cette page par double-clic : l'aperçu Pygame ne peut pas démarrer ainsi. Utilise le bouton <b>Copier pour Thonny</b>. (Enseignant : lance <code>lancer_serveur.py</code>, ou publie le site en ligne.)");return;}if(!v.getAttribute("data-r")){v.setAttribute("data-r","1");v.src=C.runner+"?t="+Date.now();}pend=code;if(ready)sendPy();}
function run(code){if(!$("view"))return;if(C.runner){return runPy(code);}$("view").srcdoc="<body style='margin:0;background:#111'><canvas id='c' width='480' height='270' tabindex='0' style='background:#1b1b3a;display:block'></canvas><script>var c=document.getElementById('c'),ctx=c.getContext('2d');c.focus();window.onclick=function(){c.focus()};window.onerror=function(m,s,l){parent.postMessage({err:m,line:l},'*')};<\/script><script>"+code.replace(/<\/script/g,"<\\/script")+"<\/script></body>";}
window.addEventListener("message",function(e){var d=e.data||{};if(d.ready){ready=true;$("fb").innerHTML="";badge("✔ Python prêt"+(d.source?" – "+d.source:""));sendPy();}if(d.status){badge(d.status);msg("info",d.status);}if(d.fail)badge("✘ Python non chargé");if(d.fail)msg("ko",ALT+(d.detail?"<br><small>Détail technique : <code>"+esc(d.detail)+"</code></small>":""));if(d.pyerr)msg("ko","Erreur Python : <code>"+esc(d.pyerr)+"</code>");if(e.data&&e.data.err)msg("ko","Le navigateur signale : « "+e.data.err+" ». Relis les parenthèses, les points-virgules et les noms.");});
$("ed").oninput=function(){try{localStorage.setItem(K+"_c"+cur,$("ed").value);}catch(e){}};
function allCode(){var o={};for(var i=0;i<S.length;i++){try{var v=localStorage.getItem(K+"_c"+i);if(v)o[i]=v;}catch(e){}}o[cur]=$("ed").value;return o;}
if($("cp"))$("cp").onclick=function(){try{navigator.clipboard.writeText($("ed").value);msg("info","Code copié. Colle-le dans Thonny, enregistre, puis F5.");}catch(e){msg("ko","Copie impossible : sélectionne le code et fais Ctrl+C.");}};
if($("fmt")){$("fmt").innerHTML="<option value='code'>Mon code (."+C.ext+")</option><option value='json'>Sauvegarde (.json)</option>"+(C.wrap?"<option value='html'>Jeu prêt à lancer (.html)</option>":"");}
if($("dl"))$("dl").onclick=function(){var f=$("fmt").value,t,n;if(f==="json"){t=JSON.stringify({cours:C.key,date:new Date().toISOString(),etapes_validees:done,codes:allCode()},null,1);n="sauvegarde_"+C.key+".json";}else if(f==="html"){t=C.wrap($("ed").value);n="mon_jeu.html";}else{t=$("ed").value;n="mon_jeu."+C.ext;}var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([t],{type:"text/plain"}));a.download=n;a.click();};
if($("imp"))$("imp").onchange=function(){var r=new FileReader();r.onload=function(){try{var o=JSON.parse(r.result);if(o.cours!==C.key)throw 0;for(var k in o.codes)localStorage.setItem(K+"_c"+k,o.codes[k]);done=o.etapes_validees||[];save();cur=Math.min(done.length,S.length-1);render();msg("ok","Sauvegarde importée.");}catch(e){alert("Fichier .json invalide pour ce cours.");}};r.readAsText(this.files[0]);};
$("go").onclick=function(){cur=Math.min(done.length,S.length-1);render();};
$("tryEx").onclick=function(){$("fb").innerHTML="";if(!$("view")){try{navigator.clipboard.writeText(S[cur].ex);}catch(e){}msg("info","Exemple copié. Colle-le dans Thonny, enregistre, puis lance avec F5.");return;}run(S[cur].ex);};
if($("run"))$("run").onclick=function(){$("fb").innerHTML="";if(/___/.test($("ed").value)){msg("ko","✘ Il reste des ___ à remplacer avant de tester : complète les trous, puis clique sur Tester.");return;}run($("ed").value);};
$("chk").onclick=function(){var v=$("ed").value,s=S[cur];if(/___/.test(v)){msg("ko","✘ Il reste des ___ à remplacer.");return;}
var bad=(s.check||[]).filter(function(r){return !new RegExp(r[0]).test(v);});
if(bad.length){msg("ko","✘ "+bad[0][1]);return;}run(v);msg("ok","✔ Bien joué ! "+(s.win||""));if(done.indexOf(cur)<0){done.push(cur);save();}$("next").disabled=false;bar();};
$("hint").onclick=function(){msg("info","💡 "+S[cur].hint);};
$("ans").onclick=function(){$("ed").value=S[cur].sol;msg("info","Voici une solution. Clique sur « Tester », observe, puis lis chaque ligne.");};
var rb=document.createElement("button");rb.className="btn sec";rb.textContent="↺ Code de départ";rb.onclick=function(){try{localStorage.removeItem(K+"_c"+cur);}catch(e){}$("ed").value=S[cur].start;$("fb").innerHTML="";};$("ans").parentNode.appendChild(rb);
$("next").onclick=function(){if(cur===S.length-1){$("lesson").style.display="none";$("fin").style.display="";return;}cur++;render();};
$("prev").onclick=function(){if(cur>0){cur--;render();}};
$("again").onclick=function(){done=[];save();cur=0;$("fin").style.display="none";$("intro").style.display="";bar();};
bar();if(done.length)$("go").textContent="Reprendre à l'étape "+Math.min(done.length+1,S.length)+" →";
})();
