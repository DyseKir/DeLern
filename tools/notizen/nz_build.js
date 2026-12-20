// nz_words.txt + nz_match.json + nz_tr.txt + nz_gram.txt (+ roles_nz.json, overrides_nz.txt) → db/notizen.js
// Слова, которые уже есть на сайте или в учебнике, берутся оттуда (тот же id) — прогресс общий.
//
// Заголовок темы: @id|эмодзи|DE|RU|UK[|флаги через пробел]:
//   full        — «цельная» карточка: одна на тему (не делится на части речи), слова не убираются
//                 db/dedupe.js, хотя есть и в других карточках (прогресс общий);
//   theme=ID    — в какую тему «Карточек» попадает (по умолчанию notizen — «Мои записи»);
//   level=A2    — уровень карточек (по умолчанию A1);
//   rule=ID     — правило из db/grammar.js (кнопка «правило» на карточках);
//   refl=A|D    — возвратные глаголы: mich/dich (Akkusativ) или mir/dir (Dativ) — цветом в формах;
//   cols=a,b,…  — подписи к доп. полям строки nz_gram.txt (формы на карточке);
//                 поля «Präsens» и «Perfekt» становятся формами глагола (тест: инфинитив + Präsens + Perfekt).
// nz_gram.txt: ключ|RU|UK|пример DE|перевод примера|поле1|поле2|… — перевод, пример и формы именно
//   в этой цельной карточке (у общего слова в других карточках остаются свои). Если слова нигде нет,
//   эта строка заменяет строку в nz_tr.txt.
const fs = require('fs'), path = require('path');
const SP = __dirname, ROOT = path.join(__dirname, '..', '..');
global.window = { THEMES_DATA: [], EXAMPLES: {}, TRANSLATIONS_UK: {}, EXAMPLE_ROLES: {} };
require(path.join(ROOT, 'db', 'words.js'));
require(path.join(ROOT, 'db', 'irregular_verbs.js'));
require(path.join(ROOT, 'db', 'examples.js'));
require(path.join(ROOT, 'db', 'textbook.js'));
require(path.join(ROOT, 'db', 'textbook_a2.js'));
const known = new Set(), byId = {};
window.VOCAB_DATA.forEach(c => c.words.forEach(w => { known.add(w.id); if (!byId[w.id]) byId[w.id] = w; }));
const ALIASES = (() => { const src = fs.readFileSync(path.join(ROOT, 'db', 'aliases.js'), 'utf8'); const m = {}; src.replace(/^\s*(\w+):\s*'(\w+)'/gm, (_, a, b) => { m[a] = b; }); return m; })();
const HAS_EX = id => !!(window.EXAMPLES && window.EXAMPLES[id]);

// темы
const topics = [];
for (const l of fs.readFileSync(path.join(SP, 'nz_words.txt'), 'utf8').split(/\r?\n/)) {
  if (!l.startsWith('@')) continue;
  const [id, emoji, de, ru, uk, flags = ''] = l.slice(1).split('|');
  const F = {};
  flags.split(/\s+/).filter(Boolean).forEach(f => { const i = f.indexOf('='); if (i < 0) F[f] = true; else F[f.slice(0, i)] = f.slice(i + 1); });
  topics.push({ id, emoji, de, ru, uk, full: !!F.full, theme: F.theme || 'notizen', level: F.level || 'A1', rule: F.rule || null,
    refl: F.refl || null, cols: F.cols ? F.cols.split(',').map(s => s.replace(/_/g, ' ')) : [], pos: { n: [], v: [], a: [], o: [] }, ids: [] });
}
const entries = JSON.parse(fs.readFileSync(path.join(SP, 'nz_match.json'), 'utf8'));

