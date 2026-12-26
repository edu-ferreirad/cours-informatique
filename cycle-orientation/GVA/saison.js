(function(){
const d=jour().slice(5),h=new Date().getHours();
// [dernier jour, emoji, couleur, message]
const S=[['01-08','🎄','#e63950','Joyeuses fêtes'],['02-28','❄️','#4dabf7','Bel hiver'],['03-21','🌱','#69db7c','Bientôt le printemps'],['04-11','🐣','#f783ac','Joyeuses Pâques'],['06-09','🌸','#69db7c','Beau printemps'],['08-16','☀️','#ffd43b','Bel été'],['09-13','🎒','#ff6b2c','Bonne rentrée'],['10-18','🍂','#e8890c','Bel automne'],['11-01','🎃','#ff7b00','Joyeux Halloween'],['11-30','🍂','#e8890c','Bel automne'],['12-31','🎄','#e63950','Joyeuses fêtes']];
const [,e,c,m]=S.find(x=>d<=x[0]);

$('salut').textContent=e+' '+(h<18?'Bonjour':'Bonsoir')+(S_nom()?' '+S_nom():'')+' ! '+m+'.';
function S_nom(){return lire('capmission2',{}).ps||''}
})();
