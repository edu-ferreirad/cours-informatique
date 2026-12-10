(function(){
 var $=function(id){return document.getElementById(id);};
 var params=new URLSearchParams(location.search); var key=params.get("db")||"enquete"; var DB=window.LAB[key]||window.LAB.enquete; key=window.LAB[key]?key:"enquete";
 var SQLmod=null, db=null, cur=0, free=false;
 var store=function(){try{return JSON.parse(localStorage.getItem("lab_"+key))||{done:{},xp:0};}catch(e){return {done:{},xp:0};}};
 var save=function(s){try{localStorage.setItem("lab_"+key,JSON.stringify(s));}catch(e){}};
 var st=store(); var hinted={};
 function escapeHtml(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
 function newDb(){ if(db) db.close(); db=new SQLmod.Database(); db.run(DB.sql); }
 function table(r){ if(!r||!r.columns) return ""; var h="<table class='res'><tr>"+r.columns.map(function(c){return "<th>"+escapeHtml(c)+"</th>";}).join("")+"</tr>";
  r.values.slice(0,200).forEach(function(row){h+="<tr>"+row.map(function(v){return "<td>"+(v===null?"<i>NULL</i>":escapeHtml(v))+"</td>";}).join("")+"</tr>";});
  return h+"</table>"+(r.values.length>200?"<p>… "+r.values.length+" lignes</p>":"<p style='color:var(--mut)'>"+r.values.length+" ligne(s)</p>"); }
 function msg(cls,html){ $("feedback").innerHTML="<div class='msg "+cls+"'>"+html+"</div>"; }
 function updateTop(){ var n=DB.missions.length||1, d=Object.keys(st.done).length; $("xp").textContent=st.xp+" XP · "+d+"/"+n; $("prog").style.width=(100*d/n)+"%"; }
 function renderList(){ var ul=$("mlist"); ul.innerHTML=""; DB.missions.forEach(function(m,i){ var li=document.createElement("li");
   li.textContent=(st.done[m.id]?"✅ ":"🔎 ")+m.id+". "+m.titre; if(i===cur&&!free) li.className="cur"; if(st.done[m.id]) li.className+=" done";
   li.onclick=function(){free=false;cur=i;show();}; ul.appendChild(li);}); updateTop(); }
 function show(){ var m=DB.missions[cur]; $("mtitre").textContent="Mission "+m.id+" – "+m.titre; $("mtexte").textContent=m.texte;
  $("feedback").innerHTML=""; $("result").innerHTML=""; var isAns=m.type==="answer";
  $("sqlzone").style.display=isAns?"none":"block"; $("answerzone").style.display=isAns?"block":"none"; $("answer").value="";
  $("decoder").style.display=(key==="enquete"&&m.id===11)?"block":"none"; $("editor").value=""; renderList(); }
 function run(sql){ try{ var r=db.exec(sql); return {ok:true,res:r[0]||null,n:r.length}; }catch(e){ return {ok:false,err:e.message}; } }
 function done(m){ if(!st.done[m.id]){ var gain=hinted[m.id]?7:10; st.done[m.id]=true; st.xp+=gain; save(st); msg("ok","🎉 Bravo ! Mission réussie (+"+gain+" XP)."+(cur<DB.missions.length-1?" Passe à la suivante.":" <b>Toutes les missions sont terminées !</b> 🏆")); }
  else msg("ok","✅ Correct (mission déjà validée)."); renderList(); }
 function hint(){ var m=DB.missions[cur]; if(!hinted[m.id]){hinted[m.id]=true; st.xp=Math.max(0,st.xp-3); save(st); updateTop();} msg("info","💡 "+escapeHtml(m.hint)); }
 $("btnRun").onclick=function(){ var sql=$("editor").value.trim(); if(!sql) return msg("ko","Écris une requête d'abord."); if(!free&&!LabCore.isReadOnly(sql)) return msg("ko","Dans les missions, utilise SELECT. (Le mode libre autorise le reste.)");
  var r=run(sql); if(!r.ok) return msg("ko","❌ Erreur SQL : "+escapeHtml(r.err)); $("feedback").innerHTML=""; $("result").innerHTML=r.res?table(r.res):"<p>Requête exécutée.</p>"; if(free){ if(!/^\s*select/i.test(sql)) renderSchema(); } };
 $("btnCheck").onclick=function(){ if(free) return msg("info","Le mode libre n'a pas de validation : choisis une mission."); var m=DB.missions[cur]; var sql=$("editor").value.trim(); if(!sql) return msg("ko","Écris une requête d'abord.");
  if(!LabCore.isReadOnly(sql)) return msg("ko","Utilise SELECT dans les missions."); var r=run(sql); if(!r.ok) return msg("ko","❌ Erreur SQL : "+escapeHtml(r.err)); $("result").innerHTML=r.res?table(r.res):"";
  if(LabCore.sameResult(m.expected,r.res,m.ordered)) done(m); else msg("ko","Pas tout à fait… Compare les colonnes demandées, les lignes et l'ordre. Besoin d'aide ? Clique sur Indice."); };
 $("btnAnswer").onclick=function(){ var m=DB.missions[cur]; if(LabCore.checkAnswer($("answer").value,m.answers)) done(m); else msg("ko","Ce n'est pas la bonne réponse. Relis les résultats des missions précédentes !"); };
 $("btnHint").onclick=hint; $("btnHint2").onclick=hint;
 function renderSchema(){ var s=$("schema"); s.style.display="block"; if(!db){ s.innerHTML="<p>Le moteur SQL n'est pas encore chargé : patiente quelques secondes puis réessaie.</p>"; return; } var h="<h3>📚 Schéma de la base</h3>"; var t=db.exec("SELECT name FROM sqlite_master WHERE type='table' ORDER BY name")[0]; if(!t){ s.innerHTML="<h3>📚 Schéma de la base</h3><p>Aucune table pour l'instant : crée-en avec CREATE TABLE.</p>"; return; }
  t.values.forEach(function(row){ var n=row[0]; var info=db.exec("PRAGMA table_info("+n+")")[0]; var cnt=db.exec("SELECT COUNT(*) FROM "+n)[0].values[0][0];
   h+="<h4>"+n+" ("+cnt+" lignes)</h4><table class='res'><tr><th>colonne</th><th>type</th><th>clé</th></tr>"+info.values.map(function(c){return "<tr><td>"+c[1]+"</td><td>"+c[2]+"</td><td>"+(c[5]?"🔑 clé primaire":"")+"</td></tr>";}).join("")+"</table>"; });
  s.innerHTML=h; }
 $("btnSchema").onclick=function(){ var s=$("schema"); if(s.style.display==="block"){s.style.display="none";} else renderSchema(); };
 $("btnFree").onclick=function(){ free=true; $("mtitre").textContent="🧪 Mode libre"; $("mtexte").textContent="Écris n'importe quelle requête : SELECT, INSERT, UPDATE, DELETE… Rien ne sera enregistré. Utilise « Recommencer » pour restaurer la base."; $("sqlzone").style.display="block"; $("answerzone").style.display="none"; $("feedback").innerHTML=""; $("result").innerHTML=""; renderList(); renderSchema(); };
 $("btnReset").onclick=function(){ if(!confirm("Effacer ta progression et la base de ce jeu ?")) return; st={done:{},xp:0}; save(st); hinted={}; newDb(); free=false; cur=0; show(); };
 function decode(){ var s=parseInt($("decShift").value,10)||0; $("decOut").textContent=LabCore.caesar($("decIn").value,-s)||"…"; }
 $("decIn").oninput=decode; $("decShift").oninput=decode;
 $("titre").textContent=DB.titre+" – "+DB.sous; $("sous").textContent=DB.titre; $("histoire").textContent=DB.histoire; document.title=DB.titre+" – Laboratoire SQL";
 initSqlJs(window.WASM_B64?{wasmBinary:(function(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u;})(window.WASM_B64)}:{locateFile:function(f){return "../lib/"+f;}}).then(function(S){ SQLmod=S; newDb(); if(DB.missions.length===0){ $("btnFree").click(); } else { show(); } }).catch(function(e){ $("mtexte").textContent="Impossible de charger le moteur SQL : "+e; });
})();
