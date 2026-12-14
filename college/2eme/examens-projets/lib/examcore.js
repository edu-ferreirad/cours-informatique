(function(root){
 var te=new TextEncoder(),td=new TextDecoder();
 function norm(s){return String(s==null?"":s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9+=]/g,"");}
 function b64e(u8){var s="";for(var i=0;i<u8.length;i+=8192)s+=String.fromCharCode.apply(null,u8.subarray(i,i+8192));return btoa(s);}
 function b64d(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u;}
 async function key(pass,salt){var km=await crypto.subtle.importKey("raw",te.encode(pass),"PBKDF2",false,["deriveKey"]);
  return crypto.subtle.deriveKey({name:"PBKDF2",salt:salt,iterations:150000,hash:"SHA-256"},km,{name:"AES-GCM",length:256},false,["encrypt","decrypt"]);}
 async function enc(obj,pass){var salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12)),k=await key(pass,salt);
  var ct=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:iv},k,te.encode(JSON.stringify(obj))));return b64e(salt)+"."+b64e(iv)+"."+b64e(ct);}
 async function dec(s,pass){var p=s.split("."),k=await key(pass,b64d(p[0]));var pt=await crypto.subtle.decrypt({name:"AES-GCM",iv:b64d(p[1])},k,b64d(p[2]));return JSON.parse(td.decode(pt));}
 function crc(s){var c=0,i;for(i=0;i<s.length;i++){c=((c<<5)-c+s.charCodeAt(i))|0;}return (c>>>0).toString(16);}
 function makeCode(o){var j=b64e(te.encode(JSON.stringify(o)));return "EV."+j+"."+crc(j);}
 function parseCode(c){c=String(c).trim();var p=c.split(".");if(p.length!==3||p[0]!=="EV")throw new Error("Code illisible");if(crc(p[1])!==p[2])throw new Error("Code incomplet ou modifié");return JSON.parse(td.decode(b64d(p[1])));}
 function r2(v){return typeof v==="number"?Math.round(v*100)/100:v;}
 function sameResult(exp,got,ordered){if(!got||!got.values)return false;if(exp.cols.length!==got.columns.length)return false;
  var e=exp.rows.map(function(r){return JSON.stringify(r.map(r2));}),g=got.values.map(function(r){return JSON.stringify(r.map(r2));});if(e.length!==g.length)return false;
  if(!ordered){e.sort();g.sort();}for(var i=0;i<e.length;i++)if(e[i]!==g[i])return false;return true;}
 function readOnly(q){return /^\s*(select|with)\b/i.test(q);}
 function gradeQ(q,resp,runSql){
  var max=q.pts,got=0,det=[];
  if(q.type==="fields"){q.fields.forEach(function(f,i){var r=resp&&resp[i]!=null?resp[i]:"",ok=f.key.some(function(k){return norm(k)===norm(r)&&norm(r)!=="";});if(ok)got+=f.pts;det.push({ok:ok,rep:r,att:f.key[0]});});}
  else if(q.type==="multi"){var u=q.pts/q.items.length,tried=!!(resp&&resp.some(function(x){return x;}));q.items.forEach(function(it,i){var c=!!(resp&&resp[i]),ok=tried&&(c===it.vrai);if(ok)got+=u;det.push({ok:ok,rep:c?"coché":"non coché",att:it.vrai?"coché":"non coché"});});}
  else if(q.type==="sql"){var ok=false,rep=(resp||"").trim(),msg="";if(rep&&readOnly(rep)&&runSql){var r=runSql(q.dbsql,rep);if(r.error)msg=r.error;else ok=sameResult(q.expected,r.res,q.ordered);}else if(rep&&!readOnly(rep))msg="requête non autorisée";
   if(ok)got=q.pts;det.push({ok:ok,rep:rep,att:q.solution,msg:msg});}
  return {got:Math.round(got*100)/100,max:max,det:det};}
 function gradeExam(variant,answers,runSql){var tot=0,max=0,rows=[];variant.questions.forEach(function(q){var g=gradeQ(q,answers[q.id],runSql);tot+=g.got;max+=g.max;rows.push({id:q.id,titre:q.titre,got:g.got,max:g.max,det:g.det});});return {total:Math.round(tot*100)/100,max:max,rows:rows};}
 var api={norm:norm,enc:enc,dec:dec,makeCode:makeCode,parseCode:parseCode,gradeQ:gradeQ,gradeExam:gradeExam,sameResult:sameResult,b64d:b64d};
 if(typeof module!=="undefined"&&module.exports)module.exports=api;else root.ExamCore=api;
})(typeof window!=="undefined"?window:globalThis);
