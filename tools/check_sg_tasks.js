// Показывает, как ученик видит задания из учебника: инструкция || предложение → ответ || перевод.
//   node tools/check_sg_tasks.js [g|c|t|o]
const fs = require('fs'), path = require('path');
global.window = {};
for (const f of ['schritte_grammar.js', 'schritte_grammar_a2.js', 'aberhallo_grammar.js', 'sg_generator.js', 'sg_tasks.js']) require(path.join(__dirname, '..', 'db', f));
const want = process.argv[2] || 'g';
const parse = l => { const f = l.split('|');
  return f[0] === 'g' ? { type: 'g', de: f[1], ans: f[2].split('/'), ru: f[3] } : f[0] === 'c' ? { type: 'c', de: f[1], ans: [f[2]], wrong: f[3].split(','), ru: f[4] }
    : f[0] === 'o' ? { type: 'o', de: f[1], ru: f[2] } : { type: 't', de: '', ru: f[1], ans: f.slice(2).join('|').split('||') }; };
for (const L of window.SG_LESSONS) for (const t of L.topics) for (const l of t.ex) {
  const it = parse(l);
  if (it.type === want) console.log(`${window.SG_TASK(it)} || ${it.de}${it.ans ? ' → ' + it.ans.join(' / ') : ''} || ${it.ru}`);
}
