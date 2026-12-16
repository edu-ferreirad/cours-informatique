/* jeu_commun.js : profil de joueur partagé par les jeux réseau (XP, rangs, badges), sons, confettis, fond Matrix */
const Kit = (function () {
  const KEY = 'reseau_jeux_v1';
  const S = {xp: 0, streak: 0, badges: {}, best: {}, mute: true};
  try { const j = localStorage.getItem(KEY); if (j) Object.assign(S, JSON.parse(j)); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
  const anim = {on: !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)};
  try { const a = localStorage.getItem(KEY + '_anim'); if (a !== null) anim.on = a === '1'; } catch (e) {}
  const listeners = [];

  const RANKS = [[0, 'Stagiaire', '📡'], [120, 'Technicien réseau', '🔧'], [320, 'Ingénieur routage', '🧭'], [620, 'Architecte réseau', '🏗️'], [1000, 'Maître du réseau', '👑']];
  const BADGES = {
    tuto:   ['🎓', 'Élève attentif', 'Terminer le tutoriel de routage'],
    win1:   ['📬', 'Premier paquet', 'Réussir une mission de routage'],
    perfect:['💎', 'Sans faute', 'Réussir une mission avec 3 étoiles'],
    streak3:['🔥', 'En feu', '3 missions parfaites d\'affilée'],
    m4:     ['🛡️', 'Survivant', 'Réussir la mission « Panne »'],
    m5:     ['🧭', 'Navigateur', 'Suivre un message de bout en bout'],
    split:  ['✂️', 'Réseau coupé', 'Couper le réseau en deux dans la mission finale'],
    quiz:   ['🧠', 'Cerveau réseau', '6/6 au quiz de routage'],
    dns:    ['📖', 'Annuaire vivant', 'Réussir les deux questions DNS du premier coup'],
    osi:    ['🧅', 'Roi de l\'oignon', 'Terminer le voyage du paquet'],
    osi3:   ['⭐', 'Livraison parfaite', 'Terminer le voyage avec 3 étoiles'],
    both:   ['🏆', 'Double champion', 'Terminer les deux jeux']
  };

  const css = `
  .hud{display:flex;align-items:center;gap:10px;flex-wrap:wrap;background:rgba(20,0,5,.93);border:1px solid #ff6666;border-radius:10px;padding:8px 12px;margin-bottom:10px;box-shadow:0 0 14px rgba(255,102,102,.25)}
  .hud .av{font-size:2rem;line-height:1;filter:drop-shadow(0 0 6px #ff6666)}
  .hud .hm{flex:1;min-width:170px}
  .hud .rk{color:#fff;font-weight:bold;letter-spacing:.5px}
  .hud .xpbar{height:9px;background:#33000d;border:1px solid #880022;border-radius:6px;overflow:hidden;margin:3px 0}
  .hud .xpbar i{display:block;height:100%;background:linear-gradient(90deg,#ff6666,#ffd166);transition:width .6s}
  .hud small{color:#ff9999;font-size:.75rem}
  .hud .chip{background:#1a0006;color:#ff9999;border:1px solid #880022;border-radius:16px;padding:5px 10px;cursor:pointer;font-size:.85rem}
  .hud .chip:hover{border-color:#ff6666;color:#fff}
  .xpfloat{position:fixed;z-index:9999;color:#ffd166;font-weight:bold;font-size:1.4rem;text-shadow:0 0 8px #ff6666;pointer-events:none;animation:xpup 1.4s ease-out forwards}
  @keyframes xpup{from{opacity:1;transform:translateY(0) scale(1)}to{opacity:0;transform:translateY(-70px) scale(1.4)}}
  .ktoast{position:fixed;right:14px;bottom:14px;z-index:9999;display:flex;flex-direction:column;gap:8px}
  .ktoast div{background:#1a0006;border:2px solid #ffd166;color:#fff;border-radius:10px;padding:10px 14px;box-shadow:0 0 18px rgba(255,209,102,.5);animation:tin .4s ease-out;max-width:300px}
  .ktoast b{color:#ffd166}
  @keyframes tin{from{transform:translateX(120%);opacity:0}to{transform:none;opacity:1}}
  .kov{position:fixed;inset:0;background:rgba(9,0,5,.85);z-index:9000;display:flex;align-items:center;justify-content:center;padding:14px}
  .kbox{background:#1a0006;border:2px solid #ff6666;border-radius:14px;padding:22px 26px;max-width:520px;width:100%;text-align:center;box-shadow:0 0 40px rgba(255,102,102,.5);animation:pop .35s ease-out;max-height:92vh;overflow:auto}
  @keyframes pop{from{transform:scale(.6);opacity:0}to{transform:none;opacity:1}}
  .kbox h2{margin:0 0 6px;color:#fff;font-size:1.6rem;letter-spacing:1px;text-shadow:0 0 12px #ff6666}
  .kbox .stars{font-size:2.6rem;color:#ffd166;text-shadow:0 0 14px #ffd166;letter-spacing:6px}
  .kbox .stars .off{color:#552233;text-shadow:none}
  .kbox p{color:#ff9999;line-height:1.45}
  .kbox .kb{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:14px}
  .kbox .kb button{background:#880022;color:#fff;border:1px solid #ff6666;border-radius:8px;padding:9px 16px;cursor:pointer;font-weight:bold;font-size:1rem}
  .kbox .kb button:hover{background:#ff6666;box-shadow:0 0 12px #ff6666}
  .kbox .kb button.sec{background:transparent}
  .kbl{display:grid;grid-template-columns:1fr;gap:6px;text-align:left;margin-top:10px}
  .kbl div{display:flex;gap:10px;align-items:center;padding:6px 8px;border:1px solid #66001a;border-radius:8px;color:#ff9999}
  .kbl div.got{border-color:#ffd166;color:#fff;background:rgba(255,209,102,.08)}
  .kbl div:not(.got){opacity:.45;filter:grayscale(1)}
  .kbl .e{font-size:1.6rem}
  .shake{animation:shk .4s}
  @keyframes shk{0%,100%{transform:none}20%{transform:translateX(-8px)}40%{transform:translateX(8px)}60%{transform:translateX(-6px)}80%{transform:translateX(6px)}}
  .flash{animation:fl .5s}
  @keyframes fl{0%{box-shadow:0 0 0 rgba(93,255,168,0)}30%{box-shadow:0 0 30px rgba(93,255,168,.9)}100%{box-shadow:0 0 0 rgba(93,255,168,0)}}
  `;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* ---------- rang / HUD ---------- */
  function rankInfo() {
    let r = 0; RANKS.forEach((x, i) => { if (S.xp >= x[0]) r = i; });
    const next = RANKS[r + 1];
    return {r, name: RANKS[r][1], emoji: RANKS[r][2], next, pct: next ? Math.round((S.xp - RANKS[r][0]) * 100 / (next[0] - RANKS[r][0])) : 100};
  }
  let hudEl = null;
  function renderHud() {
    if (!hudEl) return;
    const k = rankInfo(), nb = Object.keys(S.badges).length;
    hudEl.innerHTML = `<div class="hud"><div class="av">${k.emoji}</div>
      <div class="hm"><div class="rk">${k.name}</div><div class="xpbar"><i style="width:${k.pct}%"></i></div>
      <small>${S.xp} XP${k.next ? ' · prochain rang à ' + k.next[0] + ' XP' : ' · rang maximum !'}</small></div>
      <button class="chip" id="kitStreak" title="Missions parfaites d'affilée">🔥 <b>${S.streak}</b></button>
      <button class="chip" id="kitBadges" title="Mes badges">🏅 <b>${nb}/${Object.keys(BADGES).length}</b></button>
      <button class="chip" id="kitSnd" title="Sons">${S.mute ? '🔇 sons : non' : '🔊 sons : oui'}</button>
      <button class="chip" id="kitAnim" title="Animations">🎞️ animations : ${anim.on ? 'oui' : 'non'}</button></div>`;
    hudEl.querySelector('#kitBadges').onclick = showBadges;
    hudEl.querySelector('#kitSnd').onclick = () => { S.mute = !S.mute; save(); renderHud(); if (!S.mute) sfx('click'); };
    hudEl.querySelector('#kitAnim').onclick = () => { anim.on = !anim.on; try { localStorage.setItem(KEY + '_anim', anim.on ? '1' : '0'); } catch (e) {} matrixOn(anim.on); renderHud(); listeners.forEach(f => f(anim.on)); };
  }

  /* ---------- sons ---------- */
  let ac = null;
  function tone(f, t0, d, type, v) {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type || 'square'; o.frequency.value = f; g.gain.value = v || .06;
    g.gain.exponentialRampToValueAtTime(.0001, ac.currentTime + t0 + d);
    o.connect(g); g.connect(ac.destination); o.start(ac.currentTime + t0); o.stop(ac.currentTime + t0 + d + .02);
  }
  function sfx(name) {
    if (S.mute) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const seq = {click: [[520, 0, .06]], ok: [[660, 0, .09], [880, .09, .14]], bad: [[200, 0, .22, 'sawtooth']],
        win: [[523, 0, .12], [659, .12, .12], [784, .24, .12], [1046, .36, .3]], badge: [[880, 0, .1], [1175, .1, .3]], lost: [[300, 0, .15, 'sawtooth'], [180, .15, .35, 'sawtooth']]}[name] || [];
      seq.forEach(([f, t, d, ty]) => tone(f, t, d, ty));
    } catch (e) {}
  }

  /* ---------- effets ---------- */
  function floatText(txt) {
    const el = document.createElement('div'); el.className = 'xpfloat'; el.textContent = txt;
    const h = hudEl ? hudEl.getBoundingClientRect() : {left: 40, top: 40};
    el.style.left = (h.left + 60) + 'px'; el.style.top = (h.top + 30) + 'px';
    document.body.appendChild(el); setTimeout(() => el.remove(), 1500);
  }
  function toast(html) {
    let box = document.querySelector('.ktoast');
    if (!box){ box = document.createElement('div'); box.className = 'ktoast'; document.body.appendChild(box); }
    const d = document.createElement('div'); d.innerHTML = html; box.appendChild(d); setTimeout(() => d.remove(), 4500);
  }
  function confetti() {
    if (!anim.on) return;
    const cv = document.createElement('canvas'); cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:9500;pointer-events:none';
    cv.width = innerWidth; cv.height = innerHeight; document.body.appendChild(cv);
    const c = cv.getContext('2d'), cols = ['#ff6666', '#ffd166', '#5dffa8', '#66d9ff', '#fff', '#ff9999'];
    const ps = Array.from({length: 140}, () => ({x: cv.width / 2, y: cv.height * .4, vx: (Math.random() - .5) * 16, vy: -Math.random() * 15 - 3, s: 5 + Math.random() * 6, c: cols[Math.floor(Math.random() * cols.length)], r: Math.random() * 6}));
    let t = 0;
    (function f() {
      c.clearRect(0, 0, cv.width, cv.height);
      ps.forEach(p => { p.vy += .35; p.x += p.vx; p.y += p.vy; p.r += .2; c.fillStyle = p.c; c.save(); c.translate(p.x, p.y); c.rotate(p.r); c.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); c.restore(); });
      if (++t < 130) requestAnimationFrame(f); else cv.remove();
    })();
  }

  /* ---------- progression ---------- */
  function addXp(n, label) {
    if (!n) return;
    const before = rankInfo().r; S.xp += n; save(); renderHud(); floatText('+' + n + ' XP' + (label ? ' ' + label : ''));
    const after = rankInfo();
    if (after.r > before){ toast(`🎖️ Nouveau rang : <b>${after.emoji} ${after.name}</b> !`); sfx('badge'); }
  }
  function badge(id) {
    if (S.badges[id] || !BADGES[id]) return false;
    S.badges[id] = Date.now(); save(); renderHud();
    toast(`🏅 Badge débloqué : <b>${BADGES[id][0]} ${BADGES[id][1]}</b><br><small>${BADGES[id][2]}</small>`); sfx('badge');
    return true;
  }
  function setStreak(n) { S.streak = n; save(); renderHud(); }
  function setBest(k, v) { if (!(S.best[k] >= v)){ S.best[k] = v; save(); } }

  /* ---------- fenêtres ---------- */
  function overlay(o) {
    const ov = document.createElement('div'); ov.className = 'kov';
    ov.innerHTML = `<div class="kbox"><h2>${o.title || ''}</h2>${o.stars !== undefined ? `<div class="stars">${[1, 2, 3].map(i => `<span class="${i <= o.stars ? '' : 'off'}">★</span>`).join('')}</div>` : ''}${o.html || ''}<div class="kb"></div></div>`;
    const kb = ov.querySelector('.kb');
    (o.buttons || [{label: 'OK'}]).forEach(b => { const x = document.createElement('button'); x.textContent = b.label; if (b.sec) x.className = 'sec'; x.onclick = () => { ov.remove(); sfx('click'); b.fn && b.fn(); }; kb.appendChild(x); });
    document.body.appendChild(ov); return ov;
  }
  function win(o) {
    sfx('win'); confetti();
    return overlay({title: o.title, stars: o.stars, html: `<p>${o.sub || ''}</p>${o.xp ? `<p><b style="color:#ffd166;font-size:1.4rem">+${o.xp} XP</b></p>` : ''}`, buttons: o.buttons});
  }
  function showBadges() {
    overlay({title: '🏅 Mes badges', html: `<div class="kbl">${Object.keys(BADGES).map(id => `<div class="${S.badges[id] ? 'got' : ''}"><span class="e">${BADGES[id][0]}</span><span><b>${BADGES[id][1]}</b><br><small>${BADGES[id][2]}</small></span></div>`).join('')}</div>`, buttons: [{label: 'Fermer'}]});
  }

  /* ---------- fond Matrix ---------- */
  let mTimer = null, mCv = null, mCtx = null, drops = [];
  const chars = '0123456789ABCDEFHIJKLMNOPQRSTUVWXYZ<>/\\{}[]*&é"\'(-)=+', fs = 16, cols = ['#ffffff', '#ff9999', '#ff6666'];
  function mSize() { mCv.width = innerWidth; mCv.height = innerHeight; drops = Array(Math.ceil(mCv.width / fs)).fill(1); }
  function mDraw() {
    mCtx.fillStyle = 'rgba(9,0,5,0.08)'; mCtx.fillRect(0, 0, mCv.width, mCv.height); mCtx.font = fs + 'px monospace';
    drops.forEach((d, i) => {
      mCtx.fillStyle = cols[Math.floor(Math.random() * cols.length)];
      mCtx.fillText(chars.charAt(Math.floor(Math.random() * chars.length)), i * fs, d * fs);
      if (d * fs > mCv.height && Math.random() > .975) drops[i] = 0; drops[i]++;
    });
  }
  function matrixOn(on) {
    if (!mCv) return; clearInterval(mTimer);
    if (on) mTimer = setInterval(mDraw, 50); else { mCtx.fillStyle = '#090000'; mCtx.fillRect(0, 0, mCv.width, mCv.height); }
  }
  function init(o) {
    o = o || {};
    mCv = document.getElementById('matrix');
    if (mCv){ mCtx = mCv.getContext('2d'); mSize(); addEventListener('resize', mSize); matrixOn(anim.on); }
    hudEl = o.hud ? document.querySelector(o.hud) : null; renderHud();
  }
  return {S, anim, init, addXp, badge, setStreak, setBest, sfx, toast, confetti, overlay, win, showBadges, rankInfo, renderHud, onAnim: f => listeners.push(f), BADGES};
})();