// переводы и алиасы
const alias = {}, tr = {}, forceNew = new Set();   // @new ключ — отдельное слово (на сайте то же написание, другой смысл)
for (const l of fs.readFileSync(path.join(SP, 'nz_tr.txt'), 'utf8').split(/\r?\n/)) {
  if (!l.trim()) continue;
  if (l.startsWith('@new ')) { forceNew.add(l.slice(5).trim()); continue; }
  if (l.startsWith('@alias ')) { const [k, id] = l.slice(7).split('='); alias[k] = id; continue; }
  const [k, ru, uk, exDe, exRu] = l.split('|');
  if (tr[k]) throw new Error('dup tr ' + k);
  tr[k] = { ru, uk, exDe, exRu };
}
for (const id of Object.values(alias)) if (!known.has(id)) throw new Error('alias id missing ' + id);
// карточные переводы/примеры/формы для цельных тем: ключ|RU|UK|exDe|exRu|поля…  (# — комментарий)
const gram = {};
{
  const f = path.join(SP, 'nz_gram.txt');
  if (fs.existsSync(f)) for (const l of fs.readFileSync(f, 'utf8').split(/\r?\n/)) {
    if (!l.trim() || l.startsWith('#')) continue;
    const [k, ru, uk, exDe, exRu, ...cols] = l.split('|');
    if (gram[k]) throw new Error('dup gram ' + k);
    if (!ru || !uk || !exDe || !exRu) throw new Error('gram incomplete ' + k);
    gram[k] = { ru, uk, exDe, exRu, cols: cols.map(s => s.trim()) };
  }
}

