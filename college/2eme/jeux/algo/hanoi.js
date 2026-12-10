(function(){var $=function(i){return document.getElementById(i);},cv=$("cv"),cx=cv.getContext("2d"),M=[],k=0,T=[],timer=null;
 function init(){clearInterval(timer);timer=null;var n=Math.min(7,Math.max(1,parseInt($("n").value,10)||3));M=AlgoCore.hanoi(n);k=0;T=[[],[],[]];for(var i=n;i>=1;i--)T[0].push(i);draw();}
 function move(){if(k>=M.length)return false;var m=M[k++];T[m[1]].push(T[m[0]].pop());draw();return true;}
 function draw(){cx.clearRect(0,0,770,300);var n=+$("n").value||3;for(var p=0;p<3;p++){var x=130+p*255;cx.fillStyle="#4a6a97";cx.fillRect(x-4,60,8,200);cx.fillRect(x-110,258,220,8);cx.fillStyle="#fff";cx.font="14px system-ui";cx.textAlign="center";cx.fillText("Tige "+(p+1),x,285);
  T[p].forEach(function(d,i){var w=24+d*(80/Math.max(n,1))*1.1;cx.fillStyle="hsl("+(d*50)+",80%,55%)";cx.fillRect(x-w/2,242-i*22,w,20);});}
  $("info").textContent="Coup "+k+" / "+M.length+"  (2ⁿ − 1 = "+(Math.pow(2,Math.min(7,Math.max(1,+$("n").value||3)))-1)+")"+(k===M.length&&k>0?" 🎉 Terminé !":"");}
 $("step").onclick=move;$("reset").onclick=init;$("n").onchange=init;$("play").onclick=function(){if(timer){clearInterval(timer);timer=null;return;}timer=setInterval(function(){if(!move()){clearInterval(timer);timer=null;}},350);};init();})();
