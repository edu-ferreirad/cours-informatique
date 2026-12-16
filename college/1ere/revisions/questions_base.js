/* Aides communes aux banques de questions.
   T(f,p,q,[bonne réponse, fausses…],explication) : QCM, la bonne réponse est toujours en premier (le moteur mélange).
   VF(f,p,q,vrai?,explication) : vrai/faux. f = code du PDF (voir files), p = numéro de diapositive. */
window.REVISION = window.REVISION || {};
window.RV = {
  T: function (f, p, q, o, e) { return {f: f, p: p, q: q, o: o, a: 0, e: e}; },
  VF: function (f, p, q, v, e) { return {f: f, p: p, q: q, o: ['Vrai', 'Faux'], a: v ? 0 : 1, e: e}; },
  add: function (key, titre, emoji, dir, files, qs) {
    qs.forEach(function (x) { x.f = files[x.f]; });
    window.REVISION[key] = {titre: titre, emoji: emoji, dir: dir, questions: qs};
  }
};