// постоянная таблица ключ → id: id не сдвигаются при вставке слов
const IDS_FILE = path.join(SP, 'nz_ids.json');
const IDS = fs.existsSync(IDS_FILE) ? JSON.parse(fs.readFileSync(IDS_FILE, 'utf8')) : {};
let seq = Math.max(0, ...Object.values(IDS).map(v => +v.slice(3)));
const NEW = {}, EX = {}, UK = {}, CARD = {}, CEX = {}, missing = [], where = {}, usedGram = new Set();
for (const e of entries) {
  const key = (e.art ? e.art + ' ' : '') + e.word;
  const T = topics.find(x => x.id === e.topic);
  const disp = e.word.replace(/#\w+$/, '');
  const gk = T.full ? (gram[T.id + ':' + key] ? T.id + ':' + key : key) : null;   // «тема:ключ» — своя строка для одной темы
  const g = gk ? gram[gk] : null;
  if (T.full && !g) { missing.push('[gram] ' + key); continue; }
  if (g) usedGram.add(gk);
  let id = alias[key] || (forceNew.has(key) ? null : e.ref);
  if (id && ALIASES[id]) id = ALIASES[id];
  if (!id) {
    const t = tr[key] || (g && { ru: g.ru, uk: g.uk, exDe: g.exDe, exRu: g.exRu });
    if (!t) { missing.push(key); continue; }
    id = IDS[key] || ('nz_' + String(++seq).padStart(3, '0'));
    IDS[key] = id;
    if (!NEW[id]) {
      NEW[id] = { id, article: e.art || '-', word: disp, translation: t.ru };
      UK[id] = t.uk;
      if (t.exDe) EX[id] = [t.exDe, t.exRu];
    }
  }
  const prev = where[id];
  if (prev && prev !== e.topic && !T.full && !topics.find(x => x.id === prev).full) throw new Error('id in two topics: ' + key);
  if (!T.full) where[id] = e.topic;
  else if (!prev) where[id] = e.topic;
  if (T.full) {
    if (T.ids.includes(id)) throw new Error('id twice in ' + T.id + ': ' + key);
    T.ids.push(id);
    const base = NEW[id] || byId[id];
    const c = {};
    if (disp !== base.word) c.w = disp;
    c.t = g.ru; c.u = g.uk; c.x = [g.exDe, g.exRu];
    // у общего слова без примера пример из карточки становится общим
    if (!NEW[id] && !HAS_EX(id) && !EX[id]) EX[id] = [g.exDe, g.exRu];
    const rows = [], forms = {};
    g.cols.forEach((v, i) => {
      if (!v) return;
      const m = v.match(/^([^=]+)=(.+)$/);                 // «Подпись=значение» — своя подпись вместо подписи колонки
      const label = m ? m[1].trim() : (T.cols[i] || ''), val = m ? m[2].trim() : v;
      if (!m && label === 'Präsens') forms.praes = val; else if (!m && label === 'Perfekt' && T.cols.includes('Präsens')) forms.perf = val;
      else rows.push([label, val]);
    });
    if (forms.praes || forms.perf) { if (!forms.praes || !forms.perf) throw new Error('forms incomplete ' + key); c.f = forms; }
    if (rows.length) c.g = rows;
    (CARD[T.id] = CARD[T.id] || {})[id] = c;
    CEX[T.id + ':' + id] = g.exDe;
  } else if (!Object.values(T.pos).some(b => b.includes(id))) T.pos[e.pos].push(id);
}
if (missing.length) { console.log('MISSING TR:\n' + missing.join('\n')); process.exit(1); }
const unused = Object.keys(tr).filter(k => !IDS[k]);
if (unused.length) console.log('unused translations:', unused.join(', '));
const unusedG = Object.keys(gram).filter(k => !usedGram.has(k));
if (unusedG.length) console.log('unused gram:', unusedG.join(', '));

// члены предложения: spaCy + ручные правки (ключ — id слова или «тема:id» для примера цельной карточки)
const ROLES = {}, CROLES = {};
{
  const autoF = path.join(SP, 'roles_nz.json'), ovF = path.join(SP, 'overrides_nz.txt');
  const auto = fs.existsSync(autoF) ? JSON.parse(fs.readFileSync(autoF, 'utf8')) : {};
  const ov = {};
  const textOf = id => (EX[id] ? EX[id][0] : CEX[id]);
  if (fs.existsSync(ovF)) for (const line of fs.readFileSync(ovF, 'utf8').split(/\r?\n/)) {
    if (!line.trim()) continue;
    const i = line.indexOf(' | '), id = line.slice(0, i), marked = line.slice(i + 3);
    let plain = '', spans = [], pos = 0, m; const re = /\[([SVADEZ]) ([^\]]+)\]/g;
    while ((m = re.exec(marked))) { plain += marked.slice(pos, m.index); spans.push([plain.length, plain.length + m[2].length, m[1]]); plain += m[2]; pos = m.index + m[0].length; }
    plain += marked.slice(pos);
    if (textOf(id) == null) throw new Error('override for unknown ' + id);
    if (plain !== textOf(id)) throw new Error('text mismatch ' + id + ': ' + plain + ' <> ' + textOf(id));
    ov[id] = spans;
  }
  const enc = sp => sp.map(([a, b, r]) => r + a + ',' + b).join(' ');
  for (const id of Object.keys(EX)) { const sp = ov[id] || auto[id] || []; if (sp.length) ROLES[id] = enc(sp); }
  for (const k of Object.keys(CEX)) {
    const sp = ov[k] || auto[k] || [];
    if (!sp.length) continue;
    const [t, id] = k.split(':');
    CARD[t][id].r = enc(sp);
  }
}
const POSN = { n: ['Substantive', 'существительные', 'іменники'], v: ['Verben', 'глаголы', 'дієслова'],
               a: ['Adjektive', 'прилагательные', 'прикметники'], o: ['Sonstiges', 'другое', 'інше'] };
