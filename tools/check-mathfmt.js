/* Checks the OpenStax-style equation display (shared games/brand/mathfmt.v1.js) in Sticky Molecules.
   Node, no browser:  ~/.local/node/bin/node tools/check-mathfmt.js
   Runs the game's own question generators (the LOGIC block of index.html) and the game's own display
   wrappers (the MATHFMT block) on thousands of questions in every course and topic, then fails if
   - the words a student reads changed (ddMath.verify),
   - a centered equation line is empty,
   - a unit, element symbol, phase label or formula letter came out italic,
   - a topic outside the colligative set was touched at all. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..'), html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const ddMath = require('../../games/brand/mathfmt.v1.js');
const cut = (a, b) => { const i = html.indexOf(a), j = html.indexOf(b, i); if (i < 0 || j < 0) throw new Error('missing ' + a); return html.slice(i, j + b.length); };

const ctx = { console, Math, Date, JSON, window: { ddMath }, state: { q: null } };
ctx.ddMath = ddMath; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, '../games/brand/chemparse.v1.js'), 'utf8'), ctx);
vm.runInContext(cut('/*LOGIC-START*/', '/*LOGIC-END*/') + '\nthis.__L = { OPTS, tilesFor, topicsFor, generate };', ctx);
vm.runInContext(cut('/*MATHFMT-START*/', '/*MATHFMT-END*/') + '\nthis.__M = { mT, mD, MATH_TOPICS };', ctx);
const { OPTS, tilesFor, topicsFor, generate } = ctx.__L, { mT, mD, MATH_TOPICS } = ctx.__M;

let n = 0, changed = 0, fails = 0; const seen = {};
const bad = (where, msg, before, after) => { fails++; const k = where + msg; seen[k] = (seen[k] || 0) + 1; if (seen[k] <= 2) console.log(`FAIL ${where}: ${msg}\n   before: ${String(before).slice(0, 220)}\n   after:  ${String(after).slice(0, 320)}`); };
/* letters that must stay upright: element symbols, units, phase labels */
const UPRIGHT = new Set(['C', 'H', 'O', 'N', 'S', 'F', 'B', 'I', 'L', 'g', 's', 'l', 'aq', 'kg', 'mol', 'atm', 'torr', 'Na', 'Cl', 'Ca', 'Mg', 'Br', 'Al', 'Fe']);
function inspect(where, before, after, topic) {
  n++;
  if (after !== before) changed++;
  if (!MATH_TOPICS.has(topic)) { if (after !== before) bad(where, 'non-math topic was changed', before, after); return; }
  const v = ddMath.verify(before, after); if (v.length) bad(where, v.join('; '), before, after);
  if (/<span class="dd-eq">\s*(<span class="dd-nw">\s*<\/span>\s*)*<\/span>/.test(after)) bad(where, 'empty equation line', before, after);
  for (const m of after.matchAll(/<i class="dd-v">([^<]*)<\/i>/g)) {
    const x = m[1], pre = after.slice(0, m.index), post = after.slice(m.index + m[0].length);
    if (UPRIGHT.has(x)) bad(where, `"${x}" in italic`, before, after);
    if (x === 'K' && !/^<sub>[fb]<\/sub>|^ (<i class="dd-v">)?m\b/.test(post)) bad(where, 'K (kelvin or potassium) in italic', before, after);
    if (/^\(?(s|l|g|aq)\)?$/.test(x) && /\($/.test(pre)) bad(where, 'phase label in italic', before, after);
    if (/[A-Za-z₀-₉]$/.test(pre) || /^[A-Za-z₀-₉]/.test(post)) bad(where, `"${x}" italic inside a word or formula`, before, after);
  }
  if (/class="dd-eq"/.test(after) && /^\s*<(button|option)/.test(before)) bad(where, 'equation block inside a button', before, after);
}

const N = +process.argv[2] || 250;
for (const course of ['3A', '1A', '3B']) {
  OPTS.course = course;
  for (const T of tilesFor(course)) for (const topic of topicsFor(T, course)) for (let k = 0; k < N; k++) {
    let q; try { q = generate(topic); } catch (e) { bad(course + ' ' + topic, 'throws ' + e.message, '', ''); continue; }
    ctx.state.q = q; const w = `${course} ${topic}`, t = q.topic || topic;
    const T_ = (f, s) => { if (s && typeof s === 'string') inspect(w + ' ' + f, s, mT(s), t); };
    const D_ = (f, s) => { if (s && typeof s === 'string') { inspect(w + ' ' + f, s, mD(s), t); } };
    T_('stem', q.stem); D_('tip', q.tip);
    q.parts.forEach(p => {
      T_('ask', p.ask); T_('answer', p.answer); D_('solution', p.solution); T_('note', p.note);
      [].concat(p.hint || []).forEach(h => T_('hint', h)); T_('hint2', p.hint2);
      (p.fields || []).forEach(f => T_('label', f.label));
      (p.choices || []).forEach(c => { T_('choice', c.html); D_('why', c.why); });
      (p.items || []).forEach(c => T_('item', c.html));
    });
  }
}
console.log(`check-mathfmt: ${n} strings from every course and topic, ${changed} typeset, ${fails} failures`);
process.exit(fails ? 1 : 0);
