(function(root){
  function round2(v){return typeof v==="number"?Math.round(v*100)/100:v;}
  function strip(s){return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9 ]/g," ").replace(/\s+/g," ").trim();}
  function sameResult(expected, got, ordered){
    if(!got||!got.values) return false;
    if(expected.cols.length!==got.columns.length) return false;
    var e=expected.rows.map(function(r){return JSON.stringify(r.map(round2));});
    var g=got.values.map(function(r){return JSON.stringify(r.map(round2));});
    if(e.length!==g.length) return false;
    if(!ordered){e.sort();g.sort();}
    for(var i=0;i<e.length;i++) if(e[i]!==g[i]) return false;
    return true;
  }
  function checkAnswer(input, accepted){
    var s=strip(input); if(!s) return false;
    return accepted.some(function(a){var t=strip(a);return s===t||s.split(" ").indexOf(t)>=0;});
  }
  function caesar(text, shift){
    return String(text).replace(/[a-z]/gi,function(c){var b=c<="Z"?65:97;return String.fromCharCode((c.charCodeAt(0)-b+shift+26*10)%26+b);});
  }
  function isReadOnly(sql){return /^\s*(select|with|pragma)\b/i.test(sql);}
  var api={round2:round2,strip:strip,sameResult:sameResult,checkAnswer:checkAnswer,caesar:caesar,isReadOnly:isReadOnly};
  if(typeof module!=="undefined"&&module.exports) module.exports=api; else root.LabCore=api;
})(typeof window!=="undefined"?window:this);
