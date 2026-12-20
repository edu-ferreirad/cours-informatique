/* Révision en mode jeu - classes d'accueil (10ème et 11ème). S'appuie sur common.js (langue, mot de passe, fond animé).
   Interface et questions en fr, en, pt, es. La progression (XP, rangs, badges) reste dans le navigateur de l'élève. */
(function () {
  "use strict";
  var LV = String(window.RVC_LEVEL || "10"), KEY = "revision_cac_" + LV + "_v1", ROUND = 10, PRE = "../";
  var D = {
    fr: {rv_title10: "Révision – 10ème", rv_title11: "Révision – 11ème", rv_intro: "Choisis un thème : des manches de 10 questions, avec l’explication de chaque réponse et un lien vers le cours.",
      rv_pick: "Choisis un thème", rv_all: "Tout le cours", rv_n: "questions", rv_best: "meilleur score", rv_new: "pas encore joué", rv_themes: "← Thèmes", rv_qn: "question",
      rv_ok: "✅ Bravo ! +{n} XP", rv_ko: "❌ Pas tout à fait.", rv_next: "Question suivante →", rv_see: "Voir mon résultat", rv_done: "Manche terminée", rv_streak: "meilleure série",
      rv_bonus: "dont {n} de bonus sans faute", rv_todo: "À revoir", rv_again: "🔄 Nouvelle manche", rv_redo: "🔁 Rejouer mes erreurs", rv_home: "Thèmes",
      rv_m100: "Sans faute, impressionnant !", rv_m70: "Très bien, tu maîtrises l’essentiel.", rv_m50: "C’est un bon début, rejoue tes erreurs.", rv_m0: "Pas de panique : relis le cours et réessaie.",
      rv_open: "Relire le cours", rv_next_rank: "prochain rang", rv_max: "rang maximum", rv_badge: "🏅 Badge : ", rv_stars: "étoiles sur 3",
      ranks: ["Recrue", "Initié", "Confirmé", "Expert", "Maître"], b_first: "Première manche", b_perfect: "Sans faute", b_streak: "En feu (5 d’affilée)"},
    en: {rv_title10: "Review – 10th", rv_title11: "Review – 11th", rv_intro: "Pick a topic: rounds of 10 questions, with an explanation for each answer and a link to the lesson.",
      rv_pick: "Pick a topic", rv_all: "Whole course", rv_n: "questions", rv_best: "best score", rv_new: "not played yet", rv_themes: "← Topics", rv_qn: "question",
      rv_ok: "✅ Well done! +{n} XP", rv_ko: "❌ Not quite.", rv_next: "Next question →", rv_see: "See my result", rv_done: "Round finished", rv_streak: "best streak",
      rv_bonus: "including {n} perfect-round bonus", rv_todo: "To review", rv_again: "🔄 New round", rv_redo: "🔁 Replay my mistakes", rv_home: "Topics",
      rv_m100: "Perfect round, impressive!", rv_m70: "Very good, you know the essentials.", rv_m50: "A good start, replay your mistakes.", rv_m0: "Don’t worry: read the lesson again and retry.",
      rv_open: "Read the lesson again", rv_next_rank: "next rank", rv_max: "top rank", rv_badge: "🏅 Badge: ", rv_stars: "stars out of 3",
      ranks: ["Rookie", "Beginner", "Skilled", "Expert", "Master"], b_first: "First round", b_perfect: "Perfect round", b_streak: "On fire (5 in a row)"},
    pt: {rv_title10: "Revisão – 10.º ano", rv_title11: "Revisão – 11.º ano", rv_intro: "Escolhe um tema: rondas de 10 perguntas, com a explicação de cada resposta e uma ligação à aula.",
      rv_pick: "Escolhe um tema", rv_all: "Todo o curso", rv_n: "perguntas", rv_best: "melhor pontuação", rv_new: "ainda não jogado", rv_themes: "← Temas", rv_qn: "pergunta",
      rv_ok: "✅ Muito bem! +{n} XP", rv_ko: "❌ Não é bem isso.", rv_next: "Pergunta seguinte →", rv_see: "Ver o meu resultado", rv_done: "Ronda terminada", rv_streak: "melhor sequência",
      rv_bonus: "incluindo {n} de bónus sem erros", rv_todo: "A rever", rv_again: "🔄 Nova ronda", rv_redo: "🔁 Repetir os meus erros", rv_home: "Temas",
      rv_m100: "Sem erros, impressionante!", rv_m70: "Muito bem, dominas o essencial.", rv_m50: "É um bom começo, repete os teus erros.", rv_m0: "Calma: relê a aula e tenta de novo.",
      rv_open: "Reler a aula", rv_next_rank: "próximo nível", rv_max: "nível máximo", rv_badge: "🏅 Distintivo: ", rv_stars: "estrelas em 3",
      ranks: ["Recruta", "Iniciado", "Competente", "Especialista", "Mestre"], b_first: "Primeira ronda", b_perfect: "Sem erros", b_streak: "Em chamas (5 seguidas)"},
    es: {rv_title10: "Repaso – 10.º", rv_title11: "Repaso – 11.º", rv_intro: "Elige un tema: rondas de 10 preguntas, con la explicación de cada respuesta y un enlace a la clase.",
      rv_pick: "Elige un tema", rv_all: "Todo el curso", rv_n: "preguntas", rv_best: "mejor puntuación", rv_new: "aún sin jugar", rv_themes: "← Temas", rv_qn: "pregunta",
      rv_ok: "✅ ¡Muy bien! +{n} XP", rv_ko: "❌ No exactamente.", rv_next: "Siguiente pregunta →", rv_see: "Ver mi resultado", rv_done: "Ronda terminada", rv_streak: "mejor racha",
      rv_bonus: "incluidos {n} de bonificación sin fallos", rv_todo: "Para repasar", rv_again: "🔄 Nueva ronda", rv_redo: "🔁 Repetir mis errores", rv_home: "Temas",
      rv_m100: "¡Sin fallos, impresionante!", rv_m70: "Muy bien, dominas lo esencial.", rv_m50: "Es un buen comienzo, repite tus errores.", rv_m0: "Tranquilo: vuelve a leer la clase e inténtalo de nuevo.",
      rv_open: "Releer la clase", rv_next_rank: "siguiente rango", rv_max: "rango máximo", rv_badge: "🏅 Insignia: ", rv_stars: "estrellas de 3",
      ranks: ["Recluta", "Iniciado", "Competente", "Experto", "Maestro"], b_first: "Primera ronda", b_perfect: "Sin fallos", b_streak: "En racha (5 seguidas)"}
  };
  /* Les clés rv_* alimentent common.js (attribut data-i) */
  Object.keys(D).forEach(function (k) { Object.keys(D[k]).forEach(function (s) { if (typeof D[k][s] === "string") L[k][s] = D[k][s]; }); L[k].rv_title = D[k]["rv_title" + LV]; });

  /* cours -> pages de leçon du site (niveau, identifiant) */
  var LES = {
    rappel: [["all", "rappel"]], prev: [["10", "10-6-cours-de-prevention-de-base"], ["11", "11-6-cours-de-prevention-de-base"]],
    prot: [["10", "10-11-protection-des-donnees"], ["11", "11-9-protection-des-donnees"]], rech: [["10", "10-8-cours-de-recherche-internet"], ["11", "11-13-cours-de-recherche-internet"]],
    crypto: [["10", "crypto"]], algo: [["all", "algo"]], prog: [["all", "prog"]], texte: [["10", "texte"]],
    tab: [["10", "10-14-cours-de-tableur"], ["11", "11-14-cours-de-tableur"]], pres: [["10", "10-15-cours-intro-presentation"], ["11", "11-10-cours-intro-presentation"]],
    gimp: [["all", "gimp"]], brick: [["all", "brick"]], cv: [["11", "11-7-cours-de-cv"]], lettre: [["11", "11-8-cours-de-lettre"]]
  };
  var ORDER = [];
  var inLevel = function (l) { return (LES[l] || []).some(function (p) { return p[0] === "all" || p[0] === LV; }); };
  var ALL = [];
  ["start", "secu", "algo", "office", "creatif", "avenir"].forEach(function (k) {
    var t = RVC.themes[k]; if (!t) return;
    t.qs = t.qs.filter(function (q) { return inLevel(q.l); });
    if (t.qs.length) { ORDER.push(k); t.qs.forEach(function (q) { ALL.push(q); }); }
  });

  var S = {xp: 0, best: {}, badges: {}};
  try { var j = localStorage.getItem(KEY); if (j) Object.assign(S, JSON.parse(j)); } catch (e) {}
  var save = function () { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
  var RK = [0, 100, 250, 500, 900];
  var ST = null, root = null, hud = null;
  var q$ = function (id) { return document.getElementById(id); };
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return {"&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;"}[c]; }); };
  var shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var k = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[k]; a[k] = t; } return a; };
  var tx = function (k) { return (D[lang] || D.fr)[k]; };

  function rankInfo() { var i = 0; for (var k = 0; k < RK.length; k++) if (S.xp >= RK[k]) i = k; return {i: i, next: RK[i + 1]}; }
  function drawHud() {
    var r = rankInfo(), pct = r.next ? Math.round((S.xp - RK[r.i]) / (r.next - RK[r.i]) * 100) : 100;
    hud.innerHTML = '<div class="rk"><b>' + esc(tx("ranks")[r.i]) + '</b> · ' + S.xp + ' XP · ' + (r.next ? esc(tx("rv_next_rank")) + " : " + r.next + " XP" : esc(tx("rv_max"))) + '</div><div class="xpbar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><i style="width:' + pct + '%"></i></div>';
  }
  function toast(m) { var t = q$("rvtoast"), d = document.createElement("div"); d.textContent = m; t.appendChild(d); setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 3500); }
  function addXp(n) { S.xp += n; save(); drawHud(); }
  function badge(id) { if (S.badges[id]) return; S.badges[id] = 1; save(); toast(tx("rv_badge") + tx("b_" + id)); }

  function lessonTitle(id) {
    for (var s = 0; s < G_.length; s++) for (var i = 0; i < G_[s].items.length; i++) { var it = G_[s].items[i]; for (var f = 0; f < it.f.length; f++) if (it.f[f][1] === "lecon.html?id=" + id) return it.t[lang] || it.t.fr; }
    return id;
  }
  var G_ = G;
  function refHtml(x) {
    var ls = (LES[x.l] || []).filter(function (p) { return p[0] === "all" || p[0] === LV; }), d = L[lang];
    if (!ls.length) return "";
    var title = lessonTitle(ls[0][1]);
    var links = ls.map(function (p) { var lab = p[0] === "all" ? title : (p[0] === "10" ? d.n10 : d.n11); return '<a class="ref" href="' + PRE + 'lecon.html?id=' + encodeURIComponent(p[1]) + '">' + esc(lab) + "</a>"; }).join(" · ");
    return '<div class="refbox">📖 ' + esc(tx("rv_open")) + (ls[0][0] === "all" ? " : " : " « " + esc(title) + " » : ") + links + "</div>";
  }

  function home() {
    ST = null;
    var d = L[lang], cards = '<button type="button" class="card" data-t="tout"><span class="em">🎲</span><b>' + esc(tx("rv_all")) + "</b><small>" + ALL.length + " " + esc(tx("rv_n")) + " · " + (S.best.tout != null ? esc(tx("rv_best")) + " : " + S.best.tout + " %" : esc(tx("rv_new"))) + "</small></button>";
    ORDER.forEach(function (k) {
      var t = RVC.themes[k]; if (!t) return;
      cards += '<button type="button" class="card" data-t="' + k + '"><span class="em">' + t.e + "</span><b>" + esc(t.g[lang] || t.g.fr) + "</b><small>" + t.qs.length + " " + esc(tx("rv_n")) + " · " + (S.best[k] != null ? esc(tx("rv_best")) + " : " + S.best[k] + " %" : esc(tx("rv_new"))) + "</small></button>";
    });
    root.innerHTML = "<h2>" + esc(tx("rv_pick")) + '</h2><div class="grid">' + cards + "</div>";
    Array.prototype.forEach.call(root.querySelectorAll("button.card"), function (b) { b.onclick = function () { start(b.getAttribute("data-t"), null); }; });
  }
  function prep(x) { return {x: x, perm: shuffle([0, 1, 2])}; }
  function start(key, only) {
    var pool = key === "tout" ? ALL : RVC.themes[key].qs, list = only || shuffle(pool).slice(0, Math.min(ROUND, pool.length));
    ST = {key: key, items: list.map(prep), i: 0, score: 0, streak: 0, bestStreak: 0, missed: [], gained: 0, redo: !!only, done: false, chosen: null};
    renderQ();
  }
  function renderQ() {
    var it = ST.items[ST.i], a = it.x[lang] || it.x.fr, n = ST.items.length, ans = ST.chosen !== null;
    var opts = it.perm.map(function (p, k) {
      var cls = "opt";
      if (ans) { if (p === 0) cls += " right"; else if (k === ST.chosen) cls += " wrong"; }
      return '<button type="button" class="' + cls + '" data-k="' + k + '"' + (ans ? " disabled" : "") + '><span class="key">' + (k + 1) + "</span><span>" + esc(a[1 + p]) + "</span></button>";
    }).join("");
    var fb = "", nx = "";
    if (ans) {
      var ok = it.perm[ST.chosen] === 0;
      fb = '<div class="fb ' + (ok ? "ok" : "ko") + '"><b>' + esc(ok ? tx("rv_ok").replace("{n}", ST.lastGain) : tx("rv_ko")) + "</b><br>" + esc(a[4]) + refHtml(it.x) + "</div>";
      nx = '<button type="button" class="go" id="rvnext">' + esc(ST.i === n - 1 ? tx("rv_see") : tx("rv_next")) + "</button>";
    }
    var th = ST.key === "tout" ? tx("rv_all") : (RVC.themes[ST.key].g[lang] || RVC.themes[ST.key].g.fr);
    root.innerHTML = '<div class="rvtop"><button type="button" class="link" id="rvquit">' + esc(tx("rv_themes")) + "</button><span>" + esc(th) + " · " + esc(tx("rv_qn")) + " " + (ST.i + 1) + "/" + n + '</span><span>🔥 ' + ST.streak + '</span></div><div class="prog"><i style="width:' + Math.round(ST.i / n * 100) + '%"></i></div>' +
      '<div class="q"><h2>' + esc(a[0]) + '</h2><div class="opts">' + opts + '</div><div aria-live="polite">' + fb + "</div>" + nx + "</div>";
    q$("rvquit").onclick = home;
    Array.prototype.forEach.call(root.querySelectorAll(".opt"), function (b) { b.onclick = function () { answer(parseInt(b.getAttribute("data-k"), 10)); }; });
    var nb = q$("rvnext"); if (nb) { nb.onclick = function () { if (ST.i === n - 1) result(); else { ST.i++; ST.chosen = null; renderQ(); } }; nb.focus(); }
  }
  function answer(k) {
    if (!ST || ST.chosen !== null) return;
    var it = ST.items[ST.i], ok = it.perm[k] === 0;
    ST.chosen = k; ST.lastGain = 0;
    if (ok) { ST.score++; ST.streak++; if (ST.streak > ST.bestStreak) ST.bestStreak = ST.streak; ST.lastGain = 10 + (ST.streak >= 3 ? 5 : 0); ST.gained += ST.lastGain; addXp(ST.lastGain); if (ST.streak >= 5) badge("streak"); }
    else { ST.streak = 0; ST.missed.push(it.x); }
    renderQ();
  }
  function result() {
    var n = ST.items.length, pct = Math.round(ST.score / n * 100), stars = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 50 ? 1 : 0, bonus = 0;
    if (ST.score === n) { bonus = 20; ST.gained += bonus; addXp(bonus); badge("perfect"); }
    badge("first");
    if (!ST.redo && (S.best[ST.key] == null || pct > S.best[ST.key])) { S.best[ST.key] = pct; save(); }
    ST.done = true; ST.pct = pct; ST.stars = stars; ST.bonus = bonus; renderResult();
  }
  function renderResult() {
    var n = ST.items.length, msg = ST.pct === 100 ? tx("rv_m100") : ST.pct >= 70 ? tx("rv_m70") : ST.pct >= 50 ? tx("rv_m50") : tx("rv_m0");
    var miss = ST.missed.map(function (x) { var a = x[lang] || x.fr; return "<li><b>" + esc(a[0]) + "</b><br>" + esc(a[1]) + " — " + esc(a[4]) + refHtml(x) + "</li>"; }).join("");
    root.innerHTML = '<div class="q res"><h2>' + esc(tx("rv_done")) + '</h2><div class="stars" aria-label="' + ST.stars + " " + esc(tx("rv_stars")) + '"><span class="on">' + "★".repeat(ST.stars) + '</span><span class="offs">' + "★".repeat(3 - ST.stars) + '</span></div><p class="big">' + ST.score + " / " + n + " (" + ST.pct + " %)</p><p>" + esc(msg) + "</p><p>+" + ST.gained + " XP" + (ST.bonus ? " (" + esc(tx("rv_bonus").replace("{n}", ST.bonus)) + ")" : "") + " · " + esc(tx("rv_streak")) + " : " + ST.bestStreak + "</p>" +
      (miss ? "<h3>" + esc(tx("rv_todo")) + '</h3><ul class="miss">' + miss + "</ul>" : "") +
      '<div class="kb"><button type="button" class="go" id="rvagain">' + esc(tx("rv_again")) + "</button>" + (ST.missed.length ? '<button type="button" class="go sec" id="rvredo">' + esc(tx("rv_redo")) + "</button>" : "") + '<button type="button" class="go sec" id="rvhome">' + esc(tx("rv_home")) + "</button></div></div>";
    var key = ST.key, ms = ST.missed.slice();
    q$("rvagain").onclick = function () { start(key, null); };
    if (q$("rvredo")) q$("rvredo").onclick = function () { start(key, ms); };
    q$("rvhome").onclick = home;
  }
  document.addEventListener("keydown", function (e) {
    if (!ST || ST.done || e.ctrlKey || e.metaKey || e.altKey) return;
    var n = parseInt(e.key, 10);
    if (n >= 1 && n <= 3 && ST.chosen === null && root.querySelectorAll(".opt")[n - 1]) answer(n - 1);
  });

  window.onLang = function () {
    if (!root) return;
    document.title = L[lang].rv_title;
    drawHud();
    if (!ST) home(); else if (ST.done) renderResult(); else renderQ();
  };
  root = q$("rv"); hud = q$("rvhud");
  render(); /* common.js : met à jour les textes de la page puis appelle onLang */
})();
