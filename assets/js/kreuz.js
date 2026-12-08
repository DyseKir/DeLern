/* ══════════════════════════════════════════════════════════════
   КРОССВОРДЫ ПО ТЕМАМ (Kreuzworträtsel)
   Темы — те же, что в «Карточках» (THEMES_DATA), слова — из VOCAB_FULL.
   Подсказка — перевод (RU/UK) и артикль, ответ — немецкое слово без артикля.
   Сетка строится заново каждый раз: слова пересекаются по общим буквам.
   Прогресс: prog['kw_<тема>'] = { n: решено кроссвордов, updatedAt }.
══════════════════════════════════════════════════════════════ */
const KW = { view: 'pick', theme: null, sub: 'all', size: 12, pz: null, cur: null, dir: 'a' };
const KW_SIZES = [[8, 'Klein', 'Маленький', 'Малий'], [12, 'Mittel', 'Средний', 'Середній'], [16, 'Groß', 'Большой', 'Великий']];
const KW_MAX_W = 13, KW_MAX_H = 15;
const kwUp = s => String(s).split('').map(ch => ch === 'ß' ? 'ß' : ch.toUpperCase()).join('');
const kwRand = a => a[Math.floor(Math.random() * a.length)];
function kwShuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

/* ── слова темы ── */
function kwThemeCats(th) { return (window.VOCAB_FULL || window.VOCAB_DATA || []).filter(c => !c.mode && themeOfCat(c).id === th.id); }
function kwSubKey(c) { return c.group || catBaseKey(c); }
function kwSubName(c) {
  if (c.group_title) return lstr(c.group_title[0], c.group_title[1], c.group_title[2] || c.group_title[1]);
  return lstr(String(c.name || '').replace(/\s*\(.*\)\s*$/, ''), String(c.name_ru || c.name || '').replace(/\s+—\s+.*$/, ''), String(c.name_uk || c.name_ru || c.name || '').replace(/\s+—\s+.*$/, ''));
}
function kwEntries(cats) {
  const UK = window.TRANSLATIONS_UK || {}, seen = new Set(), out = [];
  cats.forEach(c => (c.words || []).forEach(w => {
    const word = String(w.word || '').trim();
    if (!/^[A-Za-zÄÖÜäöüß]{3,12}$/.test(word)) return;
    const ans = kwUp(word);
    if (seen.has(ans)) return;
    const clue = String((lang === 'uk' && (w.uk || UK[w.id])) || w.translation || '').trim();
    if (!clue) return;
    seen.add(ans);
    out.push({ id: w.id, word, art: w.article && w.article !== '-' ? w.article : '', ans, clue });
  }));
  return out;
}
function kwSubs(th) {
  const m = new Map();
  kwThemeCats(th).forEach(c => { const k = kwSubKey(c); if (!m.has(k)) m.set(k, { key: k, name: kwSubName(c), emoji: c.emoji, cats: [] }); m.get(k).cats.push(c); });
  return [...m.values()].map(s => ({ ...s, n: kwEntries(s.cats).length })).filter(s => s.n >= 5);
}