const THEMES = {
  notizen: { emoji: '📝', de: 'Meine Notizen', ru: 'Мои записи', uk: 'Мої записи', after: ['schritte', 'schritte3', 'schritte4', 'buecher', 'gramkarten'],
    note: ['Wörter aus deinen Notizen, Kursblättern und dem Wörterbuch, nach Themen sortiert.',
           'Слова из твоей тетради, листов с курса, словаря и картинок, разложены по темам.',
           'Слова з твого зошита, аркушів з курсу, словника і картинок, розкладені за темами.'] },
  buecher: { emoji: '📖', de: 'Mehr Wörter aus den Büchern', ru: 'Ещё слова из учебников', uk: 'Ще слова з підручників', after: ['schritte', 'schritte3', 'schritte4'],
    note: ['Wörter aus Texten, Übungen und Beispielsätzen von „Schritte“ und „Aber Hallo“, die nicht im Lernwortschatz stehen — nach Buch und Thema.',
           'Слова из текстов, упражнений и примеров «Schritte» и «Aber Hallo», которых нет в списках слов уроков, — по книгам и темам.',
           'Слова з текстів, вправ і прикладів «Schritte» та «Aber Hallo», яких немає у списках слів уроків, — за книгами й темами.'] },
  gramkarten: { emoji: '🧠', de: 'Grammatik in Karten', ru: 'Грамматика в карточках', uk: 'Граматика в картках', after: ['schritte', 'schritte3', 'schritte4', 'buecher'], keepAll: true,
    note: ['Wörter zu einem Grammatikthema: reflexive Verben mit mich oder mir, liegen oder legen, Verben mit Präposition, Konjunktionen. Auf jeder Karte stehen die Formen, und die Taste 📘 öffnet die Regel.',
           'Слова по одной грамматической теме: возвратные глаголы с mich или mir, liegen или legen, глаголы с предлогами, союзы. На каждой карточке есть формы, а кнопка 📘 открывает правило.',
           'Слова з однієї граматичної теми: зворотні дієслова з mich або mir, liegen або legen, дієслова з прийменниками, сполучники. На кожній картці є форми, а кнопка 📘 відкриває правило.'] },
};
const TOPIC_DATA = topics.map(T => {
  const o = { id: T.id, de: T.de, ru: T.ru, uk: T.uk, emoji: T.emoji };
  if (T.full) Object.assign(o, { full: 1, ids: T.ids }); else o.pos = Object.fromEntries(Object.entries(T.pos).filter(([, ids]) => ids.length));
  if (T.theme !== 'notizen') o.theme = T.theme;
  if (T.level !== 'A1') o.level = T.level;
  if (T.rule) o.rule = T.rule;
  if (T.refl) o.refl = T.refl;
  return o;
});
for (const T of topics) if (T.rule && !fs.readFileSync(path.join(ROOT, 'db', 'grammar.js'), 'utf8').includes('id: "' + T.rule + '"')) throw new Error('no rule ' + T.rule);
const usedThemes = [...new Set(topics.map(T => T.theme))];
for (const t of usedThemes) if (!THEMES[t]) throw new Error('unknown theme ' + t);

