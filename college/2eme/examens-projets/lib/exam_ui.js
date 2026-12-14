(function(){
 var $=function(i){return document.getElementById(i);},EC=ExamCore,D=null,V=null,SQL=null,timer=null,end=0;
 function h(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
 function loadSql(){try{if(window.initSqlJs&&window.WASM_B64)initSqlJs({wasmBinary:EC.b64d(window.WASM_B64)}).then(function(S){SQL=S;}).catch(function(){});}catch(e){}}
 function hash(s){var x=0;for(var i=0;i<s.length;i++)x=(x*31+s.charCodeAt(i))>>>0;return x;}
 function tableHtml(t){return "<table class='t'><tr>"+t.h.map(function(c){return "<th>"+h(c)+"</th>";}).join("")+"</tr>"+t.r.map(function(r){return "<tr>"+r.map(function(c){return "<td>"+h(c)+"</td>";}).join("")+"</tr>";}).join("")+"</table>";}
 function qHtml(q,i){var s="<section class='q' data-id='"+q.id+"'><h3>"+h(q.titre)+" <span>("+q.pts+" pt"+(q.pts>1?"s":"")+")</span></h3><p>"+h(q.enonce).replace(/\n/g,"<br>")+"</p>";
  if(q.code)s+="<pre>"+h(q.code)+"</pre>"; if(q.table)s+=tableHtml(q.table); if(q.tables)s+=q.tables.map(tableHtml).join("");
  if(q.type==="fields")q.fields.forEach(function(f,k){s+="<label class='f'>"+h(f.label)+" "+(f.kind==="select"?"<select data-k='"+k+"'><option value=''>— choisir —</option>"+f.options.map(function(o){return "<option>"+h(o)+"</option>";}).join("")+"</select>":"<input type='text' data-k='"+k+"' autocomplete='off'>")+"</label>";});
  if(q.type==="multi")q.items.forEach(function(it,k){s+="<label class='f'><input type='checkbox' data-k='"+k+"'> "+h(it.text)+"</label>";});
  if(q.type==="sql"){s+="<textarea data-sql='1' rows='4' spellcheck='false' placeholder='Écris ta requête SQL ici'></textarea><div><button type='button' class='b2' data-test='"+q.id+"'>▶ Tester ma requête</button></div><div class='res' id='res_"+q.id+"'></div>";}
  return s+"</section>";}
 function collect(){var a={};V.questions.forEach(function(q){var sec=document.querySelector("section[data-id='"+q.id+"']");
  if(q.type==="fields")a[q.id]=q.fields.map(function(f,k){return sec.querySelector("[data-k='"+k+"']").value;});
  else if(q.type==="multi")a[q.id]=q.items.map(function(it,k){return sec.querySelector("[data-k='"+k+"']").checked;});
  else a[q.id]=sec.querySelector("textarea").value;});return a;}
 function runSql(q,sql){if(!SQL)return "Moteur SQL indisponible (ouvre ce fichier via la page de l'enseignant).";try{var d=new SQL.Database();d.run(q.dbsql);var r=d.exec(sql);d.close();
   if(!r[0])return "Requête exécutée.";return "<table class='t'><tr>"+r[0].columns.map(function(c){return "<th>"+h(c)+"</th>";}).join("")+"</tr>"+r[0].values.slice(0,30).map(function(row){return "<tr>"+row.map(function(c){return "<td>"+h(c===null?"NULL":c)+"</td>";}).join("")+"</tr>";}).join("")+"</table>";}catch(e){return "Erreur : "+h(e.message);}}
 function submit(auto){clearInterval(timer);var o={e:D.exam,v:V.vid,n:$("nom").value.trim(),p:$("prenom").value.trim(),c:$("classe").value.trim(),t:new Date().toISOString(),a:collect(),auto:!!auto};
  var code=EC.makeCode(o);$("exam").style.display="none";$("done").style.display="block";$("code").value=code;$("who").textContent=o.p+" "+o.n+" ("+o.c+")";}
 function tick(){var left=Math.max(0,Math.round((end-Date.now())/1000));$("chrono").textContent=Math.floor(left/60)+":"+("0"+left%60).slice(-2);if(left<=0)submit(true);}
 $("btnOpen").onclick=async function(){try{D=await EC.dec(window.EXAM,$("pw").value.trim());$("login").style.display="none";$("ident").style.display="block";$("titre").textContent=D.titre;loadSql();}catch(e){$("msg").textContent="Mot de passe incorrect.";}};
 $("btnStart").onclick=function(){var n=$("nom").value.trim(),p=$("prenom").value.trim(),c=$("classe").value.trim();if(!n||!p||!c){$("msg2").textContent="Complète ton nom, ton prénom et ta classe.";return;}
  V=D.variants[hash((n+p+c).toLowerCase())%D.variants.length];$("ident").style.display="none";$("exam").style.display="block";$("who2").textContent=p+" "+n+" – "+c;
  $("qs").innerHTML=V.questions.map(qHtml).join("");document.querySelectorAll("[data-test]").forEach(function(b){b.onclick=function(){var q=V.questions.filter(function(x){return x.id===b.getAttribute("data-test");})[0];var sec=b.closest("section");$("res_"+q.id).innerHTML=runSql(q,sec.querySelector("textarea").value);};});
  end=Date.now()+D.duree*60000;tick();timer=setInterval(tick,1000);};
 $("btnSubmit").onclick=function(){if(confirm("Rendre l'évaluation ? Tu ne pourras plus la modifier."))submit(false);};
 $("btnCopy").onclick=function(){$("code").select();try{document.execCommand("copy");$("copied").textContent="Copié ✔";}catch(e){}};
 $("btnDl").onclick=function(){var b=new Blob([$("code").value],{type:"text/plain"}),a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="rendu_"+D.exam+".txt";a.click();};
})();