/* ── генератор сетки ── */
function kwTryBuild(words, target) {
  const grid = new Map(), placed = [];
  const at = (r, c) => grid.get(r + ',' + c);
  let minR = 0, maxR = 0, minC = 0, maxC = 0;
  const fits = (w, r, c, dir) => {
    const dr = dir === 'd' ? 1 : 0, dc = dir === 'a' ? 1 : 0, L = w.ans.length;
    if (at(r - dr, c - dc) || at(r + dr * L, c + dc * L)) return -1;
    let cross = 0, r0 = Math.min(minR, r), r1 = Math.max(maxR, r + dr * (L - 1)), c0 = Math.min(minC, c), c1 = Math.max(maxC, c + dc * (L - 1));
    if (c1 - c0 + 1 > KW_MAX_W || r1 - r0 + 1 > KW_MAX_H) return -1;
    for (let k = 0; k < L; k++) {
      const rr = r + dr * k, cc = c + dc * k, cell = at(rr, cc);
      if (cell) {
        if (cell.ch !== w.ans[k] || cell[dir]) return -1;
        cross++;
      } else if (dir === 'a' ? (at(rr - 1, cc) || at(rr + 1, cc)) : (at(rr, cc - 1) || at(rr, cc + 1))) return -1;
    }
    return cross;
  };
  const put = (w, r, c, dir) => {
    const dr = dir === 'd' ? 1 : 0, dc = dir === 'a' ? 1 : 0;
    for (let k = 0; k < w.ans.length; k++) {
      const key = (r + dr * k) + ',' + (c + dc * k);
      const cell = grid.get(key) || { ch: w.ans[k] };
      cell[dir] = true; grid.set(key, cell);
    }
    minR = Math.min(minR, r); maxR = Math.max(maxR, r + dr * (w.ans.length - 1));
    minC = Math.min(minC, c); maxC = Math.max(maxC, c + dc * (w.ans.length - 1));
    placed.push({ ...w, r, c, dir });
  };
  const first = words[0];
  put(first, 0, 0, 'a');
  const rest = words.slice(1), skipped = [];
  for (let pass = 0; pass < 2 && placed.length < target; pass++) {
    const list = pass ? skipped.splice(0) : rest;
    for (const w of list) {
      if (placed.length >= target) break;
      let best = null;
      for (const p of placed) for (let i = 0; i < w.ans.length; i++) for (let j = 0; j < p.ans.length; j++) {
        if (w.ans[i] !== p.ans[j]) continue;
        const dir = p.dir === 'a' ? 'd' : 'a';
        const r = dir === 'd' ? p.r - i : p.r + j, c = dir === 'd' ? p.c + j : p.c - i;
        const cross = fits(w, r, c, dir);
        if (cross < 1) continue;
        const area = (Math.max(maxR, r + (dir === 'd' ? w.ans.length - 1 : 0)) - Math.min(minR, r) + 1) * (Math.max(maxC, c + (dir === 'a' ? w.ans.length - 1 : 0)) - Math.min(minC, c) + 1);
        const score = cross * 100 - area + Math.random() * 5;
        if (!best || score > best.score) best = { r, c, dir, score };
      }
      if (best) put(w, best.r, best.c, best.dir); else if (!pass) skipped.push(w);
    }
  }
  const cross = [...grid.values()].filter(x => x.a && x.d).length;
  return { placed, grid, minR, maxR, minC, maxC, score: placed.length * 1000 + cross * 20 - (maxR - minR + 1) * (maxC - minC + 1) };
}
function kwGenerate(entries, target) {
  let best = null;
  for (let t = 0; t < 60; t++) {
    const usedClues = new Set(), pool = [];
    kwShuffle(entries).forEach(e => { if (pool.length < target * 3 && !usedClues.has(e.clue)) { usedClues.add(e.clue); pool.push(e); } });
    const longest = pool.filter(e => e.ans.length >= 6 && e.ans.length <= 10);
    const start = longest.length ? kwRand(longest) : pool[0];
    const words = [start, ...pool.filter(e => e !== start).sort((a, b) => b.ans.length - a.ans.length + (Math.random() - 0.5) * 4)];
    const res = kwTryBuild(words, target);
    if (!best || res.score > best.score) best = res;
    if (best.placed.length >= target && t > 15) break;
  }
  return kwLayout(best);
}
/* координаты от нуля, нумерация клеток и списки подсказок */
function kwLayout(b) {
  const W = b.maxC - b.minC + 1, H = b.maxR - b.minR + 1;
  const words = b.placed.map(p => ({ ...p, r: p.r - b.minR, c: p.c - b.minC }));
  const cells = {};
  words.forEach((w, wi) => {
    for (let k = 0; k < w.ans.length; k++) {
      const r = w.r + (w.dir === 'd' ? k : 0), c = w.c + (w.dir === 'a' ? k : 0), key = r + ',' + c;
      const cell = cells[key] || (cells[key] = { r, c, ch: w.ans[k], val: '', words: {} });
      cell.words[w.dir] = wi;
    }
  });
  let n = 0; const num = {};
  for (let r = 0; r < H; r++) for (let c = 0; c < W; c++) {
    const starts = words.filter(w => w.r === r && w.c === c);
    if (starts.length) { num[r + ',' + c] = ++n; starts.forEach(w => { w.n = n; }); }
  }
  return { W, H, words, cells, num, hints: 0, done: false, shown: false };
}

