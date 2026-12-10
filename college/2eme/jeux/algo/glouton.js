(function(){var $=function(i){return document.getElementById(i);};
 function show(el,r){el.innerHTML=r.rest?"<p>Impossible ❌</p>":"<p class='big'>"+r.coins.length+" pièce(s)</p><p>"+r.coins.map(function(c){return "<span class='tag'>"+c+"</span>";}).join(" ")+"</p>";}
 function go(){var a=Math.max(1,parseInt($("amount").value,10)||1),coins=$("sys").value.split(",").map(Number),g=AlgoCore.greedy(a,coins),o=AlgoCore.optimal(a,coins);show($("g"),g);show($("o"),o);
  var v=$("verdict");if(g.rest===0&&g.coins.length===o.coins.length)v.innerHTML="<div class='msg ok'>✅ Ici, le glouton trouve la solution optimale.</div>";
  else if(g.rest>0)v.innerHTML="<div class='msg ko'>❌ Le glouton échoue : il reste "+g.rest+".</div>";
  else v.innerHTML="<div class='msg ko'>⚠️ Le glouton donne "+g.coins.length+" pièces alors que le minimum est "+o.coins.length+" : <b>glouton n'est pas toujours optimal !</b> Essaie 6 avec les pièces 1, 3, 4.</div>";}
 $("go").onclick=go;$("sys").onchange=function(){if(this.value==="1,3,4")$("amount").value=6;go();};go();})();
