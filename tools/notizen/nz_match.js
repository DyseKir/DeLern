// Сверяет nz_words.txt со словами сайта (db/words.js) и учебника (db/textbook.js) → nz_match.json
// Заголовок темы: @id|эмодзи|DE|RU|UK[|флаги]. Флаг full — «цельная» карточка (грамматическая):
// в ней одно и то же слово может стоять и в других темах. Слово#метка — то же написание, но отдельная
// запись (hängen#1 «вешать» / hängen#2 «висеть»); метка в карточке не видна.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
global.window = { THEMES_DATA: [], EXAMPLES: {}, TRANSLATIONS_UK: {}, EXAMPLE_ROLES: {} };
require(path.join(ROOT, 'db', 'words.js'));
require(path.join(ROOT, 'db', 'irregular_verbs.js'));
require(path.join(ROOT, 'db', 'textbook.js'));
require(path.join(ROOT, 'db', 'textbook_a2.js'));
const norm = s => s.toLowerCase().replace(/^sich\s+/, '').replace(/[.!?]/g, '').replace(/ß/g, 'ss').trim();
const idx = new Map();
const cats = window.VOCAB_DATA.slice().sort((a, b) => (a.mode === 'conjugation') - (b.mode === 'conjugation') || a.level.localeCompare(b.level));
for (const c of cats) for (const w of c.words) {
  if (w.id.startsWith('nz_')) continue;   // свои слова (их копии лежат в textbook_a2.js)
  const art = w.article && w.article !== '-' ? w.article : '';
  for (const k of [norm(w.word) + '|' + art, norm(w.word) + '|*']) if (!idx.has(k)) idx.set(k, w);
}
const out = [], seen = new Map(), un = [];
let topic = null, full = false;
for (const l of fs.readFileSync(path.join(__dirname, 'nz_words.txt'), 'utf8').split(/\r?\n/)) {
  if (!l.trim() || l.startsWith('#')) continue;
  if (l.startsWith('@')) { const h = l.slice(1).split('|'); topic = h[0]; full = /(^|\s)full(\s|$)/.test(h[5] || ''); continue; }
  const [pos, art, word] = l.split('|');
  const key = (art ? art + ' ' : '') + word;
  // одно слово — одна тема; в «цельных» темах повторы разрешены
  if (seen.has(key) && !(full || seen.get(key).full) || seen.has(key) && seen.get(key).topic === topic) throw new Error('word twice: ' + key);
  if (!seen.has(key) || full) seen.set(key, { topic, full });
  const bare = word.replace(/#\w+$/, '');
  const hit = idx.get(norm(bare) + '|' + (art || '')) || (!art && idx.get(norm(bare) + '|*'));
  out.push({ topic, pos, art, word, ref: hit ? hit.id : undefined, tr: hit ? hit.translation : undefined });
  if (!hit && !un.includes(key)) un.push(key);
}
fs.writeFileSync(path.join(__dirname, 'nz_match.json'), JSON.stringify(out));
console.log('total', out.length, 'matched', out.filter(e => e.ref).length, 'new', un.length);
console.log(un.join(' ; '));