/* ══════════════ ЭКРАН ══════════════ */
function renderKreuzScreen() { show('kreuz'); kwRender(); }
function kwRender() {
  const b = $('kw-body'); if (!b) return;
  if (KW.view === 'play' && KW.pz) kwPlayView(b); else { KW.view = 'pick'; kwPickView(b); }
}
function kwSolved(thId, p = loadProg()) { return (p['kw_' + thId] && p['kw_' + thId].n) || 0; }

function kwPickView(b) {
  const p = loadProg(), themes = allThemes().filter(th => kwEntries(kwThemeCats(th)).length >= 8);
  const th = KW.theme && themes.find(t => t.id === KW.theme);
  const subs = th ? kwSubs(th) : [];
  b.innerHTML = `
    <div class="sg-intro">${lstr('Wähle ein Thema — das Rätsel wird jedes Mal neu aus den Wörtern dieses Themas gebaut. Hinweis: die Übersetzung und der Artikel, eintragen musst du das deutsche Wort.',
      'Выбери тему — кроссворд каждый раз строится заново из слов этой темы. Подсказка — перевод и артикль, вписать нужно немецкое слово (без артикля).',
      'Обери тему — кросворд щоразу будується заново зі слів цієї теми. Підказка — переклад і артикль, вписати треба німецьке слово (без артикля).')}</div>
    <div class="kw-themes">${themes.map(t => { const s = kwSolved(t.id, p);
      return `<button class="kw-theme ${th && th.id === t.id ? 'active' : ''}" data-th="${t.id}"><span class="kw-te">${t.emoji}</span><b>${escapeHtml(themeName(t))}</b>${s ? `<small>✓ ${s}</small>` : ''}</button>`; }).join('')}</div>
    ${th ? `<div class="kw-setup" id="kw-setup">
      <h3 class="kw-h">${th.emoji} ${escapeHtml(themeName(th))}</h3>
      <div class="sc-row"><span class="sc-label">${lstr('Teilthema', 'Подтема', 'Підтема')}</span><div class="sc-chips">
        <button class="sc-chip ${KW.sub === 'all' ? 'active' : ''}" data-sub="all">🎲 ${lstr('Ganzes Thema', 'Вся тема', 'Уся тема')}</button>
        ${subs.map(s => `<button class="sc-chip ${KW.sub === s.key ? 'active' : ''}" data-sub="${escapeHtml(s.key)}">${s.emoji || ''} ${escapeHtml(s.name)} <small>${s.n}</small></button>`).join('')}</div></div>
      <div class="sc-row"><span class="sc-label">${lstr('Größe', 'Размер', 'Розмір')}</span><div class="sc-chips">
        ${KW_SIZES.map(([n, de, ru, uk]) => `<button class="sc-chip ${KW.size === n ? 'active' : ''}" data-size="${n}">${lstr(de, ru, uk)} · ${n} ${lstr('Wörter', 'слов', 'слів')}</button>`).join('')}</div></div>
      <button class="btn-primary kw-go" id="kw-go">🧩 ${lstr('Kreuzworträtsel erstellen', 'Создать кроссворд', 'Створити кросворд')}</button>
    </div>` : ''}`;
  b.querySelectorAll('.kw-theme').forEach(x => x.addEventListener('click', () => { KW.theme = x.dataset.th; KW.sub = 'all'; kwPickView(b); $('kw-setup')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }));
  b.querySelectorAll('[data-sub]').forEach(x => x.addEventListener('click', () => { KW.sub = x.dataset.sub; kwPickView(b); }));
  b.querySelectorAll('[data-size]').forEach(x => x.addEventListener('click', () => { KW.size = +x.dataset.size; kwPickView(b); }));
  $('kw-go')?.addEventListener('click', () => kwNew());
}
function kwNew() {
  const th = allThemes().find(t => t.id === KW.theme); if (!th) return;
  const cats = KW.sub === 'all' ? kwThemeCats(th) : (kwSubs(th).find(s => s.key === KW.sub) || { cats: kwThemeCats(th) }).cats;
  const entries = kwEntries(cats);
  KW.pz = kwGenerate(entries, Math.min(KW.size, entries.length));
  KW.pz.title = KW.sub === 'all' ? themeName(th) : ((kwSubs(th).find(s => s.key === KW.sub) || {}).name || themeName(th));
  KW.pz.emoji = th.emoji;
  const w0 = KW.pz.words.find(w => w.n === 1) || KW.pz.words[0];
  KW.cur = w0.r + ',' + w0.c; KW.dir = w0.dir; KW.view = 'play';
  kwRender(); window.scrollTo({ top: 0 });
}

