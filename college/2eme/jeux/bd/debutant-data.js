(function(root){
var DBSQL="CREATE TABLE clubs(id INTEGER PRIMARY KEY, nom TEXT);"+
"CREATE TABLE eleves(id INTEGER PRIMARY KEY, prenom TEXT, classe TEXT, age INTEGER, club_id INTEGER);"+
"INSERT INTO clubs VALUES(1,'Échecs'),(2,'Théâtre'),(3,'Robotique');"+
"INSERT INTO eleves VALUES(1,'Amir','2A',15,1),(2,'Lina','2A',16,2),(3,'Noah','2B',15,3),(4,'Mia','2B',15,1),(5,'Yanis','2C',16,3),"+
"(6,'Chloé','2C',15,2),(7,'Ethan','2A',16,3),(8,'Sofia','2B',16,1),(9,'Léo','2C',15,2),(10,'Zoé','2A',15,3);";

var STEPS=[
{t:"C'est quoi, une base de données ?",
 txt:"Imagine un classeur avec plusieurs feuilles Excel. Une base de données, c'est exactement ça : des <b>tables</b> (les feuilles). Chaque table a des <b>colonnes</b> (prenom, classe, age…) et des <b>lignes</b> (un élève par ligne).<br>Ici, tu as deux tables : <code>eleves</code> et <code>clubs</code>. Pour poser une question à la base, on écrit une phrase très courte en <b>SQL</b>. La plus simple : « montre-moi tout le contenu d'une table ».",
 ex:"SELECT * FROM clubs;", exnote:"Le <code>*</code> veut dire « toutes les colonnes ». Clique sur « Essayer l'exemple » pour voir la table clubs.",
 q:"À toi : affiche tout le contenu de la table <code>eleves</code>.", start:"SELECT * FROM ___;",
 hint:"Remplace ___ par le nom de la table qu'on veut voir : eleves.", sol:"SELECT * FROM eleves"},
{t:"Choisir les colonnes (SELECT)",
 txt:"<code>SELECT</code> veut dire « montre-moi ». Après SELECT, tu écris les colonnes qui t'intéressent (séparées par des virgules), puis <code>FROM</code> et le nom de la table. N'oublie pas le point-virgule à la fin.",
 ex:"SELECT prenom, age FROM eleves;", exnote:"Cet exemple n'affiche que deux colonnes sur cinq.",
 q:"À toi : affiche seulement les prénoms (une seule colonne).", start:"SELECT ___ FROM eleves;",
 hint:"La colonne des prénoms s'appelle prenom.", sol:"SELECT prenom FROM eleves"},
{t:"Filtrer avec WHERE",
 txt:"<code>WHERE</code> est un filtre : on garde seulement les lignes qui répondent à la condition. Les <b>textes</b> s'écrivent entre apostrophes (<code>'2A'</code>), les <b>nombres</b> sans apostrophes (<code>16</code>).",
 ex:"SELECT * FROM eleves WHERE age = 16;", exnote:"Seuls les élèves de 16 ans restent.",
 q:"À toi : affiche tous les élèves (toutes les colonnes) de la classe 2B.", start:"SELECT * FROM eleves WHERE ___;",
 hint:"La condition ressemble à classe = '...'. Pense aux apostrophes autour du texte.", sol:"SELECT * FROM eleves WHERE classe='2B'"},
{t:"Trier avec ORDER BY",
 txt:"<code>ORDER BY</code> range les résultats. Par défaut, du plus petit au plus grand (A→Z, 1→9). Ajoute <code>DESC</code> après la colonne pour inverser (Z→A, 9→1).",
 ex:"SELECT prenom, age FROM eleves ORDER BY age DESC;", exnote:"Les élèves les plus âgés apparaissent en premier.",
 q:"À toi : affiche les prénoms rangés dans l'ordre alphabétique.", start:"SELECT prenom FROM eleves ORDER BY ___;",
 hint:"On trie selon la colonne prenom.", sol:"SELECT prenom FROM eleves ORDER BY prenom", ordered:true},
{t:"Compter et regrouper",
 txt:"<code>COUNT(*)</code> compte des lignes. Avec <code>GROUP BY</code>, la base fait des <b>paquets</b> (un par valeur) et compte dans chaque paquet. Pense à un tri de cartes : un tas par classe, puis on compte chaque tas.",
 ex:"SELECT classe, COUNT(*) FROM eleves GROUP BY classe;", exnote:"Une ligne par classe, avec le nombre d'élèves.",
 q:"À toi : affiche chaque âge avec le nombre d'élèves de cet âge.", start:"SELECT age, COUNT(*) FROM eleves GROUP BY ___;",
 hint:"Les paquets se font sur la colonne age.", sol:"SELECT age, COUNT(*) FROM eleves GROUP BY age"},
{t:"Relier deux tables avec JOIN",
 txt:"Dans <code>eleves</code>, la colonne <code>club_id</code> ne contient qu'un numéro (1, 2 ou 3). Le nom du club est dans la table <code>clubs</code>. <code>JOIN</code> relie les deux tables ; après <code>ON</code>, on dit quelles colonnes se correspondent : <code>club_id</code> (dans eleves) = <code>id</code> (dans clubs).",
 ex:"SELECT eleves.classe, clubs.nom FROM eleves JOIN clubs ON eleves.club_id = clubs.id;", exnote:"On écrit table.colonne pour savoir de quelle table on parle.",
 q:"À toi : affiche le prénom des élèves du club « Robotique ».", start:"SELECT eleves.prenom FROM eleves JOIN clubs ON ___ WHERE clubs.nom = 'Robotique';",
 hint:"Après ON : eleves.club_id = clubs.id (comme dans l'exemple).", sol:"SELECT eleves.prenom FROM eleves JOIN clubs ON eleves.club_id = clubs.id WHERE clubs.nom='Robotique'"},
{t:"Modifier la base : INSERT, UPDATE, DELETE",
 txt:"Jusqu'ici, on a seulement regardé. On peut aussi modifier : <code>INSERT INTO</code> ajoute une ligne, <code>UPDATE</code> change des valeurs, <code>DELETE</code> supprime des lignes. ⚠️ Avec UPDATE et DELETE, mets toujours un <code>WHERE</code> : sans lui, <b>toutes</b> les lignes sont touchées ! Ici tu travailles sur une copie, tu ne peux rien casser.",
 ex:"UPDATE eleves SET classe = '2C' WHERE prenom = 'Amir';", exnote:"Cet exemple change la classe d'Amir ; le tableau en dessous montre la table eleves après la modification.", write:true,
 q:"À toi : ajoute l'élève Léa (id 11), classe 2A, 15 ans, club numéro 2.", start:"INSERT INTO eleves VALUES(11, ___, '2A', 15, 2);",
 hint:"Les 5 valeurs suivent l'ordre des colonnes : id, prenom, classe, age, club_id. Le prénom est un texte : entre apostrophes.",
 sol:"INSERT INTO eleves VALUES(11,'Léa','2A',15,2)", after:"SELECT COUNT(*) FROM eleves WHERE prenom='Léa' AND classe='2A' AND age=15 AND club_id=2", expected:[[1]]}
];

function rnd(v){return typeof v==="number"?Math.round(v*100)/100:v;}
function fresh(S){var d=new S.Database();d.run(DBSQL);return d;}
function lev(a,b){var m=[],i,j;for(i=0;i<=a.length;i++){m[i]=[i];}for(j=1;j<=b.length;j++)m[0][j]=j;for(i=1;i<=a.length;i++)for(j=1;j<=b.length;j++)m[i][j]=Math.min(m[i-1][j]+1,m[i][j-1]+1,m[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return m[a.length][b.length];}
function key(r){return JSON.stringify(r.map(rnd));}
function grade(S,step,sql){
 sql=String(sql||"").trim();
 if(!sql)return {ok:false,msg:"Écris d'abord une requête."};
 if(sql.indexOf("___")>=0)return {ok:false,msg:"Il reste des ___ : remplace-les par ta réponse."};
 var d=fresh(S),e=null;
 try{
  if(step.write){
   d.exec(sql);var r=d.exec(step.after);
   var ok=r.length&&JSON.stringify(r[0].values)===JSON.stringify(step.expected);
   return ok?{ok:true,msg:"Bravo, la ligne a bien été ajoutée !"}:{ok:false,msg:"La requête a marché, mais ce n'est pas encore le bon résultat. Relis la consigne."};
  }
  if(!/^\s*select\b/i.test(sql)){var w1=sql.split(/\s+/)[0];
   if(lev(w1.toUpperCase(),"SELECT")<=2)return {ok:false,msg:"Le premier mot doit s'écrire exactement SELECT (tu as écrit « "+w1+" »)."};
   return {ok:false,msg:"Ici, on demande seulement de regarder : la requête doit commencer par SELECT."};}
  var u=d.exec(sql),w=fresh(S).exec(step.sol);
  if(!u.length)return {ok:false,msg:"Ta requête ne renvoie aucune ligne. Vérifie la condition."};
  var a=u[0],b=w[0];
  if(a.columns.length!==b.columns.length)return {ok:false,msg:"Il n'y a pas le bon nombre de colonnes ("+a.columns.length+" au lieu de "+b.columns.length+")."};
  var x=a.values.map(key),y=b.values.map(key);
  if(x.length!==y.length)return {ok:false,msg:"Tu obtiens "+x.length+" ligne(s) au lieu de "+y.length+". Vérifie la condition."};
  if(!step.ordered){x.sort();y.sort();}
  for(var i=0;i<x.length;i++)if(x[i]!==y[i])return {ok:false,msg:step.ordered?"Les bonnes lignes, mais pas dans le bon ordre.":"Les lignes ne sont pas les bonnes. Relis la consigne."};
  return {ok:true,msg:"Bravo, c'est exactement le bon résultat !"};
 }catch(err){e=String(err.message||err);}
 return {ok:false,msg:"SQLite n'a pas compris : « "+e+" ». Regarde les virgules, les apostrophes et les noms de colonnes."};
}
var api={DBSQL:DBSQL,STEPS:STEPS,grade:grade,fresh:fresh};
if(typeof module!=="undefined"&&module.exports)module.exports=api;else root.BDD=api;
})(typeof window!=="undefined"?window:globalThis);
