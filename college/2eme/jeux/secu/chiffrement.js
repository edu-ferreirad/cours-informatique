(function(){var $=function(i){return document.getElementById(i);},S=SecuCore;
 function esc(s){return String(s).replace(/[&<>]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;"}[c];});}
 function chart(t){var cx=$("cv").getContext("2d"),f=S.freq(t),m=Math.max.apply(null,f.counts.concat([1]));cx.clearRect(0,0,760,220);cx.font="12px system-ui";cx.textAlign="center";
  f.counts.forEach(function(c,i){var h=c/m*160,x=15+i*28;cx.fillStyle="#ff6b78";cx.fillRect(x,190-h,20,h);cx.fillStyle="#fff";cx.fillText(S.A[i],x+10,208);if(c)cx.fillText(c,x+10,184-h);});}
 function upd(){var t=$("msg").value,k=parseInt($("k").value,10)||0,c=S.caesar(t,k);$("cOut").textContent=c;$("vOut").textContent=S.vigenere(t,$("vk").value);chart(c);$("kOut").innerHTML="";$("bOut").innerHTML="";}
 $("msg").oninput=upd;$("k").oninput=upd;$("vk").oninput=upd;
 $("brute").onclick=function(){var c=S.caesar($("msg").value,parseInt($("k").value,10)||0),h="";for(var i=1;i<26;i++)h+="<div><b>"+i+"</b> : "+esc(S.caesar(c,-i))+"</div>";$("bOut").innerHTML=h;};
 $("crack").onclick=function(){var c=S.caesar($("msg").value,parseInt($("k").value,10)||0),r=S.crackCaesar(c);$("kOut").innerHTML="<div class='msg ok'>Décalage trouvé : <b>"+r.shift+"</b><br>"+esc(r.text)+"</div><p style='color:var(--mut);font-size:.9rem'>Cela marche si le texte est assez long et contient beaucoup de E. Avec Vigenère, c'est beaucoup plus difficile.</p>";};
 upd();})();