const out = `/* ══════════════════════════════════════════════════════════════
   МОИ ЗАПИСИ, «ЕЩЁ СЛОВА ИЗ УЧЕБНИКОВ» и «ГРАММАТИКА В КАРТОЧКАХ».
   Слова, которые уже есть на сайте или в учебнике, берутся ОТТУДА ЖЕ (тот же id):
   прогресс общий, в общем счёте каждое слово считается один раз.
   Цельные (грамматические) карточки — копии слов со своим переводом, примером и формами.
   Новые слова — id nz_NNN. Генерируется tools/notizen/nz_build.js — правки вносить там.
══════════════════════════════════════════════════════════════ */
(function () {
  const NEW = ${JSON.stringify(NEW).replace(/\},"/g, '},\n    "')};
  const TOPICS = ${JSON.stringify(TOPIC_DATA).replace(/\},\{"id"/g, '},\n    {"id"')};
  const CARD = ${JSON.stringify(CARD).replace(/\},"(nz_|a[12]_|tb)/g, '},\n    "$1')};
  const EX = ${JSON.stringify(EX).replace(/\],"/g, '],\n    "')};
  const UK = ${JSON.stringify(UK).replace(/","/g, '",\n    "')};
  const ROLES = ${JSON.stringify(ROLES).replace(/","/g, '",\n    "')};
  const POSN = ${JSON.stringify(POSN)};
  const THEMES = ${JSON.stringify(Object.fromEntries(usedThemes.map(t => [t, THEMES[t]])))};

  const byId = {};
  (window.VOCAB_DATA || []).forEach(c => (c.words || []).forEach(w => { if (!byId[w.id]) byId[w.id] = w; }));
  const keys = {};
  TOPICS.forEach(T => {
    const th = T.theme || 'notizen', level = T.level || 'A1';
    (keys[th] = keys[th] || []).push('notiz_' + T.id);
    const card = (p, words, name, name_ru, name_uk, extra) => window.VOCAB_DATA.push(Object.assign({
      level, category: 'notiz_' + T.id + '_' + p, textbook: true, group: T.id,
      name, name_ru, name_uk, group_title: [T.de, T.ru, T.uk], emoji: T.emoji, words,
    }, T.rule ? { ruleId: T.rule } : {}, extra || {}));
    if (T.full) {
      // цельная карточка: копии слов (id тот же — прогресс общий) со своим переводом, примером и формами
      const C = CARD[T.id] || {};
      const words = T.ids.map(id => {
        const b = NEW[id] || byId[id], c = C[id] || {};
        return b && Object.assign({}, b, { word: c.w || b.word, translation: c.t || b.translation, uk: c.u, ex: c.x, exRoles: c.r,
          gram: c.g, refl: T.refl, forms: c.f });
      }).filter(Boolean);
      if (words.length) card('v', words, T.de, T.ru, T.uk, { keepAll: true });
      return;
    }
    Object.entries(T.pos).forEach(([p, ids]) => {
      const words = ids.map(id => NEW[id] || byId[id]).filter(Boolean);
      if (!words.length) return;
      card(p, words, T.de + ' (' + POSN[p][0] + ')', T.ru + ' — ' + POSN[p][1], T.uk + ' — ' + POSN[p][2]);
    });
  });
  window.THEMES_DATA = window.THEMES_DATA || [];
  ['buecher', 'gramkarten', 'notizen'].forEach(th => {
    if (!keys[th]) return;
    const M = THEMES[th];
    const at = Math.max(...M.after.map(id => window.THEMES_DATA.findIndex(t => t.id === id))) + 1;   // после учебников
    window.THEMES_DATA.splice(at, 0, { id: th, emoji: M.emoji, de: M.de, ru: M.ru, uk: M.uk, cats: keys[th], textbook: true,
      idPrefix: 'nz_', note: M.note, keepAll: !!M.keepAll });
  });
  window.EXAMPLES = Object.assign(window.EXAMPLES || {}, EX);
  window.TRANSLATIONS_UK = Object.assign(window.TRANSLATIONS_UK || {}, UK);
  window.EXAMPLE_ROLES = Object.assign(window.EXAMPLE_ROLES || {}, ROLES);
})();
`;
fs.writeFileSync(path.join(ROOT, 'db', 'notizen.js'), out);
fs.writeFileSync(IDS_FILE, JSON.stringify(IDS, null, 1));
const shared = new Set(); topics.forEach(T => [...Object.values(T.pos).flat(), ...T.ids].forEach(id => { if (!NEW[id]) shared.add(id); }));
console.log('new', Object.keys(NEW).length, '| shared', shared.size, '| examples', Object.keys(EX).length, '| roles', Object.keys(ROLES).length,
  '| card examples', Object.keys(CEX).length, '| topics', topics.length,
  '| cards', topics.reduce((s, T) => s + (T.full ? 1 : Object.values(T.pos).filter(a => a.length).length), 0));
// примеры для разметки spaCy
if (process.argv.includes('--ex')) fs.writeFileSync(path.join(SP, 'ex_nz.json'), JSON.stringify(Object.assign(
  Object.fromEntries(Object.entries(EX).map(([k, v]) => [k, v[0]])), CEX)));