/* ── игра ── */
const kwCell = key => KW.pz.cells[key];
function kwWordOf(key, dir) { const c = kwCell(key); if (!c) return null; const wi = c.words[dir]; return wi == null ? null : KW.pz.words[wi]; }
function kwWordCells(w) { const out = []; for (let k = 0; k < w.ans.length; k++) out.push((w.r + (w.dir === 'd' ? k : 0)) + ',' + (w.c + (w.dir === 'a' ? k : 0))); return out; }
const kwWordOk = w => kwWordCells(w).every(k => kwCell(k).val === kwCell(k).ch);
function kwClueHtml(w) {
  const ok = kwWordOk(w);
  return `<li class="kw-clue ${ok ? 'ok' : ''}" data-w="${KW.pz.words.indexOf(w)}"><b>${w.n}</b><span>${escapeHtml(w.clue)}${w.art ? ` <i>(${w.art})</i>` : ''} <small>${w.ans.length}</small>
    ${ok ? `<em>→ ${w.art ? w.art + ' ' : ''}${escapeHtml(w.word)}</em> <button class="kw-say" data-say="${escapeHtml(w.word)}" title="🔊">🔊</button>` : ''}</span></li>`;
}
function kwPlayView(b) {
  const pz = KW.pz, across = pz.words.filter(w => w.dir === 'a').sort((x, y) => x.n - y.n), down = pz.words.filter(w => w.dir === 'd').sort((x, y) => x.n - y.n);
  b.innerHTML = `
    <div class="kw-top"><button class="au-back" id="kw-back">← ${lstr('Themen', 'Темы', 'Теми')}</button><span class="kw-title">${pz.emoji} ${escapeHtml(pz.title)} · ${pz.words.length} ${lstr('Wörter', 'слов', 'слів')}</span></div>
    <div class="kw-bar" id="kw-bar"></div>
    <div class="kw-gridwrap" id="kw-gridwrap"><div class="kw-grid" id="kw-grid" style="grid-template-columns:repeat(${pz.W}, var(--kw-cell)); grid-template-rows:repeat(${pz.H}, var(--kw-cell));">
      ${Object.values(pz.cells).map(c => `<div class="kw-cell" data-k="${c.r},${c.c}" style="grid-row:${c.r + 1};grid-column:${c.c + 1}">${pz.num[c.r + ',' + c.c] ? `<span class="kw-n">${pz.num[c.r + ',' + c.c]}</span>` : ''}<input maxlength="2" autocomplete="off" autocorrect="off" autocapitalize="characters" spellcheck="false" inputmode="text" aria-label="${c.r + 1}/${c.c + 1}"></div>`).join('')}
    </div></div>
    <div class="kw-keys">${['Ä', 'Ö', 'Ü', 'ß'].map(ch => `<button class="uml-btn" data-ch="${ch}">${ch}</button>`).join('')}</div>
    <div class="kw-actions">
      <button class="btn-secondary" id="kw-check">✔ ${lstr('Prüfen', 'Проверить', 'Перевірити')}</button>
      <button class="btn-secondary" id="kw-hint">💡 ${lstr('Buchstabe', 'Подсказать букву', 'Підказати літеру')}</button>
      <button class="btn-secondary" id="kw-word">👁 ${lstr('Wort zeigen', 'Показать слово', 'Показати слово')}</button>
      <button class="btn-secondary" id="kw-giveup">🏳 ${lstr('Auflösung', 'Показать все ответы', 'Показати всі відповіді')}</button>
      <button class="btn-primary" id="kw-new">🎲 ${lstr('Neues Rätsel', 'Новый кроссворд', 'Новий кросворд')}</button>
    </div>
    <div id="kw-msg"></div>
    <div class="kw-clues">
      <div><h4>➡️ ${lstr('Waagerecht', 'По горизонтали', 'По горизонталі')}</h4><ol id="kw-across">${across.map(kwClueHtml).join('')}</ol></div>
      <div><h4>⬇️ ${lstr('Senkrecht', 'По вертикали', 'По вертикалі')}</h4><ol id="kw-down">${down.map(kwClueHtml).join('')}</ol></div>
    </div>`;
  kwFit();
  Object.values(pz.cells).forEach(c => { const inp = kwInput(c.r + ',' + c.c); inp.value = c.val; });
  $('kw-back').addEventListener('click', () => { KW.view = 'pick'; kwRender(); });
  $('kw-new').addEventListener('click', kwNew);
  $('kw-check').addEventListener('click', () => kwCheck(true));
  $('kw-hint').addEventListener('click', kwHint);
  $('kw-word').addEventListener('click', () => { const w = kwWordOf(KW.cur, KW.dir); if (w) { kwWordCells(w).forEach(k => kwReveal(k)); kwAfterChange(); } });
  $('kw-giveup').addEventListener('click', () => {
    if (!confirm(lstr('Alle Lösungen zeigen?', 'Показать все ответы?', 'Показати всі відповіді?'))) return;
    Object.keys(pz.cells).forEach(k => kwReveal(k)); pz.shown = true; kwAfterChange();
  });
  b.querySelectorAll('.kw-keys .uml-btn').forEach(x => x.addEventListener('mousedown', e => e.preventDefault()));
  b.querySelectorAll('.kw-keys .uml-btn').forEach(x => x.addEventListener('click', () => kwType(x.dataset.ch)));
  b.querySelectorAll('.kw-cell').forEach(el => {
    const key = el.dataset.k, inp = el.querySelector('input');
    inp.addEventListener('focus', () => { if (KW.cur !== key) { KW.cur = key; if (!kwWordOf(key, KW.dir)) KW.dir = KW.dir === 'a' ? 'd' : 'a'; } kwPaint(); });
    el.addEventListener('mousedown', e => { if (document.activeElement === inp) { e.preventDefault(); if (kwWordOf(key, KW.dir === 'a' ? 'd' : 'a')) { KW.dir = KW.dir === 'a' ? 'd' : 'a'; kwPaint(); } } });
    inp.addEventListener('input', () => {
      const raw = inp.value, v = raw.replace(/[^A-Za-zÄÖÜäöüß]/g, ''), cell = kwCell(key);
      if (!raw) { cell.val = ''; kwAfterChange(); return; }          // стёрли (клавиатура телефона)
      const typed = v.length > 1 && v[0].toUpperCase() === cell.val ? v.slice(1) : v;   // новая буква к старой
      inp.value = cell.val;
      if (typed) { KW.cur = key; kwType(typed.slice(-1)); }
    });
    inp.addEventListener('keydown', e => kwKey(e, key));
  });
  b.querySelector('.kw-clues').addEventListener('click', e => {
    const say = e.target.closest('.kw-say');
    if (say) { if (typeof speakWord === 'function') speakWord(say.dataset.say); return; }
    const li = e.target.closest('.kw-clue'); if (!li) return;
    const w = pz.words[+li.dataset.w], cells = kwWordCells(w);
    KW.dir = w.dir; KW.cur = cells.find(k => kwCell(k).val !== kwCell(k).ch) || cells[0]; kwFocus(); kwPaint();
    $('kw-grid').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  });
  kwPaint();
  if (pz.done) kwDoneMsg();
}
function kwFit() {
  const wrap = $('kw-gridwrap'); if (!wrap) return;
  const w = wrap.clientWidth || 340, size = Math.max(22, Math.min(40, Math.floor((w - 4) / KW.pz.W)));
  wrap.style.setProperty('--kw-cell', size + 'px');
}
const kwInput = key => document.querySelector(`.kw-cell[data-k="${key}"] input`);
function kwFocus() { const i = kwInput(KW.cur); if (i) i.focus({ preventScroll: true }); }
function kwPaint() {
  const w = kwWordOf(KW.cur, KW.dir), hl = new Set(w ? kwWordCells(w) : []);
  document.querySelectorAll('.kw-cell').forEach(el => { el.classList.toggle('hl', hl.has(el.dataset.k)); el.classList.toggle('cur', el.dataset.k === KW.cur); });
  document.querySelectorAll('.kw-clue').forEach(li => li.classList.toggle('act', w && +li.dataset.w === KW.pz.words.indexOf(w)));
  const bar = $('kw-bar');
  if (bar && w) bar.innerHTML = `<b>${w.n} ${w.dir === 'a' ? '➡️' : '⬇️'}</b> ${escapeHtml(w.clue)}${w.art ? ` <i>(${w.art})</i>` : ''} <small>· ${w.ans.length} ${lstr('Buchstaben', 'букв', 'літер')}</small>`;
}
function kwStep(key, d) {
  const [r, c] = key.split(',').map(Number), dr = KW.dir === 'd' ? d : 0, dc = KW.dir === 'a' ? d : 0, nk = (r + dr) + ',' + (c + dc);
  return kwCell(nk) ? nk : null;
}
function kwType(ch) {
  if (!KW.pz || !KW.cur) return;
  const cell = kwCell(KW.cur); ch = ch === 'ß' ? 'ß' : ch.toUpperCase();
  cell.val = ch; cell.rev = cell.rev && ch === cell.ch; cell.bad = false;
  const inp = kwInput(KW.cur); if (inp) { inp.value = ch; inp.parentElement.classList.remove('bad'); }
  const nx = kwStep(KW.cur, 1); if (nx) KW.cur = nx;
  kwFocus(); kwAfterChange();
}
function kwKey(e, key) {
  const move = (dir, d) => { KW.dir = dir; const nk = kwStep(key, d); if (nk) { KW.cur = nk; kwFocus(); kwPaint(); } };
  if (e.key === 'Backspace') {
    e.preventDefault();
    const cell = kwCell(key);
    if (cell.val) { cell.val = ''; kwInput(key).value = ''; } else { const pk = kwStep(key, -1); if (pk) { KW.cur = pk; kwCell(pk).val = ''; kwInput(pk).value = ''; kwFocus(); } }
    kwAfterChange();
  } else if (e.key === 'ArrowRight') { e.preventDefault(); move('a', 1); }
  else if (e.key === 'ArrowLeft') { e.preventDefault(); move('a', -1); }
  else if (e.key === 'ArrowDown') { e.preventDefault(); move('d', 1); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); move('d', -1); }
  else if (e.key === 'Enter') { e.preventDefault(); kwCheck(true); }
}
function kwReveal(key) { const c = kwCell(key); if (c.val !== c.ch) { c.val = c.ch; c.rev = true; KW.pz.hints++; } const i = kwInput(key); if (i) i.value = c.ch; }
function kwHint() {
  const w = kwWordOf(KW.cur, KW.dir); if (!w) return;
  const cells = kwWordCells(w), k = (kwCell(KW.cur).val !== kwCell(KW.cur).ch) ? KW.cur : cells.find(x => kwCell(x).val !== kwCell(x).ch);
  if (!k) return;
  kwReveal(k); KW.cur = k; kwAfterChange(); kwFocus();
}
function kwCheck(show) {
  let wrong = 0, empty = 0;
  Object.entries(KW.pz.cells).forEach(([k, c]) => {
    const el = document.querySelector(`.kw-cell[data-k="${k}"]`);
    if (!c.val) { empty++; el?.classList.remove('bad'); return; }
    const bad = c.val !== c.ch; if (bad) wrong++;
    if (show && el) el.classList.toggle('bad', bad);
  });
  if (show && !KW.pz.done) $('kw-msg').innerHTML = `<div class="au-fb ${wrong ? 'bad' : 'ok'}">${wrong
    ? `❌ ${lstr('Falsche Buchstaben', 'Неверных букв', 'Неправильних літер')}: ${wrong} — ${lstr('rot markiert', 'они отмечены красным', 'позначені червоним')}.`
    : `✅ ${lstr('Bisher alles richtig!', 'Пока всё верно!', 'Поки все правильно!')}`}${empty ? ` ${lstr('Leer', 'Пустых клеток', 'Порожніх клітинок')}: ${empty}.` : ''}</div>`;
  return { wrong, empty };
}
function kwAfterChange() {
  const pz = KW.pz;
  document.querySelectorAll('.kw-cell').forEach(el => { const c = kwCell(el.dataset.k); el.classList.toggle('rev', !!c.rev); if (!c.val) el.classList.remove('bad'); });
  ['a', 'd'].forEach(dir => {
    const ol = $(dir === 'a' ? 'kw-across' : 'kw-down'); if (!ol) return;
    pz.words.filter(w => w.dir === dir).sort((x, y) => x.n - y.n).forEach(w => {
      const li = ol.querySelector(`[data-w="${pz.words.indexOf(w)}"]`), ok = kwWordOk(w);
      if (li && li.classList.contains('ok') !== ok) li.outerHTML = kwClueHtml(w);
    });
  });
  kwPaint();
  const all = Object.values(pz.cells).every(c => c.val === c.ch);
  if (all && !pz.done) {
    pz.done = true;
    if (!pz.shown) { const p = loadProg(), k = 'kw_' + KW.theme, cur = p[k] || {}; p[k] = { n: (cur.n || 0) + 1, updatedAt: Date.now() }; saveProg(p); }
    kwDoneMsg();
  }
}
function kwDoneMsg() {
  const pz = KW.pz;
  $('kw-msg').innerHTML = pz.shown
    ? `<div class="au-fb">🏳 ${lstr('Lösung angezeigt. Versuch ein neues Rätsel!', 'Ответы показаны. Попробуй новый кроссворд!', 'Відповіді показано. Спробуй новий кросворд!')}</div>`
    : `<div class="au-fb ok">🎉 ${lstr('Gelöst!', 'Кроссворд решён!', 'Кросворд розв’язано!')}${pz.hints ? ` ${lstr('Hinweise', 'Подсказок', 'Підказок')}: ${pz.hints}.` : ` ${lstr('Ganz ohne Hinweise!', 'Без единой подсказки!', 'Без жодної підказки!')}`}
       <div class="au-btnrow"><button class="btn-primary" id="kw-again">🎲 ${lstr('Noch eins', 'Ещё кроссворд', 'Ще кросворд')}</button></div></div>`;
  $('kw-again')?.addEventListener('click', kwNew);
}
window.addEventListener('resize', () => { if (KW.view === 'play' && KW.pz && document.getElementById('kw-gridwrap')) kwFit(); });
