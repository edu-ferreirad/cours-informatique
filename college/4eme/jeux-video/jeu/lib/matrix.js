(function(){var c=document.createElement("canvas");c.id="matrix";c.setAttribute("aria-hidden","true");c.style.cssText="position:fixed;left:0;top:0;width:100vw;height:100vh;max-width:none;border:0;border-radius:0;background:transparent;pointer-events:none;z-index:-1;display:block";document.body.insertBefore(c,document.body.firstChild);
var x=c.getContext("2d"),COL="#7a1018",F="11,11,30",BG="#0b0b1e",ch="01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワン",fs=16,W,H,n,d;
function size(){W=c.width=window.innerWidth;H=c.height=window.innerHeight;n=Math.ceil(W/fs);d=[];for(var i=0;i<n;i++)d[i]=Math.random()*H/fs;x.fillStyle=BG;x.fillRect(0,0,W,H);}
function tick(){x.fillStyle="rgba("+F+",.13)";x.fillRect(0,0,W,H);x.font=fs+"px monospace";for(var i=0;i<n;i++){x.fillStyle=Array.isArray(COL)?(i<n/2?COL[0]:COL[1]):COL;x.fillText(ch.charAt(Math.floor(Math.random()*ch.length)),i*fs,d[i]*fs);if(d[i]*fs>H&&Math.random()>.975)d[i]=0;d[i]++;}}
size();window.addEventListener("resize",size);
var off=false,tm=null,calm=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
try{off=localStorage.getItem("matrix_off")==="1";}catch(e){}
function start(){if(!tm&&!off&&!calm&&!document.hidden)tm=setInterval(tick,55);}
function stop(){clearInterval(tm);tm=null;}
if(calm){for(var k=0;k<60;k++)tick();}
var bt=document.createElement("button");bt.type="button";bt.setAttribute("aria-label","Activer ou couper l'animation de fond");
bt.style.cssText="position:fixed;right:10px;bottom:10px;z-index:5;background:#2a0d12;color:#ffe9ec;border:1px solid #6e1f2b;border-radius:20px;padding:6px 12px;font:13px system-ui;cursor:pointer;opacity:.85";
function paint(){c.style.display=off?"none":"";bt.textContent=off?"🌧️ Animation : non":"🌧️ Animation : oui";}
bt.onclick=function(){off=!off;try{localStorage.setItem("matrix_off",off?"1":"0");}catch(e){}paint();if(off)stop();else start();};
document.body.appendChild(bt);paint();start();
document.addEventListener("visibilitychange",function(){if(document.hidden)stop();else start();});})();