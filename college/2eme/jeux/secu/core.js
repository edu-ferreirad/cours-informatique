(function(root){
 var A="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
 function shiftChar(c,k){var u=c.toUpperCase(),i=A.indexOf(u);if(i<0)return c;var r=A[((i+k)%26+26)%26];return c===u?r:r.toLowerCase();}
 function caesar(t,k){return String(t).split("").map(function(c){return shiftChar(c,k);}).join("");}
 function vigenere(t,key,dec){var k=key.toUpperCase().replace(/[^A-Z]/g,"");if(!k)return t;var j=0;return String(t).split("").map(function(c){if(A.indexOf(c.toUpperCase())<0)return c;var s=A.indexOf(k[j%k.length]);j++;return shiftChar(c,dec?-s:s);}).join("");}
 function freq(t){var f=new Array(26).fill(0),n=0;String(t).toUpperCase().split("").forEach(function(c){var i=A.indexOf(c);if(i>=0){f[i]++;n++;}});return {counts:f,total:n};}
 function crackCaesar(t){var f=freq(t).counts,m=0;for(var i=1;i<26;i++)if(f[i]>f[m])m=i;var shift=((m-4)%26+26)%26;return {shift:shift,text:caesar(t,-shift)};}
 function gcd(a,b){while(b){var t=b;b=a%b;a=t;}return a;}
 function modPow(b,e,m){var r=1;b%=m;while(e>0){if(e&1)r=(r*b)%m;b=(b*b)%m;e>>=1;}return r;}
 function modInv(e,phi){for(var d=1;d<phi;d++)if((e*d)%phi===1)return d;return -1;}
 function rsaKeys(p,q,e){var n=p*q,phi=(p-1)*(q-1);if(gcd(e,phi)!==1)return null;return {n:n,phi:phi,e:e,d:modInv(e,phi)};}
 function toyHash(t,n){var h=7;String(t).split("").forEach(function(c){h=(h*31+c.charCodeAt(0))%n;});return h;}
 var api={caesar:caesar,vigenere:vigenere,freq:freq,crackCaesar:crackCaesar,gcd:gcd,modPow:modPow,modInv:modInv,rsaKeys:rsaKeys,toyHash:toyHash,A:A};
 if(typeof module!=="undefined"&&module.exports)module.exports=api;else root.SecuCore=api;
})(typeof window!=="undefined"?window:this);
