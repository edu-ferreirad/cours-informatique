/* revision.js : moteur de révision en mode jeu pour la 1ère ECG (profil XP propre à la page de révision) */
(function () {
  'use strict';
  var KEY = 'revision_1ecg_v1';
  var S = {xp: 0, best: {}, badges: {}, anim: null};
  try { var j = localStorage.getItem(KEY); if (j) Object.assign(S, JSON.parse(j)); } catch (e) {}
  var save = function () { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (S.anim === null) S.anim = !reduce;

  var ROUND = 10;
  var RANKS = [[0, 'Figurant', '🎞️'], [100, 'Assistant', '🎬'], [250, 'Cadreur', '📹'], [500, 'Réalisateur', '🎥'], [900, 'Producteur', '🏆']];
  var BADGES = {
    first: ['🎯', 'Première manche', 'Terminer une manche'],
    perfect: ['💎', 'Sans faute', 'Réussir une manche à 100 %'],
    streak5: ['🔥', 'En feu', '5 bonnes réponses d\'affilée'],
    redo: ['🔁', 'Je persévère', 'Rejouer ses erreurs'],
    clap: ['🎬', 'Générique de fin', 'Valider les 7 maillons (70 % ou plus)']
  };
  var THEMES = [
    ['depart', '🎞️', 'Départ : arborescence et rendu'], ['affiche', '🖼️', 'Affiche : GIMP et résolution'],
    ['dossier', '📝', 'Dossier : plan d\'affaires'], ['crypto', '🔐', 'Code secret : cryptographie'],
    ['budget', '💶', 'Budget : tableur'], ['presentation', '🎤', 'Pitch : présentation'],
    ['python', '🐢', 'Animation : Python Turtle']
  ];
  var ALL = {emoji: '🎬', titre: 'Le grand final : tout le projet', questions: []};
  /* Racine du dossier 1ere/ : détectée dans l'adresse de la page, donc valable que revision/ soit dans 1ere/ ou à côté */
  var BASE = (function () {
    var p = window.location.pathname, i = p.indexOf('/1ere/');
    return i >= 0 ? p.slice(0, i + 6) : '../1ere/';
  })();
  function lnk(q) { return BASE + encodeURI(q.f ? q._d.dir + q.f : q._d.pdf) + '#page=' + q.p; }

  var $ = function (s) { return document.querySelector(s); };
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]; }); };
  var shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var k = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[k]; a[k] = t; } return a; };
  var app = $('#app');
  var G = null; /* état de la manche */

  /* ---------- profil ---------- */
  function rank() { var r = RANKS[0], nx = null; for (var i = 0; i < RANKS.length; i++) { if (S.xp >= RANKS[i][0]) { r = RANKS[i]; nx = RANKS[i + 1] || null; } } return {r: r, nx: nx}; }
  function hud() {
    var k = rank(), pct = k.nx ? Math.round((S.xp - k.r[0]) / (k.nx[0] - k.r[0]) * 100) : 100;
    $('#hud').innerHTML = '<span class="av" aria-hidden="true">' + k.r[2] + '</span>' +
      '<div class="hm"><div class="rk">' + esc(k.r[1]) + '</div><div class="xpbar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><i style="width:' + pct + '%"></i></div>' +
      '<small>' + S.xp + ' XP' + (k.nx ? ' · prochain rang : ' + k.nx[0] + ' XP' : ' · rang maximum') + '</small></div>' +
      '<button class="chip" id="badgesBtn" type="button">🏅 ' + Object.keys(S.badges).length + '/' + Object.keys(BADGES).length + '</button>' +
      '<button class="chip" id="animBtn" type="button"></button>';
    $('#badgesBtn').onclick = showBadges;
    $('#animBtn').onclick = function () { setAnim(!S.anim); };
    $('#animBtn').textContent = S.anim ? '✨ Animations : oui' : '⏸ Animations : non';
  }
  function toast(msg) { var t = $('#toast'); var d = document.createElement('div'); d.innerHTML = msg; t.appendChild(d); setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 3500); }
  function addXp(n) { S.xp += n; save(); hud(); }
  function badge(id) { if (S.badges[id]) return; S.badges[id] = 1; save(); hud(); toast('🏅 Badge : <b>' + esc(BADGES[id][1]) + '</b>'); }
  function showBadges() {
    var ov = document.createElement('div'); ov.className = 'ov';
    var rows = Object.keys(BADGES).map(function (id) { return '<div class="' + (S.badges[id] ? 'got' : '') + '"><span>' + BADGES[id][0] + '</span><span><b>' + esc(BADGES[id][1]) + '</b><br><small>' + esc(BADGES[id][2]) + '</small></span></div>'; }).join('');
    ov.innerHTML = '<div class="box" role="dialog" aria-label="Badges"><h2>Mes badges</h2><div class="bl">' + rows + '</div><div class="kb"><button type="button" id="closeB">Fermer</button></div></div>';
    document.body.appendChild(ov); $('#closeB').focus();
    var close = function () { document.body.removeChild(ov); };
    $('#closeB').onclick = close; ov.onclick = function (e) { if (e.target === ov) close(); };
  }

  /* ---------- animations (fond Matrix) ---------- */
  var cv = $('#matrix'), cx = cv.getContext('2d'), cols = 0, drops = [], timer = null;
  function size() { cv.width = window.innerWidth; cv.height = window.innerHeight; cols = Math.floor(cv.width / 16); drops = []; for (var i = 0; i < cols; i++) drops.push(Math.random() * cv.height / 16); }
  function draw() {
    cx.fillStyle = 'rgba(10,9,0,0.08)'; cx.fillRect(0, 0, cv.width, cv.height);
    var cl = ['#fffbe0', '#fff0a0', '#ffe066']; cx.font = '14px monospace';
    for (var i = 0; i < cols; i++) {
      cx.fillStyle = cl[Math.floor(Math.random() * cl.length)];
      cx.fillText('0123456789ABCDEFHIJKLMNOPQRSTUVWXYZ'.charAt(Math.floor(Math.random() * 36)), i * 16, drops[i] * 16);
      if (drops[i] * 16 > cv.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
  }
  function setAnim(on) {
    S.anim = on; save();
    document.body.classList.toggle('noanim', !on);
    if (timer) { clearInterval(timer); timer = null; }
    if (on) { size(); timer = setInterval(draw, 60); } else { cx.clearRect(0, 0, cv.width, cv.height); }
    var b = $('#animBtn'); if (b) b.textContent = on ? '✨ Animations : oui' : '⏸ Animations : non';
  }
  window.addEventListener('resize', function () { if (S.anim) size(); });

  /* ---------- accueil ---------- */
  function home() {
    G = null;
    var total = ALL.questions.length;
    var done = THEMES.filter(function (t) { return S.best[t[0]] != null && S.best[t[0]] >= 70; }).length;
    if (done === THEMES.length) badge('clap');
    var strip = '<div class="reel" aria-label="Ta production">' + THEMES.map(function (t) { var ok = S.best[t[0]] != null && S.best[t[0]] >= 70; return '<span class="' + (ok ? 'ok' : '') + '" title="' + esc(t[2]) + '">' + (ok ? '✅' : t[1]) + '</span>'; }).join('<i>→</i>') + '</div><p class="sub">Ta production : <b>' + done + '/' + THEMES.length + '</b> maillons validés (70 % ou plus).</p>';
    var cards = (total ? '<button class="card" type="button" data-t="tout"><div class="em">🎬</div><b>Le grand final : tout le projet</b><small>' + total + ' questions mélangées · ' + (S.best.tout != null ? 'meilleur score : ' + S.best.tout + ' %' : 'pas encore joué') + '</small></button>' : '') + THEMES.map(function (t) {
      var d = window.REVISION && window.REVISION[t[0]];
      if (!d) return '<div class="card off"><div class="em">' + t[1] + '</div><b>' + esc(t[2]) + '</b><small>Bientôt disponible</small></div>';
      var best = S.best[t[0]];
      return '<button class="card" type="button" data-t="' + t[0] + '"><div class="em">' + t[1] + '</div><b>' + esc(t[2]) + '</b><small>' + d.questions.length + ' questions · ' + (best != null ? 'meilleur score : ' + best + ' %' : 'pas encore joué') + '</small></button>';
    }).join('');
    app.innerHTML = '<h2>Choisis un maillon du projet</h2><p class="sub">Manches de ' + ROUND + ' questions. Chaque erreur est expliquée, avec un renvoi vers le cours.</p>' + strip + '<div class="grid">' + cards + '</div>';
    Array.prototype.forEach.call(app.querySelectorAll('button.card'), function (b) { b.onclick = function () { start(b.getAttribute('data-t'), null); }; });
  }

  /* ---------- manche ---------- */
  function prepare(q) {
    var opts = q.o.map(function (t, i) { return {t: t, ok: i === q.a}; });
    if (q.o.length > 2) opts = shuffle(opts); /* vrai/faux : on garde l'ordre */
    return {q: q.q, e: q.e, p: q.p, opts: opts};
  }
  function start(theme, only) {
    var d = theme === 'tout' ? ALL : window.REVISION[theme];
    var base = only || shuffle(d.questions).slice(0, Math.min(ROUND, d.questions.length));
    G = {theme: theme, d: d, list: base.map(function (q) { return {src: q, p: prepare(q)}; }), i: 0, score: 0, streak: 0, bestStreak: 0, missed: [], gained: 0, redo: !!only, locked: false};
    question();
  }
  function question() {
    var it = G.list[G.i], p = it.p, n = G.list.length;
    var opts = p.opts.map(function (o, k) { return '<button class="opt" type="button" data-k="' + k + '"><span class="key">' + (k + 1) + '</span><span>' + esc(o.t) + '</span></button>'; }).join('');
    app.innerHTML = '<div class="top"><button class="link" type="button" id="quit">← Thèmes</button><span>' + it.src._d.emoji + ' ' + esc(it.src._d.titre) + ' · question ' + (G.i + 1) + '/' + n + '</span><span class="sc">🔥 ' + G.streak + '</span></div>' +
      '<div class="prog"><i style="width:' + Math.round(G.i / n * 100) + '%"></i></div>' +
      '<div class="q"><h2>' + esc(p.q) + '</h2><div class="opts">' + opts + '</div><div id="fb" class="fb" aria-live="polite"></div><div id="nx"></div></div>';
    G.locked = false;
    $('#quit').onclick = home;
    Array.prototype.forEach.call(app.querySelectorAll('.opt'), function (b) { b.onclick = function () { answer(parseInt(b.getAttribute('data-k'), 10)); }; });
  }
  function answer(k) {
    if (!G || G.locked) return; G.locked = true;
    var it = G.list[G.i], p = it.p, ok = p.opts[k].ok;
    Array.prototype.forEach.call(app.querySelectorAll('.opt'), function (b, i) {
      b.disabled = true;
      if (p.opts[i].ok) b.classList.add('right'); else if (i === k) b.classList.add('wrong');
    });
    var gain = 0;
    if (ok) {
      G.score++; G.streak++; if (G.streak > G.bestStreak) G.bestStreak = G.streak;
      gain = 10 + (G.streak >= 3 ? 5 : 0); G.gained += gain; addXp(gain);
      if (G.streak >= 5) badge('streak5');
    } else { G.streak = 0; G.missed.push(it.src); document.body.classList.contains('noanim') || shake(); }
    var link = 'diapo ' + p.p;
    $('#fb').className = 'fb ' + (ok ? 'ok' : 'ko');
    $('#fb').innerHTML = '<b>' + (ok ? '✅ Bravo ! +' + gain + ' XP' : '❌ Pas tout à fait.') + '</b><br>' + esc(p.e) + ' <a href="' + esc(lnk(it.src)) + '" target="_blank" rel="noopener">📖 Relire la ' + link + '</a>';
    var last = G.i === G.list.length - 1;
    $('#nx').innerHTML = '<button class="go" type="button" id="next">' + (last ? 'Voir mon résultat' : 'Question suivante →') + '</button>';
    var nb = $('#next'); nb.focus();
    nb.onclick = function () { if (last) result(); else { G.i++; question(); } };
  }
  function shake() { var q = $('.q'); if (!q) return; q.classList.remove('shake'); void q.offsetWidth; q.classList.add('shake'); }

  function result() {
    var n = G.list.length, pct = Math.round(G.score / n * 100);
    var stars = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 50 ? 1 : 0;
    var bonus = 0;
    if (G.score === n) { bonus = 20; addXp(bonus); G.gained += bonus; badge('perfect'); }
    badge('first'); if (G.redo) badge('redo');
    if (!G.redo && (S.best[G.theme] == null || pct > S.best[G.theme])) { S.best[G.theme] = pct; save(); }
    var starsHtml = '<span class="on">' + '★'.repeat(stars) + '</span><span class="offs">' + '★'.repeat(3 - stars) + '</span>';
    var msg = pct === 100 ? 'Sans faute, impressionnant !' : pct >= 70 ? 'Très bien, tu maîtrises l\'essentiel.' : pct >= 50 ? 'C\'est un bon début, rejoue tes erreurs.' : 'Pas de panique : relis les diapos du maillon et retente.';
    var miss = G.missed.map(function (q) { return '<li><b>' + esc(q.q) + '</b><br>' + esc(q.e) + ' <a href="' + esc(lnk(q)) + '" target="_blank" rel="noopener">📖 diapo ' + q.p + '</a></li>'; }).join('');
    app.innerHTML = '<div class="q res"><h2>Manche terminée</h2><div class="stars" aria-label="' + stars + ' étoiles sur 3">' + starsHtml + '</div>' +
      '<p class="big">' + G.score + ' / ' + n + ' (' + pct + ' %)</p><p>' + msg + '</p><p>+' + G.gained + ' XP' + (bonus ? ' (dont ' + bonus + ' de bonus sans faute)' : '') + ' · meilleure série : ' + G.bestStreak + '</p>' +
      (miss ? '<h3>À revoir</h3><ul class="miss">' + miss + '</ul>' : '') +
      '<div class="kb"><button class="go" type="button" id="again">🔄 Nouvelle manche</button>' + (G.missed.length ? '<button class="go sec" type="button" id="redo">🔁 Rejouer mes erreurs</button>' : '') + '<button class="go sec" type="button" id="home">Thèmes</button></div></div>';
    var th = G.theme, ms = G.missed.slice();
    $('#again').onclick = function () { start(th, null); };
    if ($('#redo')) $('#redo').onclick = function () { start(th, ms); };
    $('#home').onclick = home;
  }

  document.addEventListener('keydown', function (e) {
    if (!G || e.ctrlKey || e.metaKey || e.altKey) return;
    var n = parseInt(e.key, 10);
    if (n >= 1 && n <= 4 && !G.locked && $('.opt')) { var o = app.querySelectorAll('.opt')[n - 1]; if (o) answer(n - 1); }
  });

  Object.keys(window.REVISION || {}).forEach(function (k) {
    var d = window.REVISION[k];
    d.questions.forEach(function (q) { q._d = d; ALL.questions.push(q); });
  });
  var back = $('#back'); if (back) back.href = BASE + 'index.html';
  hud(); setAnim(S.anim); home();
})();
