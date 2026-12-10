(function(){var $=function(i){return document.getElementById(i);},S=SecuCore,P=[5,7,11,13,17,19,23];
 P.forEach(function(x){["p","q"].forEach(function(id){var o=document.createElement("option");o.value=x;o.textContent=x;$(id).appendChild(o);});});$("p").value=11;$("q").value=13;
 var K=null;
 function fillE(){var p=+$("p").value,q=+$("q").value,phi=(p-1)*(q-1),cur=$("e").value;$("e").innerHTML="";for(var e=3;e<phi;e++)if(S.gcd(e,phi)===1&&$("e").children.length<12){var o=document.createElement("option");o.value=e;o.textContent=e;$("e").appendChild(o);}if(cur&&$("e").querySelector("option[value='"+cur+"']"))$("e").value=cur;}
 function upd(){var p=+$("p").value,q=+$("q").value;if(p===q){$("keys").innerHTML="Choisis deux nombres premiers <b>différents</b>.";return;}K=S.rsaKeys(p,q,+$("e").value);if(!K){$("keys").textContent="e doit être premier avec φ.";return;}
  $("keys").innerHTML="n = p × q = <b>"+K.n+"</b> · φ = (p−1)(q−1) = <b>"+K.phi+"</b><br>Clé publique : (e = <b>"+K.e+"</b>, n = <b>"+K.n+"</b>) · Clé privée : (d = <b>"+K.d+"</b>, n = <b>"+K.n+"</b>) car e × d ≡ 1 (mod φ)";
  var t=$("m").value.toUpperCase().replace(/[^A-Z]/g,""),c=[],d="";for(var i=0;i<t.length;i++){var m=S.A.indexOf(t[i])+1,x=S.modPow(m,K.e,K.n);c.push(x);d+=S.A[S.modPow(x,K.d,K.n)-1];}
  $("enc").textContent=c.join(" ")||"…";$("dec").textContent=d||"…";
  var h=S.toyHash($("doc").value,K.n),s=S.modPow(h,K.d,K.n);$("sig").innerHTML="Empreinte (hash jouet) = <b>"+h+"</b> → signature = h<sup>d</sup> mod n = <b>"+s+"</b>";
  var h2=S.toyHash($("recu").value,K.n),v=S.modPow(s,K.e,K.n);$("ver").innerHTML=v===h2?"<div class='msg ok'>✅ Signature valide : le texte n'a pas été modifié et vient bien du détenteur de la clé privée.</div>":"<div class='msg ko'>❌ Signature invalide : le texte a été modifié (ou la signature est fausse).</div>";}
 ["p","q"].forEach(function(id){$(id).onchange=function(){fillE();upd();};});["e","m","doc","recu"].forEach(function(id){$(id).oninput=upd;$(id).onchange=upd;});fillE();$("e").value=7;upd();})();
