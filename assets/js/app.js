/* ══════════════════════════════════════════════════════════════
   DeutschLernen — main app
   Данные: db/words.js (window.VOCAB_DATA) + db/grammar.js (window.GRAMMAR_DATA)
   Открывай app.html напрямую — сервер не нужен. (index.html — публичный лендинг)
══════════════════════════════════════════════════════════════ */

const LEARNED_THRESHOLD = 3;

/* ══════════════════════════════════════════════════════════════
   I18N — переводы интерфейса
══════════════════════════════════════════════════════════════ */
const TR = {
  de: {
    nav_home: 'Startseite',        nav_lektionen: 'Lektionen',
    nav_wortschatz: 'Karten',  nav_grammatik: 'Grammatik',  nav_tables: 'Tabellen', tables_title: 'Tabellen (Spickzettel)', nav_prep: 'Prüfung morgen', prep_title: 'Prüfungsvorbereitung', nav_translate: 'Sätze', translate_title: 'Satz-Generator', translate_desc: 'Wähle Thema, Niveau, Zeitform und Modalverben — und übe beliebig viele Sätze.', translate_start: 'Übersetzen starten', translate_again: 'Nochmal', translate_skip: 'Antwort zeigen / weiter', translate_finish: 'Beenden', translate_none: 'Lerne erst ein paar Wörter!', nav_profil: 'Profil', nav_shop: 'Shop', nav_pet: 'Haustier', nav_exam: 'Prüfung', nav_briefe: 'Briefe', briefe_title: 'Briefe schreiben', nav_ausbildung: 'Ausbildung', au_title: 'Ausbildung — Einstellungstest', nav_kreuz: 'Rätsel', kreuz_title: 'Kreuzworträtsel',
    exam_title: 'Globale Prüfung', exam_desc: 'Prüfung über alle gelernten Wörter in zufälliger Reihenfolge. Ohne Punkte — nur ein Test.',
    exam_start: 'Prüfung starten', exam_again: 'Nochmal', exam_none: 'Lerne zuerst ein paar Wörter, dann kannst du die Prüfung machen!',
    exam_done: 'Prüfung beendet!', exam_correct: 'Richtig', exam_total: 'Wörter gesamt', exam_chart_title: 'Verlauf',
    conj_banner: 'Konjugiere das Verb in allen Personen', conj_check: 'Prüfen', conj_legend_t: '📖 Wann welches Modalverb?',
    cart_title: 'Warenkorb', cart_empty: 'Leer', cart_total: 'Gesamt:', cart_buy: 'Kaufen!',
    home_title: 'Willkommen bei DeutschLernen!',
    home_subtitle: 'Wähle deinen Kurs aus.',
    user_hi: 'Hi!',
    sec_level: 'Dein Lernniveau wählen',
    sec_area:  'Lernbereich wählen',
    sec_leaderboard: 'Bestenliste', lb_words: 'Wörter', lb_grammar: 'Grammatik (Themen aus dem Lehrbuch)',
    a1_name:'(Anfänger)',      a1_sub:'Active',
    a2_name:'(Grundlagen)',    a2_sub:'Lernolagen',
    b1_name:'(Fortgeschritten)', b1_sub:'Lerngeschritten',
    b2_name:'(Selbstständig)', b2_sub:'Lerne Selbstständig',
    area_grammar_title: 'GRAMMATIK & REGELN',
    area_grammar_desc:  'Lerne grundlegende Grammatikthemen und Regeln.',
    area_vocab_title:   'WORTSCHATZ & THEMEN',
    area_vocab_desc:    'Lerne Vokabeln nach Kategorien mit Artikeln.',
    btn_back:      '← Zurück',
    btn_repeat:    'Wiederholen',
    btn_home_ov:   'Zurück zur Übersicht',
    btn_review_all:'Alle wiederholen',
    modal_needs_review: 'Nochmal lernen',
    modal_mark_done:    'Verstanden ✓',
    hint_keys:   'Tipp: Tasten [1] der  [2] die  [3] das',
    session_done: 'Sitzung abgeschlossen!',
    label_correct:'Richtig',   label_wrong:'Falsch',  label_learned:'Neu gelernt',
    all_learned_h:'Alle Wörter gelernt!',
    all_learned_p:'Du hast alle Wörter dieser Kategorie gemeistert.',
    vocab_screen_h:   'Karten',
    grammar_screen_h: 'Grammatik & Regeln',
    profile_title: 'Mein Profil & Fortschritt',
    // динамические
    themes_title:    (lvl) => `${lvl} Themen wählen`,
    cat_learned_txt: (a, b) => `${a} / ${b} gelernt`,
    btn_start:   'Start Lerneinheit',
    btn_learn:   'Lernen starten',
    done_section: 'Abgeschlossen',
    no_cats:     (lvl) => `Keine Kategorien für ${lvl}. Füge Wörter in db/words.js hinzu.`,
    rule_label:  (n) => `Regel ${n}`,
    studied_badge: '✓ Gelernt',
    examples_h:  'Beispiele',
    stat_learned:  'Gelernte Wörter',
    stat_learning: 'In Bearbeitung',
    stat_grammar:  'Grammatikregeln',
    progress_lbl:  (lvl) => `Fortschritt ${lvl}`,
    learned_sec:   '⭐ Gelernte Wörter',
    no_words_yet:  "Noch keine Wörter gelernt. Los geht's! 🚀",
    start_unit:    'Starte eine Lerneinheit!',
    loading:       'Lädt…',
    fb_correct:    '✓ Richtig!',
    fb_wrong:      (art, word) => `✗ Falsch! Richtig: ${art} ${word}`,
    streak_txt:    (n) => `🔥 Streak: ${n} / ${LEARNED_THRESHOLD}`,
    streak_done:   (n) => `⭐ Gelernt! (${n}/${n})`,
    already_lrn:   '⭐ Bereits gelernt',
    tt_phase:      'Prüfung — schreibe das Wort mit Artikel',
    peek_rule:     'Regel',
    defer_later:   'Später',
  },
  ru: {
    nav_home: 'Главная',          nav_lektionen: 'Уроки',
    nav_wortschatz: 'Карточки',   nav_grammatik: 'Грамматика',  nav_tables: 'Таблицы', tables_title: 'Таблицы-шпаргалки', nav_prep: 'Контрольная', prep_title: 'Подготовка к контрольной', nav_translate: 'Предложения', translate_title: 'Генератор предложений', translate_desc: 'Выбери тему, уровень, время и модальные глаголы — и тренируй сколько угодно предложений.', translate_start: 'Начать перевод', translate_again: 'Ещё раз', translate_skip: 'Показать ответ / дальше', translate_finish: 'Завершить', translate_none: 'Сначала выучи несколько слов!', nav_profil: 'Профиль', nav_shop: 'Магазин', nav_pet: 'Питомец', nav_exam: 'Экзамен', nav_briefe: 'Письма', briefe_title: 'Письма', nav_ausbildung: 'Ausbildung', au_title: 'Ausbildung — тест при поступлении', nav_kreuz: 'Кроссворды', kreuz_title: 'Кроссворды',
    exam_title: 'Глобальный экзамен', exam_desc: 'Экзамен по всем выученным словам вразброс. Без баллов — просто проверка.',
    exam_start: 'Начать экзамен', exam_again: 'Пройти ещё раз', exam_none: 'Сначала выучи несколько слов, тогда сможешь пройти экзамен!',
    exam_done: 'Экзамен завершён!', exam_correct: 'Правильно', exam_total: 'Всего слов', exam_chart_title: 'История попыток',
    conj_banner: 'Спряги глагол по всем лицам', conj_check: 'Проверить', conj_legend_t: '📖 Когда какой модальный глагол использовать',
    cart_title: 'Корзина', cart_empty: 'Пусто', cart_total: 'Итого:', cart_buy: 'Купить!',
    home_title: 'Добро пожаловать в DeutschLernen!',
    home_subtitle: 'Выбери свой курс.',
    user_hi: 'Привет!',
    sec_level: 'Выбери уровень',
    sec_area:  'Выбери раздел',
    sec_leaderboard: 'Рейтинг учеников', lb_words: 'Слова', lb_grammar: 'Грамматика (темы по учебнику)',
    a1_name:'(Начинающий)',    a1_sub:'Активный',
    a2_name:'(Основы)',        a2_sub:'Учусь',
    b1_name:'(Продвинутый)',   b1_sub:'Продвигаюсь',
    b2_name:'(Самостоятельный)', b2_sub:'Самостоятельный',
    area_grammar_title: 'ГРАММАТИКА И ПРАВИЛА',
    area_grammar_desc:  'Изучай грамматические темы и правила немецкого.',
    area_vocab_title:   'СЛОВАРЬ И ТЕМЫ',
    area_vocab_desc:    'Учи слова по категориям с артиклями.',
    btn_back:      '← Назад',
    btn_repeat:    'Повторить',
    btn_home_ov:   'На главную',
    btn_review_all:'Повторить всё',
    modal_needs_review: 'Учить ещё',
    modal_mark_done:    'Понял ✓',
    hint_keys:   'Клавиши: [1] der  [2] die  [3] das',
    session_done: 'Сессия завершена!',
    label_correct:'Правильно', label_wrong:'Неверно', label_learned:'Выучено',
    all_learned_h:'Все слова выучены!',
    all_learned_p:'Ты освоил все слова этой категории.',
    vocab_screen_h:   'Карточки',
    grammar_screen_h: 'Грамматика',
    profile_title: 'Мой профиль и прогресс',
    // динамические
    themes_title:    (lvl) => `${lvl} — темы`,
    cat_learned_txt: (a, b) => `${a} / ${b} выучено`,
    btn_start:   'Начать урок',
    btn_learn:   'Учить',
    done_section: 'Пройденное',
    no_cats:     (lvl) => `Нет категорий для ${lvl}. Добавь слова в db/words.js.`,
    rule_label:  (n) => `Правило ${n}`,
    studied_badge: '✓ Изучено',
    examples_h:  'Примеры',
    stat_learned:  'Выученных слов',
    stat_learning: 'В процессе',
    stat_grammar:  'Правил грамматики',
    progress_lbl:  (lvl) => `Прогресс ${lvl}`,
    learned_sec:   '⭐ Выученные слова',
    no_words_yet:  'Слов ещё нет. Начинай учить! 🚀',
    start_unit:    'Начни урок!',
    loading:       'Загрузка…',
    fb_correct:    '✓ Правильно!',
    fb_wrong:      (art, word) => `✗ Неверно! Правильно: ${art} ${word}`,
    streak_txt:    (n) => `🔥 Подряд: ${n} / ${LEARNED_THRESHOLD}`,
    streak_done:   (n) => `⭐ Выучено! (${n}/${n})`,
    already_lrn:   '⭐ Уже выучено',
    tt_phase:      'Контрольная проверка — напиши слово с артиклем',
    peek_rule:     'Правило',
    defer_later:   'На потом',
  },
  uk: {
    nav_home: 'Головна',          nav_lektionen: 'Уроки',
    nav_wortschatz: 'Картки',     nav_grammatik: 'Граматика',  nav_tables: 'Таблиці', tables_title: 'Таблиці-шпаргалки', nav_prep: 'Контрольна', prep_title: 'Підготовка до контрольної', nav_translate: 'Речення', translate_title: 'Генератор речень', translate_desc: 'Обери тему, рівень, час і модальні дієслова — і тренуй скільки завгодно речень.', translate_start: 'Почати переклад', translate_again: 'Ще раз', translate_skip: 'Показати відповідь / далі', translate_finish: 'Завершити', translate_none: 'Спершу вивчи кілька слів!', nav_profil: 'Профіль', nav_shop: 'Магазин', nav_pet: 'Вихованець', nav_exam: 'Іспит', nav_briefe: 'Листи', briefe_title: 'Листи', nav_ausbildung: 'Ausbildung', au_title: 'Ausbildung — вступний тест', nav_kreuz: 'Кросворди', kreuz_title: 'Кросворди',
    exam_title: 'Глобальний іспит', exam_desc: 'Іспит з усіх вивчених слів врозкид. Без балів — просто перевірка.',
    exam_start: 'Почати іспит', exam_again: 'Пройти ще раз', exam_none: 'Спочатку вивчи кілька слів, тоді зможеш пройти іспит!',
    exam_done: 'Іспит завершено!', exam_correct: 'Правильно', exam_total: 'Усього слів', exam_chart_title: 'Історія спроб',
    conj_banner: 'Відміняй дієслово за всіма особами', conj_check: 'Перевірити', conj_legend_t: '📖 Коли яке модальне дієслово вживати',
    cart_title: 'Кошик', cart_empty: 'Порожньо', cart_total: 'Разом:', cart_buy: 'Купити!',
    home_title: 'Ласкаво просимо до DeutschLernen!',
    home_subtitle: 'Обери свій курс.',
    user_hi: 'Привіт!',
    sec_level: 'Обери рівень',
    sec_area:  'Обери розділ',
    sec_leaderboard: 'Рейтинг учнів', lb_words: 'Слова', lb_grammar: 'Граматика (теми з підручника)',
    a1_name:'(Початківець)',   a1_sub:'Активний',
    a2_name:'(Основи)',        a2_sub:'Навчаюсь',
    b1_name:'(Просунутий)',    b1_sub:'Просуваюсь',
    b2_name:'(Самостійний)',   b2_sub:'Самостійний',
    area_grammar_title: 'ГРАМАТИКА І ПРАВИЛА',
    area_grammar_desc:  'Вивчай граматичні теми і правила німецької.',
    area_vocab_title:   'СЛОВНИК І ТЕМИ',
    area_vocab_desc:    'Вчи слова за категоріями з артиклями.',
    btn_back:      '← Назад',
    btn_repeat:    'Повторити',
    btn_home_ov:   'На головну',
    btn_review_all:'Повторити все',
    modal_needs_review: 'Вчити ще',
    modal_mark_done:    'Зрозумів ✓',
    hint_keys:   'Клавіші: [1] der  [2] die  [3] das',
    session_done: 'Сесію завершено!',
    label_correct:'Правильно', label_wrong:'Невірно', label_learned:'Вивчено',
    all_learned_h:'Всі слова вивчені!',
    all_learned_p:'Ти освоїв усі слова цієї категорії.',
    vocab_screen_h:   'Картки',
    grammar_screen_h: 'Граматика',
    profile_title: 'Мій профіль і прогрес',
    themes_title:    (lvl) => `${lvl} — теми`,
    cat_learned_txt: (a, b) => `${a} / ${b} вивчено`,
    btn_start:   'Почати урок',
    btn_learn:   'Вчити',
    done_section: 'Пройдене',
    no_cats:     (lvl) => `Немає категорій для ${lvl}.`,
    rule_label:  (n) => `Правило ${n}`,
    studied_badge: '✓ Вивчено',
    examples_h:  'Приклади',
    stat_learned:  'Вивчених слів',
    stat_learning: 'В процесі',
    stat_grammar:  'Правил граматики',
    progress_lbl:  (lvl) => `Прогрес ${lvl}`,
    learned_sec:   '⭐ Вивчені слова',
    no_words_yet:  'Слів ще немає. Починай вчити! 🚀',
    start_unit:    'Почни урок!',
    loading:       'Завантаження…',
    fb_correct:    '✓ Правильно!',
    fb_wrong:      (art, word) => `✗ Невірно! Правильно: ${art} ${word}`,
    streak_txt:    (n) => `🔥 Поспіль: ${n} / ${LEARNED_THRESHOLD}`,
    streak_done:   (n) => `⭐ Вивчено! (${n}/${n})`,
    already_lrn:   '⭐ Вже вивчено',
    tt_phase:      'Контрольна перевірка — напиши слово з артиклем',
    peek_rule:     'Правило',
    defer_later:   'На потім',
  }
};

let lang = localStorage.getItem('dl_lang') || 'ru';

/* ── Аккаунты (динамические) ── */
let activeProfile = null; // id активного аккаунта

const PET_IMGS = ['assets/images/Pet1.png', 'assets/images/Pet2.png'];

function getAccounts() {
  try { return JSON.parse(localStorage.getItem('dl_accounts') || '[]'); } catch { return []; }
}
function saveAccounts(arr) { localStorage.setItem('dl_accounts', JSON.stringify(arr)); }

/* Аккаунт теперь = вошедший пользователь Supabase (currentUser / currentUserProfile) */
let currentUser = null;
let currentUserProfile = null;

function hashStr(s) { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h); }

/* Возвращает объект активного профиля */
function P() {
  const name = (currentUserProfile && currentUserProfile.display_name) || '?';
  return {
    name,
    avatar:  name[0]?.toUpperCase() || '?',
    key:     `dl_prog_${activeProfile}`,
    coinKey: `dl_coins_${activeProfile}`,
    shopKey: `dl_shop_${activeProfile}`,
    usedKey: `dl_used_${activeProfile}`,
    petKey:  `dl_pet_${activeProfile}`,
    deferKey:`dl_defer_${activeProfile}`,
    examKey: `dl_exam_${activeProfile}`,
    memKey:  `dl_mem_${activeProfile}`,
    petImg:  PET_IMGS[activeProfile ? hashStr(activeProfile) % PET_IMGS.length : 0],
  };
}

/* ── Магазин ── */
const SHOP_ITEMS = [
  { id:'sh_001', emoji:'🥤', name_ru:'Бутылка кока колы', name_uk:'Пляшка коки',        name_de:'Coca-Cola',    price:10 },
  { id:'sh_002', emoji:'🧃', name_ru:'Бутылка сока',      name_uk:'Пляшка соку',         name_de:'Saftflasche',  price:10 },
  { id:'sh_003', emoji:'🍫', name_ru:'Чикалятка',         name_uk:'Шоколадка',           name_de:'Schokolade',   price:15 },
  { id:'sh_004', emoji:'🍟', name_ru:'Чипсеки',           name_uk:'Чіпси',               name_de:'Chips',        price:15 },
  { id:'sh_005', emoji:'⚡', name_ru:'Энергос',           name_uk:'Енергетик',           name_de:'Energy-Drink', price:20 },
  { id:'sh_006', emoji:'🍅', name_ru:'Помидор',           name_uk:'Помідор',             name_de:'Tomate',       price:5  },
  { id:'sh_007', emoji:'🍬', name_ru:'Желейки',           name_uk:'Желейки',             name_de:'Gummibärchen', price:10 },
  { id:'sh_008', emoji:'🍕', name_ru:'Пицка',             name_uk:'Піца',                name_de:'Pizza',        price:40 },
  { id:'sh_009', emoji:'🍔', name_ru:'Бургер',            name_uk:'Бургер',              name_de:'Burger',       price:35 },
  { id:'sh_010', emoji:'🥤', name_ru:'Молочный коктейль', name_uk:'Молочний коктейль',   name_de:'Milchshake',   price:15 },
];

/* t(key, ...args) — получить строку перевода */
function t(key, ...args) {
  const val = (TR[lang] || TR.ru)[key] ?? TR.ru[key];
  if (typeof val === 'function') return val(...args);
  return val ?? key;
}
/* lstr(de, ru, uk) — inline трёхъязычная строка */
function lstr(de, ru, uk) { return lang==='de' ? de : lang==='uk' ? (uk||ru) : ru; }
/* Экранирование пользовательского текста (имена, заметки) перед вставкой в innerHTML/SVG */
function escapeHtml(str) {
  return String(str ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
}
/* lname(item) — имя товара по текущему языку */
function lname(item) { return lang==='de' ? item.name_de : lang==='uk' ? (item.name_uk||item.name_ru) : item.name_ru; }

/* Применить язык ко всем data-i18n элементам */
function applyLang() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    const val = TR[lang][key];
    if (val !== undefined && typeof val !== 'function') el.textContent = val;
  });
  /* кнопка-переключатель */
  const btn = $('lang-btn');
  if (btn) {
    const next = lang === 'de' ? 'RU' : lang === 'ru' ? 'UK' : 'DE';
    btn.textContent = next;
    btn.dataset.nextLang = next.toLowerCase();
    btn.title = lang === 'de' ? 'Перейти на русский' : lang === 'ru' ? 'Перейти на українську' : 'Switch to German';
  }
  document.documentElement.lang = lang;
  // greeting depends on both lang and profile
  if ($('user-hi')) {
    const prof = P();
    if (prof) $('user-hi').textContent = lstr(`Hi, ${prof.name}!`,`Привет, ${prof.name}!`,`Привіт, ${prof.name}!`);
  }
}

/* Все допустимые варианты формы: "ist/hat gefahren" → ["ist gefahren","hat gefahren"],
   "bäckt/backt" → ["bäckt","backt"] (каждое слово может иметь варианты через "/") */
function formVariants(form) {
  return (form||'').trim().split(/\s+/).reduce((acc, tok) => {
    const alts = tok.split('/');
    return acc.flatMap(pre => alts.map(a => (pre ? pre + ' ' : '') + a));
  }, ['']).map(normAnswer);
}
/* Проверка трёх отдельных полей для карточек с формами глагола.
   Präsens можно писать с местоимением ("er bäckt") или без.
   Возвращает результат по каждому полю. */
function checkVerbForms(inf, praes, perf, card) {
  const p = normAnswer(praes).replace(/^(er|sie|es|er\/sie\/es)\s+/, '');
  const r = {
    inf:   normAnswer(inf) === normAnswer(card.word),
    praes: formVariants(card.forms.praes).includes(p),
    perf:  formVariants(card.forms.perf).includes(normAnswer(perf)),
  };
  r.all = r.inf && r.praes && r.perf;
  return r;
}
const TT_FORM_IDS = ['tt-f-inf', 'tt-f-praes', 'tt-f-perf'];

/* нормализация ответа: нижний регистр, ß→ss, убираем ударения (é→e и т.п.) */
function normAnswer(s) {
  return (s||'').trim().toLowerCase()
    .replace(/\s+/g,' ')
    .replace(/ß/g,'ss')
    .replace(/[éèê]/g,'e').replace(/[áàâ]/g,'a').replace(/[íìî]/g,'i')
    .replace(/[óòô]/g,'o').replace(/[úùû]/g,'u');
}

/* ── Проверка ответа на слово-карточку ──
   'ok' | 'case' (всё верно, но существительное с маленькой буквы) | 'wrong'.
   У существительных (есть артикль) слова, которые в оригинале с большой буквы,
   и в ответе должны быть с большой. Артикль — в любом регистре. */
function checkWordAnswer(raw, card) {
  const noArt = !card.article || card.article === '-';
  const expectedRaw = noArt ? card.word : `${card.article} ${card.word}`;
  if (normAnswer(raw) !== normAnswer(expectedRaw)) return 'wrong';
  if (noArt) return 'ok';
  const isUp = ch => !!ch && ch !== ch.toLowerCase();
  const got  = raw.trim().split(/\s+/).slice(1);          // без артикля
  const want = card.word.trim().split(/\s+/);
  return want.every((w, i) => !isUp(w[0]) || isUp((got[i] || '')[0])) ? 'ok' : 'case';
}
const CASE_HINT = () => lstr('Nomen schreibt man groß!', 'Существительные пишутся с большой буквы!', 'Іменники пишуться з великої літери!');

/* ── Приблизительная транскрипция немецкого русскими буквами ── */
function deTranscribe(word) {
  if (!word) return '';
  let s = ' ' + word.toLowerCase().replace(/ß/g,'с') + ' ';
  s = s
    .replace(/tsch/g,'ч')
    .replace(/sch/g,'ш')
    .replace(/chs/g,'кс')
    .replace(/ch/g,'х')
    .replace(/ck/g,'к')
    .replace(/qu/g,'кв')
    .replace(/ph/g,'ф')
    .replace(/th/g,'т')
    .replace(/tion/g,'цьон')
    .replace(/ ст/g,' шт').replace(/ sp/g,' шп').replace(/ st/g,' шт')
    .replace(/([aeiouäöü])h/g,'$1')         // h после гласной — удлинение, не читается
    .replace(/ei/g,'ай').replace(/ai/g,'ай')
    .replace(/eu/g,'ой').replace(/äu/g,'ой')
    .replace(/ie/g,'и')
    .replace(/ee/g,'э').replace(/aa/g,'а').replace(/oo/g,'о')
    .replace(/ (s)([aeiouäöü])/g,' з$2')    // s в начале перед гласной → з
    .replace(/([aeiouäöü])s([aeiouäöü])/g,'$1з$2') // s между гласными → з
    .replace(/ig /g,'ихь ')                 // -ig на конце
    .replace(/er /g,'эр ');
  const map = {
    a:'а', ä:'э', b:'б', c:'к', d:'д', e:'э', f:'ф', g:'г', h:'х', i:'и',
    j:'й', k:'к', l:'л', m:'м', n:'н', o:'о', ö:'ё', p:'п', q:'к', r:'р',
    s:'с', t:'т', u:'у', ü:'ю', v:'ф', w:'в', x:'кс', y:'ю', z:'ц',
  };
  let out = '';
  for (const ch of s) out += (map[ch] !== undefined ? map[ch] : ch);
  return out.trim();
}

/* ── Фото слова из немецкой Википедии (для конкретных существительных) ── */
/* Уточнение статьи для многозначных слов (чтобы фото было по теме) */
const WIKI_TITLE_FIX = {
  // животные — «домашние» статьи, у них чёткие фото
  Hund:'Haushund', Katze:'Hauskatze', Kuh:'Hausrind', Pferd:'Hauspferd',
  Maus:'Hausmaus', Hahn:'Haushuhn', Gans:'Hausgans', Ziege:'Hausziege',
  // фрукты/овощи (не лампочка/политик/цвет)
  Birne:'Kulturbirne', Kohl:'Gemüsekohl', Orange:'Orange (Frucht)',
  Traube:'Weintraube', Kirsche:'Kirschen', Pilz:'Pilze',
  Paprika:'Gemüsepaprika', Salat:'Kopfsalat',
  // транспорт
  Bus:'Omnibus', Zug:'Reisezug',
  // конкретные, но многозначные/неузнаваемые
  Polizei:'Streifenwagen', Polizeiwache:'Polizeidienststelle',
  Brücke:'Steinbrücke', Ampel:'Lichtsignalanlage', Zebrastreifen:'Fußgängerüberweg',
  Spritze:'Injektion', Verband:'Verband (Erste Hilfe)', Rezept:'Arzneimittelrezept',
};
/* слова, для которых фото не передаёт смысл — оставляем эмодзи */
const NO_PHOTO = new Set([
  'Termin','Sprechstunde','Sprechstundenhilfe','Wartezimmer','Untersuchung',
  'Blutentnahme','Impfung','Impfpass','Röntgenbild','Vorsorge','Überweisung',
  'Krankschreibung','Krankmeldung','Gesundheitskarte','Krankenkasse',
  'Behandlungsschein','Verhütungsmittel',
  'Fahrkartenautomat','Fahrkarte','Anzeigetafel','Zugnummer','Zielstation',
  'Ticketkontrolle','Serviceschalter','Stationen','Uhrzeit','Fahrplan','Abfahrt','Ankunft',
  'Beziehung','Scheidung','Nationalität','Sprache','Hobby','Beruf','Wohnort',
  'Name','Vorname','Nachname','Alter','Adresse','Geburtsort','Geburtsdatum',
  'Geburtsname','Einkommen','Geldgeschenk','Staatsangehörigkeit','Gesundheit',
  'Krankheit','Beschwerden','Schmerzen','Kopfschmerzen','Bauchschmerzen',
  'Halsschmerzen','Zahnschmerzen','Rückenschmerzen','Erkältung','Depression',
  'Richtung','Weg','Wochenende','Jahr','Formular','Telefonnummer','E-Mail',
]);
/* слова, для которых ищем фото в Wikimedia Commons по запросу (точнее по полу/смыслу) */
const COMMONS_FIX = {
  Arzt:'Arzt Mann', Ärztin:'Ärztin Frau',
  Lehrer:'Lehrer Mann Schule', Lehrerin:'Lehrerin Frau',
  Student:'Student Mann', Studentin:'Studentin Frau',
  Koch:'Koch Mann', Köchin:'Köchin Frau',
  Bäcker:'Bäcker Mann', Bäckerin:'Bäckerin Frau',
  Ingenieur:'Ingenieur Mann', Ingenieurin:'Ingenieurin Frau',
  Krankenpfleger:'Krankenpfleger Mann', Krankenschwester:'Krankenschwester Frau',
  Polizist:'Polizist Mann', Polizistin:'Polizistin Frau',
  Verkäufer:'Verkäufer Mann', Verkäuferin:'Verkäuferin Frau',
  Fahrer:'Busfahrer Mann', Fahrerin:'Fahrerin Frau',
  Kellner:'Kellner Mann', Kellnerin:'Kellnerin Frau',
  Mechaniker:'Mechaniker Mann', Mechanikerin:'Mechanikerin Frau',
  Friseur:'Friseur Mann', Friseurin:'Friseurin Frau',
  Sekretär:'Sekretär Mann', Sekretärin:'Sekretärin Frau',
};
/* Openverse — открытый банк изображений (CC) по запросу */
function fetchOpenverse(query) {
  return new Promise(resolve => {
    const url = `https://api.openverse.org/v1/images/?q=${encodeURIComponent(query)}&page_size=8&mature=false`;
    fetch(url).then(r => r.json()).then(d => {
      const res = (d && d.results) || [];
      for (const r of res) {
        const src = r.thumbnail || r.url;
        if (src && !/\.svg($|\?)/i.test(src)) { resolve(src); return; }
      }
      resolve(null);
    }).catch(() => resolve(null));
  });
}
/* остальные направления → запрос на Openverse */
const OPENVERSE_FIX = {
  links:'turn left road sign', rechts:'turn right road sign', oben:'top of shelf',
  unten:'bottom shelf', innen:'inside room', 'außen':'outside building',
  'gegenüber':'house across street',
};

/* ── SVG-схемы предлогов места (книга + мяч, как в учебнике) ── */
const _BOOK  = (x,y)   => `<g transform="translate(${x},${y})"><rect width="54" height="76" rx="4" fill="#e8941f" stroke="#1a1a1a" stroke-width="5"/><rect width="11" height="76" fill="#cf7d12" stroke="#1a1a1a" stroke-width="5"/></g>`;
const _BOOKT = (x,y,r) => `<g transform="translate(${x},${y}) rotate(${r})"><rect width="54" height="76" rx="4" fill="#e8941f" stroke="#1a1a1a" stroke-width="5"/><rect width="11" height="76" fill="#cf7d12" stroke="#1a1a1a" stroke-width="5"/></g>`;
const _BALL  = (x,y)   => `<circle cx="${x}" cy="${y}" r="21" fill="#5bc5c9" stroke="#1a1a1a" stroke-width="5"/><circle cx="${x+6}" cy="${y-6}" r="3.5" fill="#fff" stroke="#1a1a1a" stroke-width="2.5"/>`;
const _OPENBOOK = `<path d="M30 118 Q110 78 190 118 L190 132 Q110 92 30 132 Z" fill="#fff" stroke="#1a1a1a" stroke-width="5"/><path d="M110 86 L110 126" stroke="#1a1a1a" stroke-width="4"/>`;
const _svg = inner => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 160" class="prep-svg">${inner}</svg>`;
const _ARROW = pts => `<polygon points="${pts}" fill="#5bc5c9" stroke="#1a1a1a" stroke-width="5" stroke-linejoin="round"/>`;
const _BOX = (x,y,w,h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="none" stroke="#e8941f" stroke-width="8"/>`;
const PREP_SVG = {
  vor:        _svg(_BOOK(83,38)  + _BALL(96,120)),
  hinter:     _svg(_BALL(128,72) + _BOOK(70,40)),
  neben:      _svg(_BOOK(98,42)  + _BALL(58,96)),
  'über':     _svg(_BOOK(83,72)  + _BALL(110,38)),
  unter:      _svg(_BALL(92,112) + _BOOKT(66,46,-16)),
  auf:        _svg(`<rect x="58" y="92" width="104" height="26" rx="3" fill="#e8941f" stroke="#1a1a1a" stroke-width="5"/><rect x="58" y="92" width="104" height="8" fill="#cf7d12" stroke="#1a1a1a" stroke-width="5"/>` + _BALL(110,70)),
  in:         _svg(_OPENBOOK + _BALL(110,96)),
  zwischen:   _svg(_BOOK(56,42)  + _BALL(112,96) + _BOOK(130,42)),
  an:         _svg(_BOOK(96,42)  + _BALL(80,64)),
  // остальные направления — стрелки/коробки в том же стиле
  'gegenüber':_svg(_BOOK(34,42) + `<line x1="98" y1="80" x2="150" y2="80" stroke="#1a1a1a" stroke-width="4" stroke-dasharray="7 6"/>` + _BALL(176,80)),
  links:      _svg(_ARROW('58,80 110,44 110,66 166,66 166,94 110,94 110,116')),
  rechts:     _svg(_ARROW('162,80 110,44 110,66 54,66 54,94 110,94 110,116')),
  oben:       _svg(_ARROW('110,38 148,90 126,90 126,140 94,140 94,90 72,90')),
  unten:      _svg(_ARROW('110,142 148,90 126,90 126,40 94,40 72,90')),
  innen:      _svg(_BOX(64,44,92,82) + _BALL(110,85)),
  'außen':    _svg(_BOX(52,44,76,82) + _BALL(178,85)),
};
function fetchCommonsImage(query) {
  return new Promise(resolve => {
    const url = `https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(query)}&gsrlimit=10&prop=imageinfo&iiprop=url|mime&iiurlwidth=360&origin=*`;
    fetch(url).then(r => r.json()).then(d => {
      const pages = (d && d.query && d.query.pages) || {};
      const arr = Object.values(pages).sort((a,b)=>(a.index||0)-(b.index||0));
      let best = null;
      for (const p of arr) {
        const ii = p.imageinfo && p.imageinfo[0];
        if (ii && /jpe?g|png/i.test(ii.mime||'') && !/logo|icon|map|karte|diagram|coat|wappen|flag|flagge/i.test(p.title||'')) {
          best = ii.thumburl || ii.url; break;
        }
      }
      resolve(best);
    }).catch(() => resolve(null));
  });
}
const imgCache = {};
function fetchWordImage(word) {
  return new Promise(resolve => {
    if (imgCache[word] !== undefined) { resolve(imgCache[word]); return; }
    let ls = null;
    try { ls = localStorage.getItem('dl_img5_' + word); } catch(e) {}
    if (ls !== null) { const v = ls || null; imgCache[word] = v; resolve(v); return; }
    const done = (img) => {
      imgCache[word] = img || null;
      try { localStorage.setItem('dl_img5_' + word, img || ''); } catch(e) {}
      resolve(img || null);
    };
    // профессии — фото из Commons по точному запросу (по полу)
    if (COMMONS_FIX[word]) { fetchCommonsImage(COMMONS_FIX[word]).then(done); return; }
    // предлоги места — фото из Openverse по описательному запросу
    if (OPENVERSE_FIX[word]) { fetchOpenverse(OPENVERSE_FIX[word]).then(done); return; }
    const title = WIKI_TITLE_FIX[word] || word;
    const url = `https://de.wikipedia.org/w/api.php?action=query&format=json&prop=pageimages&piprop=thumbnail&pithumbsize=320&redirects=1&titles=${encodeURIComponent(title)}&origin=*`;
    fetch(url).then(r => r.json()).then(d => {
      let img = null;
      const pages = (d && d.query && d.query.pages) || {};
      for (const k in pages) { if (pages[k].thumbnail && pages[k].thumbnail.source) { img = pages[k].thumbnail.source; break; } }
      if (img) { done(img); return; }
      // нет картинки в Википедии → пробуем Openverse по самому слову
      fetchOpenverse(word).then(done);
    }).catch(() => { fetchOpenverse(word).then(done); });
  });
}
/* эмодзи → код OpenMoji (хекс кодпойнтов, паддинг до 4) */
function emojiToCode(e) {
  if (!e) return '';
  const cps = [];
  for (const ch of e) {
    const cp = ch.codePointAt(0).toString(16).toUpperCase();
    cps.push(cp.length < 4 ? cp.padStart(4,'0') : cp);
  }
  return cps.join('-');
}
function openmojiUrl(code) { return `https://openmoji.org/data/color/svg/${code}.svg`; }

/* ставит схему / OpenMoji-иллюстрацию / системный эмодзи в элемент карточки */
function setCardVisual(el, card, fallbackEmoji) {
  // предлоги места — готовая SVG-схема (книга + мяч)
  if (PREP_SVG[card.word]) { el.innerHTML = PREP_SVG[card.word]; el.classList.add('has-photo'); return; }

  const emoji = EMOJI[card.word] || fallbackEmoji || '📝';
  const code  = emojiToCode(emoji);
  if (!code) { el.textContent = emoji; el.classList.remove('has-photo'); return; }

  el.textContent = '';
  el.classList.add('has-photo');
  const img = document.createElement('img');
  img.className = 'card-illus';
  img.alt = card.word;
  img.onerror = () => {
    // без FE0F не нашли — пробуем альтернативу, иначе системный эмодзи
    if (!img.dataset.retried && /-FE0F/.test(img.src)) {
      img.dataset.retried = '1';
      img.src = openmojiUrl(code.replace(/-FE0F/g,''));
      return;
    }
    el.classList.remove('has-photo'); el.textContent = emoji;
  };
  img.src = openmojiUrl(code);
  el.appendChild(img);
}

/* ── Озвучка слова (немецкий TTS) ── */
function speakWord(word) {
  try {
    if (!('speechSynthesis' in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(word);
    u.lang = 'de-DE'; u.rate = .85;
    const v = speechSynthesis.getVoices().find(x => x.lang && x.lang.startsWith('de'));
    if (v) u.voice = v;
    speechSynthesis.speak(u);
  } catch(e) {}
}

/* ── Зацикленная озвучка форм глагола: Infinitiv → er + Präsens → er + Perfekt → … ── */
const VLOOP = { on: false, token: 0, timer: null };
function verbLoopSeq(card) {
  const say = s => s.replace(/\//g, ' oder ');       // "ist/hat gefahren" → "ist oder hat gefahren"
  return [card.word, 'er ' + say(card.forms.praes), 'er ' + say(card.forms.perf)];
}
function startVerbLoop(card) {
  stopVerbLoop(false);
  if (!('speechSynthesis' in window) || !card || !card.forms) return;
  VLOOP.on = true;
  const tok = ++VLOOP.token, seq = verbLoopSeq(card);
  const boxes = [...document.querySelectorAll('#card-forms > div')];
  const step = i => {
    if (!VLOOP.on || tok !== VLOOP.token) return;
    boxes.forEach((b, k) => b.classList.toggle('cf-speaking', k === i));
    const u = new SpeechSynthesisUtterance(seq[i]);
    u.lang = 'de-DE'; u.rate = .8;
    const v = speechSynthesis.getVoices().find(x => x.lang && x.lang.startsWith('de'));
    if (v) u.voice = v;
    u.onend = u.onerror = () => {
      if (!VLOOP.on || tok !== VLOOP.token) return;
      const last = i === seq.length - 1;
      VLOOP.timer = setTimeout(() => step(last ? 0 : i + 1), last ? 1400 : 650);
    };
    speechSynthesis.speak(u);
  };
  $('loop-btn')?.classList.add('active');
  step(0);
}
function stopVerbLoop(keepFlag) {
  VLOOP.token++;
  clearTimeout(VLOOP.timer);
  if (!keepFlag) VLOOP.on = false;
  try { speechSynthesis.cancel(); } catch(e) {}
  document.querySelectorAll('#card-forms > div').forEach(b => b.classList.remove('cf-speaking'));
  if (!VLOOP.on) $('loop-btn')?.classList.remove('active');
}

/* ── Emoji по словам ── */
const EMOJI = {
  Apfel:'🍎', Milch:'🥛', Brot:'🍞', Pizza:'🍕', Käse:'🧀',
  Wasser:'💧', Tee:'🍵', Kaffee:'☕', Butter:'🧈', Ei:'🥚',
  Banane:'🍌', Tomate:'🍅', Kartoffel:'🥔', Fleisch:'🥩', Saft:'🧃',
  Auto:'🚗', Bus:'🚌', Fahrrad:'🚲', Zug:'🚂', Flugzeug:'✈️',
  Schiff:'🚢', 'U-Bahn':'🚇', Motorrad:'🏍️', Straßenbahn:'🚊', Taxi:'🚕',
  Hund:'🐶', Katze:'🐱', Vogel:'🐦', Pferd:'🐴', Kuh:'🐄',
  Fisch:'🐟', Bär:'🐻', Löwe:'🦁', Elefant:'🐘', Schlange:'🐍',
  Supermarkt:'🏪', Geld:'💰', Tasche:'👜', Preis:'🏷️', Kasse:'💳',
  Geschäft:'🏬', Markt:'🛒', Rechnung:'🧾',
  Musik:'🎵', Buch:'📚', Sport:'⚽', Spiel:'🎮', Film:'🎬',
  Foto:'📷', Kunst:'🎨', Tanz:'💃',
  Haus:'🏠', Wohnung:'🏢', Zimmer:'🚪', Küche:'🍳', Bett:'🛏️',
  Tisch:'🪑', Stuhl:'🪑', Fenster:'🪟', Tür:'🚪', Lampe:'💡',
  Arzt:'👨‍⚕️', Ärztin:'👩‍⚕️', Lehrer:'👨‍🏫', Schule:'🏫', Büro:'🏢',
  Arbeit:'💼', Chef:'👔', Gehalt:'💶', Kollege:'🤝', Firma:'🏭',
  // Berufe (Профессии — новые)
  Gärtner:'👨‍🌾', Gärtnerin:'👩‍🌾', Fabrikarbeiter:'👨‍🏭', Fabrikarbeiterin:'👩‍🏭',
  Bauarbeiter:'👷‍♂️', Bauarbeiterin:'👷‍♀️', Pfleger:'👨‍⚕️', Pflegerin:'👩‍⚕️',
  Bürokaufmann:'👨‍💼', Bürokauffrau:'👩‍💼', Kaufmann:'👨‍💼', Kauffrau:'👩‍💼',
  Hausmann:'🧑‍🍼', Hausfrau:'🧹', Taxifahrer:'🚕', Taxifahrerin:'🚕',
  Techniker:'🔧', Technikerin:'🔧', Mechatroniker:'👨‍🔧', Mechatronikerin:'👩‍🔧',
  Bauer:'🧑‍🌾', 'Bäuerin':'👩‍🌾', Pilot:'👨‍✈️', Pilotin:'👩‍✈️',
  Journalist:'📰', Journalistin:'📰', Zahnarzt:'🦷', 'Zahnärztin':'🦷',
  Musiker:'🎸', Musikerin:'🎸', Fotograf:'📷', Fotografin:'📷',
  Maler:'🎨', Malerin:'🎨',
  // Trennbare Verben (отделяемые)
  aufstehen:'⏰', einkaufen:'🛒', 'ausfüllen':'📝', anrufen:'📞', anmelden:'✍️',
  'aufräumen':'🧹', aufmachen:'🚪', fernsehen:'📺', anfangen:'▶️', aussteigen:'🚏',
  umsteigen:'🔄', umtauschen:'♻️', abholen:'🚸', mitbringen:'🎁', vorbereiten:'📋',
  vorstellen:'🙋', nachfragen:'❓',
  // Arbeit (термины)
  Arbeitgeber:'🧑‍💼', Arbeitnehmer:'🧑‍🏭', Arbeitserlaubnis:'📄', Arbeitsvertrag:'📝',
  Arbeitszeit:'⏱️', Arbeitstag:'📆', Ausbildung:'🎓', Berufsabschluss:'🎓',
  Berufserfahrung:'💼', Berufsanerkennung:'✅', Bewerbung:'📋', Bewerbungsgespräch:'🤝',
  Lebenslauf:'📃', Antrag:'📝', Stellenanzeige:'📰', Anzeige:'📰',
  Zeugnis:'📜', Zertifikat:'📜', Stundenlohn:'💶', Bruttolohn:'💰', Nettolohn:'💵',
  Mindestlohn:'💶', Urlaub:'🏖️', Tätigkeit:'🔨', Aushilfe:'🙋', Anruf:'📞', Rückruf:'📲',
  'pro Stunde':'⏰', 'frei haben':'🏖️', 'Stress haben':'😰',
  // Arbeitsorte
  Werkstatt:'🔧', 'Universität':'🎓', Fabrik:'🏭', 'Gärtnerei':'🌱', Baustelle:'🏗️',
  Pflegeheim:'🏥', Restaurant:'🍽️', Salon:'💇', 'zu Hause':'🏠',
  // Verben — Arbeit
  arbeiten:'💼', backen:'🍞', organisieren:'📋', pflegen:'🧑‍⚕️', putzen:'🧹',
  reparieren:'🔧', schneiden:'✂️', servieren:'🍽️', studieren:'📚', suchen:'🔍',
  telefonieren:'📞', unterrichten:'👨‍🏫', untersuchen:'🩺', pflanzen:'🌱',
  bauen:'🏗️', produzieren:'🏭', kochen:'👨‍🍳', frisieren:'💇', verkaufen:'🛍️',
  // Am Arbeitsplatz (свойства)
  flexibel:'🤸', freundlich:'😊', kreativ:'🎨', langweilig:'😴', interessant:'💡',
  'pünktlich':'⏰', gern:'👍', lieber:'❤️', 'heute Morgen':'🌅', vorgestern:'📅',
  // Мебель и техника
  Teppich:'🟫', Regal:'🗄️', Heizung:'♨️', Kommode:'🗄️', Decke:'🛏️', Matratze:'🛏️',
  Dusche:'🚿', Backofen:'🔥', Badewanne:'🛁', Waschmaschine:'🧺', 'Spülmaschine':'🍽️',
  Toilette:'🚽', Mülleimer:'🗑️', Steckdose:'🔌', 'Glühbirne':'💡', Wasserhahn:'🚰',
  Waschbecken:'🚰', Spiegel:'🪞', Vorhang:'🪟',
  // Комнаты / жильё / вход
  Wohnzimmer:'🛋️', Schlafzimmer:'🛏️', 'Küche':'🍳', Badezimmer:'🛁', Kinderzimmer:'🧸',
  Arbeitszimmer:'💻', Balkon:'🪴', Keller:'🔦', Garage:'🚗', Garten:'🌳', Flur:'🚪', 'Waschküche':'🧺',
  Wohnung:'🏢', Einfamilienhaus:'🏠', Mehrfamilienhaus:'🏘️', Reihenhaus:'🏘️', Hochhaus:'🏙️',
  Erdgeschoss:'⬇️', Obergeschoss:'⬆️', Dachgeschoss:'🔺', Wohngemeinschaft:'👥', Eigentum:'🔑',
  Fenster:'🪟', Rollladen:'🪟', Lichtschalter:'💡', Klingel:'🔔', Briefkasten:'📫',
  Hausnummer:'🔢', Treppe:'🪜', Vermieter:'🧑‍💼', Mieter:'🧑',
  // Аренда
  Mietvertrag:'📄', Miete:'💶', Kaltmiete:'💶', Warmmiete:'💶', Nebenkosten:'🧾', Kaution:'💰',
  Quadratmeter:'📐', 'Einbauküche':'🍳', Zimmer:'🚪', 'Kündigung':'✍️', Hausordnung:'📋',
  // Время
  'Wie spät ist es?':'🕐', 'Viertel nach':'🕐', 'Viertel vor':'🕘', halb:'🕕', 'fünf nach':'🕐',
  'zehn nach':'🕐', 'zwanzig nach':'🕐', 'fünf vor':'🕐', 'zehn vor':'🕐', 'zwanzig vor':'🕐',
  'geöffnet':'✅', geschlossen:'⛔',
  // Мой день
  'ins Bett gehen':'🛏️', 'frühstücken':'🥐', 'Frühstück machen':'🍳', 'Fußball spielen':'⚽',
  'müde sein':'😴', 'Sport machen':'🏃', 'spazieren gehen':'🚶', 'ein Computerspiel spielen':'🎮',
  'eine E-Mail schreiben':'📧',
  // Работа по дому
  Hausarbeit:'🧹', 'Wäsche waschen':'🧺', 'Wäsche trocknen':'🌬️', 'Wäsche aufhängen':'🧺',
  'Wäsche bügeln':'🔥', 'Wäsche zusammenfalten':'🧺', 'den Müll rausbringen':'🗑️',
  'das Bett machen':'🛏️', 'den Tisch decken':'🍽️', 'den Tisch abräumen':'🍽️',
  'das Geschirr spülen':'🍽️', 'die Blumen gießen':'🌸', staubsaugen:'🧹', 'im Haushalt helfen':'🏠',
  Elterngeld:'💶', Tagesmutter:'👩‍🍼', 'Teilzeit arbeiten':'⏱️', 'Vollzeit arbeiten':'⏰',
  // Упаковки
  Packung:'📦', 'Papiertüte':'🛍️', Dose:'🥫', Karton:'📦', Becher:'🥛', Netz:'🕸️', Schachtel:'📦',
  // Супермаркет
  Einkaufswagen:'🛒', Einkaufskorb:'🧺', Einkaufsliste:'📝', Frischetheke:'🧀',
  'Gemüseabteilung':'🥬', 'Tiefkühltruhe':'🧊', Kassenzettel:'🧾',
  // Гигиена 2
  'Make-up':'💄', Binde:'🩹', Tampon:'🩹', 'Bürste':'🪮', Handtuch:'🧖', 'Spülmittel':'🧴',
  Windel:'🧷', Taschentuch:'🤧', Küchenpapier:'🧻', Waschmittel:'🧴',
  // Одежда 2
  Kapuzenpullover:'🧥', Shorts:'🩳', Schlafanzug:'🩲', 'Unterwäsche':'🩲', 'Flip-Flops':'🩴',
  Kappe:'🧢', Sonnenbrille:'🕶️', Gummistiefel:'🥾', Uhr:'⌚', Ring:'💍', Kopftuch:'🧕',
  'Kleiderbügel':'🧵', Body:'👶',
  // Как часто
  immer:'🔁', meistens:'📊', oft:'📈', manchmal:'🤷', selten:'📉', nie:'🚫', bequem:'😌', unbequem:'😣',
  // Stadt & Orientierung
  Ampel:'🚦', Brücke:'🌉', Ecke:'📐', Seite:'↔️', Bank:'🏦',
  Bäckerei:'🥐', Kindergarten:'🧒', Park:'🌳', Theater:'🎭',
  Krankenhaus:'🏥', Apotheke:'💊', Brille:'👓', Land:'🌍', Telefon:'📱',
  // Stadt & Behörden
  Kreuzung:'✖️', Jobcenter:'🏢', Schwimmbad:'🏊', Metzgerei:'🥩',
  Busbahnhof:'🚌', Bushaltestelle:'🚏', Augenarzt:'👁️', Augentropfen:'💧',
  Geldgeschenk:'🎁', Einkommen:'💰', Geburtsort:'📍', Geburtsdatum:'📅',
  Staatsangehörigkeit:'🛂',
  // Behörden & Optiker
  Kreisverkehr:'🔄', Kurzsichtigkeit:'🔍', Weitsichtigkeit:'🔭',
  Brillenpass:'📋', Bescheinigung:'📄', Befreiung:'✅',
  Rundfunkbeitrag:'📺', Rentenversicherungsnummer:'🔢', Geburtsname:'📝',
  // Medizin & Bürokratie
  Astigmatismus:'👁️', Messbrille:'👓', Hyaluronsäure:'💉',
  Veränderungsmitteilung:'📬', Transitgeld:'💸', Mitwirkungspflicht:'⚖️',
  Bedarfsgemeinschaft:'👨‍👩‍👧', Kontoauszug:'🏦', Nachweis:'📋', Leistungsbezug:'📑',
  // Familie
  Vater:'👨', Mutter:'👩', Sohn:'👦', Tochter:'👧', Bruder:'🧑', Schwester:'👧',
  Kind:'🧒', Mann:'🧔', Frau:'👩', Großvater:'👴', Großmutter:'👵',
  Opa:'👴', Oma:'👵', Onkel:'🧑', Tante:'👩',
  // Wochentage
  Montag:'📅', Dienstag:'📅', Mittwoch:'📅', Donnerstag:'📅',
  Freitag:'🎉', Samstag:'🌅', Sonntag:'☀️', Wochenende:'🏖️',
  // Obst & Gemüse
  Karotte:'🥕', Zwiebel:'🧅', Orange:'🍊', Birne:'🍐', Kirsche:'🍒',
  Mango:'🥭', Traube:'🍇', Pilz:'🍄', Salat:'🥗', Paprika:'🫑',
  Gurke:'🥒', Möhre:'🥕', Melone:'🍈', Kohl:'🥬',
  // Lebensmittel
  Brötchen:'🥖', Reis:'🍚', Honig:'🍯', Marmelade:'🫙', Schokolade:'🍫',
  Sahne:'🥛', Mehl:'🌾', Salz:'🧂', Wein:'🍷', Bier:'🍺',
  Limonade:'🥤', Cola:'🥤', Kuchen:'🎂', Joghurt:'🥛', Zucker:'🍬',
  Nudel:'🍝', Öl:'🫙', Essig:'🍶', Wurst:'🌭', Müsli:'🥣',
  // Körperpflege
  Zahnbürste:'🪥', Kamm:'💈', Haarbürste:'💇', Toilettenpapier:'🧻',
  Creme:'🧴', Rasierer:'🪒', Pflaster:'🩹', Deo:'🧴', Shampoo:'🧴',
  Zahnpasta:'🪥', Seife:'🧼', Duschgel:'🚿',
  // Sich vorstellen
  Name:'🪪', Alter:'🎂', Beruf:'💼', Wohnort:'📍', Nationalität:'🌍',
  Sprache:'🗣️', Adresse:'🏠', Hobby:'🎯', Telefonnummer:'📱',
  'E-Mail':'📧', Stadt:'🏙️', Vorname:'🪪', Nachname:'🪪', Formular:'📋',
  // Körper
  Kopf:'🧠', Haar:'💇', Auge:'👁️', Nase:'👃', Mund:'👄', Ohr:'👂',
  Arm:'💪', Bein:'🦵', Hand:'✋', Fuß:'🦶', Bauch:'🫃', Rücken:'🔙',
  Schulter:'🤷', Finger:'☝️', Hals:'🦒', Gesicht:'😊', Knie:'🦵', Zahn:'🦷',
  // Körper — расширение
  Zunge:'👅', Schnurrbart:'👨', Bart:'🧔', Lippe:'👄',
  Oberkörper:'🧍', Unterkörper:'🦵', Nacken:'💆', Handgelenk:'⌚', Taille:'📏',
  Hintern:'🍑', Oberschenkel:'🦵', Unterschenkel:'🦵', Kniekehle:'🦵', Wade:'🦵',
  Fußgelenk:'🦶', Knöchel:'🦶', Herz:'❤️', Lunge:'🫁', Gehirn:'🧠', Niere:'🫘',
  Magen:'🩻', Darm:'🌀', Leber:'🫀', Blut:'🩸', Muskel:'💪', Knochen:'🦴',
  // Kleidung
  Hemd:'👔', Hose:'👖', Jacke:'🧥', Schuh:'👟', Socke:'🧦',
  Pullover:'🧶', Rock:'👗', Kleid:'👗', Mantel:'🧥', Mütze:'🧢',
  Bluse:'👚', 'T-Shirt':'👕', Jeans:'👖', Schal:'🧣', Handschuh:'🧤',
  // Berufe (мужской род)
  Arzt:'👨‍⚕️', Lehrer:'👨‍🏫', Student:'👨‍🎓', Koch:'👨‍🍳', Bäcker:'👨‍🍳',
  Ingenieur:'👨‍🔧', Krankenpfleger:'👨‍⚕️', Polizist:'👮‍♂️', Verkäufer:'👨‍💼',
  Fahrer:'🧑‍✈️', Kellner:'🤵‍♂️', Mechaniker:'👨‍🔧', Friseur:'💇‍♂️', Sekretär:'👨‍💼',
  Facharzt:'👨‍⚕️', Hausarzt:'👨‍⚕️', Zahnarzt:'🦷', Frauenarzt:'👨‍⚕️', Kinderarzt:'👨‍⚕️',
  // Fragewörter
  Wer:'❓', Was:'❓', Wo:'📍', Woher:'🗺️', Wohin:'➡️', Wie:'🤔',
  'Wie alt':'🎂', 'Wie viel':'🔢', Wann:'🕐', Warum:'🤷', Welcher:'☝️',
  Welche:'☝️', 'Was für':'🔍', 'Wie lange':'⏱️',
  // Farben
  rot:'🔴', blau:'🔵', grün:'🟢', gelb:'🟡', schwarz:'⚫', weiß:'⚪',
  grau:'🩶', orange:'🟠', lila:'🟣', rosa:'🌸', braun:'🟤', bunt:'🌈',
  // Новые части тела
  Stirn:'😮', Augenbraue:'🤨', Kinn:'🫦', Wange:'😊',
  Brust:'💪', Zeh:'🦶', Ellbogen:'💪', Po:'🍑', Körper:'🧍',
  // Доп. слова
  'zu Fuß':'🚶', Strumpf:'🧦', Gürtel:'👔', Hut:'🎩',
  Faust:'✊', Arztpraxis:'🏥', Platz:'🏟️', Rakete:'🚀',
  // Zahlen расширенные
  dreizehn:'1️⃣3️⃣', vierzehn:'1️⃣4️⃣', fünfzehn:'1️⃣5️⃣', sechzehn:'1️⃣6️⃣',
  siebzehn:'1️⃣7️⃣', achtzehn:'1️⃣8️⃣', neunzehn:'1️⃣9️⃣',
  einundzwanzig:'2️⃣1️⃣', sechzig:'6️⃣0️⃣', siebzig:'7️⃣0️⃣',
  achtzig:'8️⃣0️⃣', neunzig:'9️⃣0️⃣', zweihundert:'2️⃣0️⃣0️⃣',
  // Wichtige Verben
  gehen:'🚶', kommen:'🏃', fliegen:'✈️', schwimmen:'🏊', trinken:'🥤',
  schreiben:'✍️', lernen:'📖', spielen:'🎮', geben:'🤲', nehmen:'👐',
  kaufen:'🛍️', brauchen:'🤔', hören:'👂', sagen:'💬', fragen:'❓',
  antworten:'💡', machen:'🔨', suchen:'🔍', bleiben:'🏠', denken:'🧠',
  singen:'🎤', tanzen:'💃', schlafen:'😴', wohnen:'🏡', arbeiten:'💼',
  beginnen:'🚀', helfen:'🤝', treffen:'👋', rufen:'📣',
  // Am Bahnhof
  Fahrkartenautomat:'🎫', Fahrkarte:'🎫', Anzeigetafel:'📋',
  Zugnummer:'🔢', Zielstation:'📍', Ticketkontrolle:'✅',
  Serviceschalter:'🏧', Stationen:'🚉', Uhrzeit:'🕐',
  Minute:'⏱️', Stunde:'⏰',
  // Nützliche Wörter
  Musik:'🎵', Ruhe:'🤫', Spaß:'🎉', Zentrum:'🏙️', Haustür:'🚪',
  Schere:'✂️', Museum:'🏛️', Kuli:'✒️', Handy:'📱',
  Verkehrsmittel:'🚌', Parkgebühren:'💶',
  praktisch:'🛠️', öffentlich:'🏛️', teuer:'💎', billig:'💸',
  wichtig:'⚠️', richtig:'✅', falsch:'❌', schwer:'🏋️', leicht:'🪶', fit:'💪',
  // Länder 2
  Slowakei:'🇸🇰', Niederlande:'🇳🇱', Iran:'🇮🇷', Sudan:'🌍',
  Irak:'🌍', Uganda:'🇺🇬', USA:'🇺🇸', 'Saudi-Arabien':'🇸🇦',
  Vietnam:'🇻🇳', Japan:'🇯🇵',
  // Wetter
  Wetter:'🌤️', Wind:'💨', Regen:'🌧️', Schnee:'❄️', Wolke:'☁️',
  Gewitter:'⛈️', Sonne:'☀️', Temperatur:'🌡️', Frost:'🥶', Nebel:'🌫️',
  sonnig:'☀️', bewölkt:'☁️', windig:'💨', regnerisch:'🌧️',
  // Jahreszeiten
  Frühling:'🌸', Sommer:'☀️', Herbst:'🍂', Winter:'❄️',
  Morgen:'🌅', Vormittag:'🌤️', Mittag:'🌞', Nachmittag:'🌇', Abend:'🌆', Nacht:'🌙',
  Jahr:'📅', vorgestern:'⏪', gestern:'◀️', heute:'📍', übermorgen:'⏩',
  // Monate
  Januar:'❄️', Februar:'💝', März:'🌱', April:'🌷', Mai:'🌸', Juni:'🌻',
  Juli:'🏖️', August:'☀️', September:'🍂', Oktober:'🎃', November:'🍁', Dezember:'🎄',
  // Sprachen
  Deutsch:'🇩🇪', Russisch:'🇷🇺', Englisch:'🇬🇧', Französisch:'🇫🇷',
  Italienisch:'🇮🇹', Türkisch:'🇹🇷', Arabisch:'🌙', Spanisch:'🇪🇸',
  Persisch:'🌹', Polnisch:'🇵🇱', Chinesisch:'🇨🇳', Ukrainisch:'🇺🇦',
  // Länder
  Deutschland:'🇩🇪', Russland:'🇷🇺', Österreich:'🇦🇹', Frankreich:'🇫🇷',
  Italien:'🇮🇹', Spanien:'🇪🇸', Türkei:'🇹🇷', Polen:'🇵🇱',
  Ukraine:'🇺🇦', Schweiz:'🇨🇭', Kanada:'🇨🇦', China:'🇨🇳',
  Afghanistan:'🇦🇫', Senegal:'🇸🇳', Nigeria:'🇳🇬', Ghana:'🇬🇭',
  Eritrea:'🌍', Marokko:'🇲🇦', Dänemark:'🇩🇰', Belgien:'🇧🇪',
  // Fahrzeuge 2
  Roller:'🛴', LKW:'🚛', Traktor:'🚜', Bagger:'🏗️', Gabelstapler:'🏭',
  Hubschrauber:'🚁', Heißluftballon:'🎈', ICE:'🚄', Seilbahn:'🚡',
  Fähre:'⛴️', Boot:'🚤', Wohnmobil:'🚌', Motorboot:'🚤',
  Segelboot:'⛵', Kanu:'🛶', Kajak:'🛶', 'U-Boot':'🌊',
  // Möbel 2
  Tisch:'🪵', Stuhl:'🪑', Sessel:'🛋️', Schrank:'🗄️', Ofen:'🔥',
  Leuchter:'🕯️', Fernseher:'📺', Hocker:'🪑', Computer:'💻',
  Schlüssel:'🔑', Topf:'🫕', Stift:'✏️', Brief:'✉️', Pinsel:'🖌️',
  // Orte das
  Kino:'🎬', Hotel:'🏨', Rathaus:'🏛️', Restaurant:'🍽️', Café:'☕',
  Haus:'🏠', Dach:'🏠', Gleis:'🛤️',
  // Essen 2
  Döner:'🌯', Pfeffer:'🌶️', Mais:'🌽', Speck:'🥓', Schinken:'🍖',
  Lachs:'🐟', Ketchup:'🍅', Hamburger:'🍔', Toast:'🍞',
  Ananas:'🍍', Waffel:'🧇', Torte:'🎂', Eis:'🍦', Ticket:'🎫',
  // Menschen
  Junge:'👦', Mädchen:'👧', Freund:'🤝', Freundin:'👭',
  Enkel:'👦', Enkelin:'👧', Kollege:'👔', Kollegin:'👩‍💼',
  Nachbar:'🏘️', Nachbarin:'🏘️', Rentner:'👴', Anwalt:'⚖️',
  Schüler:'📚', Schülerin:'📚',
  // Grüße
  Hallo:'👋', Tschüss:'👋', 'Auf Wiedersehen':'🤝', 'Guten Morgen':'🌅',
  'Guten Tag':'☀️', 'Guten Abend':'🌆', 'Gute Nacht':'🌙',
  Bitte:'🙏', Danke:'💙', Entschuldigung:'🙇', 'Es tut mir leid':'😔',
  Ja:'✅', Nein:'❌',
  // Tiere 2
  Frosch:'🐸', Igel:'🦔', Esel:'🫏', Mücke:'🦟', Maus:'🐭',
  Spinne:'🕷️', Pony:'🐴', Rind:'🐄', Gans:'🪿', Kaninchen:'🐰',
  Hahn:'🐓', Ziege:'🐐',
  // Berufe (женские формы)
  Ärztin:'👩‍⚕️', Lehrerin:'👩‍🏫', Studentin:'👩‍🎓', Köchin:'👩‍🍳', Bäckerin:'👩‍🍳',
  Ingenieurin:'👩‍🔧', Krankenschwester:'👩‍⚕️', Polizistin:'👮‍♀️', Verkäuferin:'👩‍💼',
  Fahrerin:'👩‍✈️', Kellnerin:'🤵‍♀️', Mechanikerin:'👩‍🔧', Friseurin:'💇‍♀️', Sekretärin:'👩‍💼',
  // Modalverben
  können:'💪', müssen:'❗', dürfen:'✅', wollen:'🙋', sollen:'📋', mögen:'❤️',
  möchten:'🙏', wissen:'🧠',
  // Lage / Wo?
  vor:'⬅️', hinter:'➡️', neben:'↔️', über:'⬆️', unter:'⬇️', an:'📌', auf:'🔝',
  in:'📥', zwischen:'↔️', gegenüber:'🔄', links:'👈', rechts:'👉',
  oben:'🔼', unten:'🔽', innen:'🔵', außen:'⭕',
  // Wegbeschreibung
  geradeaus:'⬆️', abbiegen:'↩️', 'nach links abbiegen':'↰', 'nach rechts abbiegen':'↱',
  'überqueren':'🚶', 'die Straße überqueren':'🚸', 'über die Brücke gehen':'🌉',
  'über die Kreuzung gehen':'🚦', vorbeigehen:'➡️', 'an ... vorbei':'➡️', entlang:'🛣️',
  'die erste Straße links':'1️⃣', 'die zweite Straße rechts':'2️⃣', weitergehen:'🚶',
  'bis zur Ampel':'🚥', 'gegenüber von':'🔄', Weg:'🛤️', Richtung:'🧭',
  'zu Fuß gehen':'🚶', 'die Treppe hinauf':'🪜',
  // Krankheiten & Gesundheit
  Kopfschmerzen:'🤕', Bauchschmerzen:'😣', Halsschmerzen:'😷', Zahnschmerzen:'🦷',
  Rückenschmerzen:'🔙', Fieber:'🌡️', Erkältung:'🤧', Husten:'😮‍💨', Schnupfen:'🤧',
  Depression:'😔', Durchfall:'🚽', Ausschlag:'🔴', Grippe:'🤒', Schmerzen:'💢',
  Beschwerden:'😖', Gesundheit:'💚', Krankheit:'🤒', Übelkeit:'🤢', Wunde:'🩹', Medikament:'💊',
  // Beim Arzt & Apotheke
  Hausarzt:'👨‍⚕️', Zahnarzt:'🦷', Frauenarzt:'👩‍⚕️', Kinderarzt:'🧒', 'HNO-Arzt':'👂',
  Orthopäde:'🦴', Facharzt:'🩺', Termin:'📅', Sprechstunde:'🕐', Sprechstundenhilfe:'💁',
  Wartezimmer:'🪑', Untersuchung:'🔬', Blutentnahme:'🩸', Impfung:'💉', Impfpass:'📗',
  Röntgenbild:'🩻', Vorsorge:'🛡️', Rezept:'📝', Überweisung:'📄', Krankschreibung:'📋',
  Krankmeldung:'📋', Gesundheitskarte:'💳', Krankenkasse:'🏥', Behandlungsschein:'🎫',
  Spritze:'💉', Tablette:'💊', Salbe:'🧴', Hustensaft:'🍯', Verband:'🩹',
  Fieberthermometer:'🌡️', Augentropfen:'💧', Verhütungsmittel:'🛡️',
  // Zahlen
  null:'0️⃣', eins:'1️⃣', zwei:'2️⃣', drei:'3️⃣', vier:'4️⃣', fünf:'5️⃣',
  sechs:'6️⃣', sieben:'7️⃣', acht:'8️⃣', neun:'9️⃣', zehn:'🔟',
  elf:'1️⃣1️⃣', zwölf:'1️⃣2️⃣', zwanzig:'2️⃣0️⃣', dreißig:'3️⃣0️⃣',
  vierzig:'4️⃣0️⃣', fünfzig:'5️⃣0️⃣', hundert:'💯', tausend:'🔢',
  // Gefühle
  glücklich:'😊', traurig:'😢', wütend:'😠', müde:'😴', hungrig:'🍽️',
  krank:'🤒', verliebt:'😍', ängstlich:'😨', aufgeregt:'🤩',
  überrascht:'😲', nervös:'😬', froh:'😄', langweilig:'😑',
  gut:'✅', schlecht:'❌',
  // Adjektive
  alt:'👴', jung:'🧒', lang:'📏', kurz:'📐', groß:'🏔️', klein:'🐭',
  dick:'🐘', dünn:'🦴', hässlich:'👺', schön:'🌸', hell:'☀️', dunkel:'🌑',
  stark:'💪', schwach:'🪶', reich:'💰', arm:'🪙', schnell:'⚡', langsam:'🐢',
  laut:'📢', leise:'🤫', neu:'✨', interessant:'🔍', lustig:'😂',
  freundlich:'😊', unfreundlich:'😤', sauber:'🧹', schmutzig:'🗑️',
  unglücklich:'😞',
  // Möbel & Haushalt
  Glas:'🥛', Messer:'🔪', Sofa:'🛋️', Bett:'🛏️', Buch:'📚',
  Heft:'📓', Lineal:'📏', Foto:'📷', Bild:'🖼️', Kissen:'🛏️',
  Bücherregal:'📚', Gabel:'🍴', Kanne:'🫖', Tasse:'☕', Pfanne:'🍳',
  Vase:'🌸', Flasche:'🍶', Wanne:'🛁', Wand:'🧱', Couch:'🛋️',
  Telefonzelle:'📞', Löffel:'🥄', Teller:'🍽️', Kühlschrank:'🥶', Herd:'🔥',
  Handschelle:'⛓️',
  // Stadt erweitert
  Bahnhof:'🚉', Zoo:'🦁', Baum:'🌳', Kiosk:'🏪', Spielplatz:'🛝',
  Zaun:'🚧', Fahrradweg:'🚲', Zebrastreifen:'🦓', Fahrplan:'📅',
  Post:'📬', Straße:'🛣️', Kirche:'⛪', Bibliothek:'📚', Wiese:'🌿',
  'S-Bahn':'🚆', Tankstelle:'⛽', Zeitung:'📰', Moschee:'🕌',
  Polizei:'👮', Polizeiwache:'🚔', Abfahrt:'🚀', Ankunft:'🛬',
  Kaffeeautomat:'☕',
  // Verwandte
  Cousin:'👦', Cousine:'👧', Ehemann:'💍', Ehefrau:'💍',
  Eltern:'👨‍👩‍👧', Geschwister:'👫', Großeltern:'👴👵', Verwandten:'👨‍👩‍👧‍👦',
  Hochzeit:'💒', ledig:'🧍', verheiratet:'💑', Beziehung:'❤️', Scheidung:'💔',
};

/* ══════════════════════════════════════════════════════════════
   STATE
══════════════════════════════════════════════════════════════ */
const S = {
  level:'A1', screen:'home',
  cards:[], cardIdx:0,
  sessionCorrect:0, sessionWrong:0, sessionLearned:0,
  busy:false, currentCatEmoji:'',
  openRuleId:null, wordCache:{},
  vocabFilter:'all',
  cart:{},
  rewardPop: null, // { itemId, useQty }
  phase:'study',   // 'study' | 'test'
  testCards:[], testIdx:0, testCorrect:0, testRequeued:new Set(),
  catMode:'',      // '' | 'possessive'
  possePerson:'',  // 'leo' | 'lea'
};

function buildWordCache() {
  (window.VOCAB_DATA || []).forEach(cat =>
    (cat.words || []).forEach(w => { if (!S.wordCache[w.id]) S.wordCache[w.id] = w; }));
}

/* ══════════════════════════════════════════════════════════════
   ПРОГРЕСС
══════════════════════════════════════════════════════════════ */
function loadProg()   { try { return JSON.parse(localStorage.getItem(P().key)||'{}'); } catch { return {}; } }
function saveProg(p)  { localStorage.setItem(P().key, JSON.stringify(p)); queueCloudSync(); }

/* ── Отложенные на потом ──
   Список id — в dl_defer_<профиль>. В облаке списки устройств объединяются, поэтому каждое
   действие ещё пишется в прогресс: dfr_<id> = { on, updatedAt } (более свежая запись побеждает),
   и при синхронизации из списка убираются слова с on:false (вернули) и выученные.
   Выученное слово уходит из «На потом» и снова считается в карточках, где оно было. */
const dfrKey = id => 'dfr_' + id;
function loadDeferred()    { try { return JSON.parse(localStorage.getItem(P().deferKey)||'[]'); } catch { return []; } }
function saveDeferred(arr) { localStorage.setItem(P().deferKey, JSON.stringify([...new Set(arr)])); queueCloudSync(); }
function isDeferred(id)    { return loadDeferred().includes(id); }
function markDeferred(id, on) { const p = loadProg(); p[dfrKey(id)] = { on, updatedAt: Date.now() }; saveProg(p); }
function addDeferred(id)   { const a = loadDeferred(); a.push(id); saveDeferred(a); markDeferred(id, true); }
function removeDeferred(id){ saveDeferred(loadDeferred().filter(x => x !== id)); markDeferred(id, false); }
/* слово больше не «на потом»: выучено или его вернули (в т.ч. на другом устройстве) */
function deferDropped(p, id) { const r = p[dfrKey(id)]; return !!((p[id] && p[id].status === 'learned') || (r && r.on === false)); }
function pruneDeferred(p = loadProg()) {
  const a = loadDeferred(), keep = a.filter(id => !deferDropped(p, id));
  if (keep.length !== a.length) saveDeferred(keep);
  return keep;
}
/* виртуальная категория из отложенных слов */
function getDeferredCategory() {
  const ids = pruneDeferred();
  if (!ids.length) return null;
  const words = [], seen = new Set();   // слово учебника может лежать и в основной карточке — без дублей
  (window.VOCAB_DATA||[]).forEach(cat => (cat.words||[]).forEach(w => {
    if (ids.includes(w.id) && !seen.has(w.id)) { seen.add(w.id); words.push(w); }
  }));
  if (!words.length) return null;
  return { level: S.level, category: 'deferred', name: 'Aufschieben',
           name_ru: 'Отложенные на потом', emoji: '⏰', words, isDeferred: true };
}
function loadCoins()  { return parseInt(localStorage.getItem(P().coinKey)||'0',10); }
function saveCoins(n) { localStorage.setItem(P().coinKey, String(Math.max(0,n))); queueCloudSync(); }

/* Евро — общий баланс для обоих профилей */
const EURO_KEY      = 'dl_euros_shared';
const EURO_DEFAULT  = 4000;
function loadEuros()  { const v = localStorage.getItem(EURO_KEY); return v === null ? EURO_DEFAULT : parseInt(v, 10); }
function saveEuros(n) { localStorage.setItem(EURO_KEY, String(Math.max(0, n))); }
function updateEuroDisplay() {
  const v = loadEuros().toLocaleString('ru-RU');
  if ($('euro-balance-header')) $('euro-balance-header').textContent = v;
  if ($('euro-balance-shop'))   $('euro-balance-shop').textContent   = v;
}

/* ══════════════════════════════════════════════════════════════
   ЧТО НОВОГО (колокольчик)
══════════════════════════════════════════════════════════════ */
function latestChangelogId() {
  const list = window.CHANGELOG_DATA || [];
  return list.length ? Math.max(...list.map(e => e.id)) : 0;
}
function getSeenChangelogId() { return parseInt(localStorage.getItem('dl_changelog_seen') || '0', 10); }
function updateNotifBadge() {
  const dot = $('notif-dot');
  if (dot) dot.classList.toggle('hidden', getSeenChangelogId() >= latestChangelogId());
}
function openChangelogModal() {
  const list = (window.CHANGELOG_DATA || []).slice().sort((a, b) => b.id - a.id);
  const html = list.map(e => `
    <div class="changelog-entry">
      <div class="changelog-date">${new Date(e.date).toLocaleDateString('ru-RU')}</div>
      <h3 class="changelog-title">${e.title}</h3>
      <ul class="changelog-list">${e.items.map(i => `<li>${i}</li>`).join('')}</ul>
    </div>`).join('') || `<div class="loading-hint">${lstr('Noch nichts Neues','Пока новостей нет','Поки новин немає')}</div>`;
  $('changelog-modal-content').innerHTML = `<h2>🔔 ${lstr('Was ist neu','Что нового','Що нового')}</h2>${html}`;
  $('changelog-modal').classList.remove('hidden');
  localStorage.setItem('dl_changelog_seen', String(latestChangelogId()));
  updateNotifBadge();
}
function loadShop()   { try { return JSON.parse(localStorage.getItem(P().shopKey)||'[]'); } catch { return []; } }
function saveShop(a)  { localStorage.setItem(P().shopKey, JSON.stringify(a)); queueCloudSync(); }
function loadUsed()   { try { return JSON.parse(localStorage.getItem(P().usedKey)||'[]'); } catch { return []; } }
function saveUsed(a)  { localStorage.setItem(P().usedKey, JSON.stringify(a)); queueCloudSync(); }
function loadPet()    { try { return JSON.parse(localStorage.getItem(P().petKey)||'{"clicks":0,"hatched":false}'); } catch { return {clicks:0,hatched:false}; } }
function savePet(p)   { localStorage.setItem(P().petKey, JSON.stringify(p)); queueCloudSync(); }

function getAvailableQty(itemId) {
  const bought = loadShop().filter(e=>e.id===itemId).reduce((s,e)=>s+(e.qty||1), 0);
  const used   = loadUsed().filter(e=>e.id===itemId).reduce((s,e)=>s+(e.qty||1), 0);
  return Math.max(0, bought - used);
}

function useReward(itemId, qty) {
  if (qty <= 0 || qty > getAvailableQty(itemId)) return;
  const list = loadUsed();
  list.push({ id: itemId, qty, datetime: new Date().toISOString() });
  saveUsed(list);
  S.rewardPop = null;
  renderPurchased();
}

function fmtDatetime(iso) {
  const d = new Date(iso);
  const locale = lang==='de'?'de-DE':lang==='uk'?'uk-UA':'ru-RU';
  const date = d.toLocaleDateString(locale, {day:'numeric', month:'long', year:'numeric'});
  const time = d.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'});
  return { date, time };
}

function addCoins(n, anchorEl) {
  const bal = loadCoins() + n;
  saveCoins(bal);
  updateCoinDisplay();
  if (anchorEl && n > 0) showCoinPop(n, anchorEl);
}

function updateCoinDisplay() {
  const b = loadCoins();
  if ($('coin-balance-header')) $('coin-balance-header').textContent = b;
  if ($('coin-balance-shop'))   $('coin-balance-shop').textContent   = b;
}

/* одноразовое начисление монет за уже пройденный прогресс */
function migrateCoins() {
  const flagKey = P().coinKey + '_v3';
  if (localStorage.getItem(flagKey)) return;
  // сбрасываем монеты и пересчитываем по новым правилам:
  // +1 за каждый правильный ответ (p[id].total), +5 за каждое правило грамматики
  const p = loadProg();
  let award = 0;
  Object.keys(p).forEach(key => {
    if (!key.startsWith('g_')) {
      award += (p[key].total || 0);   // каждый правильный ответ = 1 монета
    } else {
      if (p[key].studied) award += 10; // правило грамматики = 10 монет
    }
  });
  saveCoins(award); // полный сброс и пересчёт
  localStorage.setItem(flagKey, '1');
  updateCoinDisplay();
}

const COIN = '<span class="coin-symbol"></span>';
const COINXS = '<span class="coin-xs"></span>';

function showCoinPop(n, anchor) { /* магазин убран — монеты не показываем */ }
function getWP(id) { return loadProg()[id] || {streak:0,total:0,wrong:0,status:'new',seen:null}; }

// streak накапливается ТОЛЬКО через печатный тест; learned = 3 верных ввода
function updateWP(id, correct) {
  const p  = loadProg();
  const wp = p[id] || {streak:0,total:0,wrong:0,status:'new',seen:null};
  wp.seen  = new Date().toISOString().slice(0,10);
  wp.updatedAt = Date.now();
  if (correct) {
    wp.streak++; wp.total++;
    wp.status = wp.streak >= LEARNED_THRESHOLD ? 'learned' : 'learning';
  } else {
    wp.wrong++; wp.streak = 0;
    if (wp.status !== 'learned') wp.status = 'learning';
  }
  p[id] = wp; saveProg(p);
  if (wp.status === 'learned') {   // выучено — уходит из «На потом» и из своих карточек, считается в обычных
    if (isDeferred(id)) removeDeferred(id);
    udDropLearned();
  }
  return wp;
}

/* Сброс всех ранее «выученных» слов — теперь выученным считается только после 3x печатного теста */
function resetLearnedWords() {
  if (localStorage.getItem('_typing_reset_v2')) return;
  const keys = [];
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && k.startsWith('dl_prog_')) keys.push(k);
  }
  keys.forEach(key => {
    try {
      const prog = JSON.parse(localStorage.getItem(key) || '{}');
      Object.keys(prog).forEach(id => {
        if (!id.startsWith('g_') && prog[id] && prog[id].status === 'learned') {
          prog[id].status = 'new';
          prog[id].streak = 0;
        }
      });
      localStorage.setItem(key, JSON.stringify(prog));
    } catch(e) {}
  });
  localStorage.setItem('_typing_reset_v2', '1');
}

/* Пустая запись сброшенного слова — с меткой времени, чтобы облачная
   синхронизация не подмешала обратно старое "выучено" (см. mergeWordMap) */
function freshResetWP() {
  return { streak:0, total:0, wrong:0, status:'new', seen:null, updatedAt: Date.now() };
}
/* Сбросить прогресс всей категории */
function resetCategory(catKey, level) {
  const cat = findCat(level, catKey);
  if (!cat || !cat.words) return;
  const p = loadProg();
  if (cat.mode === 'conjugation') {
    cat.words.forEach(w => { if (p[w.id]) p[w.id] = freshResetWP(); });
  } else {
    cat.words.forEach(w => { if (p[w.id]) p[w.id] = freshResetWP(); removeDeferred(w.id); });
  }
  saveProg(p);
}

function setGrammarStudied(id) {
  const alreadyDone = isStudied(id);
  const p = loadProg();
  p['g_'+id] = {studied:true, seen:new Date().toISOString().slice(0,10)};
  saveProg(p);
  if (!alreadyDone) addCoins(10, $('grammar-modal'));
}
function isStudied(id) { const p=loadProg(); return !!(p['g_'+id]&&p['g_'+id].studied); }

/* ══════════════════════════════════════════════════════════════
   РОУТИНГ
══════════════════════════════════════════════════════════════ */
function show(name) {
  if (name !== 'cards' && VLOOP.on) stopVerbLoop();
  if (S.screen !== name) {
    // переход на другой экран — анимация
    document.querySelectorAll('.screen').forEach(el => el.classList.remove('active'));
    const el = $('screen-'+name);
    if (el) el.classList.add('active');
  }
  S.screen = name;
  document.querySelectorAll('.nav-link').forEach(l =>
    l.classList.toggle('active',
      l.dataset.screen===name ||
      (name==='home' && (l.dataset.screen==='home'||l.dataset.screen==='lektionen')) ||
      (name==='shop' && l.dataset.screen==='shop')));
}

/* перерисовывает динамический контент текущего экрана без анимации перехода */
function rerenderCurrent() {
  if      (S.screen==='home')       renderHome();
  else if (S.screen==='wortschatz') renderVocabScreen();
  else if (S.screen==='grammatik')  renderGrammarScreen();
  else if (S.screen==='sgram')      { if (SG.topic) openSGTopic(SG.lesson, SG.topic); else renderGrammarScreen(); }
  else if (S.screen==='tables')     renderTablesScreen();
  else if (S.screen==='prep')       renderPrepScreen();
  else if (S.screen==='translate')  renderTranslateScreen();
  else if (S.screen==='briefe')     renderLettersScreen();
  else if (S.screen==='ausbildung') renderAusbildungScreen();
  else if (S.screen==='kreuz')      renderKreuzScreen();
  else if (S.screen==='puzzle')     pzDraw();
  else if (S.screen==='profil')     renderProfile();
  else if (S.screen==='exam')       renderExamScreen();
  else if (S.screen==='cards')      rerenderCardsUI();
  else if (S.screen==='admin')      renderAdminScreen();
}

/* обновляет только динамические строки на экране карточек */
function rerenderCardsUI() {
  $('cards-back').textContent = t('btn_back');
}

/* перерисовывает модал грамматики если он открыт */
function rerenderModalIfOpen() {
  const modal = $('grammar-modal');
  if (!modal.classList.contains('hidden') && S.openRule) {
    renderModal(S.openRule);
    // data-i18n кнопки уже обновлены через applyLang()
  }
}

/* ══════════════════════════════════════════════════════════════
   ГЛАВНЫЙ ЭКРАН
══════════════════════════════════════════════════════════════ */
function renderHome() {
  document.querySelectorAll('.level-card').forEach(c =>
    c.classList.toggle('selected', c.dataset.level === S.level));
  $('current-level-badge').textContent = S.level;
  if ($('grammar-level-title')) $('grammar-level-title').textContent = S.level;
  updateProfileUI();
  refreshOverallBar();
  renderDashboard();
}

/* ══════════════════════════════════════════════════════════════
   ГЛАВНАЯ — сводка: статистика, быстрые действия, прогресс, новости
══════════════════════════════════════════════════════════════ */
function renderDashboard() {
  const p = loadProg();
  const all = window.VOCAB_DATA || [];

  /* ─ цифры ─ */
  let learned = 0, learning = 0;
  const seen = new Set();
  all.forEach(c => c.words.forEach(w => {
    if (seen.has(w.id)) return; seen.add(w.id);
    const r = p[w.id]; if (!r) return;
    if (r.status === 'learned') learned++; else if (r.streak > 0 || r.status === 'learning') learning++;
  }));
  const rules = (window.GRAMMAR_DATA||[]).filter(r => r.level === S.level);
  const rulesDone = rules.filter(r => isStudied(r.id)).length;
  const cloze = window.CLOZE_DATA || [];
  const clozeDone = cloze.filter(c => isClozeDone(c.id)).length;
  const stat = (icon, val, label, id) =>
    `<div class="dash-stat"><div class="dash-stat-icon">${icon}</div><div class="dash-stat-val" ${id?`id="${id}"`:''}>${val}</div><div class="dash-stat-label">${label}</div></div>`;
  $('dash-stats').innerHTML =
      stat('⭐', learned, lstr('Wörter gelernt (alle Niveaus)','слов выучено (все уровни)','слів вивчено (усі рівні)'))
    + stat('📈', learning, lstr('in Arbeit','в процессе','в процесі'))
    + (gs => stat('📘', `${gs.done}/${gs.total}`, lstr('Grammatikthemen','тем грамматики','тем граматики')))(computeGrammarStats(p))
    + stat('✏️', `${clozeDone}/${cloze.length}`, lstr('Lückentexte','текстов с пропусками','текстів з пропусками'))
    + stat('🔥', '…', lstr('Tage in Folge','дней подряд','днів поспіль'), 'dash-streak');
  if (activeProfile) fetchMySnapshotDates(activeProfile).then(d => { const el = $('dash-streak'); if (el) el.textContent = computeStreakFromDates(d); }).catch(()=>{});
  else $('dash-streak').textContent = 0;

  /* ─ быстрые действия ─ */
  const favs = getFavCats(p);
  const last = p.last_cat && all.find(c => c.level === p.last_cat.level && c.category === p.last_cat.category);
  const tile = (id, icon, label) => `<button class="dash-tile" data-go="${id}"><span>${icon}</span>${label}</button>`;
  $('dash-actions').innerHTML = `
    <div class="dash-main-actions">
      <button class="dash-cta ${favs.length?'':'empty'}" data-go="favs">
        <span class="dash-cta-icon">★</span>
        <span><b>${lstr('Ausgewählte Karten','Выбранные карточки','Вибрані картки')}</b>
        <small>${favs.length
          ? lstr(`${favs.length} Karten markiert — weiterlernen`,`отмечено ${favs.length} — перейти к ним`,`позначено ${favs.length} — перейти до них`)
          : lstr('Markiere Karten mit ☆ im Bereich „Karten“','Отмечай карточки ☆ во вкладке «Карточки»','Позначай картки ☆ у вкладці «Картки»')}</small></span>
      </button>
      ${last ? `<button class="dash-cta dash-cta-alt" data-go="last">
        <span class="dash-cta-icon">▶</span>
        <span><b>${lstr('Weiterlernen','Продолжить','Продовжити')}</b><small>${last.emoji||''} ${escapeHtml(last.name_ru||last.name)}</small></span>
      </button>` : ''}
    </div>
    <div class="dash-tiles">
      ${tile('karten','📚',lstr('Alle Karten','Все карточки','Усі картки'))}
      ${tile('grammatik','📖',lstr('Grammatik','Грамматика','Граматика'))}
      ${tile('translate','✍️',lstr('Sätze üben','Предложения','Речення'))}
      ${tile('briefe','✉️',lstr('Briefe','Письма','Листи'))}
      ${tile('ausbildung','🛠️','Ausbildung')}
      ${tile('kreuz','🧩',lstr('Kreuzworträtsel','Кроссворды','Кросворди'))}
      ${tile('puzzle','🧩',lstr('Verb bauen','Собери глагол','Збери дієслово'))}
      ${tile('tables','📊',lstr('Tabellen','Таблицы','Таблиці'))}
      ${tile('prep','🎯',lstr('Prüfung morgen','Контрольная','Контрольна'))}
      ${tile('exam','🏆',lstr('Prüfung','Экзамен','Іспит'))}
    </div>`;
  $('dash-actions').querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => {
    const g = b.dataset.go;
    if (g === 'favs') openKarten({ fav: favs.length > 0 });
    else if (g === 'last' && last) openSessionSizeModal(last);
    else if (g === 'karten') openKarten();
    else if (g === 'grammatik') renderGrammarScreen();
    else if (g === 'translate') renderTranslateScreen();
    else if (g === 'briefe') renderLettersScreen();
    else if (g === 'ausbildung') renderAusbildungScreen();
    else if (g === 'kreuz') renderKreuzScreen();
    else if (g === 'puzzle') renderPuzzleScreen();
    else if (g === 'tables') renderTablesScreen();
    else if (g === 'prep') renderPrepScreen();
    else if (g === 'exam') renderExamScreen();
  }));

  /* ─ прогресс по темам (текущий уровень) ─ */
  $('dash-themes-title').textContent = `📚 ${lstr('Themen','Прогресс по темам','Прогрес за темами')} — ${S.level}`;
  const rows = allThemes().map(th => {
    const list = catsOfTheme(th, S.level);
    const { total, learned: l } = countsUnique(list, p);
    return { th, total, l, pct: total ? Math.round(l / total * 100) : 0 };
  }).filter(r => r.total).sort((a, b) => b.pct - a.pct || b.total - a.total);
  $('dash-themes').innerHTML = rows.length ? rows.map(r => `
    <button class="dash-bar-row" data-theme="${r.th.id}">
      <span class="dash-bar-label">${r.th.emoji} ${escapeHtml(themeName(r.th))}</span>
      <span class="dash-bar"><span style="width:${Math.max(r.pct, r.l ? 3 : 0)}%"></span></span>
      <span class="dash-bar-num">${r.l}/${r.total}</span>
    </button>`).join('') : `<div class="loading-hint">${t('no_cats', S.level)}</div>`;
  $('dash-themes').querySelectorAll('[data-theme]').forEach(b =>
    b.addEventListener('click', () => { S.vocabFilter = S.level; openKarten({ theme: b.dataset.theme }); }));

  /* ─ по уровням ─ */
  $('dash-levels-title').textContent = `🎓 ${lstr('Fortschritt nach Niveau','Прогресс по уровням','Прогрес за рівнями')}`;
  $('dash-levels').innerHTML = LEVELS.map(lv => {
    const { total, learned: l } = countsUnique(getCats(lv), p);
    if (!total) return '';
    const pct = Math.round(l / total * 100);
    return `<button class="dash-bar-row ${lv===S.level?'current':''}" data-lvl="${lv}">
      <span class="dash-bar-label"><b>${lv}</b></span>
      <span class="dash-bar"><span style="width:${Math.max(pct, l ? 3 : 0)}%"></span></span>
      <span class="dash-bar-num">${pct}%</span>
    </button>`;
  }).join('');
  $('dash-levels').querySelectorAll('[data-lvl]').forEach(b =>
    b.addEventListener('click', () => { S.level = b.dataset.lvl; renderHome(); }));

  /* ─ что нового ─ */
  $('dash-news-title').textContent = `🔔 ${lstr('Was ist neu','Что нового','Що нового')}`;
  const news = (window.CHANGELOG_DATA||[]).slice().sort((a, b) => b.id - a.id).slice(0, 4);
  $('dash-news').innerHTML = news.map(n => `
    <div class="dash-news-item">
      <div class="dash-news-date">${n.date}</div>
      <div class="dash-news-title">${escapeHtml(n.title)}</div>
    </div>`).join('') + `<button class="btn-secondary dash-news-all" id="dash-news-all">${lstr('Alle Neuigkeiten','Все обновления','Усі оновлення')}</button>`;
  $('dash-news-all').addEventListener('click', openChangelogModal);
}

function updateProfileUI() {
  const prof = P();
  if ($('header-avatar')) $('header-avatar').textContent = prof.avatar;
  if ($('user-avatar-lg')) $('user-avatar-lg').textContent = prof.avatar;
  if ($('user-hi')) $('user-hi').textContent = lang==='ru'
    ? `Привет, ${prof.name}!` : `Hi, ${prof.name}!`;
  const dd = $('profile-dropdown');
  if (dd) {
    dd.innerHTML = `
      <div class="profile-option po-info">
        <span class="po-avatar po-av-letter">${prof.avatar}</span>
        <span class="po-name">${escapeHtml((currentUserProfile && currentUserProfile.email) || prof.name)}</span>
      </div>
      <div class="profile-option po-logout" id="po-logout">
        <span class="po-avatar">⎋</span>
        <span class="po-name">${lstr('Abmelden','Выйти','Вийти')}</span>
      </div>`;
    const logoutBtn = $('po-logout');
    if (logoutBtn) logoutBtn.addEventListener('click', e => { e.stopPropagation(); dd.classList.add('hidden'); doLogout(); });
  }
}

function refreshOverallBar() {
  const cats = getCats(S.level), p = loadProg();
  let total=0, learned=0, learning=0;
  const seen = new Set();
  cats.forEach(cat => (cat.words||[]).forEach(w => {
    if (seen.has(w.id)) return; seen.add(w.id);   // общие слова учебника считаем один раз
    if (isDeferred(w.id)) return; // отложенные не считаем
    total++;
    if (!p[w.id]) return;
    if (p[w.id].status==='learned')   learned++;
    else if (p[w.id].streak>0)        learning++;
  }));
  // learned = полные 100%, learning = пропорционально streak/threshold
  const pct = total ? Math.round((learned + learning*(1/LEARNED_THRESHOLD)) / total * 100) : 0;
  $('overall-progress').style.width = pct+'%';
  $('overall-pct').textContent       = pct+'%';
  const wc = $('overall-words-count');
  // сверху — только текущий уровень; «всего» — все уровни, как в карточке «слов выучено» и в рейтинге
  if (wc) {
    const seenAll = new Set(); let allLearned = 0;
    (window.VOCAB_DATA || []).forEach(c => c.words.forEach(w => { if (seenAll.has(w.id)) return; seenAll.add(w.id); if (p[w.id] && p[w.id].status === 'learned') allLearned++; }));
    wc.textContent = `⭐ ${S.level}: ${learned} / ${total} ${lstr('Wörter','слов','слів')} · ${lstr('alle Niveaus','всего на всех уровнях','усього на всіх рівнях')}: ${allLearned}`;
  }
}

/* ══════════════════════════════════════════════════════════════
   РЕЙТИНГ УЧЕНИКОВ (главная страница, виден всем)
══════════════════════════════════════════════════════════════ */
const LEADERBOARD_COLORS = ['#3987e5', '#008300', '#d55181', '#c98500', '#199e70', '#d95926', '#9085e9', '#e66767'];
let leaderboardSeriesCache = null;

/* Грамматика: сколько тем «по учебнику» пройдено (sg_<тема>.done, без тестов уроков) */
function computeGrammarStats(prog) {
  const p = prog || {};
  const topics = (window.SG_LESSONS || []).flatMap(L => L.topics.map(t => t.id));
  return { done: topics.filter(id => p['sg_' + id] && p['sg_' + id].done).length, total: topics.length };
}

let _lbResizeT = null;
window.addEventListener('resize', () => { clearTimeout(_lbResizeT); _lbResizeT = setTimeout(() => { if (S.screen === 'home' && leaderboardSeriesCache) renderLeaderboardChart(); }, 200); });

async function loadLeaderboard() {
  const [rows, hiddenIds] = await Promise.all([fetchAllDailySnapshots(), fetchLeaderboardHiddenIds()]);
  const hidden = new Set(hiddenIds);
  const byUser = {};
  rows.forEach(r => {
    if (hidden.has(r.user_id)) return;
    if (!byUser[r.user_id]) byUser[r.user_id] = { id: r.user_id, name: r.display_name || '?', points: [], gpoints: [] };
    byUser[r.user_id].points.push({ date: r.snapshot_date, value: r.learned_count });
    if (r.grammar_count != null) byUser[r.user_id].gpoints.push({ date: r.snapshot_date, value: r.grammar_count });
  });
  // свои цифры — «прямо сейчас», не дожидаясь снимка
  if (typeof activeProfile !== 'undefined' && activeProfile && !hidden.has(activeProfile)) {
    const today = new Date().toISOString().slice(0, 10), p = loadProg();
    const me = byUser[activeProfile] || (byUser[activeProfile] = { id: activeProfile,
      name: (typeof currentUserProfile !== 'undefined' && currentUserProfile && currentUserProfile.display_name) || lstr('Ich', 'Я', 'Я'), points: [], gpoints: [] });
    // 0 не перекрывает сохранённый результат (на новом устройстве прогресс может ещё не подтянуться из облака)
    const put = (arr, v) => { if (!v && arr.some(x => x.value > 0)) return; const last = arr.find(x => x.date === today); if (last) last.value = v; else arr.push({ date: today, value: v }); };
    put(me.points, computeUserStats(p).learned);
    put(me.gpoints, computeGrammarStats(p).done);
  }
  leaderboardSeriesCache = Object.values(byUser)
    .map(s => ({ ...s, points: s.points.slice().sort((a, b) => a.date.localeCompare(b.date)),
                       gpoints: s.gpoints.slice().sort((a, b) => a.date.localeCompare(b.date)) }))
    .sort((a, b) => a.id.localeCompare(b.id));
  renderLeaderboardChart();
}

/* Переводит дату в номер дня "с начала отсчёта" — непрерывная числовая ось,
   а не "день месяца" (1-31). Так линия не ломается на границе месяцев: старые
   и новые точки просто продолжают друг друга, а не накладываются на одну
   и ту же шкалу 1-31. */
function daysSinceEpoch(dateStr) { return Math.floor(new Date(dateStr + 'T00:00:00').getTime() / 86400000); }
function fmtChartDate(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  return `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}`;
}

/* Плавная кривая через точки (Catmull-Rom → кубический Безье), а не ломаная линия */
/* Монотонная кубическая интерполяция (Fritsch–Carlson) — в отличие от обычного
   Catmull-Rom не даёт "выброс"/петлю на последнем отрезке, когда значение
   резко растёт под конец. Подходит для наших данных, т.к. счётчик слов
   только растёт или стоит на месте, никогда не убывает. */
function smoothPathD(points) {
  const n = points.length;
  if (n === 0) return '';
  if (n === 1) return `M ${points[0][0]},${points[0][1]}`;
  const xs = points.map(p => p[0]), ys = points.map(p => p[1]);
  if (n === 2) return `M ${xs[0]},${ys[0]} L ${xs[1]},${ys[1]}`;

  const dx = [], dy = [], slope = [];
  for (let i = 0; i < n - 1; i++) {
    dx[i] = xs[i + 1] - xs[i];
    dy[i] = ys[i + 1] - ys[i];
    slope[i] = dx[i] !== 0 ? dy[i] / dx[i] : 0;
  }
  const m = new Array(n);
  m[0] = slope[0];
  m[n - 1] = slope[n - 2];
  for (let i = 1; i < n - 1; i++) {
    m[i] = (slope[i - 1] * slope[i] <= 0) ? 0 : (slope[i - 1] + slope[i]) / 2;
  }
  for (let i = 0; i < n - 1; i++) {
    if (slope[i] === 0) { m[i] = 0; m[i + 1] = 0; continue; }
    const a = m[i] / slope[i], b = m[i + 1] / slope[i];
    const h = Math.hypot(a, b);
    if (h > 3) { const t = 3 / h; m[i] = t * a * slope[i]; m[i + 1] = t * b * slope[i]; }
  }

  let d = `M ${xs[0]},${ys[0]}`;
  for (let i = 0; i < n - 1; i++) {
    const c1x = xs[i] + dx[i] / 3, c1y = ys[i] + m[i] * dx[i] / 3;
    const c2x = xs[i + 1] - dx[i] / 3, c2y = ys[i + 1] - m[i + 1] * dx[i] / 3;
    d += ` C ${c1x},${c1y} ${c2x},${c2y} ${xs[i + 1]},${ys[i + 1]}`;
  }
  return d;
}

function renderLeaderboardChart() {
  renderLeaderboardNow();
  const all = leaderboardSeriesCache || [];
  drawLeaderboard('leaderboard-chart', 'leaderboard-legend', all, lstr('Wörter', 'слов', 'слів'), 5);
  drawLeaderboard('leaderboard-gchart', 'leaderboard-glegend', all.map(s => ({ ...s, points: s.gpoints || [] })),
    lstr('Grammatikthemen', 'тем грамматики', 'тем граматики'), 4);
}

/* Таблица «Сейчас»: кто сколько знает слов и грамматики (последний снимок) */
function renderLeaderboardNow() {
  const wrap = $('leaderboard-now');
  if (!wrap) return;
  const series = leaderboardSeriesCache || [];
  const gTotal = computeGrammarStats({}).total;
  const rows = series.map((s, i) => ({
    s, color: LEADERBOARD_COLORS[i % LEADERBOARD_COLORS.length],
    words: s.points.length ? s.points[s.points.length - 1].value : 0,
    gram: s.gpoints && s.gpoints.length ? s.gpoints[s.gpoints.length - 1].value : null,
  })).sort((a, b) => b.words - a.words || (b.gram || 0) - (a.gram || 0));
  if (!rows.length) { wrap.innerHTML = ''; return; }
  const me = typeof activeProfile !== 'undefined' ? activeProfile : null;
  const maxW = Math.max(1, ...rows.map(r => r.words));
  wrap.innerHTML = `<div class="lbn-head"><span></span><span>${lstr('Name', 'Имя', "Ім'я")}</span><span>📚 ${lstr('Wörter', 'Слова', 'Слова')}</span><span>📘 ${lstr('Grammatik', 'Грамматика', 'Граматика')}</span></div>`
    + rows.map((r, i) => `<div class="lbn-row ${r.s.id === me ? 'me' : ''}">
        <span class="lbn-place">${['🥇', '🥈', '🥉'][i] || (i + 1)}</span>
        <span class="lbn-name"><i style="background:${r.color}"></i>${escapeHtml(r.s.name)}${r.s.id === me ? ` <small>(${lstr('du', 'ты', 'ти')})</small>` : ''}</span>
        <span class="lbn-val"><b>${r.words}</b><span class="lbn-bar"><span style="width:${r.words / maxW * 100}%;background:${r.color}"></span></span></span>
        <span class="lbn-val"><b>${r.gram == null ? '—' : r.gram}</b><small>/ ${gTotal}</small></span>
      </div>`).join('');
}

function drawLeaderboard(chartId, legendId, series, unit, minMax) {
  const chartWrap = $(chartId);
  const legendWrap = $(legendId);
  if (!chartWrap) return;
  if (!series || !series.length || !series.some(s => s.points.length)) {
    chartWrap.innerHTML = `<div class="loading-hint">${lstr('Noch keine Daten','Пока нет данных','Поки немає даних')}</div>`;
    if (legendWrap) legendWrap.innerHTML = '';
    return;
  }

  const allDates = series.flatMap(s => s.points.map(p => p.date));
  const minDay = Math.min(...allDates.map(daysSinceEpoch));
  const maxDay = Math.max(...allDates.map(daysSinceEpoch));
  const daySpan = Math.max(1, maxDay - minDay);
  const maxVal = Math.ceil(Math.max(minMax, ...series.flatMap(s => s.points.map(p => p.value))) / 4) * 4;   // ровные деления
  // размер под ширину контейнера: на телефоне подписи не превращаются в мелкие точки
  const W = Math.max(330, Math.min(640, chartWrap.clientWidth || 640)), H = Math.round(W * 0.56), padL = 34, padR = 64, padT = 20, padB = 30;
  const innerW = W - padL - padR, innerH = H - padT - padB;
  const xOf = dateStr => padL + (daysSinceEpoch(dateStr) - minDay) / daySpan * innerW;
  const yOf = val => padT + innerH - (val / maxVal) * innerH;

  const gridLines = [0, 0.25, 0.5, 0.75, 1].map(f => {
    const y = padT + innerH * (1 - f);
    return `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" class="lb-grid"/><text x="${padL - 8}" y="${y + 4}" class="lb-axis-label" text-anchor="end">${Math.round(maxVal * f)}</text>`;
  }).join('');
  const minDate = allDates.reduce((a, b) => a < b ? a : b);
  const maxDate = allDates.reduce((a, b) => a > b ? a : b);
  const midDay = minDay + Math.round(daySpan / 2);
  const midDate = allDates.slice().sort((a, b) => Math.abs(daysSinceEpoch(a) - midDay) - Math.abs(daysSinceEpoch(b) - midDay))[0];
  const xLabels = [...new Set([minDate, midDate, maxDate])].map(d =>
    `<text x="${xOf(d)}" y="${H - 6}" class="lb-axis-label" text-anchor="middle">${fmtChartDate(d)}</text>`
  ).join('');

  const seriesHtml = series.map((s, i) => {
    const color = LEADERBOARD_COLORS[i % LEADERBOARD_COLORS.length];
    const name = escapeHtml(s.name);
    if (!s.points.length) return '';
    const xy = s.points.map(p => [xOf(p.date), yOf(p.value)]);
    const path = smoothPathD(xy);
    const last = s.points[s.points.length - 1];
    const lx = xOf(last.date), ly = yOf(last.value);
    const dots = s.points.map(p => {
      const cx = xOf(p.date), cy = yOf(p.value);
      return `<circle cx="${cx}" cy="${cy}" r="12" fill="transparent"><title>${name} — ${new Date(p.date+'T00:00:00').toLocaleDateString('ru-RU')}: ${p.value} ${unit}</title></circle>
              <circle cx="${cx}" cy="${cy}" r="4.5" fill="${color}" stroke="#1a1d2e" stroke-width="2"/>`;
    }).join('');
    return `<path d="${path}" fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>${dots}
      <text x="${lx + 10}" y="${ly + 5}" class="lb-series-label" fill="${color}">${name} · ${last.value}</text>`;
  }).join('');

  chartWrap.innerHTML = `<svg viewBox="0 0 ${W} ${H}" class="lb-svg" preserveAspectRatio="xMidYMid meet">${gridLines}${xLabels}${seriesHtml}</svg>`;

  if (legendWrap) {
    legendWrap.innerHTML = series.map((s, i) => `
      <div class="lb-legend-item">
        <span class="lb-legend-swatch" style="background:${LEADERBOARD_COLORS[i % LEADERBOARD_COLORS.length]}"></span>
        <span>${escapeHtml(s.name)}</span>
      </div>`).join('');
  }
}

function isCatComplete(level, catKey) {
  const cat = findCat(level, catKey);
  if (!cat || !cat.words || !cat.words.length) return false;
  const p = loadProg();
  return cat.words.every(w => p[w.id] && p[w.id].status === 'learned');
}

/* ══════════════════════════════════════════════════════════════
   ИЗБРАННЫЕ КАРТОЧКИ («хочу учить сейчас»)
   Хранятся в общем прогрессе (fav_<уровень>:<категория>) с updatedAt —
   значит синхронизируются между устройствами, как и слова.
══════════════════════════════════════════════════════════════ */
function favKey(cat) { return 'fav_' + cat.level + ':' + cat.category; }
function isFav(cat, p = loadProg()) { const r = p[favKey(cat)]; return !!(r && r.on); }
function toggleFav(cat) {
  const p = loadProg();
  const on = !isFav(cat, p);
  p[favKey(cat)] = { on, updatedAt: Date.now() };
  saveProg(p);
  return on;
}
function getFavCats(p = loadProg()) { return (window.VOCAB_DATA||[]).filter(c => isFav(c, p)); }

/* Виртуальная карточка из всех избранных — учить всё выбранное разом */
function getFavoritesCategory(p = loadProg()) {
  const seen = new Set(), words = [];
  getFavCats(p).filter(c => c.mode !== 'conjugation').forEach(c => (c.words||[]).forEach(w => {
    if (!seen.has(w.id)) { seen.add(w.id); words.push(w); }
  }));
  if (!words.length) return null;
  return { level: S.level, category: 'favorites', name: 'Ausgewählt', name_ru: 'Выбранные карточки',
           emoji: '⭐', words, isVirtual: true };
}

/* ══════════════════════════════════════════════════════════════
   МОИ КАРТОЧКИ — свои наборы слов (отмечаются кнопкой ＋ в поиске «Карточек»).
   Каждая карточка — отдельный ключ прогресса: prog['ud_<id>'] = { name, emoji, words: [id], created, updatedAt },
   удаление — { deleted: true, updatedAt }; текущая карточка (куда добавляет ＋) — prog['ud__cur'] = { id, updatedAt }.
   Синхронизация сливает прогресс по ключам (свежая запись побеждает) — карточки не теряются между устройствами.
══════════════════════════════════════════════════════════════ */
const UD_CUR = 'ud__cur';
function udList(p = loadProg()) {
  return Object.keys(p).filter(k => k.startsWith('ud_') && k !== UD_CUR && p[k] && !p[k].deleted && Array.isArray(p[k].words))
    .map(k => ({ id: k.slice(3), ...p[k] })).sort((a, b) => (a.created || 0) - (b.created || 0));
}
function udGet(id, p = loadProg()) { const r = id && p['ud_' + id]; return r && !r.deleted && Array.isArray(r.words) ? r : null; }
function udCurId(p = loadProg()) {
  const c = p[UD_CUR];
  if (c && udGet(c.id, p)) return c.id;
  const l = udList(p); return l.length ? l[l.length - 1].id : null;
}
function udSetCur(id) { const p = loadProg(); p[UD_CUR] = { id, updatedAt: Date.now() }; saveProg(p); }
function udCreate(name) {
  const p = loadProg(), id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6), now = Date.now();
  p['ud_' + id] = { name: name || lstr('Meine Wörter', 'Мои слова', 'Мої слова'), emoji: '📌', words: [], created: now, updatedAt: now };
  p[UD_CUR] = { id, updatedAt: now };
  saveProg(p);
  return id;
}
function udPromptCreate() {
  const n = udList().length;
  const name = prompt(lstr('Name der neuen Karte:', 'Название новой карточки:', 'Назва нової картки:'), n ? lstr(`Meine Wörter ${n + 1}`, `Мои слова ${n + 1}`, `Мої слова ${n + 1}`) : lstr('Meine Wörter', 'Мои слова', 'Мої слова'));
  if (name === null) return null;
  return udCreate(name.trim() || undefined);
}
function udRename(id) {
  const p = loadProg(), d = udGet(id, p); if (!d) return false;
  const name = prompt(lstr('Neuer Name:', 'Новое название:', 'Нова назва:'), d.name);
  if (name === null || !name.trim()) return false;
  p['ud_' + id] = { ...d, name: name.trim(), updatedAt: Date.now() }; saveProg(p); return true;
}
function udDelete(id) {
  const p = loadProg(), d = udGet(id, p); if (!d) return false;
  if (!confirm(lstr(`Karte «${d.name}» löschen? Die Wörter bleiben in ihren normalen Karten.`, `Удалить карточку «${d.name}»? Слова останутся в своих обычных карточках, прогресс не пропадёт.`, `Видалити картку «${d.name}»? Слова залишаться у своїх звичайних картках.`))) return false;
  p['ud_' + id] = { deleted: true, updatedAt: Date.now() }; saveProg(p); return true;
}
/* выученные слова уходят из своих карточек (как из «На потом»); прогресс по ним остаётся в обычных карточках */
const udIsLearned = (p, x) => !!(p[x] && p[x].status === 'learned');
function udDropLearned(p = loadProg()) {
  let changed = false;
  udList(p).forEach(({ id, ...d }) => {
    const words = d.words.filter(x => !udIsLearned(p, x));
    if (words.length !== d.words.length) { p['ud_' + id] = { ...d, words, updatedAt: Date.now() }; changed = true; }
  });
  if (changed) saveProg(p);
  return changed;
}
/* ＋/✓ — добавить слово в текущую карточку или убрать; нет карточек — создаётся «Мои слова» */
function udToggleWord(wid, deckId) {
  let id = deckId || udCurId();
  if (!id) id = udCreate();
  const p = loadProg(), d = udGet(id, p); if (!d) return false;
  const words = d.words.slice(), i = words.indexOf(wid);
  if (i < 0 && udIsLearned(p, wid)) return false;   // выученное слово в свою карточку не кладём
  if (i >= 0) words.splice(i, 1); else words.push(wid);
  p['ud_' + id] = { ...d, words, updatedAt: Date.now() }; saveProg(p);
  return i < 0;
}
/* добавить несколько слов разом (к тем, что уже есть); возвращает, сколько добавлено */
function udAddWords(id, ids) {
  const p = loadProg(), d = udGet(id, p); if (!d) return 0;
  const words = d.words.slice(), before = words.length;
  ids.forEach(x => { if (!words.includes(x) && !udIsLearned(p, x)) words.push(x); });
  if (words.length !== before) { p['ud_' + id] = { ...d, words, updatedAt: Date.now() }; p[UD_CUR] = { id, updatedAt: Date.now() }; saveProg(p); }
  return words.length - before;
}
let UD_WIDX = null;
function udWordIndex() {
  if (UD_WIDX) return UD_WIDX;
  UD_WIDX = new Map();
  (window.VOCAB_DATA || []).forEach(c => (c.words || []).forEach(w => { if (!UD_WIDX.has(w.id)) UD_WIDX.set(w.id, { w, cat: c }); }));
  return UD_WIDX;
}
/* виртуальная карточка для занятия */
function udCategory(id, p = loadProg()) {
  const d = udGet(id, p); if (!d) return null;
  const idx = udWordIndex();
  const words = d.words.map(x => idx.get(x)).filter(Boolean).map(e => e.w);
  return { level: S.level, category: 'ud_' + id, name: d.name, name_ru: '', emoji: d.emoji || '📌', words, isVirtual: true, userDeck: true };
}

/* ══════════════════════════════════════════════════════════════
   ТЕМЫ (db/themes.js): категория → тема по ключу без суффикса _n/_v/_a/_o
══════════════════════════════════════════════════════════════ */
const OTHER_THEME = { id: 'other', emoji: '📦', de: 'Sonstiges', ru: 'Другое', uk: 'Інше', cats: [] };
const POS_ORDER = { n: 0, v: 1, a: 2, o: 3 };
function catBaseKey(cat) { return cat.category.replace(/_(n|v|a|o)$/, ''); }
function catPos(cat) { const m = cat.category.match(/_(n|v|a|o)$/); return m ? m[1] : ''; }
function themeOfCat(cat) {
  const base = catBaseKey(cat);
  return (window.THEMES_DATA||[]).find(th => th.cats.includes(base)) || OTHER_THEME;
}
function allThemes() {
  const list = (window.THEMES_DATA||[]).slice();
  if ((window.VOCAB_DATA||[]).some(c => themeOfCat(c) === OTHER_THEME)) list.push(OTHER_THEME);
  return list;
}
function themeName(th) { return lstr(th.de, th.ru, th.uk); }
function catsOfTheme(th, level) {
  return (window.VOCAB_DATA||[])
    .filter(c => themeOfCat(c).id === th.id && (level === 'all' || c.level === level))
    .sort((a, b) => {
      const ia = th.cats.indexOf(catBaseKey(a)), ib = th.cats.indexOf(catBaseKey(b));
      if (ia !== ib) return ia - ib;
      if (a.level !== b.level) return a.level.localeCompare(b.level);
      return (POS_ORDER[catPos(a)] ?? 9) - (POS_ORDER[catPos(b)] ?? 9);
    });
}
/* Сколько слов в карточке и сколько выучено (отложенные не считаются) */
function catCounts(cat, p) {
  const def = new Set(loadDeferred());   // список читаем один раз: функция вызывается для всех карточек сразу
  const words = cat.mode === 'conjugation' ? cat.words.filter(w => w.conj)
              : cat.category === 'deferred' ? cat.words
              : cat.words.filter(w => !def.has(w.id));
  return { total: words.length, learned: words.filter(w => p[w.id] && p[w.id].status === 'learned').length };
}

/* Сумма по нескольким карточкам БЕЗ дублей: слово учебника, которое есть и в основной
   карточке, считается один раз. tbNew — сколько из них только в учебнике. */
function countsUnique(cats, p, newPrefix = 'tb_') {
  const seen = new Set(), def = new Set(loadDeferred());
  let total = 0, learned = 0, tbNew = 0;
  cats.forEach(c => {
    const words = c.mode === 'conjugation' ? c.words.filter(w => w.conj) : c.words;
    words.forEach(w => {
      if (seen.has(w.id) || (c.category !== 'deferred' && def.has(w.id))) return;
      seen.add(w.id); total++;
      if (String(w.id).startsWith(newPrefix)) tbNew++;
      if (p[w.id] && p[w.id].status === 'learned') learned++;
    });
  });
  return { total, learned, tbNew };
}

/* Полностью выученные карточки уходят из общего ряда в свёрнутый блок внизу (там их можно повторить).
   Сбросил прогресс или вернул слово из «На потом» — карточка сама встаёт обратно в ряд. */
function isCatDone(cat, p) {
  if (cat.requiresCategory && !isCatComplete(cat.level, cat.requiresCategory)) return false;   // под замком — остаётся на месте
  const { total, learned } = catCounts(cat, p);
  return total > 0 && learned === total;
}
function splitDone(list, isDone) {
  const open = [], done = [];
  list.forEach(x => (isDone(x) ? done : open).push(x));
  return { open, done };
}
/* key — для какого экрана блок раскрыт: при переходе в другую тему он снова свёрнут */
function doneBlockHTML(key, label, n, inner) {
  if (!n) return '';
  const on = S.kartenDoneOpen === key;
  return `<button class="karten-done-toggle" data-done="${key}" aria-expanded="${on}">✅ ${label}: ${n}</button>
    <div class="karten-done-list ${on ? '' : 'hidden'}">${inner}</div>`;
}
function attachDoneToggle(wrap) {
  const btn = wrap.querySelector('.karten-done-toggle');
  btn?.addEventListener('click', () => {
    const on = S.kartenDoneOpen !== btn.dataset.done;
    S.kartenDoneOpen = on ? btn.dataset.done : null;
    btn.setAttribute('aria-expanded', on);
    btn.nextElementSibling.classList.toggle('hidden', !on);
  });
}

function makeCatCardHTML(cat, total, learned, p, opts = {}) {
  // Проверяем блокировку
  if (cat.requiresCategory && !isCatComplete(cat.level, cat.requiresCategory)) {
    const reqCat = findCat(cat.level, cat.requiresCategory);
    const reqName = reqCat ? (reqCat.name_ru || reqCat.name) : cat.requiresCategory;
    return `
      <div class="cat-card cat-card-locked" data-cat="${cat.category}" data-lvl="${cat.level}" data-locked="1">
        <span class="cat-emoji">🔒</span>
        <span class="cat-name">${cat.name}${cat.name_ru?`<span class="cat-name-ru"> (${cat.name_ru})</span>`:''}</span>
        <div class="cat-locked-hint">${lstr(`Erst «${reqName}» lernen`,`Сначала выучи «${reqName}»`,`Спочатку вивчи «${reqName}»`)}</div>
      </div>`;
  }

  const pct      = total ? Math.round(learned/total*100) : 0;
  const done     = total > 0 && learned === total;
  const pvWords  = cat.category === 'deferred' ? cat.words : cat.words.filter(w => !isDeferred(w.id));
  const preview  = pvWords.slice(0,4)
    .map(w=>`<div>• <span class="art-${w.article}">${w.article!=='-'?w.article:''}</span> ${w.word}</div>`).join('');
  const virtual  = cat.category === 'deferred' || cat.isVirtual;
  const resetBtn = virtual ? '' :
    `<button class="cat-reset-btn" title="${lstr('Zurücksetzen','Сбросить','Скинути')}">↻</button>`;
  const fav = !virtual && isFav(cat, p);
  const favBtn = cat.userDeck
    ? `<button class="cat-ud-btn cat-ud-edit" title="${lstr('Umbenennen','Переименовать','Перейменувати')}">✏️</button><button class="cat-ud-btn cat-ud-del" title="${lstr('Löschen','Удалить','Видалити')}">🗑</button>`
    : virtual ? '' :
    `<button class="cat-fav-btn ${fav?'on':''}" title="${lstr('Jetzt lernen (markieren)','Отметить: учить сейчас','Позначити: вчити зараз')}">${fav?'★':'☆'}</button>`;
  return `
    <div class="cat-card ${done?'cat-complete':''} ${fav?'cat-fav':''} ${cat.userDeck?'cat-ud':''}" data-cat="${cat.category}" data-lvl="${cat.level}">
      ${favBtn}${resetBtn}
      <span class="cat-emoji">${cat.emoji||'📁'}</span>
      ${opts.showLevel && !virtual ? `<div class="cat-level-chip">${cat.level}</div>` : ''}
      <span class="cat-name">${cat.name}${cat.name_ru?`<span class="cat-name-ru"> (${cat.name_ru})</span>`:''}</span>
      <div class="cat-bar-wrap"><div class="cat-bar-fill" style="width:${pct}%"></div></div>
      <div class="cat-stats">${t('cat_learned_txt',learned,total)}</div>
      <div class="cat-words-preview">${preview || (cat.userDeck ? `<div class="cat-ud-empty">${lstr('Leer — füge Wörter in der Suche mit ＋ hinzu','Пусто — добавляй слова через поиск кнопкой ＋','Порожньо — додавай слова через пошук кнопкою ＋')}</div>` : '')}</div>
      <button class="cat-start-btn">${t('btn_start')}</button>
    </div>`;
}

function attachCatEvents(container) {
  container.querySelectorAll('.cat-card').forEach(card => {
    if (card.dataset.locked) return; // заблокирована — игнорируем клики
    const key = card.dataset.cat, lvl = card.dataset.lvl;
    const resolve = () => key === 'deferred' ? getDeferredCategory()
                        : key === 'favorites' ? getFavoritesCategory()
                        : key.startsWith('ud_') ? udCategory(key.slice(3))
                        : (window.VOCAB_DATA||[]).find(c => c.level === lvl && c.category === key);
    const open = () => { const c = resolve(); if (c && c.words) openSessionSizeModal(c); };
    card.querySelector('.cat-start-btn')?.addEventListener('click', e => { e.stopPropagation(); open(); });
    if (key.startsWith('ud_')) {
      // моя карточка: клик — открыть список слов, ▶ — учить, ✏️ — переименовать, 🗑 — удалить
      const id = key.slice(3);
      card.querySelector('.cat-ud-edit')?.addEventListener('click', e => { e.stopPropagation(); if (udRename(id)) rerenderCurrent(); });
      card.querySelector('.cat-ud-del')?.addEventListener('click', e => { e.stopPropagation(); if (udDelete(id)) { if (S.kartenDeck === id) S.kartenDeck = null; rerenderCurrent(); } });
      card.addEventListener('click', () => { S.kartenDeck = id; S.kartenSearch = ''; S.kartenTheme = null; S.kartenFavOnly = false; renderVocabScreen(); });
      return;
    }
    // ☆/★ — пометить «хочу учить сейчас»
    card.querySelector('.cat-fav-btn')?.addEventListener('click', e => {
      e.stopPropagation();
      const c = resolve(); if (!c) return;
      const on = toggleFav(c);
      // в режиме «Только выбранные» снятая звёздочка убирает карточку из списка
      if (!on && S.screen === 'wortschatz' && S.kartenFavOnly) { renderVocabScreen(); return; }
      e.currentTarget.classList.toggle('on', on);
      e.currentTarget.textContent = on ? '★' : '☆';
      card.classList.toggle('cat-fav', on);
      updateKartenFavChip();
    });
    // кнопка сброса прогресса категории
    card.querySelector('.cat-reset-btn')?.addEventListener('click', e => {
      e.stopPropagation();
      const c = resolve();
      const nm = c ? (c.name_ru || c.name) : key;
      if (confirm(lstr(`«${nm}» zurücksetzen?`,`Сбросить прогресс «${nm}»?`,`Скинути прогрес «${nm}»?`))) {
        resetCategory(key, lvl);
        rerenderCurrent();
      }
    });
    card.addEventListener('click', open);
  });
}

/* ══════════════════════════════════════════════════════════════
   КАРТОЧКИ (вкладка): темы → карточки темы; поиск; «★ Выбранные»
══════════════════════════════════════════════════════════════ */
const LEVELS = ['A1','A2','B1','B2'];

function openKarten(opts = {}) {
  S.kartenTheme   = opts.theme || null;
  S.kartenFavOnly = !!opts.fav;
  S.kartenSearch  = '';
  S.kartenDeck    = opts.deck || null;
  renderVocabScreen();
}

/* Нормализация для поиска: регистр, ß и ударения не важны; умлауты складываются (ü → u),
   если в самом запросе их нет — «tur» найдёт Tür, а «küche» не найдёт Kuchen. */
function searchNorm(s, keepUml) {
  const n = normAnswer(s);
  return (keepUml ? n : n.replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u')).replace(/[.,!?;:«»„“"()]/g, '').trim();
}

/* Поиск в «Карточках»: карточки по названию/теме + найденные слова со ссылками на их карточки */
function renderKartenSearch(raw, wrap, crumbs, lvlOk, cards) {
  const uml = /[äöü]/i.test(raw), nz = s => searchNorm(s, uml), q = nz(raw);
  const all = (window.VOCAB_DATA || []).filter(lvlOk);
  const UK = window.TRANSLATIONS_UK || {};
  const catTitle = c => `${c.name} ${c.name_ru || ''} ${c.name_uk || ''} ${(c.group_title || []).join(' ')} ${themeName(themeOfCat(c))}`;
  const byName = all.filter(c => nz(catTitle(c)).includes(q));

  // слова: одно слово (id) — одна строка, рядом все карточки, где оно есть
  const words = new Map();
  all.forEach(c => (c.mode === 'conjugation' ? c.words.filter(w => w.conj) : c.words).forEach(w => {
    const de = nz(`${w.article && w.article !== '-' ? w.article + ' ' : ''}${w.word}`);
    const tr = nz(`${w.translation || ''} ${UK[w.id] || ''}`);
    let rank = -1;
    if (nz(w.word) === q || de === q) rank = 0;                         // точное совпадение
    else if (nz(w.word).startsWith(q) || de.startsWith(q)) rank = 1;   // начинается с
    else if (de.includes(q)) rank = 2;                                          // внутри слова
    else if (tr.split(/[\s,;/()]+/).some(x => x.startsWith(q))) rank = 3;      // перевод: слово начинается с
    else if (tr.includes(q)) rank = 4;
    if (rank < 0) return;
    const e = words.get(w.id) || { w, rank, cats: [] };
    e.rank = Math.min(e.rank, rank);
    if (!e.cats.includes(c)) e.cats.push(c);
    words.set(w.id, e);
  }));
  const hits = [...words.values()].sort((a, b) => a.rank - b.rank || a.w.word.length - b.w.word.length || a.w.word.localeCompare(b.w.word));
  const MAXW = 60, p = loadProg();

  crumbs.innerHTML = `🔎 ${lstr('Suche', 'Поиск', 'Пошук')}: «${escapeHtml(S.kartenSearch)}» — ${byName.length} ${lstr('Karten', 'карточек', 'карток')} · ${hits.length} ${lstr('Wörter', 'слов', 'слів')}`;
  if (!byName.length && !hits.length) {
    wrap.innerHTML = `<div class="loading-hint">${lstr('Nichts gefunden', 'Ничего не найдено', 'Нічого не знайдено')}</div>`;
    return;
  }
  let html = '';
  if (hits.length) {
    html += udBarHTML(p) + `<h3 class="ks-h">🔤 ${lstr('Wörter', 'Слова', 'Слова')} <small>${hits.length}${hits.length > MAXW ? ' · ' + lstr(`die ersten ${MAXW}`, `показаны первые ${MAXW}`, `показано перші ${MAXW}`) : ''}</small></h3>
      <div class="ks-words">${hits.slice(0, MAXW).map(({ w, cats: cs }) => ksWordRow(w, cs, p)).join('')}</div>`;
  }

  if (byName.length) html += `<h3 class="ks-h">🗂️ ${lstr('Karten', 'Карточки', 'Картки')} <small>${byName.length}</small></h3><div class="categories-full-grid">` + cards(byName.slice(0, 40)) + '</div>';
  wrap.className = 'karten-search-results';
  wrap.innerHTML = html;
  attachCatEvents(wrap);
  attachKsWordEvents(wrap);
  attachUdBar(wrap);
}

/* строка найденного слова: ＋/✓ — в текущую «мою карточку», ниже — карточки, где слово есть */
function ksWordRow(w, cs, p, deckId) {
  const UK = window.TRANSLATIONS_UK || {};
  const learned = p[w.id] && p[w.id].status === 'learned';
  const tr = (lang === 'uk' && UK[w.id]) || w.translation || '';
  const d = udGet(deckId || udCurId(p), p), inDeck = !!(d && d.words.includes(w.id));
  const addTitle = d ? (inDeck ? lstr(`Aus «${d.name}» entfernen`, `Убрать из «${d.name}»`, `Прибрати з «${d.name}»`) : lstr(`Zu «${d.name}» hinzufügen`, `Добавить в «${d.name}»`, `Додати до «${d.name}»`))
                     : lstr('Zu «Meine Wörter» hinzufügen', 'Добавить в свою карточку «Мои слова»', 'Додати до «Мої слова»');
  return `<div class="ks-word ${learned ? 'learned' : ''} ${inDeck ? 'in-deck' : ''}">
    ${learned && !inDeck ? `<span class="ks-add-off" title="${escapeHtml(lstr('Schon gelernt', 'Уже выучено — в свои карточки попадают только невыученные слова', 'Вже вивчено'))}">⭐</span>`
      : `<button class="ks-add ${inDeck ? 'on' : ''}" data-wid="${escapeHtml(w.id)}" title="${escapeHtml(addTitle)}">${inDeck ? '✓' : '＋'}</button>`}
    <div class="ks-w-main"><span class="art-${w.article}">${w.article && w.article !== '-' ? w.article : ''}</span> <b>${escapeHtml(w.word)}</b>
      ${learned ? '<span class="ks-ok" title="выучено">✓</span>' : ''}<span class="ks-tr">— ${escapeHtml(tr)}</span></div>
    <div class="ks-cats">${cs.slice(0, 4).map(c => `<button class="ks-cat" data-cat="${c.category}" data-lvl="${c.level}">${c.emoji || '📁'} ${escapeHtml(lstr(c.name, c.name_ru || c.name, c.name_uk || c.name_ru || c.name))}</button>`).join('')}
      ${cs.length > 4 ? `<span class="ks-more">+${cs.length - 4}</span>` : ''}</div>
  </div>`;
}
function attachKsWordEvents(wrap, deckId, onChange) {
  wrap.querySelectorAll('.ks-cat').forEach(b => b.addEventListener('click', () => {
    const c = (window.VOCAB_DATA || []).find(x => x.level === b.dataset.lvl && x.category === b.dataset.cat);
    if (c) openSessionSizeModal(c);
  }));
  wrap.querySelectorAll('.ks-add').forEach(b => b.addEventListener('click', e => {
    e.stopPropagation();
    const hadDeck = !!udCurId();
    const on = udToggleWord(b.dataset.wid, deckId);
    if (onChange) { onChange(); return; }
    if (!hadDeck) { renderVocabScreen(); return; }       // создана первая карточка — перерисовать плашку
    b.classList.toggle('on', on); b.textContent = on ? '✓' : '＋';
    b.closest('.ks-word').classList.toggle('in-deck', on);
    updateUdBar();
  }));
}

/* плашка над результатами поиска: в какую мою карточку добавляет ＋ */
function udBarHTML(p = loadProg()) {
  const list = udList(p), cur = udCurId(p), d = udGet(cur, p);
  if (!list.length) return `<div class="ud-bar"><span>📌 ${lstr('Markiere Wörter mit ＋ — sie kommen in deine eigene Karte «Meine Wörter».', 'Отмечай слова кнопкой ＋ — они соберутся в твою личную карточку «Мои слова».', 'Позначай слова кнопкою ＋ — вони зберуться у твою картку «Мої слова».')}</span>
    <button class="btn-secondary ud-new" id="ud-new">＋ ${lstr('Neue Karte', 'Новая карточка', 'Нова картка')}</button></div>`;
  return `<div class="ud-bar"><span>📌 ${lstr('＋ fügt hinzu zu', '＋ добавляет в', '＋ додає до')}:</span>
    <select id="ud-sel" class="ud-sel">${list.map(x => `<option value="${x.id}" ${x.id === cur ? 'selected' : ''}>${escapeHtml(x.name)} (${x.words.length})</option>`).join('')}
      <option value="__new">＋ ${lstr('Neue Karte …', 'Новая карточка…', 'Нова картка…')}</option></select>
    <span class="ud-count" id="ud-count">${d.words.length} ${lstr('Wörter', 'слов', 'слів')}</span>
    <button class="btn-secondary" id="ud-open">📋 ${lstr('Ansehen', 'Открыть', 'Відкрити')}</button>
    <button class="btn-primary" id="ud-learn" ${d.words.length ? '' : 'disabled'}>▶ ${lstr('Lernen', 'Учить', 'Вчити')}</button></div>`;
}
function updateUdBar() {
  const p = loadProg(), d = udGet(udCurId(p), p); if (!d) return;
  if ($('ud-count')) $('ud-count').textContent = `${d.words.length} ${lstr('Wörter', 'слов', 'слів')}`;
  const opt = $('ud-sel') && $('ud-sel').selectedOptions[0];
  if (opt && opt.value !== '__new') opt.textContent = `${d.name} (${d.words.length})`;
  if ($('ud-learn')) $('ud-learn').disabled = !d.words.length;
}
function attachUdBar(wrap) {
  $('ud-new')?.addEventListener('click', () => { if (udPromptCreate()) renderVocabScreen(); });
  $('ud-sel')?.addEventListener('change', e => {
    const v = e.target.value;
    if (v === '__new') { udPromptCreate(); renderVocabScreen(); return; }
    udSetCur(v); renderVocabScreen();
  });
  $('ud-open')?.addEventListener('click', () => { S.kartenDeck = udCurId(); S.kartenSearch = ''; renderVocabScreen(); });
  $('ud-learn')?.addEventListener('click', () => { const c = udCategory(udCurId()); if (c && c.words.length) openSessionSizeModal(c); });
}

/* просмотр моей карточки: список слов, убрать ✓, учить, переименовать, удалить */
function renderUdDeck(id, wrap, crumbs) {
  const p = loadProg(), d = udGet(id, p);
  if (!d) { S.kartenDeck = null; renderVocabScreen(); return; }
  const idx = udWordIndex(), items = d.words.map(x => idx.get(x)).filter(Boolean);
  const learned = items.filter(e => p[e.w.id] && p[e.w.id].status === 'learned').length;
  crumbs.innerHTML = `<button class="karten-back" id="karten-back">← ${lstr('Alle Themen','Все темы','Усі теми')}</button>
    <span class="karten-theme-h">${d.emoji || '📌'} ${escapeHtml(d.name)}</span>
    <span class="ud-meta">${items.length} ${lstr('Wörter','слов','слів')} · ${learned} ${lstr('gelernt','выучено','вивчено')}</span>
    <button class="btn-primary" id="ud-deck-learn" ${items.length ? '' : 'disabled'}>▶ ${lstr('Lernen','Учить','Вчити')}</button>
    <button class="btn-secondary" id="ud-deck-cur" ${udCurId(p) === id ? 'disabled' : ''}>📌 ${udCurId(p) === id ? lstr('Aktuelle Karte','Текущая карточка','Поточна картка') : lstr('Als aktuelle wählen','Сделать текущей','Зробити поточною')}</button>
    <button class="btn-secondary" id="ud-deck-ren">✏️</button>
    <button class="btn-secondary" id="ud-deck-del">🗑</button>`;
  $('karten-back').addEventListener('click', () => { S.kartenDeck = null; renderVocabScreen(); });
  $('ud-deck-learn').addEventListener('click', () => { const c = udCategory(id); if (c && c.words.length) openSessionSizeModal(c); });
  $('ud-deck-cur').addEventListener('click', () => { udSetCur(id); renderVocabScreen(); });
  $('ud-deck-ren').addEventListener('click', () => { if (udRename(id)) renderVocabScreen(); });
  $('ud-deck-del').addEventListener('click', () => { if (udDelete(id)) { S.kartenDeck = null; renderVocabScreen(); } });
  wrap.className = 'karten-search-results';
  wrap.innerHTML = items.length
    ? `<div class="ud-hint">${lstr('✓ entfernt ein Wort aus dieser Karte. Neue Wörter fügst du über die Suche oben mit ＋ hinzu.', '✓ — убрать слово из карточки. Новые слова добавляй через поиск сверху кнопкой ＋.', '✓ — прибрати слово з картки. Нові слова додавай через пошук кнопкою ＋.')}</div>
       <div class="ks-words">${items.map(e => ksWordRow(e.w, [e.cat], p, id)).join('')}</div>`
    : `<div class="karten-empty">${lstr('Diese Karte ist noch leer. Suche oben ein Wort (z. B. «seit») und tippe auf ＋.', 'Карточка пока пустая. Найди слово в поиске сверху (например, «seit») и нажми ＋ — оно попадёт сюда.', 'Картка поки порожня. Знайди слово в пошуку (наприклад, «seit») і натисни ＋.')}</div>`;
  attachKsWordEvents(wrap, id, () => renderVocabScreen());
}

function updateKartenFavChip() {
  const chip = document.querySelector('#vocab-level-filter .vlf-fav');
  if (chip) chip.textContent = `★ ${lstr('Ausgewählt','Выбранные','Вибрані')} (${getFavCats().length})`;
}

function renderVocabScreen() {
  show('wortschatz');
  udDropLearned();   // слова, выученные раньше или на другом устройстве
  const p = loadProg();

  /* ─ фильтр уровней + «★ Выбранные» ─ */
  const filterWrap = $('vocab-level-filter');
  filterWrap.innerHTML =
      `<button class="vlf-btn ${S.vocabFilter==='all'?'active':''}" data-vf="all">${lstr('Alle','Все','Всі')}</button>`
    + LEVELS.map(lv=>`<button class="vlf-btn ${S.vocabFilter===lv?'active':''}" data-vf="${lv}">${lv}</button>`).join('')
    + `<button class="vlf-btn vlf-fav ${S.kartenFavOnly?'active':''}"></button>`;
  updateKartenFavChip();
  filterWrap.querySelectorAll('.vlf-btn').forEach(btn => btn.addEventListener('click', () => {
    if (btn.classList.contains('vlf-fav')) { S.kartenFavOnly = !S.kartenFavOnly; S.kartenTheme = null; S.kartenDeck = null; }
    else S.vocabFilter = btn.dataset.vf;
    renderVocabScreen();
  }));

  const search = $('karten-search');
  search.placeholder = lstr('Karte oder Wort suchen: Tisch, Küche, стол …','Поиск карточки или слова: Tisch, кухня, стол …','Пошук картки або слова: Tisch, кухня, стіл …');
  if (search.value !== (S.kartenSearch||'')) search.value = S.kartenSearch || '';

  const wrap   = $('vocab-categories-grid');
  const crumbs = $('karten-crumbs');
  const lvlOk  = c => S.vocabFilter === 'all' || c.level === S.vocabFilter;
  const cards  = list => list.map(c => { const { total, learned } = catCounts(c, p); return makeCatCardHTML(c, total, learned, p, { showLevel: true }); }).join('');
  const doneLabel = lstr('Gelernte Karten','Выученные карточки','Вивчені картки');
  const allDone = `<div class="karten-empty">${lstr('🎉 Hier sind alle Karten gelernt! Zum Wiederholen unten öffnen.','🎉 Здесь выучены все карточки! Чтобы повторить, открой их ниже.','🎉 Тут вивчено всі картки! Щоб повторити, відкрий їх нижче.')}</div>`;
  const q = (S.kartenSearch || '').trim();
  $('karten-search-clear').classList.toggle('hidden', !S.kartenSearch);
  wrap.className = 'categories-full-grid';

  if (q) { renderKartenSearch(q, wrap, crumbs, lvlOk, cards); return; }
  if (S.kartenDeck) { renderUdDeck(S.kartenDeck, wrap, crumbs); return; }

  if (S.kartenFavOnly) {
    /* ─ только выбранные ─ */
    const favs = getFavCats(p).filter(lvlOk);
    const favCat = getFavoritesCategory(p);
    crumbs.innerHTML = `<span>★ ${lstr('Ausgewählte Karten','Выбранные карточки','Вибрані картки')}</span>`
      + (favCat ? ` <button class="btn-primary karten-fav-all" id="karten-fav-all">▶ ${lstr('Alle ausgewählten lernen','Учить всё выбранное','Вчити все вибране')} (${favCat.words.length})</button>` : '');
    const { open, done } = splitDone(favs, c => isCatDone(c, p));
    wrap.innerHTML = favs.length ? (cards(open) || allDone) + doneBlockHTML('fav', doneLabel, done.length, cards(done))
      : `<div class="karten-empty">${lstr('Noch keine Karten markiert. Tippe auf ☆ an einer Karte, um sie hier zu sammeln.','Пока ничего не отмечено. Нажми ☆ на любой карточке — она появится здесь и на главной.','Поки нічого не позначено. Натисни ☆ на будь-якій картці — вона з\'явиться тут і на головній.')}</div>`;
    $('karten-fav-all')?.addEventListener('click', () => { const c = getFavoritesCategory(); if (c) openSessionSizeModal(c); });
    attachCatEvents(wrap); attachDoneToggle(wrap);
    return;
  }

  if (S.kartenTheme) {
    /* ─ карточки одной темы ─ */
    const th = allThemes().find(x => x.id === S.kartenTheme) || OTHER_THEME;
    crumbs.innerHTML = `<button class="karten-back" id="karten-back">← ${lstr('Alle Themen','Все темы','Усі теми')}</button>
      <span class="karten-theme-h">${th.emoji} ${escapeHtml(themeName(th))}</span>`;
    $('karten-back').addEventListener('click', () => { S.kartenTheme = null; renderVocabScreen(); });
    const list = catsOfTheme(th, S.vocabFilter);
    const { open, done } = splitDone(list, c => isCatDone(c, p));
    if (th.textbook) {
      // учебник: заголовок темы, под ним карточки по частям речи
      const tbS = countsUnique(list, p, th.idPrefix || 'tb_');
      // каждое слово живёт только в одной карточке (db/dedupe.js): учебник A1 → A2.1 → основные → «Мои записи»
      const note = th.note || ['Wörter aus dem Lehrbuch „Schritte international Neu“ (Lektion 1–14), nach Themen sortiert.',
        'Слова из учебника «Schritte international Neu» (уроки 1–14), разложены по темам.',
        'Слова з підручника «Schritte international Neu» (уроки 1–14), розкладені за темами.'];
      let html = `<div class="tb-note">${th.emoji} ${lstr(...note)} ${th.keepAll ? lstr(
        `${tbS.total} Wörter. Jede Karte ist vollständig: Ein Wort kann auch in anderen Karten stehen, der Fortschritt ist gemeinsam.`,
        `${tbS.total} слов. Каждая карточка полная: слово может быть и в других карточках, прогресс общий.`,
        `${tbS.total} слів. Кожна картка повна: слово може бути і в інших картках, прогрес спільний.`) : lstr(
        `${tbS.total} Wörter. Jedes Wort steht nur in einer Karte (das Lehrbuch hat Vorrang).`,
        `${tbS.total} слов. Каждое слово лежит только в одной карточке (учебник в приоритете).`,
        `${tbS.total} слів. Кожне слово лежить лише в одній картці (підручник у пріоритеті).`)}</div>`;
      const tbCard = c => { const { total, learned } = catCounts(c, p); return makeCatCardHTML(c, total, learned, p, { showLevel: false }); };
      let cur = null;
      open.forEach(c => {
        if (c.group !== cur && !th.keepAll) {   // в «Грамматике в карточках» одна карточка на тему — заголовок не нужен
          cur = c.group;
          html += `<h3 class="tb-lesson-h">${c.emoji} ${escapeHtml(lstr(...c.group_title))}</h3>`;
        }
        html += tbCard(c);
      });
      if (!open.length) html += allDone;
      html += doneBlockHTML(th.id, doneLabel, done.length, done.map(tbCard).join(''));
      wrap.innerHTML = list.length ? html : `<div class="loading-hint">${t('no_cats', S.vocabFilter)}</div>`;
      attachCatEvents(wrap); attachDoneToggle(wrap);
      return;
    }
    wrap.innerHTML = (th.id === 'verben' ? `<button class="pz-banner" id="pz-banner"><span class="pz-banner-ic">🧩</span><span><b>${lstr('Mini-Spiel: Verb zusammenbauen','Мини-игра: собери отделяемый глагол','Міні-гра: збери відокремлюване дієслово')}</b><small>auf + stehen = aufstehen · ${lstr('Vorsilbe zum Verb ziehen','перетаскивай приставку к глаголу','перетягуй префікс до дієслова')}</small></span></button>` : '')
      + (list.length ? (cards(open) || allDone) + doneBlockHTML(th.id, doneLabel, done.length, cards(done)) : `<div class="loading-hint">${t('no_cats', S.vocabFilter)}</div>`);
    $('pz-banner')?.addEventListener('click', renderPuzzleScreen);
    attachCatEvents(wrap); attachDoneToggle(wrap);
    return;
  }

  /* ─ обзор тем ─ */
  crumbs.innerHTML = `<span>${lstr('Wähle ein Thema','Выбери тему','Обери тему')}</span>`;
  wrap.className = 'karten-themes-grid';
  const deferredCat = getDeferredCategory();
  let html = '';
  // мои карточки — первыми, плюс плитка «＋ новая»
  udList(p).forEach(d => {
    const c = udCategory(d.id, p); if (!c) return;
    const { total, learned } = catCounts(c, p);
    html += makeCatCardHTML(c, total, learned, p);
  });
  html += `<button class="ud-new-tile" id="ud-new-tile"><span>📌</span><b>${lstr('Eigene Karte', 'Своя карточка', 'Своя картка')}</b>
    <small>${lstr('Wörter über die Suche mit ＋ sammeln', 'собирай слова через поиск кнопкой ＋', 'збирай слова через пошук кнопкою ＋')}</small></button>`;
  if (deferredCat) {
    const { total, learned } = catCounts(deferredCat, p);
    html += makeCatCardHTML(deferredCat, total, learned, p);
  }
  const themeTile = th => {
    const list = catsOfTheme(th, S.vocabFilter);
    const { total, learned, tbNew } = countsUnique(list, p, th.idPrefix || 'tb_');
    const favN = list.filter(c => isFav(c, p)).length;
    const pct = total ? Math.round(learned / total * 100) : 0;
    return `<div class="theme-tile" data-theme="${th.id}">
      ${favN ? `<span class="theme-fav">★ ${favN}</span>` : ''}
      <div class="theme-emoji">${th.emoji}</div>
      <div class="theme-name">${escapeHtml(themeName(th))}</div>
      <div class="theme-meta">${list.length} ${lstr('Karten','карточек','карток')} · ${total} ${lstr('Wörter','слов','слів')}</div>
      <div class="cat-bar-wrap"><div class="cat-bar-fill" style="width:${pct}%"></div></div>
      <div class="theme-pct">${pct}% ${lstr('gelernt','выучено','вивчено')}</div>
    </div>`;
  };
  // тема, где выучены все карточки, тоже уходит из общего ряда
  const themes = splitDone(allThemes().filter(th => catsOfTheme(th, S.vocabFilter).length),
    th => catsOfTheme(th, S.vocabFilter).every(c => isCatDone(c, p)));
  html += themes.open.map(themeTile).join('')
    + doneBlockHTML('themes', lstr('Gelernte Themen','Выученные темы','Вивчені теми'), themes.done.length, themes.done.map(themeTile).join(''));
  wrap.innerHTML = html;
  attachCatEvents(wrap); attachDoneToggle(wrap);
  $('ud-new-tile')?.addEventListener('click', () => { const id = udPromptCreate(); if (id) { S.kartenDeck = id; renderVocabScreen(); } });
  wrap.querySelectorAll('.theme-tile').forEach(tile =>
    tile.addEventListener('click', () => { S.kartenTheme = tile.dataset.theme; renderVocabScreen(); window.scrollTo({ top: 0 }); }));

}

/* ══════════════════════════════════════════════════════════════
   КАРТОЧКИ
══════════════════════════════════════════════════════════════ */
/* Слова категории, которые ещё можно изучать в этом занятии
   (не выучены и — вне самой категории "На потом" — не отложены) */
/* ══════════════════════════════════════════════════════════════
   СЛОЖНОСТЬ СЛОВА (0…10): лёгкие слова идут в уроке первыми.
   Учитываются длина, фраза из нескольких слов, уровень, артикль,
   умлауты/ß и трудные сочетания, неправильные формы, sich,
   похожесть на русский (такси, отель — легко) и личные ошибки.
══════════════════════════════════════════════════════════════ */
let _wordLevelCache = null;
function wordLevelIdx(id) {
  if (!_wordLevelCache) {
    _wordLevelCache = {};
    const L = { A1: 0, A2: 1, B1: 2, B2: 3 };
    (window.VOCAB_DATA || []).forEach(c => {
      if (c.textbook) return;                   // учебник/записи помечены A1 условно
      c.words.forEach(w => { const v = L[c.level] ?? 0; if (_wordLevelCache[w.id] == null || v < _wordLevelCache[w.id]) _wordLevelCache[w.id] = v; });
    });
  }
  return _wordLevelCache[id] || 0;
}
function _similar(a, b) {
  // доля совпадения по расстоянию Левенштейна (0…1)
  if (!a || !b) return 0;
  const m = a.length, n = b.length, d = Array.from({ length: m + 1 }, (_, i) => [i]);
  for (let j = 1; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++)
    d[i][j] = Math.min(d[i-1][j] + 1, d[i][j-1] + 1, d[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1));
  return 1 - d[m][n] / Math.max(m, n);
}
const _diffCache = {};
function wordBaseDifficulty(w) {
  if (_diffCache[w.id] != null) return _diffCache[w.id];
  const word = String(w.word || '').replace(/^sich\s+/, '').replace(/[.!?,…]/g, '').trim();
  const parts = word.split(/\s+/).filter(Boolean);
  const letters = parts.join('').length;
  let d = 1;
  d += Math.min(4, Math.max(0, (letters - 4) * 0.35));         // длина
  d += Math.max(0, parts.length - 1) * 0.5;                     // фраза
  d += wordLevelIdx(w.id) * 0.8;                                // уровень
  if (w.article && w.article !== '-') d += 0.8;                 // артикль запомнить
  if (/[äöüß]/i.test(word)) d += 0.4;
  if (/tsch|sch|chs|pf|zw|qu|ng|ei|ie|eu|äu/i.test(word)) d += 0.3;
  if (w.forms) d += 1.5;                                        // неправильные формы
  if (/^sich\s/.test(w.word || '')) d += 0.5;
  // похоже на русский перевод → легко (Taxi—такси, Hotel—отель)
  const tr = String(w.translation || '').toLowerCase().split(/[,/;(]/)[0].trim();
  const tx = (typeof deTranscribe === 'function' ? deTranscribe(word) : '').replace(/[^а-яё]/g, '');
  const sim = _similar(tx, tr.replace(/[^а-яё]/g, ''));
  if (sim >= 0.6) d -= 2.2; else if (sim >= 0.45) d -= 1;
  return (_diffCache[w.id] = Math.max(0, Math.min(10, d)));
}
function wordDifficulty(w, p = loadProg()) {
  const r = p[w.id];
  const personal = r ? Math.min(3, (r.wrong || 0) * 0.7) : 0;   // где ошибался — позже
  return Math.min(10, wordBaseDifficulty(w) + personal);
}
function difficultyLevel(w, p) { const d = wordDifficulty(w, p); return d < 3 ? 1 : d < 5 ? 2 : 3; }
// лёгкие сначала; небольшой разброс, чтобы порядок не был каждый раз одинаковым
function orderByDifficulty(words, p = loadProg()) {
  return words.map(w => ({ w, k: wordDifficulty(w, p) + Math.random() * 1.2 }))
              .sort((a, b) => a.k - b.k).map(x => x.w);
}

function getAvailableWords(cat) {
  const p = loadProg();
  const isDeferredCat = cat.category === 'deferred';
  return (cat.words||[]).filter(w => {
    if (cat.mode === 'conjugation' && !w.conj) return false;   // спряжение: только глаголы с таблицей форм
    if (p[w.id] && p[w.id].status === 'learned') return false;
    if (!isDeferredCat && isDeferred(w.id)) return false; // отложенные не показываем в обычных категориях
    return true;
  });
}

/* Модалка выбора количества слов перед началом занятия —
   открывается вместо прямого старта на всех точках входа в категорию */
function openSessionSizeModal(cat) {
  const total = getAvailableWords(cat).length;
  if (total <= 1) { startSession(cat); return; } // выбирать не из чего — сразу начинаем

  S.pendingSessionCat = cat;
  const presets = [5, 10, 20].filter(n => n < total);
  const defaultPreset = cat.sessionLimit && presets.includes(cat.sessionLimit) ? cat.sessionLimit : null;

  $('session-size-title').textContent = cat.name_ru ? `${cat.name} (${cat.name_ru})` : cat.name;
  $('session-size-sub').textContent   = lstr(`${total} Wörter verfügbar — wie viele möchtest du jetzt lernen?`,
    `Доступно слов: ${total} — сколько хочешь выучить сейчас?`,
    `Доступно слів: ${total} — скільки хочеш вивчити зараз?`);
  $('session-size-presets').innerHTML = presets
    .map(n => `<button class="ssm-btn ${defaultPreset===n?'active':''}" data-n="${n}">${n}</button>`).join('')
    + `<button class="ssm-btn ${defaultPreset===null?'active':''}" data-n="all">${lstr('Alle','Все','Всі')} (${total})</button>`;
  $('session-size-custom').value = '';
  $('session-size-custom').placeholder = lstr('Eigene Zahl','Своё число','Своє число');
  $('session-size-custom').max = total;
  $('session-size-go').textContent = lstr('Los','Начать','Почати');
  renderSessionPicker(cat);
  $('session-size-modal').classList.remove('hidden');
}

/* Ручной выбор конкретных слов перед занятием (список с галочками) */
function renderSessionPicker(cat) {
  const words = getAvailableWords(cat);
  $('session-pick').classList.add('hidden');
  $('session-pick-toggle').textContent = `☑️ ${lstr('Wörter selbst auswählen','Выбрать слова вручную','Вибрати слова вручну')}`;
  $('session-pick-search').value = '';
  $('session-pick-search').placeholder = lstr('Suchen…','Поиск…','Пошук…');
  $('session-pick-all').textContent  = lstr('Alle','Все','Всі');
  $('session-pick-none').textContent = lstr('Keine','Ни одного','Жодного');
  renderSessionUdSelect(cat);
  $('session-pick-list').innerHTML = words.map(w => {
    const tr = cardTr(w);
    const art = w.article && w.article !== '-' ? `<span class="art-${w.article}">${w.article}</span> ` : '';
    const forms = w.forms ? ` <span class="ssm-pick-forms">· ${escapeHtml(w.forms.praes)} · ${escapeHtml(w.forms.perf)}</span>`
      : cat.mode === 'conjugation' && w.conj ? ` <span class="ssm-pick-forms">· du ${escapeHtml(w.conj.du)} · er ${escapeHtml(w.conj.er)}</span>` : '';
    return `<label class="ssm-pick-item" data-search="${escapeHtml(normAnswer(w.word + ' ' + tr))}">
      <input type="checkbox" value="${w.id}">
      <span class="ssm-pick-word">${art}<b>${escapeHtml(w.word)}</b>${forms}</span>
      <span class="ssm-pick-tr">${escapeHtml(tr)}</span>
    </label>`;
  }).join('');
  updateSessionPickCount();
}
function updateSessionPickCount() {
  const n = document.querySelectorAll('#session-pick-list input:checked').length;
  $('session-pick-go').textContent = `${lstr('Ausgewählte lernen','Учить выбранные','Вчити вибрані')} (${n})`;
  $('session-pick-go').disabled = n === 0;
  $('session-ud-add').textContent = `📌 ${lstr('In meine Karte','В мою карточку','До моєї картки')} (${n})`;
  $('session-ud-add').disabled = n === 0;
}
/* выбор «моей карточки», куда добавить отмеченные слова (сама открытая карточка — не в списке) */
function renderSessionUdSelect(cat) {
  const p = loadProg(), cur = udCurId(p);
  const list = udList(p).filter(d => !(cat && cat.category === 'ud_' + d.id));
  $('session-ud-sel').innerHTML = list.map(d => `<option value="${d.id}" ${d.id === cur ? 'selected' : ''}>${escapeHtml(d.name)} (${d.words.length})</option>`).join('')
    + `<option value="__new" ${list.length ? '' : 'selected'}>＋ ${list.length ? lstr('Neue Karte …','Новая карточка…','Нова картка…') : lstr('Neue Karte «Meine Wörter»','Новая карточка «Мои слова»','Нова картка «Мої слова»')}</option>`;
  $('session-ud-msg').textContent = '';
}

function startSession(cat, overrideLimit) {
  if (!cat.isVirtual && cat.category !== 'deferred') {
    logCategoryEvent(cat.level, cat.category);
    // запоминаем для кнопки «Продолжить» на главной
    const pr = loadProg(); pr.last_cat = { level: cat.level, category: cat.category, updatedAt: Date.now() }; saveProg(pr);
  }
  // «← Назад» с карточек возвращает туда, откуда пришли
  if (S.screen !== 'cards') S.cardsReturnTo = S.screen;

  // Режим спряжения глаголов — сразу печатный тест по всем формам
  if (cat.mode === 'conjugation') { startConjugation(cat, overrideLimit); return; }

  let active = getAvailableWords(cat);
  if (Array.isArray(overrideLimit)) {
    // выбраны конкретные слова вручную — берём ровно их, без лимита
    const picked = new Set(overrideLimit);
    active = orderByDifficulty(active.filter(w => picked.has(w.id)));
  } else {
    active = orderByDifficulty(active);                // лёгкие слова — первыми
    const limit = overrideLimit != null ? overrideLimit : cat.sessionLimit;
    if (limit && active.length > limit) active = active.slice(0, limit);
  }
  S.phase='study'; S.testQueue=[]; S.testTotal=0; S.testMastered=0; S.testCorrect=0;
  S.catMode = cat.mode || '';
  S.catKey  = cat.category;
  S.cards=active; S.cardIdx=0; S.sessionCorrect=0; S.sessionWrong=0; S.sessionLearned=0; S.busy=false; S.requeued=new Set();
  S.currentCatEmoji = cat.emoji || '📁';
  S.catRuleId = cat.ruleId || null;
  const peekBtn = $('rule-peek-btn');
  if (peekBtn) peekBtn.classList.toggle('hidden', !cat.ruleId);
  $('cards-category-title').textContent = cat.name_ru ? `${cat.name} (${cat.name_ru})` : cat.name;
  $('cards-level-badge').textContent    = S.level;
  show('cards');
  $('flashcard').classList.remove('hidden');
  $('typing-test').classList.add('hidden');
  $('conj-area')?.classList.add('hidden');
  $('session-complete').classList.add('hidden');
  $('all-learned').classList.add('hidden');
  if (!active.length) {
    S.cards = cat.words;
    $('flashcard').classList.add('hidden');
    $('all-learned').classList.remove('hidden');
    return;
  }
  drawCard();
}

/* ── пример предложения на карточке + члены предложения цветом ── */
const ROLE_ORDER = ['S', 'V', 'A', 'D', 'E', 'Z'];
const ROLE_NAMES = {
  S: ['Subjekt (wer? was?)',          'подлежащее (Subjekt)',               'підмет (Subjekt)'],
  V: ['Prädikat (Verb)',              'глагол (Prädikat)',                  'дієслово (Prädikat)'],
  A: ['Akkusativobjekt (wen? was?)',  'кого? что? (Akkusativobjekt)',       'кого? що? (Akkusativobjekt)'],
  D: ['Dativobjekt (wem?)',           'кому? (Dativobjekt)',                'кому? (Dativobjekt)'],
  E: ['Präpositionalobjekt / Prädikativ', 'с предлогом (auf den Bus) / после sein', 'з прийменником (auf den Bus) / після sein'],
  Z: ['Angabe (wann? wo? wie?)',      'когда? где? как? (Angabe)',          'коли? де? як? (Angabe)'],
};
function roleName(r) { return lstr(...ROLE_NAMES[r]); }
function exRolesOn() { try { return localStorage.getItem('dl_ex_roles') !== '0'; } catch { return true; } }
// text + "S0,3 V4,9" + [[start,end,класс], …] — выделенные места (само слово, возвратное местоимение) → HTML
function exampleHTML(text, roles, hits) {
  const spans = roles ? roles.split(' ').map(x => { const [a, b] = x.slice(1).split(','); return [+a, +b, x[0]]; }) : [];
  hits = (hits || []).filter(Boolean);
  const cuts = new Set([0, text.length]);
  spans.forEach(([a, b]) => { cuts.add(a); cuts.add(b); });
  hits.forEach(h => { cuts.add(h[0]); cuts.add(h[1]); });
  const pts = [...cuts].sort((x, y) => x - y);
  let html = '', open = null;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1];
    const sp = spans.find(([s, e]) => a >= s && b <= e);
    const r = sp ? sp : null;
    if (open && open !== r) { html += '</span>'; open = null; }
    if (r && open !== r) { html += `<span class="ce-r ce-r-${r[2]}" title="${roleName(r[2])}">`; open = r; }
    const seg = escapeHtml(text.slice(a, b));
    const h = hits.find(x => a >= x[0] && b <= x[1]);
    html += h ? `<b class="ce-hit${h[2] ? ' ' + h[2] : ''}">${seg}</b>` : seg;
  }
  if (open) html += '</span>';
  return html;
}
/* перевод карточки (у копии слова в «цельной» грамматической карточке может быть свой) */
function cardTr(w) { return (lang === 'uk' && (w.uk || (window.TRANSLATIONS_UK && window.TRANSLATIONS_UK[w.id]))) || w.translation; }
/* значение в формах на карточке: mich/dich (Akk) и mir/dir (Dat) — цветом, «+ Akk.» / «+ Dat.» — тоже */
const REFL_RE = { A: /\b(mich|dich|sich|uns|euch)\b/g, D: /\b(mir|dir|sich|uns|euch)\b/g };
function gramValHTML(v, refl) {
  let h = escapeHtml(v);
  if (REFL_RE[refl]) h = h.replace(REFL_RE[refl], `<b class="gf-${refl}">$1</b>`);
  return h.replace(/(\+\s?)(Akk\.|Akkusativ)/g, '$1<b class="gf-A">$2</b>').replace(/(\+\s?)(Dat\.|Dativ)/g, '$1<b class="gf-D">$2</b>');
}
function renderDifficultyBadge(card) {
  const el = $('card-difficulty');
  if (!el) return;
  const lv = difficultyLevel(card);
  const txt = [null, lstr('leicht','лёгкое','легке'), lstr('mittel','среднее','середнє'), lstr('schwer','сложное','складне')][lv];
  el.className = 'card-difficulty d' + lv;
  el.innerHTML = '<i></i><i></i><i></i> ' + txt;
  el.title = lstr('Schwierigkeit — leichte Wörter kommen zuerst', 'Сложность — лёгкие слова идут первыми', 'Складність — легкі слова йдуть першими');
}

function renderCardExample(card) {
  const exEl = $('card-example');
  // у копии слова в «цельной» грамматической карточке — свой пример (и своя разметка)
  const ex = card.ex || (window.EXAMPLES && window.EXAMPLES[card.id]);
  const allRoles = card.ex ? card.exRoles : (window.EXAMPLE_ROLES && window.EXAMPLE_ROLES[card.id]);
  if (exEl) {
    exEl.classList.toggle('hidden', !ex);
    if (ex) {
      // подсвечиваем само слово (без артикля), если оно встречается в предложении как есть
      // кандидаты: слова записи (длинные — первыми), у глаголов с формами — ещё Präsens и Partizip (geht, gegangen),
      // у возвратных — спрягаемая форма из строк «ich …» / «du …»
      const STOP = /^(sich|etwas|jemandem|jemanden|der|die|das|den|dem|des|ein|eine|einen|einem|mir|dir|mich|dich|uns|euch|ich|du|er|sie|es|wir|ihr|hat|ist|habe|hast|haben|bin|bist|sind)$/i;
      const toks = s => String(s || '').replace(/[.!?,;:()«»„“"…·]/g, ' ').split(/[\s/]+/).filter(t => t.length > 2 && !STOP.test(t));
      const cands = toks(card.word).sort((a, b) => b.length - a.length);
      if (card.forms) {
        card.forms.praes.split(/[\s/]+/).forEach(x => x !== 'sich' && cands.push(x));
        card.forms.perf.split(/[\s/]+/).filter(x => !/^(hat|ist|sich)$/.test(x)).forEach(x => cands.push(x));
      }
      if (card.refl) (card.gram || []).forEach(([, v]) => toks(v).forEach(t => cands.push(t)));
      let hit = null;
      for (const c of cands) {
        const m = new RegExp(`(?<![\\p{L}])${c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}])`, 'iu').exec(ex[0]);
        if (m) { hit = [m.index, m.index + m[0].length]; break; }
      }
      // возвратное местоимение (mich — Akkusativ, mir — Dativ) — своим цветом
      let rhit = null;
      if (REFL_RE[card.refl]) {
        const m = new RegExp(`(?<![\\p{L}])(${card.refl === 'A' ? 'mich|dich|sich|uns|euch' : 'mir|dir|sich|uns|euch'})(?![\\p{L}])`, 'u').exec(ex[0]);
        if (m && !(hit && m.index < hit[1] && m.index + m[0].length > hit[0])) rhit = [m.index, m.index + m[0].length, 'ce-hit-' + card.refl];
      }
      const roles = exRolesOn() && allRoles;
      const used = roles ? [...new Set(roles.split(' ').map(s => s[0]))] : [];
      exEl.innerHTML = `
        <div class="ce-de"><span>${exampleHTML(ex[0], roles, [hit, rhit])}</span>
          <span class="ce-btns">
            ${allRoles ? `<button class="ce-speak ce-roles-btn ${exRolesOn() ? 'on' : ''}" id="ce-roles" title="${lstr('Satzglieder farbig','Члены предложения цветом','Члени речення кольором')}">🎨</button>` : ''}
            <button class="ce-speak" id="ce-speak" title="🔊">🔊</button>
          </span></div>
        <div class="ce-tr">${escapeHtml(ex[1])}</div>
        ${used.length ? `<div class="ce-legend">${ROLE_ORDER.filter(r => used.includes(r)).map(r => `<span class="ce-r-${r}"><i></i>${roleName(r)}</span>`).join('')}</div>` : ''}`;
      $('ce-speak').addEventListener('click', e => { e.stopPropagation(); if (VLOOP.on) stopVerbLoop(); speakWord(ex[0]); });
      $('ce-roles')?.addEventListener('click', e => {
        e.stopPropagation();
        try { localStorage.setItem('dl_ex_roles', exRolesOn() ? '0' : '1'); } catch {}
        renderCardExample(card);
      });
    }
  }
}

function drawCard() {
  if (S.cardIdx >= S.cards.length) {
    if (S.phase === 'study') { startTypingTest(); } else { showComplete(); }
    return;
  }
  const card = S.cards[S.cardIdx];
  const wp   = getWP(card.id);
  $('cards-progress-fill').style.width = (S.cards.length>1 ? S.cardIdx/S.cards.length*100 : 0)+'%';
  $('card-counter').textContent         = (S.cardIdx+1)+' / '+S.cards.length;
  renderDifficultyBadge(card);
  $('card-word').textContent            = card.word;
  const isNoun = card.article && card.article !== '-';
  const caseHint = $('card-case-hint');
  if (caseHint) {
    caseHint.classList.toggle('hidden', !isNoun);
    caseHint.textContent = 'Wer? / Was?';
  }
  if ($('card-translit')) $('card-translit').textContent = `[${card.translit || deTranscribe(card.word)}]`;
  S.currentWord = card.word;
  setCardVisual($('card-emoji'), card, S.currentCatEmoji);
  $('card-translation').textContent     = cardTr(card);
  const formsEl = $('card-forms');
  if (formsEl) {
    // формы глагола + строки «грамматической» карточки (ich … mich, Perfekt, Wo? / Wohin?, предлог)
    const rows = card.forms ? [['Infinitiv', card.word], ['Präsens (er/sie/es)', card.forms.praes], ['Perfekt', card.forms.perf]] : [];
    (card.gram || []).forEach(r => rows.push(r));
    formsEl.classList.toggle('hidden', !rows.length);
    formsEl.classList.toggle('cf-2', rows.length === 2 || rows.length === 4);
    formsEl.classList.toggle('cf-gram', !!card.gram);
    if (rows.length) formsEl.innerHTML = rows.map(([l, v]) =>
      `<div><span class="cf-label">${gramValHTML(l)}</span><b>${gramValHTML(v, card.refl)}</b></div>`).join('');
  }
  renderCardExample(card);   // пример предложения — только при заучивании (в тесте не показываем)
  // кнопка зацикленной озвучки — только у карточек с формами; если включена, продолжает на следующем глаголе
  $('loop-btn')?.classList.toggle('hidden', !card.forms);
  if (VLOOP.on) { if (card.forms) startVerbLoop(card); else stopVerbLoop(); }
  $('stat-correct').textContent         = '✓ '+S.sessionCorrect;
  $('stat-wrong').textContent           = '✗ '+S.sessionWrong;
  $('card-streak').textContent = wp.status==='learned' ? t('already_lrn') : wp.streak>0 ? t('streak_txt',wp.streak) : '';
  const fb=$('card-feedback'); fb.textContent=''; fb.className='card-feedback';
  const noArt = !card.article || card.article === '-';
  const isPoss = S.catMode === 'possessive';

  $('article-buttons').classList.toggle('hidden', noArt || isPoss);
  $('weiter-btn').classList.toggle('hidden', !noArt || isPoss);
  $('card-hint').classList.toggle('hidden', noArt || isPoss);
  $('possessive-area').classList.toggle('hidden', !isPoss);

  // Кнопка "На потом" / "Вернуть" — только в учебной фазе
  const deferBtn = $('defer-btn');
  if (deferBtn) {
    deferBtn.classList.remove('hidden');
    if (S.catKey === 'deferred') {
      deferBtn.innerHTML = `↩️ ${lstr('Zurück','Вернуть','Повернути')}`;
    } else {
      deferBtn.innerHTML = `⏰ ${lstr('Später','На потом','На потім')}`;
    }
  }

  if (isPoss) {
    // Случайно выбираем лицо из набора режима
    const persons = POSS_MODES[S.catMode] || POSS_MODES.possessive;
    S.possePerson = persons[Math.floor(Math.random()*persons.length)];
    $('poss-person').textContent  = POSS_FORMS[S.possePerson].label;
    $('poss-example').textContent = `___ ${card.word}`;
    // Рендерим кнопки динамически под режим
    $('poss-btns').innerHTML = possButtonsForMode()
      .map(f=>`<button class="poss-btn" data-poss="${f}">${f}</button>`).join('');
    $('poss-btns').querySelectorAll('.poss-btn').forEach(b=>
      b.addEventListener('click', ()=>{ if(!S.busy) handlePossessive(b.dataset.poss); }));
  }

  document.querySelectorAll('.art-btn').forEach(b=>{b.disabled=false;b.classList.remove('show-correct','show-wrong','highlight-correct');});
  $('flashcard').classList.remove('flash-correct','flash-wrong');
  S.busy=false;
}

function handleArticle(article) {
  if (S.busy) return; S.busy=true;
  const card=S.cards[S.cardIdx];
  const noArt = !card.article || card.article === '-';
  const correct = noArt || article===card.article;

  // Фаза карточек — только показ/тренировка. Прогресс и стрик
  // ("выучено") копятся ИСКЛЮЧИТЕЛЬНО в печатном тесте (3 правильных подряд).
  const wp = getWP(card.id);

  const fb=$('card-feedback'), se=$('card-streak');
  document.querySelectorAll('.art-btn').forEach(b=>b.disabled=true);
  if (correct) {
    S.sessionCorrect++;
    $('flashcard').classList.add('flash-correct');
    fb.textContent=t('fb_correct'); fb.className='card-feedback ok';
    if (!noArt) document.querySelector(`.art-btn[data-article="${article}"]`).classList.add('show-correct');
    addCoins(1, $('flashcard'));
    if (wp.status==='learned'){
      se.textContent=t('already_lrn');
    } else {
      se.textContent = wp.streak>0 ? t('streak_txt',wp.streak) : '';
    }
    setTimeout(()=>{S.cardIdx++;drawCard();},700);
  } else {
    S.sessionWrong++;
    $('flashcard').classList.add('flash-wrong');
    fb.textContent=t('fb_wrong',card.article,card.word); fb.className='card-feedback bad';
    document.querySelector(`.art-btn[data-article="${article}"]`).classList.add('show-wrong');
    document.querySelector(`.art-btn[data-article="${card.article}"]`).classList.add('highlight-correct');
    se.textContent='';
    if (!S.requeued.has(card.id)) {
      S.requeued.add(card.id);
      S.cards.push(card);
    }
    setTimeout(()=>{S.cardIdx++;drawCard();},1600);
  }
  $('stat-correct').textContent='✓ '+S.sessionCorrect;
  $('stat-wrong').textContent  ='✗ '+S.sessionWrong;
}

function showComplete() {
  $('defer-btn')?.classList.add('hidden');
  $('flashcard').classList.add('hidden');
  $('typing-test').classList.add('hidden');
  $('conj-area')?.classList.add('hidden');
  $('session-complete').classList.remove('hidden');
  $('cards-progress-fill').style.width='100%';
  $('cs-correct').textContent=S.sessionCorrect + S.testCorrect;
  $('cs-wrong').textContent  =S.sessionWrong;
  $('cs-learned').textContent=S.sessionLearned;
  refreshOverallBar();
}

/* Притяжательные формы по лицам.
   base  = форма для der/das (без -e)
   baseE = форма для die / множественного (с -e) */
const POSS_FORMS = {
  ich:   { base:'mein',  baseE:'meine',  label:'🧑 Ich (я)'        },
  du:    { base:'dein',  baseE:'deine',  label:'🫵 Du (ты)'        },
  leo:   { base:'sein',  baseE:'seine',  label:'👦 Leo (er)'       },
  lea:   { base:'ihr',   baseE:'ihre',   label:'👧 Lea (sie)'      },
  wir:   { base:'unser', baseE:'unsere', label:'👨‍👩‍👧 Wir (мы)'    },
  ihrpl: { base:'euer',  baseE:'eure',   label:'👥 Ihr (вы)'       },
  siepl: { base:'ihr',   baseE:'ihre',   label:'👨‍👩‍👧‍👦 Sie (они)'  },
  Sie:   { base:'Ihr',   baseE:'Ihre',   label:'🎩 Sie (Вы, вежл.)'},
};
/* Какие лица практикуются: все */
const POSS_MODES = {
  possessive: ['ich','du','leo','lea','wir','ihrpl','siepl','Sie'],
};

function correctPossessive(person, article) {
  const femOrPl = article === 'die' || article === '-';
  const f = POSS_FORMS[person] || POSS_FORMS.leo;
  return femOrPl ? f.baseE : f.base;
}

/* набор кнопок для текущего режима — все формы участвующих лиц, без дублей */
function possButtonsForMode() {
  const persons = POSS_MODES[S.catMode] || POSS_MODES.possessive;
  const forms = [];
  persons.forEach(pr => { forms.push(POSS_FORMS[pr].base, POSS_FORMS[pr].baseE); });
  return [...new Set(forms)];
}

function handlePossessive(chosen) {
  if (S.busy) return; S.busy = true;
  const card    = S.cards[S.cardIdx];
  const correct = correctPossessive(S.possePerson, card.article);
  const isOk    = chosen === correct;
  const wp      = updateWP(card.id, isOk);
  const fb      = $('card-feedback'), se = $('card-streak');

  document.querySelectorAll('.poss-btn').forEach(b => b.disabled = true);

  if (isOk) {
    S.sessionCorrect++;
    $('flashcard').classList.add('flash-correct');
    document.querySelector(`.poss-btn[data-poss="${chosen}"]`).classList.add('poss-correct');
    $('poss-example').textContent = `${correct} ${card.word}`;
    fb.textContent = t('fb_correct'); fb.className = 'card-feedback ok';
    addCoins(1, $('flashcard'));
    se.textContent = wp.status==='learned' ? t('streak_done',LEARNED_THRESHOLD) : wp.streak>0 ? t('streak_txt',wp.streak) : '';
    setTimeout(()=>{ S.cardIdx++; drawCard(); }, 700);
  } else {
    S.sessionWrong++;
    $('flashcard').classList.add('flash-wrong');
    document.querySelector(`.poss-btn[data-poss="${chosen}"]`).classList.add('poss-wrong');
    document.querySelector(`.poss-btn[data-poss="${correct}"]`).classList.add('poss-hint');
    $('poss-example').textContent = `${correct} ${card.word}`;
    fb.textContent = `✗ ${correct} ${card.word}`; fb.className = 'card-feedback bad';
    se.textContent = '';
    if (!S.requeued.has(card.id)) { S.requeued.add(card.id); S.cards.push(card); }
    setTimeout(()=>{ S.cardIdx++; drawCard(); }, 1800);
  }
  $('stat-correct').textContent = '✓ '+S.sessionCorrect;
  $('stat-wrong').textContent   = '✗ '+S.sessionWrong;
}

/* Отложить текущее слово на потом (или вернуть из отложенных) — работает в обеих фазах */
function handleDefer() {
  if (S.busy) return;
  const isTest = S.phase === 'test';
  const card = isTest ? S.testQueue[0] : S.cards[S.cardIdx];
  if (!card) return;

  if (S.catKey === 'deferred') removeDeferred(card.id);  // вернуть
  else                         addDeferred(card.id);     // отложить

  // убираем все вхождения слова из обеих колод
  S.cards     = S.cards.filter(c => c.id !== card.id);
  if (S.testQueue) S.testQueue = S.testQueue.filter(c => c.id !== card.id);

  if (isTest) {
    if (!S.testQueue.length) { showComplete(); return; }
    drawTestCard();
  } else {
    if (!S.cards.length) {
      if (S.catKey === 'deferred') { showComplete(); return; }
      startTypingTest(); return;
    }
    if (S.cardIdx >= S.cards.length) S.cardIdx = 0;
    drawCard();
  }
}

/* ── Спряжение глаголов (одна карточка = глагол, 6 полей) ── */
const CONJ_PRONOUNS = [
  ['ich', 'ich'],
  ['du',  'du'],
  ['er',  'er / sie / es'],
  ['wir', 'wir'],
  ['ihr', 'ihr'],
  ['sie', 'sie / Sie'],
];
const CONJ = { verbs: [], idx: 0 };

function startConjugation(cat, overrideLimit) {
  const p = loadProg();
  S.catMode = 'conjugation'; S.catKey = cat.category; S.catRuleId = cat.ruleId || null;
  S.currentCatEmoji = cat.emoji || '🔑';
  S.sessionCorrect = 0; S.sessionWrong = 0; S.sessionLearned = 0; S.testCorrect = 0;
  const peekBtn = $('rule-peek-btn');
  if (peekBtn) peekBtn.classList.toggle('hidden', !cat.ruleId);
  $('cards-category-title').textContent = cat.name_ru ? `${cat.name} (${cat.name_ru})` : cat.name;
  $('cards-level-badge').textContent = S.level;

  let verbs = (cat.words||[]).filter(w => w.conj && (!p[w.id] || p[w.id].status !== 'learned'));
  if (Array.isArray(overrideLimit)) {             // выбраны конкретные глаголы вручную
    const picked = new Set(overrideLimit);
    verbs = verbs.filter(w => picked.has(w.id));
  }
  verbs = shuffle(verbs);
  const limit = Array.isArray(overrideLimit) ? null : overrideLimit != null ? overrideLimit : cat.sessionLimit;
  if (limit && verbs.length > limit) verbs = verbs.slice(0, limit);
  CONJ.verbs = verbs; CONJ.idx = 0; CONJ.requeued = new Set();
  // подсказка «когда какой модальный глагол» — только в карточке модальных глаголов
  $('conj-legend')?.classList.toggle('hidden', cat.category !== 'modalverben');

  show('cards');
  $('session-complete').classList.add('hidden');
  $('all-learned').classList.add('hidden');
  $('flashcard').classList.add('hidden');
  $('typing-test').classList.add('hidden');
  $('defer-btn')?.classList.add('hidden');

  if (!CONJ.verbs.length) {
    $('conj-area').classList.add('hidden');
    $('all-learned').classList.remove('hidden');
    return;
  }
  $('conj-area').classList.remove('hidden');
  drawConjCard();
}

function drawConjCard() {
  if (CONJ.idx >= CONJ.verbs.length) { showComplete(); return; }
  const v = CONJ.verbs[CONJ.idx];
  const wp = getWP(v.id);
  const streak = wp.streak || 0;
  $('conj-verb').textContent = v.word;
  $('conj-tr').textContent   = (lang==='uk' && window.TRANSLATIONS_UK && window.TRANSLATIONS_UK[v.id]) || v.translation;
  $('conj-counter').textContent = `${CONJ.idx+1} / ${CONJ.verbs.length}`;
  $('conj-streak').textContent  = '⭐'.repeat(streak) + '☆'.repeat(LEARNED_THRESHOLD - streak) + ` ${streak}/${LEARNED_THRESHOLD}`;
  $('conj-feedback').textContent = '';
  $('conj-feedback').className = 'conj-feedback';
  $('conj-fields').innerHTML = CONJ_PRONOUNS.map(([pr,label]) => `
    <div class="conj-row">
      <span class="conj-pron">${label}</span>
      <input class="conj-input" data-pron="${pr}" type="text"
        autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false">
      <span class="conj-correct" data-for="${pr}"></span>
    </div>`).join('');
  $('cards-progress-fill').style.width = (CONJ.idx / CONJ.verbs.length * 100) + '%';
  // Enter в последнем поле = проверить; в остальных — переход к следующему
  const inputs = [...$('conj-fields').querySelectorAll('.conj-input')];
  inputs.forEach((inp, i) => {
    inp.addEventListener('focus', () => { CONJ.lastInput = inp; });
    inp.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        if (i < inputs.length - 1) inputs[i+1].focus();
        else handleConjSubmit();
      }
    });
  });
  setTimeout(()=>{ try{ inputs[0].focus(); }catch(e){} }, 80);
}

function handleConjSubmit() {
  const v = CONJ.verbs[CONJ.idx];
  if (!v) return;
  const inputs = [...$('conj-fields').querySelectorAll('.conj-input')];
  let allOk = true, anyEmpty = false;
  inputs.forEach(inp => {
    const pron = inp.dataset.pron;
    const expected = normAnswer(v.conj[pron]||'');
    const got      = normAnswer(inp.value);
    const hint     = $('conj-fields').querySelector(`.conj-correct[data-for="${pron}"]`);
    if (!got) anyEmpty = true;
    inp.classList.remove('conj-ok','conj-bad');
    if (hint) hint.textContent = '';
    if (got === expected && got) {
      inp.classList.add('conj-ok');
    } else {
      inp.classList.add('conj-bad');
      if (hint) hint.textContent = `→ ${v.conj[pron]}`;  // показываем правильную форму рядом
      allOk = false;
    }
  });

  if (anyEmpty && allOk) return; // ничего не введено

  const fb = $('conj-feedback');
  if (allOk) {
    const wp = updateWP(v.id, true);
    S.sessionCorrect++;
    if (wp.status === 'learned') {
      S.sessionLearned++;
      addCoins(5, $('conj-area'));
      fb.innerHTML = `✓ Выучено! 🎉 (${LEARNED_THRESHOLD}/${LEARNED_THRESHOLD})`;
    } else {
      addCoins(2, $('conj-area'));
      fb.innerHTML = `✓ Всё верно! (${wp.streak}/${LEARNED_THRESHOLD})`;
    }
    fb.className = 'conj-feedback ok';
    setTimeout(()=>{ CONJ.idx++; drawConjCard(); }, 1100);
  } else {
    updateWP(v.id, false);
    S.sessionWrong++;
    fb.innerHTML = `✗ Есть ошибки — правильные формы показаны`;
    fb.className = 'conj-feedback bad';
    // даём посмотреть и пройти заново этот глагол позже
    if (!CONJ.requeued) CONJ.requeued = new Set();
    if (!CONJ.requeued.has(v.id)) { CONJ.requeued.add(v.id); CONJ.verbs.push(v); }
    setTimeout(()=>{ CONJ.idx++; drawConjCard(); }, 2600);
  }
}

function startTypingTest() {
  if (VLOOP.on) stopVerbLoop();   // в контрольной не подсказываем голосом
  S.phase = 'test';
  S.busy  = false; // сбрасываем флаг анимации карточек — иначе кнопки (например "На потом") молча блокируются весь тест
  const p = loadProg();
  // ещё не выученные слова, без дублей (карточки могли требовать по 2 раза)
  const pending = S.cards.filter(w => !p[w.id] || p[w.id].status !== 'learned');
  const seen = new Set();
  S.testQueue = [];
  orderByDifficulty(pending.slice(), p).forEach(w => { if (!seen.has(w.id)) { seen.add(w.id); S.testQueue.push(w); } });
  S.testTotal    = S.testQueue.length;   // сколько уникальных слов нужно довести до 3/3
  S.testMastered = 0;
  S.testCorrect  = 0;

  $('flashcard').classList.add('hidden');

  if (!S.testQueue.length) { showComplete(); return; }

  $('typing-test').classList.remove('hidden');
  drawTestCard();
}

function drawTestCard() {
  if (!S.testQueue.length) { showComplete(); return; }
  const card   = S.testQueue[0];
  const noArt  = !card.article || card.article === '-';
  const streak = Math.min(getWP(card.id).streak || 0, LEARNED_THRESHOLD);
  const dots   = '⭐'.repeat(streak) + '☆'.repeat(LEARNED_THRESHOLD - streak);
  setCardVisual($('tt-emoji'), card, S.currentCatEmoji);
  $('tt-ru').textContent       = cardTr(card);
  $('tt-counter').textContent  = `${lstr('Gelernt','Выучено','Вивчено')}: ${S.testMastered} / ${S.testTotal}`;
  $('tt-score').textContent    = `${dots} ${streak}/${LEARNED_THRESHOLD}`;
  $('tt-feedback').textContent = '';
  $('tt-feedback').className   = 'tt-feedback';
  $('tt-input').value          = '';
  // карточки с формами глагола — три отдельных поля вместо одного
  $('tt-single').classList.toggle('hidden', !!card.forms);
  $('tt-forms').classList.toggle('hidden', !card.forms);
  TT_FORM_IDS.forEach(id => { const el = $(id); el.value = ''; el.disabled = false; el.classList.remove('tt-f-ok','tt-f-bad'); });
  S.ttBusy = false;
  const banner = document.querySelector('.tt-phase-banner span');
  if (banner) banner.textContent = card.forms
    ? lstr('Schreibe alle drei Formen','Напиши все три формы глагола','Напиши всі три форми дієслова')
    : t('tt_phase');
  $('tt-input').placeholder    = noArt ? 'Напиши слово...' : 'der / die / das + Wort';
  $('cards-progress-fill').style.width = (S.testTotal ? S.testMastered / S.testTotal * 100 : 0) + '%';
  // кнопка "На потом" доступна и в тесте
  const deferBtn = $('defer-btn');
  if (deferBtn) {
    deferBtn.classList.remove('hidden');
    deferBtn.innerHTML = S.catKey === 'deferred'
      ? `↩️ ${lstr('Zurück','Вернуть','Повернути')}`
      : `⏰ ${lstr('Später','На потом','На потім')}`;
  }
  setTimeout(()=>{ try{ $(card.forms ? 'tt-f-inf' : 'tt-input').focus(); }catch(e){} }, 100);
}

function handleTypingSubmit() {
  const card = S.testQueue[0];
  if (!card) return;
  let raw, isOk, caseErr = false;
  const noArt = !card.article || card.article === '-';
  if (card.forms) {
    if (S.ttBusy) return;
    const vals = TT_FORM_IDS.map(id => $(id).value.trim());
    const empty = TT_FORM_IDS.find((id, i) => !vals[i]);
    if (empty) { $(empty).focus(); return; }       // сначала заполни все три поля
    const res = checkVerbForms(vals[0], vals[1], vals[2], card);
    ['inf','praes','perf'].forEach((k, i) => {
      const el = $(TT_FORM_IDS[i]);
      el.classList.add(res[k] ? 'tt-f-ok' : 'tt-f-bad');
      el.disabled = true;
    });
    S.ttBusy = true;
    raw  = vals.join(' · ');
    isOk = res.all;
  } else {
    raw = $('tt-input').value.trim();
    if (!normAnswer(raw)) return;
    caseErr = checkWordAnswer(raw, card) === 'case';
    isOk = checkWordAnswer(raw, card) === 'ok';
  }

  S.testQueue.shift();                 // убираем текущее слово из головы очереди

  if (isOk) {
    const wp = updateWP(card.id, true);
    S.testCorrect++;
    if (wp.status === 'learned') {
      // 3 правильных подряд → слово выучено, больше не спрашиваем
      S.testMastered++;
      S.sessionLearned++;
      addCoins(3, $('typing-test'));
      $('tt-feedback').innerHTML = `✓ ${lstr('Gelernt','Выучено','Вивчено')}! 🎉 (${LEARNED_THRESHOLD}/${LEARNED_THRESHOLD})`;
    } else {
      // ещё не 3 подряд → возвращаем слово в конец очереди
      S.testQueue.push(card);
      addCoins(1, $('typing-test'));
      const left = LEARNED_THRESHOLD - wp.streak;
      $('tt-feedback').innerHTML = `✓ Richtig! (${wp.streak}/${LEARNED_THRESHOLD}) — ${lstr('noch','ещё','ще')} ${left}×`;
    }
    $('tt-feedback').className  = 'tt-feedback ok';
    setTimeout(()=>{ drawTestCard(); }, 800);
  } else {
    // ошибка → стрик обнуляется, слово возвращается в конец очереди
    updateWP(card.id, false);
    S.testQueue.push(card);
    const ans = card.forms ? `${card.word} · ${card.forms.praes} · ${card.forms.perf}`
              : noArt ? card.word : `${card.article} ${card.word}`;
    $('tt-feedback').innerHTML = `<span class="tt-your-ans">${escapeHtml(raw)||'—'}</span> → <strong class="tt-right-ans">${ans}</strong> <small>(${lstr('Streak zurück','стрик сброшен','стрик скинуто')} → 0)</small>`
      + (caseErr ? `<div class="tt-case-hint">🔠 ${CASE_HINT()}</div>` : '');
    $('tt-feedback').className = 'tt-feedback bad';
    setTimeout(()=>{ $('tt-input').value=''; drawTestCard(); }, caseErr ? 2600 : 2000);
  }
}

/* ══════════════════════════════════════════════════════════════
   ГРАММАТИКА
══════════════════════════════════════════════════════════════ */
/* ══════════════════════════════════════════════════════════════
   ГРАММАТИКА ПО УЧЕБНИКУ (db/schritte_grammar.js): уроки → темы →
   тренировка именно этой темы: вставить слово, выбрать форму,
   собрать предложение, перевести, текст с пропусками.
   Прогресс: prog['sg_<topicId>'] = { best, done, updatedAt }, тест урока — 'sg_L<n>'.
══════════════════════════════════════════════════════════════ */
const SG = { lesson: null, topic: null, items: [], idx: 0, firstTry: 0, total: 0, answered: false, retried: new Set(), order: [] };
const sgL = (de, ru) => lstr(de, ru, ru);
function sgLessons() { return window.SG_LESSONS || []; }
const sgLn = L => 'Lektion ' + (L.ln || L.n);   // номер урока в книге (у A2 n = 101…, ln = 1…)
const SG_BOOKS = { A1: ['Schritte international Neu 1+2', 'A1'], 'A2.1': ['Schritte international Neu 3', 'A2.1'], 'A2.2': ['Schritte international Neu 4', 'A2.2'],
  'AH-A1': ['Deutsch – ABER HALLO! Grundstufe', 'A1'], 'AH-A2': ['Deutsch – ABER HALLO! Grundstufe', 'A2'] };
function sgProg(key) { const p = loadProg(); return p['sg_' + key] || null; }
/* best — % верных (исправленные ошибки тоже считаются верными); done — тема пройдена: от 80%
   или когда все ошибки исправлены (complete). */
function sgSave(key, pct, complete) {
  const p = loadProg(), cur = p['sg_' + key] || {};
  const best = Math.max(cur.best || 0, pct), done = !!cur.done || best >= 80 || !!complete;
  p['sg_' + key] = { best, done, updatedAt: Date.now() };
  saveProg(p);
  return done && !cur.done;
}
/* Незаконченное прохождение (вышел посередине / остались ошибки) — в localStorage,
   чтобы можно было допройти или исправить только ошибки. */
const sgRunKey = (L, t) => t ? t.id : 'L' + L.n;
const sgRunStore = key => 'dl_sgrun_' + P().key + '_' + key;
function sgRunLoad(key) { try { return JSON.parse(localStorage.getItem(sgRunStore(key)) || 'null'); } catch { return null; } }
function sgRunClear(key) { try { localStorage.removeItem(sgRunStore(key)); } catch {} }
function sgRunSave(idx) {
  try {
    localStorage.setItem(sgRunStore(SG.key), JSON.stringify({ all: SG.all, items: SG.items, idx, firstTry: SG.firstTry,
      total: SG.total, wrong: [...SG.wrong], fix: SG.fix, pct: SG.pct }));
  } catch {}
}
/* подпись для кнопки продолжения: «Допройти (5 из 11)» или «Исправить ошибки (3)» */
function sgRunLabel(run) {
  if (!run) return '';
  return run.idx < run.items.length
    ? `▶ ${sgL('Weitermachen', 'Допройти')} (${run.idx} ${sgL('von', 'из')} ${run.items.length})`
    : `🔁 ${sgL('Fehler korrigieren', 'Исправить ошибки')} (${run.wrong.length})`;
}
function sgParse(line) {
  const f = line.split('|');
  if (f[0] === 'g') return { type: 'g', de: f[1], ans: f[2].split('/'), ru: f[3] };
  if (f[0] === 'c') return { type: 'c', de: f[1], ans: [f[2]], wrong: f[3].split(','), ru: f[4] };
  if (f[0] === 'o') return { type: 'o', de: f[1], ru: f[2] };
  if (f[0] === 't') return { type: 't', ru: f[1], ans: f.slice(2).join('|').split('||').map(s => s.trim()).filter(Boolean) };
  return null;
}
const sgNorm = s => normSentence(String(s || '').replace(/…/g, ' '));

/* series: undefined — Schritte, 'ah' — «Deutsch – ABER HALLO!» (db/aberhallo_grammar.js) */
function renderSGBook(wrap, series) {
  const lessons = sgLessons().filter(L => (L.series || '') === (series || ''));
  let allT = 0, doneT = 0;
  lessons.forEach(L => L.topics.forEach(t => { allT++; if ((sgProg(t.id) || {}).done) doneT++; }));
  const intro = series === 'ah'
    ? `📗 ${sgL('Grammatik wie im Übungsbuch „Deutsch – ABER HALLO! Grammatikübungen Grundstufe“ (A1–A2) — Lektion für Lektion. Zu jedem Thema: kurze Regel, Tabelle und Übungen genau dazu.',
      'Грамматика как в пособии «Deutsch – ABER HALLO! Grammatikübungen Grundstufe» (A1–A2) — урок за уроком. К каждой теме: короткое правило, таблица и задания именно по ней.')}`
    : `📘 ${sgL('Grammatik wie im Lehrbuch „Schritte international Neu“ (A1–A2) — Lektion für Lektion. Zu jedem Thema: kurze Regel und Übungen genau dazu.',
      'Грамматика как в учебнике «Schritte international Neu» (A1–A2) — урок за уроком. К каждой теме: короткое правило и задания именно по ней.')}`;
  wrap.innerHTML = `<div class="sg-intro">${intro}
      <div class="sg-total">${sgL('Geschafft', 'Пройдено тем')}: <b>${doneT} / ${allT}</b></div></div>`
    + lessons.map((L, i) => {
      const book = L.book || 'A1', prev = i ? (lessons[i - 1].book || 'A1') : null;
      const head = book !== prev ? (() => {
        const bl = lessons.filter(x => (x.book || 'A1') === book), bt = bl.flatMap(x => x.topics);
        return `<h3 class="sg-book-h"><span class="sg-book-lvl">${SG_BOOKS[book][1]}</span> ${SG_BOOKS[book][0]}
          <small>${bt.filter(t => (sgProg(t.id) || {}).done).length} / ${bt.length}</small></h3>`;
      })() : '';
      const done = L.topics.filter(t => (sgProg(t.id) || {}).done).length;
      const lt = sgProg('L' + L.n);
      return head + `<div class="sg-lesson ${done === L.topics.length ? 'complete' : ''}">
        <div class="sg-lesson-h"><span class="sg-ln">${L.emoji} ${sgLn(L)}</span>
          <span class="sg-lt">${escapeHtml(L.de)} <small>· ${escapeHtml(L.ru)}</small></span>
          <span class="sg-lp">${done}/${L.topics.length}</span></div>
        <div class="sg-topics">${L.topics.map(t => {
          const pr = sgProg(t.id), run = !(pr && pr.done) && sgRunLoad(t.id);
          return `<button class="sg-topic ${pr && pr.done ? 'done' : ''} ${run ? 'paused' : ''}" data-l="${L.n}" data-t="${t.id}">
            <span class="sg-ti">${pr && pr.done ? '✓' : run ? '⏸' : '○'}</span>
            <span class="sg-tt"><b>${escapeHtml(sgL(t.de, t.ru))}</b><small>${escapeHtml(lang === 'de' ? '' : t.de)}</small></span>
            ${pr ? `<span class="sg-best">${pr.best}%</span>` : ''}</button>`;
        }).join('')}
          <button class="sg-topic sg-test" data-l="${L.n}" data-test="1"><span class="sg-ti">📝</span>
            <span class="sg-tt"><b>${sgL('Test zur Lektion', 'Тест урока')}</b><small>${sgL('alle Themen + Text', 'все темы + текст')}</small></span>
            ${lt ? `<span class="sg-best">${lt.best}%</span>` : ''}</button>
        </div></div>`;
    }).join('');
  wrap.querySelectorAll('.sg-topic').forEach(b => b.addEventListener('click', () => {
    const L = sgLessons().find(x => x.n === +b.dataset.l);
    if (b.dataset.test) { if (sgRunLoad('L' + L.n)) sgResumeChoice(L, null); else startSGPractice(L, null); }
    else openSGTopic(L, L.topics.find(t => t.id === b.dataset.t));
  }));
}

function sgTable(rows) {
  if (!rows) return '';
  return `<div class="rt-scroll"><table class="rt sg-table">${rows.map((r, i) =>
    `<tr>${r.map(c => i === 0 ? `<th>${c}</th>` : `<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
}
function openSGTopic(L, t) {
  SG.lesson = L; SG.topic = t;
  show('sgram');
  $('sg-title').textContent = `${sgLn(L)} · ${sgL(t.de, t.ru)}`;
  const rules = (t.rules || []).map(id => (window.GRAMMAR_DATA || []).find(r => r.id === id)).filter(Boolean);
  const pr = sgProg(t.id), run = sgRunLoad(t.id);
  $('sg-body').innerHTML = `
    <div class="sg-card">
      <div class="sg-de">${escapeHtml(t.de)}</div>
      <div class="sg-explain">${t.explain}</div>
      ${sgTable(t.table)}
      ${rules.length ? `<div class="sg-rules">${sgL('Ausführliche Regel', 'Подробное правило')}: ${rules.map(r => `<button class="sg-rule" data-r="${r.id}">📖 ${escapeHtml(ruleField(r, 'title'))}</button>`).join('')}</div>` : ''}
    </div>
    <div class="sg-start">
      ${run ? `<button class="btn-primary" id="sg-resume">${sgRunLabel(run)}</button>` : ''}
      <button class="${run ? 'btn-secondary' : 'btn-primary'}" id="sg-go">▶ ${run ? sgL('Neu anfangen', 'Начать заново') : sgL('Üben', 'Тренировать')} (${sgItemCount(t)} ${sgL('Aufgaben', 'заданий')})</button>
      <div class="sg-prev">${sgHasGen(t) ? '🎲 ' + sgL('Die Aufgaben sind jedes Mal neu: andere Wörter, Personen und Sätze.', 'Задания каждый раз новые: другие слова, лица и предложения.') : '🎲 ' + sgL('Die Aufgaben kommen jedes Mal in anderer Auswahl und Reihenfolge.', 'Задания каждый раз в другом наборе и порядке.')}</div>
      ${pr ? `<div class="sg-prev">${sgL('Bestes Ergebnis', 'Лучший результат')}: <b>${pr.best}%</b>${pr.done ? ' ✓' : ''}</div>` : ''}
      <div class="sg-types">✍️ ${sgL('Lücke füllen', 'вставить слово')} · 🔘 ${sgL('Form wählen', 'выбрать форму')} · 🧩 ${sgL('Satz bauen', 'собрать предложение')} · 🌍 ${sgL('übersetzen', 'перевести')}</div>
    </div>`;
  $('sg-go').addEventListener('click', () => startSGPractice(L, t));
  $('sg-resume')?.addEventListener('click', () => startSGPractice(L, t, true));
  $('sg-body').querySelectorAll('.sg-rule').forEach(b => b.addEventListener('click', () =>
    openModal((window.GRAMMAR_DATA || []).find(r => r.id === b.dataset.r))));
}

/* Тест урока с незаконченным прохождением: допройти или начать заново */
function sgResumeChoice(L, t) {
  const run = sgRunLoad(sgRunKey(L, t));
  SG.lesson = L; SG.topic = t;
  show('sgram');
  $('sg-title').textContent = `${sgLn(L)} · ${t ? sgL(t.de, t.ru) : sgL('Test zur Lektion', 'Тест урока')}`;
  $('sg-body').innerHTML = `<div class="sg-result">
      <div class="sg-res-emoji">⏸</div>
      <div>${sgL('Du hast diesen Test noch nicht abgeschlossen.', 'Ты не закончил этот тест.')}</div>
      <div class="sg-actions">
        <button class="btn-primary" id="sg-resume">${sgRunLabel(run)}</button>
        <button class="btn-secondary" id="sg-new">${sgL('Neu anfangen', 'Начать заново')}</button>
        <button class="btn-secondary" id="sg-tobook">${sgL('Zu den Lektionen', 'К урокам')}</button>
      </div></div>`;
  $('sg-resume').addEventListener('click', () => startSGPractice(L, t, true));
  $('sg-new').addEventListener('click', () => startSGPractice(L, t));
  $('sg-tobook').addEventListener('click', renderGrammarScreen);
}

function startSGPractice(L, t, resume) {
  SG.lesson = L; SG.topic = t; SG.key = sgRunKey(L, t);
  const run = resume && sgRunLoad(SG.key);
  if (run) {
    Object.assign(SG, { all: run.all, items: run.items, idx: run.idx, firstTry: run.firstTry, total: run.total,
      wrong: new Set(run.wrong), fix: run.fix, pct: run.pct });
    // все задания раунда уже отвечены, остались ошибки → сразу раунд исправления
    if (SG.idx >= SG.items.length) { sgStartFix(); return; }
  } else {
    let items;
    if (t) items = sgBuildItems(t, 8, 4, 10);
    else {
      // тест урока: из каждой темы 2 новых сгенерированных + 1 из учебника (или 3 из учебника) + текст в конце
      items = shuffle(L.topics.flatMap(tp => sgBuildItems(tp, 2, 1, 3)));
      if (L.text) items.push({ type: 'text', title: L.text.title, de: L.text.de, ru: L.text.ru });
    }
    items.forEach((it, k) => { it.k = k; });
    Object.assign(SG, { all: items, items, idx: 0, firstTry: 0, total: items.length, wrong: new Set(), fix: false, pct: null });
    sgRunClear(SG.key);
  }
  show('sgram');
  $('sg-title').textContent = `${sgLn(L)} · ${t ? sgL(t.de, t.ru) : sgL('Test zur Lektion', 'Тест урока')}`;
  drawSGItem();
}

/* Раунд исправления: только задания, отвеченные неверно */
function sgStartFix() {
  SG.items = shuffle(SG.all.filter(it => SG.wrong.has(it.k)));
  SG.idx = 0; SG.fix = true;
  sgRunSave(0);
  show('sgram');
  const L = SG.lesson, t = SG.topic;
  $('sg-title').textContent = `${sgLn(L)} · ${t ? sgL(t.de, t.ru) : sgL('Test zur Lektion', 'Тест урока')}`;
  drawSGItem();
}

/* Набор заданий темы: каждый раз новые — gen сгенерированных (db/sg_generator.js, если для темы есть генератор)
   + до stat случайных из учебника; без генератора — до plain случайных из учебника. */
function sgBuildItems(t, gen, stat, plain) {
  const statics = shuffle(t.ex.map(sgParse).filter(Boolean));
  const make = window.SG_GEN && window.SG_GEN[t.id];
  if (!make) return statics.slice(0, plain);
  const out = [], seen = new Set();
  for (let tries = 0; out.length < gen && tries < gen * 8; tries++) {
    const it = make();
    if (it && !seen.has(it.de)) { seen.add(it.de); out.push(it); }
  }
  return out.concat(statics.slice(0, stat));
}
const sgHasGen = t => !!(window.SG_GEN && window.SG_GEN[t.id]);
const sgItemCount = t => sgHasGen(t) ? 8 + Math.min(4, t.ex.length) : Math.min(10, t.ex.length);

/* Что именно сделать в задании: у сгенерированных — it.task, у заданий из учебника — по подсказке в скобках */
function sgTaskText(it) {
  if (it.task) return it.task;
  if (it.type === 'g') {
    const m = it.de.match(/\(([^()]+)\)\s*$/);
    const h = m ? m[1].trim() : '';
    const gaps = (it.de.match(/___/g) || []).length;
    const two = gaps > 1 ? ' (несколько пропусков — по слову в каждый)' : '';
    if (!h) return 'Вставь пропущенное слово' + two;
    if (/^(der|die|das|ein|kein|mein|dein|sein|ihr|unser|euer|ein-|kein-)(\s|$|\/)/.test(h) || /^der \/ die \/ das$/.test(h))
      return `Поставь «${h}» в нужную форму: смотри на род и падеж слова рядом` + two;
    if (/→/.test(h)) return `Подсказка: ${h}. Вставь слово в нужной форме` + two;
    if (/^[a-zäöüß]+(en|ern|eln|n)$/.test(h) || /^sich [a-zäöüß]+n$/.test(h) || /^[a-zäöüß]+(en|n),/.test(h))
      return `Поставь глагол «${h.split(',')[0]}» в нужную форму (лицо и время смотри в предложении)` + two;
    if (/^(ich|du|er|sie|es|wir|ihr|Sie|sich)$/.test(h)) return `Поставь местоимение «${h}» в нужную форму (падеж смотри по глаголу/предлогу)` + two;
    if (/^\d+\.$/.test(h)) return `Напиши число ${h} словом в нужной форме` + two;
    if (/^[a-zäöüß]+$/.test(h)) return `Поставь слово «${h}» в нужную форму` + two;
    return `Вставь подходящее слово. Подсказка: ${h}` + two;
  }
  if (it.type === 'c') return 'Выбери вариант, который правильно подходит в пропуск';
  if (it.type === 'o') return 'Собери предложение: нажимай на слова в правильном порядке';
  if (it.type === 't') return 'Переведи предложение на немецкий (пиши целиком, с точкой не обязательно)';
  if (it.type === 'text') return 'Впиши пропущенные слова в текст — по смыслу и по грамматике этого урока';
  return '';
}

const SG_TYPE = { g: ['✍️', 'Lücke füllen', 'Вставь слово'], c: ['🔘', 'Richtige Form wählen', 'Выбери правильный вариант'],
  o: ['🧩', 'Satz bauen', 'Собери предложение'], t: ['🌍', 'Übersetzen', 'Переведи на немецкий'], text: ['📄', 'Text ergänzen', 'Заполни пропуски в тексте'] };

function drawSGItem() {
  const it = SG.items[SG.idx];
  if (!it) { finishSGPractice(); return; }
  SG.answered = false;
  const ty = SG_TYPE[it.type];
  const head = `<div class="sg-run-top"><span>${SG.idx + 1} / ${SG.items.length}</span>
      <div class="sg-run-bar"><div style="width:${SG.idx / SG.items.length * 100}%"></div></div>
      <span>✓ ${SG.firstTry}</span></div>
    <div class="sg-type">${ty[0]} ${escapeHtml(lang === 'de' ? ty[1] : sgTaskText(it))}${SG.fix ? ` <span class="sg-again">${sgL('Fehler korrigieren', 'исправление ошибки')}</span>` : ''}</div>`;
  let body = '';
  if (it.type === 'g') {
    const parts = it.de.split('___');
    body = `<div class="sg-sent">${parts.map((p, i) => escapeHtml(p) + (i < parts.length - 1 ? `<input class="sg-gap" data-i="${i}" autocomplete="off" spellcheck="false">` : '')).join('')}</div>
      <div class="sg-ru">${escapeHtml(it.ru || '')}</div>`;
  } else if (it.type === 'c') {
    const opts = shuffle([...it.ans, ...it.wrong]);
    body = `<div class="sg-sent">${escapeHtml(it.de).replace('___', '<span class="sg-blank">___</span>')}</div>
      <div class="sg-ru">${escapeHtml(it.ru || '')}</div>
      <div class="sg-opts">${opts.map(o => `<button class="sg-opt" data-v="${escapeHtml(o)}">${escapeHtml(o)}</button>`).join('')}</div>`;
  } else if (it.type === 'o') {
    SG.order = [];
    const toks = it.de.split(/\s+/);
    let sh; do { sh = shuffle(toks.map((w, i) => ({ w, i }))); } while (toks.length > 2 && sh.every((x, i) => x.i === i));
    body = `<div class="sg-ru big">${escapeHtml(it.ru)}</div>
      <div class="sg-build" id="sg-build"></div>
      <div class="sg-pool" id="sg-pool">${sh.map(x => `<button class="sg-chip" data-i="${x.i}">${escapeHtml(x.w.replace(/[.,!?;:]+$/, ''))}</button>`).join('')}</div>`;
  } else if (it.type === 't') {
    body = `<div class="sg-ru big">${escapeHtml(it.ru)}</div>
      <input class="sg-input" id="sg-tr" placeholder="${sgL('Auf Deutsch …', 'По-немецки …')}" autocomplete="off" spellcheck="false">
      <div class="tt-umlaut-row sg-uml">${['ä','ö','ü','ß'].map(c => `<button class="uml-btn sg-uml-b" data-char="${c}">${c}</button>`).join('')}</div>`;
  } else if (it.type === 'text') {
    let gi = 0;
    const html = escapeHtml(it.de).replace(/\{\{([^}]+)\}\}/g, (m, a) => `<input class="sg-gap sg-tgap" data-i="${gi++}" data-a="${a}" autocomplete="off" spellcheck="false">`);
    body = `<div class="sg-text-title">${escapeHtml(it.title)}</div><div class="sg-text">${html}</div>`;
  }
  $('sg-body').innerHTML = `<div class="sg-run">${head}${body}
    <div class="sg-fb" id="sg-fb"></div>
    <div class="sg-actions"><button class="btn-primary" id="sg-check">${sgL('Prüfen', 'Проверить')}</button>
      <button class="btn-secondary" id="sg-quit">${sgL('Beenden', 'Завершить')}</button></div></div>`;

  // события по типу
  if (it.type === 'c') $('sg-body').querySelectorAll('.sg-opt').forEach(b => b.addEventListener('click', () => { if (!SG.answered) sgCheck(b.dataset.v); }));
  if (it.type === 'o') {
    const build = $('sg-build'), pool = $('sg-pool');
    pool.querySelectorAll('.sg-chip').forEach(ch => ch.addEventListener('click', () => {
      if (SG.answered) return;
      if (ch.parentNode === pool) { build.appendChild(ch); } else { pool.appendChild(ch); }
    }));
  }
  $('sg-body').querySelectorAll('.sg-uml-b').forEach(b => b.addEventListener('click', () => {
    const inp = $('sg-tr'); inp.value += b.dataset.char; inp.focus(); }));
  $('sg-body').querySelectorAll('input').forEach(inp => inp.addEventListener('keydown', e => { if (e.key === 'Enter') $('sg-check').click(); }));
  $('sg-check').addEventListener('click', () => { if (SG.answered) { SG.idx++; drawSGItem(); } else sgCheck(); });
  $('sg-quit').addEventListener('click', finishSGPractice);
  if (it.type === 'c') $('sg-check').classList.add('hidden');
  setTimeout(() => { const f = $('sg-body').querySelector('input'); if (f) f.focus(); }, 60);
}

function sgCheck(choice) {
  const it = SG.items[SG.idx];
  let ok = false, right = '';
  if (it.type === 'g') {
    const vals = [...$('sg-body').querySelectorAll('.sg-gap')].map(i => i.value.trim());
    if (vals.every(v => !v)) return;
    const given = sgNorm(vals.join(' '));
    ok = it.ans.some(a => sgNorm(a) === given);
    right = it.ans[0].replace(/\s*…\s*/g, ' … ');
    $('sg-body').querySelectorAll('.sg-gap').forEach(i => i.classList.add(ok ? 'ok' : 'bad'));
  } else if (it.type === 'c') {
    ok = choice === it.ans[0]; right = it.ans[0];
    $('sg-body').querySelectorAll('.sg-opt').forEach(b => {
      if (b.dataset.v === it.ans[0]) b.classList.add('ok'); else if (b.dataset.v === choice) b.classList.add('bad');
    });
  } else if (it.type === 'o') {
    const chips = [...$('sg-build').querySelectorAll('.sg-chip')];
    if (!chips.length) return;
    const got = chips.map(c => c.textContent).join(' ');
    ok = sgNorm(got) === sgNorm(it.de) && !$('sg-pool').children.length; right = it.de;
  } else if (it.type === 't') {
    const v = $('sg-tr').value.trim(); if (!v) return;
    ok = it.ans.some(a => sgNorm(a) === sgNorm(v)); right = it.ans[0];
    $('sg-tr').classList.add(ok ? 'ok' : 'bad');
  } else if (it.type === 'text') {
    let good = 0; const gaps = [...$('sg-body').querySelectorAll('.sg-tgap')];
    gaps.forEach(g => {
      const alts = g.dataset.a.split('/');
      const isOk = alts.some(a => sgNorm(a) === sgNorm(g.value));
      g.classList.add(isOk ? 'ok' : 'bad'); if (isOk) good++;
      else g.insertAdjacentHTML('afterend', `<span class="sg-corr">${escapeHtml(alts[0])}</span>`);
      g.disabled = true;
    });
    ok = good === gaps.length;
    $('sg-fb').innerHTML = `<div class="${ok ? 'ok' : 'bad'}">${good} / ${gaps.length} ${sgL('richtig', 'верно')}</div><div class="sg-text-ru">${escapeHtml(it.ru)}</div>`;
  }
  SG.answered = true;
  // ошибки копятся в SG.wrong — в конце их можно исправить отдельным раундом
  // исправленная ошибка засчитывается как верный ответ
  if (SG.fix) { if (ok) { SG.wrong.delete(it.k); SG.firstTry++; } }
  else if (ok) SG.firstTry++;
  else SG.wrong.add(it.k);
  sgRunSave(SG.idx + 1);
  if (it.type !== 'text') {
    $('sg-fb').innerHTML = ok ? `<div class="ok">✓ ${sgL('Richtig!', 'Верно!')}</div>`
      : `<div class="bad">✗ ${sgL('Richtig ist', 'Правильно')}: <b>${escapeHtml(right)}</b></div>`
        + (it.type === 't' && it.ans.length > 1 ? `<div class="sg-alt">${sgL('auch richtig', 'тоже верно')}: ${escapeHtml(it.ans.slice(1).join(' / '))}</div>` : '');
  }
  if (ok) addCoins(1, $('sg-fb'));
  $('sg-body').querySelectorAll('input').forEach(i => i.disabled = true);
  const btn = $('sg-check');
  btn.classList.remove('hidden');
  btn.textContent = SG.idx + 1 < SG.items.length ? sgL('Weiter →', 'Дальше →') : sgL('Ergebnis', 'Результат');
  btn.focus();
}

function finishSGPractice() {
  const L = SG.lesson, t = SG.topic, key = SG.key;
  // ответил на всё в этом раунде? («Завершить» после проверки последнего задания — тоже да)
  const roundDone = SG.idx >= SG.items.length || (SG.idx === SG.items.length - 1 && SG.answered);
  const btnRule = t ? `<button class="btn-secondary" id="sg-rule">${sgL('Regel ansehen', 'К правилу')}</button>` : '';
  const btnBook = `<button class="btn-secondary" id="sg-tobook">${sgL('Zu den Lektionen', 'К урокам')}</button>`;
  let html;
  if (!roundDone) {
    // вышел посередине — прохождение сохранено, можно допройти
    const left = SG.items.length - SG.idx - (SG.answered ? 1 : 0);
    if (left < SG.items.length || SG.fix) sgRunSave(SG.idx + (SG.answered ? 1 : 0));
    html = `<div class="sg-res-emoji">⏸</div>
      <div>${sgL('Pausiert', 'Пауза')}: ${sgL('noch', 'осталось')} <b>${left}</b> ${sgL('Aufgaben', 'заданий')}${SG.fix ? ` (${sgL('Korrektur', 'исправление ошибок')})` : ''}</div>
      <div class="sg-res-note">${sgL('Dein Fortschritt ist gespeichert — du kannst später weitermachen.', 'Прогресс сохранён — можно допройти позже с этого места.')}</div>
      <div class="sg-actions">
        <button class="btn-primary" id="sg-resume">▶ ${sgL('Weitermachen', 'Допройти')}</button>
        <button class="btn-secondary" id="sg-again">${sgL('Neu anfangen', 'Начать заново')}</button>${btnRule}${btnBook}
      </div>`;
  } else {
    SG.pct = SG.total ? Math.round(SG.firstTry / SG.total * 100) : 0;
    const pct = SG.pct, left = SG.wrong.size, complete = left === 0;
    const first = sgSave(key, pct, complete);
    if (first) addCoins(5);
    const done = (sgProg(key) || {}).done;
    if (complete) sgRunClear(key); else sgRunSave(SG.items.length);
    html = `<div class="sg-res-emoji">${complete ? '🎉' : pct >= 50 ? '👍' : '💪'}</div>
      <div class="sg-res-big">${pct}%</div>
      <div>${sgL('Richtig', 'Верно')}: ${SG.firstTry} / ${SG.total}</div>
      ${left ? `<div class="sg-res-left">${sgL('Noch falsch', 'Осталось ошибок')}: <b>${left}</b></div>` : ''}
      <div class="sg-res-note">${done
        ? sgL('Thema geschafft ✓', 'Тема пройдена ✓') + (left ? ' ' + sgL('Korrigiere trotzdem die Fehler.', 'Но ошибки лучше исправить.') : '')
        : sgL('Korrigiere die Fehler — dann gilt das Thema als geschafft.', 'Исправь ошибки — и тема засчитается.')}</div>
      <div class="sg-actions">
        ${left ? `<button class="btn-primary" id="sg-fix">🔁 ${sgL('Fehler korrigieren', 'Исправить ошибки')} (${left})</button>` : ''}
        <button class="${left ? 'btn-secondary' : 'btn-primary'}" id="sg-again">${sgL('Noch einmal', 'Пройти заново')}</button>${btnRule}${btnBook}
      </div>`;
  }
  $('sg-body').innerHTML = `<div class="sg-result">${html}</div>`;
  $('sg-resume')?.addEventListener('click', () => { if (SG.answered) SG.idx++; SG.answered = false; drawSGItem(); });
  $('sg-fix')?.addEventListener('click', sgStartFix);
  $('sg-again').addEventListener('click', () => startSGPractice(L, t));
  $('sg-rule')?.addEventListener('click', () => openSGTopic(L, t));
  $('sg-tobook').addEventListener('click', renderGrammarScreen);
}

function renderGrammarScreen() {
  show('grammatik');
  $('grammar-level-title').textContent = S.level;
  const wrap  = $('grammar-grid');
  // вкладки: по учебнику (по умолчанию) / все правила
  const tab = S.grammarTab || 'book';
  $('grammar-tabs').innerHTML =
      `<button class="vlf-btn ${tab==='book'?'active':''}" data-gt="book">📘 ${sgL('Nach dem Lehrbuch','По учебнику (Schritte)')}</button>`
    + `<button class="vlf-btn ${tab==='ah'?'active':''}" data-gt="ah">📗 ${sgL('Aber Hallo!','Aber Hallo!')}</button>`
    + `<button class="vlf-btn ${tab==='rules'?'active':''}" data-gt="rules">📚 ${sgL('Alle Regeln','Все правила')}</button>`;
  $('grammar-tabs').querySelectorAll('[data-gt]').forEach(b => b.addEventListener('click', () => { S.grammarTab = b.dataset.gt; renderGrammarScreen(); }));
  const oldBar = $('grammar-progress-bar-wrap');
  if (tab === 'book' || tab === 'ah') {
    if (oldBar) oldBar.style.display = 'none';
    wrap.className = 'sg-book';
    renderSGBook(wrap, tab === 'ah' ? 'ah' : '');
    return;
  }
  if (oldBar) oldBar.style.display = '';
  wrap.className = 'grammar-grid';
  const rules = (window.GRAMMAR_DATA||[]).filter(r=>r.level===S.level);
  if (!rules.length) { wrap.innerHTML=`<div class="loading-hint">${t('no_cats',S.level)}</div>`; return; }

  const totalR   = rules.length;
  const studiedR = rules.filter(r=>isStudied(r.id)).length;
  const pctR     = totalR ? Math.round(studiedR/totalR*100) : 0;
  let barEl = $('grammar-progress-bar-wrap');
  if (!barEl) {
    barEl = document.createElement('div');
    barEl.id = 'grammar-progress-bar-wrap';
    barEl.className = 'grammar-progress-wrap';
    wrap.parentNode.insertBefore(barEl, wrap);
  }
  barEl.innerHTML = `
    <div class="grammar-progress-label">
      <span>${lstr('Gelernt','Изучено','Вивчено')}: <strong>${studiedR} / ${totalR}</strong></span>
      <span class="grammar-progress-pct">${pctR}%</span>
    </div>
    <div class="grammar-progress-track"><div class="grammar-progress-fill" style="width:${pctR}%"></div></div>`;

  wrap.innerHTML = rules.map((rule,i)=>{
    const studied = isStudied(rule.id);
    const title   = ruleField(rule, 'title');
    const badges  = (rule.examples||[]).slice(0,3)
      .map(ex=>`<span class="rule-badge">${ex.de.split('→')[0].split('–')[0].trim().slice(0,22)}</span>`).join('');
    return `
      <div class="rule-card ${studied?'studied':''}" data-id="${rule.id}">
        <div class="rule-num">${t('rule_label',i+1)}${studied?` <span class="studied-badge">${t('studied_badge')}</span>`:''}</div>
        <div class="rule-title">${title}</div>
        <div class="rule-badges">${badges}</div>
      </div>`;
  }).join('');
  wrap.querySelectorAll('.rule-card').forEach(card=>{
    const rule=(window.GRAMMAR_DATA||[]).find(r=>r.id===card.dataset.id);
    if(rule) card.addEventListener('click',()=>openModal(rule));
  });
}

/* ══════════════════════════════════════════════
   ТАБЛИЦЫ-ШПАРГАЛКИ (отдельная вкладка)
   ══════════════════════════════════════════════ */
function tablesData() {
  const D='#4a9eff', F='#ff6b8a', N='#4ecb71';           // der / die / das
  const dh = s=>`<span style="color:${D};font-weight:700">${s}</span>`;
  const fh = s=>`<span style="color:${F};font-weight:700">${s}</span>`;
  const nh = s=>`<span style="color:${N};font-weight:700">${s}</span>`;
  const L=(de,ru,uk)=>lstr(de,ru,uk);

  // конструктор таблицы: headers[], rows[[...]]
  const tbl=(headers,rows,firstCol=true)=>{
    const th=headers.map((h,i)=>`<th${i===0&&firstCol?' class="rt-rowh"':''}>${h}</th>`).join('');
    const tr=rows.map(r=>`<tr>${r.map((c,i)=>
      (i===0&&firstCol)?`<td class="rt-rowh">${c}</td>`:`<td>${c}</td>`).join('')}</tr>`).join('');
    return `<div class="rt-scroll"><table class="rt"><thead><tr>${th}</tr></thead><tbody>${tr}</tbody></table></div>`;
  };

  // подсветка того, что меняется
  const hl = s=>`<span class="rt-hl">${s}</span>`;
  // немецкое слово + перевод под ним (перевод скрыт в режиме DE)
  const wt = (de,ru,uk)=> lang==='de' ? de : `${de}<small class="rt-tr">${lstr('',ru,uk)}</small>`;
  // местоимения с переводом
  const PR = {
    ich: wt('ich','я','я'),
    du:  wt('du','ты','ти'),
    er:  wt('er/sie/es','он / она / оно','він / вона / воно'),
    wir: wt('wir','мы','ми'),
    ihr: wt('ihr','вы','ви'),
    sie: wt('sie/Sie','они / Вы','вони / Ви'),
  };

  // все отделяемые глаголы берём ИЗ КАРТОЧЕК (категория trennbar, там есть спряжение)
  const _fmtSep = form => {
    const parts = String(form).split(' ');
    if (parts.length < 2) return form;
    const pre = parts.pop();
    return parts.join(' ') + ' … ' + hl(pre);
  };
  const _trennCat = (window.VOCAB_FULL||window.VOCAB_DATA||[]).find(c=>c.category==='trennbar');
  const trennRows = (_trennCat ? _trennCat.words : []).filter(w=>w.conj).map(w=>[
    wt(w.word, _cleanTr(w.translation), _ukTr(w)),
    _fmtSep(w.conj.ich), _fmtSep(w.conj.du), _fmtSep(w.conj.er),
  ]);

  return [
    { id:'modal', icon:'🔑', title:L('Modalverben (Präsens)','Модальные глаголы (спряжение)','Модальні дієслова (відмінювання)'),
      html:tbl(
        ['',
          wt('können','мочь / уметь','могти / уміти'),
          wt('müssen','должен / надо','мусити / треба'),
          wt('dürfen','можно','можна'),
          wt('wollen','хотеть','хотіти'),
          wt('sollen','следует','слід / має'),
          wt('mögen','нравиться','подобатися'),
          wt('möchten','хотел бы','хотів би')],
        [
          [PR.ich,'kann','muss','darf','will','soll','mag','möchte'],
          [PR.du,'kann'+hl('st'),'muss'+hl('t'),'darf'+hl('st'),'will'+hl('st'),'soll'+hl('st'),'mag'+hl('st'),'möchte'+hl('st')],
          [PR.er,'kann','muss','darf','will','soll','mag','möchte'],
          [PR.wir,'könn'+hl('en'),'müss'+hl('en'),'dürf'+hl('en'),'woll'+hl('en'),'soll'+hl('en'),'mög'+hl('en'),'möcht'+hl('en')],
          [PR.ihr,'könn'+hl('t'),'müss'+hl('t'),'dürf'+hl('t'),'woll'+hl('t'),'soll'+hl('t'),'mög'+hl('t'),'möcht'+hl('et')],
          [PR.sie,'könn'+hl('en'),'müss'+hl('en'),'dürf'+hl('en'),'woll'+hl('en'),'soll'+hl('en'),'mög'+hl('en'),'möcht'+hl('en')],
        ]) + `<p class="rt-note">💡 ${L('Modalverb steht auf Position 2, das zweite Verb im Infinitiv ans Satzende: „Ich <b>muss</b> heute <b>arbeiten</b>.“',
          'Модальный глагол — на 2-м месте, второй глагол в инфинитиве уходит в конец: «Ich <b>muss</b> heute <b>arbeiten</b>».',
          'Модальне дієслово — на 2-й позиції, друге дієслово в інфінітиві в кінець: «Ich <b>muss</b> heute <b>arbeiten</b>».')}</p>` },

    { id:'seinhaben', icon:'⭐', title:L('sein / haben / werden','sein / haben / werden (быть / иметь / становиться)','sein / haben / werden'),
      html:tbl(
        ['', 'sein '+L('(быть)','(быть)','(бути)'),'haben '+L('(иметь)','(иметь)','(мати)'),'werden '+L('(станов.)','(станов.)','(става...)')],
        [
          [PR.ich,'bin','habe','werde'],
          [PR.du,'bist','hast','wirst'],
          [PR.er,'ist','hat','wird'],
          [PR.wir,'sind','haben','werden'],
          [PR.ihr,'seid','habt','werdet'],
          [PR.sie,'sind','haben','werden'],
        ]) + `<p class="rt-note">${L('Unregelmäßig – auswendig lernen!','Неправильные — учи наизусть!','Неправильні — вчи напам’ять!')}</p>` },

    { id:'regular', icon:'🔤', title:L('Reguläre Verben – Endungen','Правильные глаголы — окончания','Правильні дієслова — закінчення'),
      html:tbl(
        ['',
          wt('machen','делать','робити'),
          wt('arbeiten *','работать','працювати'),
          wt('heißen','зваться','зватися')],
        [
          [PR.ich,'mach'+hl('e'),'arbeit'+hl('e'),'heiß'+hl('e')],
          [PR.du,'mach'+hl('st'),'arbeit'+hl('est'),'heiß'+hl('t')],
          [PR.er,'mach'+hl('t'),'arbeit'+hl('et'),'heiß'+hl('t')],
          [PR.wir,'mach'+hl('en'),'arbeit'+hl('en'),'heiß'+hl('en')],
          [PR.ihr,'mach'+hl('t'),'arbeit'+hl('et'),'heiß'+hl('t')],
          [PR.sie,'mach'+hl('en'),'arbeit'+hl('en'),'heiß'+hl('en')],
        ]) + `<p class="rt-note">* ${L('Nach -t/-d/-n: extra <b>e</b> (du arbeit<b>e</b>st). Nach -s/-ß/-z: du bekommt nur <b>-t</b> (du heißt).',
          'После -t/-d/-n добавляется <b>e</b> (du arbeit<b>e</b>st). После -s/-ß/-z в du только <b>-t</b> (du heißt).',
          'Після -t/-d/-n додається <b>e</b> (du arbeit<b>e</b>st). Після -s/-ß/-z у du лише <b>-t</b> (du heißt).')}</p>` },

    { id:'vokal', icon:'🔄', title:L('Verben mit Vokalwechsel','Глаголы с изменением корня','Дієслова зі зміною кореня'),
      html:tbl(
        ['', L('Тип','Тип','Тип'),'ich','du','er/sie/es'],
        [
          [wt('sprechen','говорить','говорити'),hl('e→i'),'spreche','spr'+hl('i')+'chst','spr'+hl('i')+'cht'],
          [wt('essen','есть','їсти'),hl('e→i'),'esse',hl('i')+'sst',hl('i')+'sst'],
          [wt('nehmen','брать','брати'),hl('e→i'),'nehme','n'+hl('imm')+'st','n'+hl('imm')+'t'],
          [wt('sehen','видеть','бачити'),hl('e→ie'),'sehe','s'+hl('ie')+'hst','s'+hl('ie')+'ht'],
          [wt('lesen','читать','читати'),hl('e→ie'),'lese','l'+hl('ie')+'st','l'+hl('ie')+'st'],
          [wt('fahren','ехать','їхати'),hl('a→ä'),'fahre','f'+hl('ä')+'hrst','f'+hl('ä')+'hrt'],
          [wt('schlafen','спать','спати'),hl('a→ä'),'schlafe','schl'+hl('ä')+'fst','schl'+hl('ä')+'ft'],
          [wt('laufen','бежать','бігти'),hl('au→äu'),'laufe','l'+hl('äu')+'fst','l'+hl('äu')+'ft'],
        ]) + `<p class="rt-note">⚠️ ${L('Wechsel nur bei <b>du</b> und <b>er/sie/es</b>!','Изменение только у <b>du</b> и <b>er/sie/es</b>!','Зміна лише у <b>du</b> та <b>er/sie/es</b>!')}</p>` },

    { id:'unregelmaessig', icon:'🔀', title:L('Unregelmäßige Verben','Неправильные глаголы (инфинитив · Präsens · Perfekt)','Неправильні дієслова (інфінітив · Präsens · Perfekt)'),
      html:tbl(
        [L('Infinitiv','Инфинитив','Інфінітив'),'Präsens (er/sie/es)','Perfekt'],
        (window.IRREGULAR_VERBS||[]).map(([inf, praes, perf, ru]) => [
          wt(inf, ru, ru),
          praes.replace(/\//g, ' / '),
          (([aux, ...rest]) => aux.split('/').map(a => a==='ist' ? hl('ist') : a).join(' / ')
            + ' ' + rest.join(' ').replace(/\//g, ' / '))(perf.split(' ')),
        ]))
        + `<p class="rt-note">${L('<b>ist</b> = Bewegung / Zustandsänderung (gehen, fahren, werden). Rest meist <b>hat</b>.','<b>ist</b> — движение или изменение состояния (gehen, fahren, werden, sterben). Остальные почти всегда с <b>hat</b>.','<b>ist</b> — рух або зміна стану (gehen, fahren, werden, sterben). Решта майже завжди з <b>hat</b>.')}</p>` },

    { id:'trennbar', icon:'✂️', title:L('Trennbare Verben','Отделяемые глаголы','Відокремлювані дієслова'),
      html:tbl(['', 'ich','du','er/sie/es'], trennRows.length ? trennRows : [['—','—','—','—']])
        + `<p class="rt-note">${L('Vorsilben: ','Приставки: ','Префікси: ')}<b>an-, auf-, aus-, ein-, mit-, vor-, ab-, um-, nach-, fern-</b> → ${L('ans Satzende','в конец предложения','в кінець речення')}.</p>` },

    { id:'artikel', icon:'📦', title:L('Artikel nach Fällen','Артикли по падежам','Артиклі за відмінками'),
      html:`<p class="rt-sub">${L('Bestimmt','Определённые','Означені')} (der/die/das):</p>`+tbl(
        ['', dh('der (м)'),fh('die (ж)'),nh('das (ср)'),'<b>'+L('мн.','мн.','мн.')+'</b>'],
        [
          [L('Nom. кто?','Nom. кто?','Nom. хто?'), dh('der'),fh('die'),nh('das'),'die'],
          [L('Akk. кого?','Akk. кого?','Akk. кого?'), hl(dh('den')),fh('die'),nh('das'),'die'],
          [L('Dat. кому?','Dat. кому?','Dat. кому?'), hl(dh('dem')),hl(fh('der')),hl(nh('dem')),hl('den')+'+n'],
        ])
      +`<p class="rt-sub">${L('Unbestimmt','Неопределённые','Неозначені')} (ein/eine) / kein / mein:</p>`+tbl(
        ['', dh('ein (м)'),fh('eine (ж)'),nh('ein (ср)'),'<b>kein/mein (мн.)</b>'],
        [
          ['Nom.', dh('ein'),fh('eine'),nh('ein'),'meine'],
          ['Akk.', hl(dh('einen')),fh('eine'),nh('ein'),'meine'],
          ['Dat.', hl(dh('einem')),hl(fh('einer')),hl(nh('einem')),hl('meinen')+'+n'],
        ])
      +`<p class="rt-note">💡 ${L('Nur <b>der</b> (муж.) ändert sich stark: der → den → dem.','Сильнее всего меняется <b>der</b> (муж.): der → den → dem.','Найсильніше змінюється <b>der</b> (чол.): der → den → dem.')}</p>` },

    { id:'pronomen', icon:'🙋', title:L('Personalpronomen','Личные местоимения','Особові займенники'),
      html:tbl(
        ['', L('Nom. (кто?)','Nom. (кто?)','Nom. (хто?)'),L('Akk. (кого?)','Akk. (кого?)','Akk. (кого?)'),L('Dat. (кому?)','Dat. (кому?)','Dat. (кому?)')],
        [
          [wt('ich','я','я'),'ich',hl('mich'),hl('mir')],
          [wt('du','ты','ти'),'du',hl('dich'),hl('dir')],
          [wt('er','он','він'),'er',hl('ihn'),hl('ihm')],
          [wt('sie','она','вона'),'sie','sie',hl('ihr')],
          [wt('es','оно','воно'),'es','es',hl('ihm')],
          [wt('wir','мы','ми'),'wir',hl('uns'),hl('uns')],
          [wt('ihr','вы','ви'),'ihr',hl('euch'),hl('euch')],
          [wt('sie/Sie','они / Вы','вони / Ви'),'sie/Sie','sie/Sie',hl('ihnen')+' / '+hl('Ihnen')],
        ]) + `<p class="rt-note">${L('Rot = ändert sich gegenüber Nominativ.','Подсвечено = меняется по сравнению с Nominativ.','Підсвічено = змінюється порівняно з Nominativ.')}</p>` },

    { id:'possessiv', icon:'🔑', title:L('Possessivartikel','Притяжательные (мой, твой…)','Присвійні (мій, твій…)'),
      html:tbl(
        ['', L('слово (перевод)','слово (перевод)','слово (переклад)'),L('+ der/das','+ der/das','+ der/das'),L('+ die / мн.','+ die / мн.','+ die / мн.')],
        [
          [PR.ich,wt('mein','мой','мій'),'mein','mein'+hl('e')],
          [PR.du,wt('dein','твой','твій'),'dein','dein'+hl('e')],
          [PR.er,wt('sein','его','його'),'sein','sein'+hl('e')],
          [wt('sie','её','її'),wt('ihr','её','її'),'ihr','ihr'+hl('e')],
          [PR.wir,wt('unser','наш','наш'),'unser','unser'+hl('e')],
          [PR.ihr,wt('euer','ваш','ваш'),'euer','eur'+hl('e')],
          [wt('sie/Sie','их / Ваш','їх / Ваш'),wt('ihr/Ihr','их / Ваш','їх / Ваш'),'ihr/Ihr','ihr'+hl('e')+'/Ihr'+hl('e')],
        ]) + `<p class="rt-note">${L('Endungen wie bei ein/eine: mein Vater, mein<b>e</b> Mutter, mein<b>e</b> Eltern.',
          'Окончания как у ein/eine: mein Vater, mein<b>e</b> Mutter, mein<b>e</b> Eltern.',
          'Закінчення як у ein/eine: mein Vater, mein<b>e</b> Mutter, mein<b>e</b> Eltern.')}</p>` },

    { id:'praep', icon:'🧭', title:L('Präpositionen nach Fällen','Предлоги по падежам','Прийменники за відмінками'),
      html:tbl(
        [`<b style="color:${D}">${L('Immer DATIV','Всегда DATIV','Завжди DATIV')}</b>`,`<b style="color:${F}">${L('Immer AKKUSATIV','Всегда AKKUSATIV','Завжди AKKUSATIV')}</b>`,`<b>${L('Wechsel (Wo=Dat / Wohin=Akk)','Wechsel (Wo=Dat / Wohin=Akk)','Wechsel (Wo=Dat / Wohin=Akk)')}</b>`],
        [
          ['aus, bei, mit,','durch, für,','an, auf, in,'],
          ['nach, seit,','gegen, ohne,','über, unter, vor,'],
          ['von, zu,','um, bis','hinter, neben,'],
          ['gegenüber','','zwischen'],
        ], false) + `<p class="rt-note">🟡 ${L('Wechsel-Präpositionen: <b>Wohin?</b> (движение) → Akkusativ, <b>Wo?</b> (место) → Dativ.',
          'Wechsel-предлоги: <b>Wohin?</b> (куда, движение) → Akkusativ; <b>Wo?</b> (где, место) → Dativ.',
          'Wechsel-прийменники: <b>Wohin?</b> (куди, рух) → Akkusativ; <b>Wo?</b> (де, місце) → Dativ.')}</p>` },

    { id:'frage', icon:'❓', title:L('Fragewörter','Вопросительные слова','Питальні слова'),
      html:tbl(
        [L('Немецкий','Немецкий','Німецька'),L('Перевод','Перевод','Переклад'),L('Падеж/примечание','Падеж/примечание','Відмінок/примітка')],
        [
          ['Wer?',L('кто?','кто?','хто?'),'Nominativ'],
          ['Wen?',L('кого?','кого?','кого?'),'Akkusativ'],
          ['Wem?',L('кому?','кому?','кому?'),'Dativ'],
          ['Wessen?',L('чей?','чей?','чий?'),'Genitiv'],
          ['Was?',L('что?','что?','що?'),'Nom./Akk.'],
          ['Wo?',L('где?','где?','де?'),'→ Dativ'],
          ['Wohin?',L('куда?','куда?','куди?'),'→ Akkusativ'],
          ['Woher?',L('откуда?','откуда?','звідки?'),'→ Dativ'],
          ['Wann?',L('когда?','когда?','коли?'),'—'],
          ['Wie?',L('как?','как?','як?'),'—'],
          ['Warum?',L('почему?','почему?','чому?'),'—'],
          ['Wie viel?',L('сколько?','сколько?','скільки?'),'—'],
          ['Welcher?',L('какой?','какой?','який?'),'—'],
        ], false) },

    { id:'zahlen', icon:'🔢', title:L('Zahlen','Числа','Числа'),
      html:tbl(
        ['', '', '', ''],
        [
          ['0 null','1 eins','2 zwei','3 drei'],
          ['4 vier','5 fünf','6 sechs','7 sieben'],
          ['8 acht','9 neun','10 zehn','11 elf'],
          ['12 zwölf','13 dreizehn','14 vierzehn','15 fünfzehn'],
          ['16 sechzehn','17 siebzehn','18 achtzehn','19 neunzehn'],
          ['20 zwanzig','30 dreißig','40 vierzig','50 fünfzig'],
          ['60 sechzig','70 siebzig','80 achtzig','90 neunzig'],
          ['100 hundert','1000 tausend','21 einundzwanzig','100000 ...'],
        ], false) + `<p class="rt-note">💡 ${L('21–99: „Einer <b>und</b> Zehner“ zusammen: 21 = ein<b>und</b>zwanzig, 45 = fünf<b>und</b>vierzig.',
          '21–99: сначала единицы, потом «und» и десятки, слитно: 21 = ein<b>und</b>zwanzig, 45 = fünf<b>und</b>vierzig.',
          '21–99: спершу одиниці, потім «und» і десятки, разом: 21 = ein<b>und</b>zwanzig, 45 = fünf<b>und</b>vierzig.')}</p>` },
  ];
}

function renderTablesScreen() {
  show('tables');
  const data = tablesData();
  const toc = $('tables-toc');
  const body = $('tables-content');
  if (toc) toc.innerHTML = data.map(s=>`<button class="tables-toc-btn" data-go="tbl-${s.id}">${s.icon} ${s.title}</button>`).join('');
  if (body) body.innerHTML = data.map(s=>`
    <section class="tbl-card" id="tbl-${s.id}">
      <h3 class="tbl-card-title">${s.icon} ${s.title}</h3>
      ${s.html}
    </section>`).join('');
  if (toc) toc.querySelectorAll('.tables-toc-btn').forEach(b=>{
    b.addEventListener('click',()=>{
      const el=$(b.dataset.go);
      if(el) el.scrollIntoView({behavior:'smooth',block:'start'});
    });
  });
  attachMemMarks(body, $('tables-membar'), 'tbl');
}

/* ── Отметки «запомнил» (слова/предложения в разделе Контрольная) ── */
function loadMemSet() { try { return new Set(JSON.parse(localStorage.getItem(P().memKey)||'[]')); } catch { return new Set(); } }
function saveMemSet(set) { localStorage.setItem(P().memKey, JSON.stringify([...set])); queueCloudSync(); }
function memKeyFor(html) { return (html||'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim().toLowerCase(); }

/* ══════════════════════════════════════════════
   ПОДГОТОВКА К КОНТРОЛЬНОЙ (отдельная вкладка)
   ══════════════════════════════════════════════ */
function prepData() {
  const L = (de,ru,uk)=>lstr(de,ru,uk);
  // таблица: пары [левое (нем., жирное), правое (перевод/пояснение)]
  const two = (rows)=>`<div class="rt-scroll"><table class="rt"><tbody>${
    rows.map(r=>`<tr><td class="rt-rowh">${r[0]}</td><td style="text-align:left">${r[1]}</td></tr>`).join('')
  }</tbody></table></div>`;
  const three = (head, rows)=>`<div class="rt-scroll"><table class="rt"><thead><tr>${
    head.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${
    rows.map(r=>`<tr>${r.map((c,i)=>i===0?`<td class="rt-rowh">${c}</td>`:`<td style="text-align:left">${c}</td>`).join('')}</tr>`).join('')
  }</tbody></table></div>`;

  // таблица «слово — перевод» по существующей категории карточек
  const catTable = (categoryKey) => {
    const cat = (window.VOCAB_FULL||window.VOCAB_DATA||[]).find(c=>c.category===categoryKey);
    if (!cat || !cat.words.length) return '';
    return two(cat.words.map(w=>[
      `${w.article && w.article!=='-' ? w.article+' ' : ''}<b>${w.word}</b>`,
      _cleanTr(w.translation),
    ]));
  };

  return [
    // ───────────────────────────────────────
    { id:'hausarbeit', icon:'🧹', title:L('Hausarbeit & Tagesablauf','Домашние дела и распорядок дня','Домашні справи та розпорядок дня'),
      html: catTable('hausarbeit_n') + catTable('hausarbeit_v') + catTable('hausarbeit_o') + catTable('alltag')
        + `<p class="rt-sub">${L('Beispielsätze','Примеры предложений','Приклади речень')}:</p>` + two([
          ['Ich <b>stehe</b> um 7 Uhr <b>auf</b>.','Я встаю в 7 часов.'],
          ['Ich <b>räume</b> die Küche <b>auf</b>.','Я убираю кухню.'],
          ['Am Abend <b>wasche</b> ich die Wäsche.','Вечером я стираю бельё.'],
          ['Zuerst <b>frühstücke</b> ich, dann gehe ich zur Arbeit.','Сначала я завтракаю, потом иду на работу.'],
        ]) },

    // ───────────────────────────────────────
    { id:'moebel', icon:'🛋️', title:L('Möbel und Einrichtungen','Мебель, интерьер и прилагательные','Меблі, інтер’єр та прикметники'),
      html: catTable('moebel') + catTable('einrichtung') + catTable('raeume')
        + `<p class="rt-sub">${L('Wie beschreibt man Möbel und Räume?','Как описать мебель и комнаты?','Як описати меблі та кімнати?')}</p>` + two([
          ['<b>bequem</b> ↔ <b>unbequem</b>','удобный ↔ неудобный'],
          ['<b>groß</b> ↔ <b>klein</b>','большой ↔ маленький'],
          ['<b>neu</b> ↔ <b>alt</b>','новый ↔ старый'],
          ['<b>modern</b> ↔ <b>altmodisch</b>','современный ↔ старомодный'],
          ['<b>hell</b> ↔ <b>dunkel</b>','светлый ↔ тёмный'],
          ['<b>gemütlich</b>','уютный'],
        ]) },

    // ───────────────────────────────────────
    { id:'wohnungssuche', icon:'🔑', title:L('Wohnungssuche & Mietvertrag','Поиск жилья, сокращения и договор аренды','Пошук житла, скорочення та договір оренди'),
      html: catTable('mieten')
        + `<p class="rt-sub">${L('Abkürzungen in Wohnungsanzeigen','Сокращения в объявлениях о жилье','Скорочення в оголошеннях про житло')}:</p>`
        + three(['','',''],[
          ['3-Zi-Whg','3-Zimmer-Wohnung','3-комнатная квартира'],
          ['qm / m²','Quadratmeter','квадратный метр'],
          ['KM','Kaltmiete','аренда без коммунальных'],
          ['WM','Warmmiete','аренда с коммунальными'],
          ['NK','Nebenkosten','коммунальные платежи'],
          ['EBK','Einbauküche','встроенная кухня'],
          ['DG','Dachgeschoss','мансарда'],
          ['EG','Erdgeschoss','первый этаж'],
          ['ca.','circa','около, примерно'],
          ['provisionsfrei','—','без комиссии'],
        ])
        + `<p class="rt-sub">${L('Mietvertrag','Договор аренды','Договір оренди')}:</p>` + two([
          ['der <b>Mietvertrag</b>','договор аренды'],
          ['der/die <b>Vermieter/in</b>','арендодатель'],
          ['der/die <b>Mieter/in</b>','арендатор'],
          ['die <b>Kaution</b>','залог'],
          ['<b>kündigen</b>','расторгнуть договор'],
          ['<b>befristet</b> ↔ <b>unbefristet</b>','срочный ↔ бессрочный'],
        ]) },

    // ───────────────────────────────────────
    { id:'einkaufen', icon:'🛒', title:L('Einkaufen','Покупки: одежда, продукты, упаковка, цены','Покупки: одяг, продукти, упаковка, ціни'),
      html: catTable('einkaufen') + catTable('kleidung') + catTable('kleidung2') + catTable('verpackung')
        + `<p class="rt-sub">${L('Beispielsätze','Примеры предложений','Приклади речень')}:</p>` + two([
          ['Wie viel <b>kostet</b> das?','Сколько это стоит?'],
          ['Kann ich das <b>anprobieren</b>?','Могу я это примерить?'],
          ['Haben Sie das eine Nummer <b>größer / kleiner</b>?','У вас есть на размер больше / меньше?'],
          ['Ich <b>bezahle</b> mit Karte.','Я плачу картой.'],
        ]) },

    // ───────────────────────────────────────
    { id:'medien', icon:'📱', title:L('Medien','Медиа и гаджеты','Медіа та гаджети'),
      html: catTable('handy_funktionen') + catTable('medien_geraete') + catTable('tastatur_tasten') + catTable('bibliothek_medien')
        + `<p class="rt-sub">${L('Regeln im Internet','Правила в интернете','Правила в інтернеті')}:</p>` + catTable('internet_regeln_n') + catTable('internet_regeln_a')
        + two([
          ['Man <b>muss</b> um <b>Erlaubnis</b> fragen, bevor man Fotos von anderen Menschen ins Internet stellt.','Нужно спросить разрешения, прежде чем выкладывать фото других людей в интернет.'],
          ['Die eigene <b>Meinung</b> im Internet zu schreiben ist <b>erlaubt</b>.','Писать своё мнение в интернете разрешено.'],
        ]) },

    // ───────────────────────────────────────
    { id:'schulsystem', icon:'🏫', title:L('Das Schulsystem','Школьная система Германии','Шкільна система Німеччини'),
      html: catTable('schulsystem')
        + `<p class="rt-sub">${L('Stufen und Alter','Ступени и возраст','Ступені та вік')}:</p>`
        + three([L('Stufe','Ступень','Ступінь'),L('Alter','Возраст','Вік'),''],[
          ['Kinderkrippe','0–3',L('ясли','ясли','ясла')],
          ['Kindergarten','3–6',L('детский сад','детский сад','дитячий садок')],
          ['Grundschule (1.–4. Klasse)','6–10',L('начальная школа','начальная школа','початкова школа')],
          ['Hauptschule (5.–9./10. Klasse)','10–15/16',L('основная школа','основная школа','основна школа')],
          ['Realschule (5.–10. Klasse)','10–16',L('реальная школа','реальная школа','реальна школа')],
          ['Gymnasium (5.–12./13. Klasse)','10–17/18',L('гимназия','гимназия','гімназія')],
          ['Universität / Ausbildung','ab 18',L('университет / профобучение','университет / профобучение','університет / профнавчання')],
        ]) },
  ];
}

function renderPrepScreen() {
  show('prep');
  const data = prepData();
  const toc  = $('prep-toc');
  const body = $('prep-content');
  if (toc)  toc.innerHTML  = data.map(s=>`<button class="tables-toc-btn" data-go="prep-${s.id}">${s.icon} ${s.title}</button>`).join('');
  if (body) body.innerHTML = data.map(s=>`
    <section class="tbl-card" id="prep-${s.id}">
      <h3 class="tbl-card-title">${s.icon} ${s.title}</h3>
      ${s.html}
    </section>`).join('');
  if (toc) toc.querySelectorAll('.tables-toc-btn').forEach(b=>{
    b.addEventListener('click',()=>{ const el=$(b.dataset.go); if(el) el.scrollIntoView({behavior:'smooth',block:'start'}); });
  });

  attachMemMarks(body, $('prep-membar'), 'prep');
}

/* ── Общий механизм отметок «запомнил» для таблиц (Контрольная и Таблицы) ── */
function attachMemMarks(body, membar, prefix) {
  if (!body) return;
  const memSet = loadMemSet();
  const refresh = () => {
    if (!membar) return;
    const done  = body.querySelectorAll('tr.mem-done').length;
    const total = body.querySelectorAll('tr[data-mem-key]').length;
    const hidden = body.classList.contains('mem-hide');
    membar.innerHTML =
      `<span class="prep-mem-count">✓ ${lstr('Gemerkt','Запомнено','Запам’ятовано')}: <b>${done}</b> / ${total}</span>` +
      `<button class="prep-mem-toggle" type="button">${hidden ? lstr('Alle zeigen','Показать все','Показати всі') : lstr('Gemerkte ausblenden','Скрыть запомненные','Сховати запам’ятовані')}</button>`;
    membar.querySelector('.prep-mem-toggle')?.addEventListener('click', ()=>{ body.classList.toggle('mem-hide'); refresh(); });
  };
  body.querySelectorAll('.tbl-card').forEach(card=>{
    const sid = card.id;
    card.querySelectorAll('table.rt').forEach(table=>{
      const hr = table.querySelector('thead tr');
      if (hr && !hr.querySelector('th.mem-cell')) {
        const th = document.createElement('th'); th.className = 'mem-cell'; hr.insertBefore(th, hr.firstChild);
      }
      table.querySelectorAll('tbody tr').forEach(tr=>{
        if (tr.querySelector('td.mem-cell')) return;
        const key = prefix + ':' + sid + '|' + memKeyFor(tr.textContent).slice(0,90);
        const td = document.createElement('td'); td.className = 'mem-cell';
        const btn = document.createElement('button'); btn.className = 'mem-btn'; btn.type = 'button'; btn.textContent = '✓'; btn.title = lstr('Gemerkt','Запомнил','Запам’ятав');
        td.appendChild(btn); tr.insertBefore(td, tr.firstChild);
        tr.dataset.memKey = key;
        if (memSet.has(key)) tr.classList.add('mem-done');
        btn.addEventListener('click', ()=>{
          const s = loadMemSet();
          if (s.has(key)) { s.delete(key); tr.classList.remove('mem-done'); }
          else            { s.add(key);    tr.classList.add('mem-done'); }
          saveMemSet(s); refresh();
        });
      });
    });
  });
  refresh();
}

/* возвращает нужный языковой вариант поля правила
   uk → uk || ru || de ; ru → ru || de ; de → de */
function ruleField(rule, field) {
  if (lang === 'uk') return rule[field+'_uk'] || rule[field+'_ru'] || rule[field+'_de'] || rule[field] || '';
  if (lang === 'ru') return rule[field+'_ru'] || rule[field+'_de'] || rule[field] || '';
  return rule[field+'_de'] || rule[field] || '';
}

function openModal(rule) {
  S.openRuleId = rule.id;
  S.openRule   = rule;   // сохраняем для перерисовки при смене языка
  renderModal(rule);
  $('grammar-modal').classList.remove('hidden');
}

function renderModal(rule) {
  const title = ruleField(rule, 'title');
  // строки разделены переводами строк (white-space: pre-line); у таблиц лишний перевод строки до и после убираем
  const expl  = ruleField(rule, 'explanation').replace(/\n(?=<table)/g, '').replace(/(<\/table>)\n/g, '$1');
  const tip   = ruleField(rule, 'tip');
  const exHtml = (rule.examples||[]).map(ex=>`
    <div class="ex-row">
      <span class="ex-de">${colorArticles(ex.de)}</span>
      <span class="ex-ru">${ex.ru}</span>
    </div>`).join('');
  const clozeCount = (window.CLOZE_DATA||[]).filter(c=>c.ruleId===rule.id).length;
  $('modal-content').innerHTML=`
    <h2>${title}</h2>
    <div class="modal-explain">${expl}</div>
    ${rule.examples?`<div class="ex-heading">${t('examples_h')}</div>${exHtml}`:''}
    ${tip?`<div class="modal-tip">💡 ${tip}</div>`:''}
    ${clozeCount?`<button class="btn-primary cloze-open-btn" id="cloze-open-btn">✏️ ${lstr('Lückentext üben','Текст с пропусками','Текст із пропусками')}</button>`:''}`;
  $('cloze-open-btn')?.addEventListener('click', ()=>openClozeList(rule.id));
}

/* ══════════════════════════════════════════════════════════════
   ТЕКСТ С ПРОПУСКАМИ (тренировка грамматики в контексте)
══════════════════════════════════════════════════════════════ */
function openClozeList(ruleId) {
  const list = (window.CLOZE_DATA||[]).filter(c=>c.ruleId===ruleId);
  if (!list.length) return;
  S.clozeRuleId = ruleId;
  const p = loadProg();
  $('cloze-modal-content').innerHTML = `
    <h2>✏️ ${lstr('Lückentext üben','Тексты с пропусками','Тексти з пропусками')}</h2>
    <div class="modal-subtitle">${lstr('Setze die Wörter in der richtigen Form ein — die Grundform steht als Hinweis im Feld.','Вставь слова в правильной форме — словарная форма показана подсказкой в поле.','Встав слова у правильній формі — словникова форма показана підказкою в полі.')}</div>
    <div class="cloze-list">
      ${list.map(ex=>`
        <button class="cloze-list-item ${isClozeDone(ex.id)?'done':''}" data-id="${ex.id}">
          <span class="cloze-list-title">${escapeHtml(lstr(ex.title_de, ex.title_ru, ex.title_ru))}</span>
          ${isClozeDone(ex.id)?'<span class="cloze-list-done">✓</span>':'<span class="cloze-list-arrow">→</span>'}
        </button>`).join('')}
    </div>`;
  $('cloze-modal-content').querySelectorAll('.cloze-list-item').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const ex = list.find(c=>c.id===btn.dataset.id);
      if (ex) openClozeExercise(ex);
    });
  });
  $('cloze-modal').classList.remove('hidden');
}

function isClozeDone(id) { const p=loadProg(); return !!(p['cl_'+id]&&p['cl_'+id].done); }
function markClozeDone(id) { const p=loadProg(); p['cl_'+id]={done:true, updatedAt:Date.now()}; saveProg(p); }

function openClozeExercise(ex) {
  S.openCloze = ex;
  renderClozeExercise(ex);
}

function renderClozeExercise(ex) {
  const title = lstr(ex.title_de, ex.title_ru, ex.title_ru);
  const html = ex.text.replace(/\{\{(\d+)\}\}/g, (_, n) => {
    const b = ex.blanks.find(x=>x.n===+n);
    const w = Math.max((b.answer||'').length, (b.base||'').length, 5) + 4;
    return `<input type="text" class="cloze-input" data-n="${n}" placeholder="${escapeHtml(b.base)}" style="width:${w}ch" autocomplete="off" autocapitalize="off" spellcheck="false">`;
  });
  $('cloze-modal-content').innerHTML = `
    <button class="cloze-back-btn" id="cloze-back-btn">← ${lstr('Liste','Список','Список')}</button>
    <h2>${escapeHtml(title)}</h2>
    <div class="modal-subtitle">${lstr('Trage die richtige Form ein.','Впиши правильную форму слова.','Впиши правильну форму слова.')}</div>
    <div class="cloze-text">${html}</div>
    <div class="cloze-result hidden" id="cloze-result"></div>
    <div class="modal-footer">
      <button class="btn-secondary" id="cloze-retry-btn">${lstr('Zurücksetzen','Сбросить','Скинути')}</button>
      <button class="btn-primary" id="cloze-check-btn">${lstr('Prüfen','Проверить','Перевірити')}</button>
    </div>`;
  $('cloze-back-btn').addEventListener('click', ()=>openClozeList(ex.ruleId));
  $('cloze-check-btn').addEventListener('click', ()=>checkCloze(ex));
  $('cloze-retry-btn').addEventListener('click', ()=>renderClozeExercise(ex));
  const inputs = [...$('cloze-modal-content').querySelectorAll('.cloze-input')];
  inputs.forEach((inp,i)=>{
    inp.addEventListener('keydown', e=>{
      if (e.key==='Enter') { e.preventDefault(); (inputs[i+1]||{focus(){checkCloze(ex);}}).focus(); }
    });
  });
  if (inputs[0]) inputs[0].focus();
}

function checkCloze(ex) {
  const inputs = [...$('cloze-modal-content').querySelectorAll('.cloze-input')];
  if (!inputs.length || inputs[0].disabled) return; // уже проверено
  let correct = 0;
  inputs.forEach(inp=>{
    const b = ex.blanks.find(x=>x.n===+inp.dataset.n);
    const ok = normAnswer(inp.value) === normAnswer(b.answer);
    inp.classList.add(ok?'cloze-ok':'cloze-bad');
    inp.disabled = true;
    if (ok) correct++;
    else {
      const hint = document.createElement('span');
      hint.className = 'cloze-correct-hint';
      hint.textContent = b.answer;
      inp.insertAdjacentElement('afterend', hint);
    }
  });
  const total = inputs.length;
  const allCorrect = correct === total;
  const resEl = $('cloze-result');
  resEl.classList.remove('hidden');
  resEl.innerHTML = `
    <div class="cloze-score ${allCorrect?'ok':''}">${correct} / ${total} ${lstr('richtig','правильно','правильно')}</div>
    ${ex.translation_ru ? `<div class="cloze-translation">${escapeHtml(ex.translation_ru)}</div>` : ''}`;
  $('cloze-check-btn').disabled = true;
  if (allCorrect) { markClozeDone(ex.id); addCoins(5, $('cloze-modal')); }
}

function colorArticles(txt) {
  return txt
    .replace(/\b(der)\b/g,'<span class="art-der">$1</span>')
    .replace(/\b(die)\b/g,'<span class="art-die">$1</span>')
    .replace(/\b(das)\b/g,'<span class="art-das">$1</span>')
    .replace(/\b(Der)\b/g,'<span class="art-der">$1</span>')
    .replace(/\b(Die)\b/g,'<span class="art-die">$1</span>')
    .replace(/\b(Das)\b/g,'<span class="art-das">$1</span>');
}

/* ══════════════════════════════════════════════════════════════
   ПРОФИЛЬ
══════════════════════════════════════════════════════════════ */
function renderProfile() {
  show('profil');
  const p=loadProg();
  const wids    = Object.keys(p).filter(k=>!k.startsWith('g_'));
  const learned = wids.filter(k=>p[k].status==='learned');
  const learning= wids.filter(k=>p[k].status==='learning');
  const grammar = Object.keys(p).filter(k=>k.startsWith('g_')&&p[k].studied);
  const catHtml = getCats(S.level).map(cat=>{
    const total=cat.words.length;
    const lrn=cat.words.filter(w=>p[w.id]&&p[w.id].status==='learned').length;
    const pct=total?Math.round(lrn/total*100):0;
    return `<div class="cat-prog-item">
      <div class="cpi-row"><span>${cat.emoji} ${cat.name}${cat.name_ru ? ` (${cat.name_ru})` : ''}</span><span style="color:var(--text-muted)">${lrn}/${total}</span></div>
      <div class="cpi-bar"><div class="cpi-fill" style="width:${pct}%"></div></div>
    </div>`;
  }).join('');
  const learnedHtml = learned.length
    ? learned.map(id=>{
        const w=S.wordCache[id]; if(!w) return '';
        return `<div class="lw-item">
          <span class="lw-emoji">${EMOJI[w.word]||'📝'}</span>
          <span class="lw-art ${w.article}">${w.article}</span>
          <span class="lw-word">${w.word}</span>
          <span class="lw-trans">${w.translation}</span>
        </div>`;
      }).filter(Boolean).join('')
    : `<div style="color:var(--text-muted);font-size:13px">${t('no_words_yet')}</div>`;
  const prof = P();
  $('profile-layout').innerHTML=`
    <div>
      <div class="profile-card">
        <div class="profile-card-avatar">${prof.avatar}</div>
        <div class="profile-card-info">
          <div class="profile-card-name">${escapeHtml(prof.name)}</div>
          <div class="profile-card-email">${escapeHtml((currentUserProfile && currentUserProfile.email) || '')}</div>
        </div>
      </div>
      <div class="stat-block"><div class="stat-big" style="color:var(--correct)">${learned.length}</div><div class="stat-label">${t('stat_learned')}</div></div>
      <div class="stat-block"><div class="stat-big" style="color:var(--warn)">${learning.length}</div><div class="stat-label">${t('stat_learning')}</div></div>
      <div class="stat-block"><div class="stat-big" style="color:var(--accent)">${grammar.length}</div><div class="stat-label">${t('stat_grammar')}</div></div>
      <div class="stat-block" style="text-align:left">
        <div style="font-size:13px;font-weight:600;margin-bottom:12px">${t('progress_lbl',S.level)}</div>
        ${catHtml||`<div style="color:var(--text-muted);font-size:12px">${t('start_unit')}</div>`}
      </div>
    </div>
    <div class="learned-section">
      <h3>${t('learned_sec')}</h3>
      ${learnedHtml}
    </div>
    <div class="achievements-section" id="achievements-section"></div>`;
  renderAchievementsAsync();
}

/* ══════════════════════════════════════════════════════════════
   ДОСТИЖЕНИЯ
══════════════════════════════════════════════════════════════ */
function computeAchievementStats(prog, examHistory, streakDays) {
  const learned = Object.values(prog || {}).filter(w => w.status === 'learned').length;
  let catsDone = 0, a1Done = true, a1HasCats = false;
  (window.VOCAB_DATA || []).forEach(cat => {
    if (cat.mode === 'conjugation') return;
    const words = cat.words || [];
    if (!words.length) return;
    const allLearned = words.every(w => prog[w.id] && prog[w.id].status === 'learned');
    if (allLearned) catsDone++;
    if (cat.level === 'A1') { a1HasCats = true; if (!allLearned) a1Done = false; }
  });
  return {
    learned, catsDone,
    a1Done: a1HasCats && a1Done,
    examTaken: (examHistory || []).length > 0,
    streak: streakDays || 0,
  };
}
function computeStreakFromDates(dates) {
  if (!dates || !dates.length) return 0;
  const set = new Set(dates);
  const d = new Date();
  const todayStr = d.toISOString().slice(0, 10);
  if (!set.has(todayStr)) d.setDate(d.getDate() - 1);
  let streak = 0;
  while (set.has(d.toISOString().slice(0, 10))) { streak++; d.setDate(d.getDate() - 1); }
  return streak;
}
function achievementsGridHtml(stats) {
  return (window.ACHIEVEMENTS_DATA || []).map(a => {
    const earned = a.check(stats);
    return `<div class="ach-badge ${earned ? 'earned' : 'locked'}" title="${escapeHtml(a.desc)}">
      <div class="ach-emoji">${earned ? a.emoji : '🔒'}</div>
      <div class="ach-title">${escapeHtml(a.title)}</div>
    </div>`;
  }).join('');
}
async function renderAchievementsAsync() {
  const wrap = $('achievements-section');
  if (!wrap) return;
  const prog = loadProg();
  const examHistory = loadExamHistory();
  let streak = 0;
  if (activeProfile) {
    const dates = await fetchMySnapshotDates(activeProfile);
    streak = computeStreakFromDates(dates);
  }
  const stats = computeAchievementStats(prog, examHistory, streak);
  const earnedCount = (window.ACHIEVEMENTS_DATA || []).filter(a => a.check(stats)).length;
  wrap.innerHTML = `
    <h3>🎖 ${lstr('Erfolge','Достижения','Досягнення')} <span class="ach-count">${earnedCount}/${(window.ACHIEVEMENTS_DATA||[]).length}</span></h3>
    <div class="ach-grid">${achievementsGridHtml(stats)}</div>`;
}

/* ══════════════════════════════════════════════════════════════
   АДМИН-ПАНЕЛЬ
══════════════════════════════════════════════════════════════ */
/* Значение access_until "до продления" — только на время текущей сессии
   в браузере, чтобы можно было отменить случайное продление. */
const _extendUndoMap = {};

function formatCountdown(ms) {
  const totalMinutes = Math.max(0, Math.floor(ms / 60000));
  const days = Math.floor(totalMinutes / 1440);
  const hours = Math.floor((totalMinutes % 1440) / 60);
  if (days > 0) return lstr(`${days} Tage ${hours} Std.`, `${days} дн. ${hours} ч.`, `${days} дн. ${hours} год.`);
  const minutes = totalMinutes % 60;
  return lstr(`${hours} Std. ${minutes} Min.`, `${hours} ч. ${minutes} мин.`, `${hours} год. ${minutes} хв.`);
}
function accessBadgeHtml(u) {
  if (u.unlimited) return `<span class="admin-payment-badge unlimited">♾️ ${lstr('Unbegrenzt','Без ограничений','Без обмежень')}</span>`;
  if (!u.access_until) return `<span class="admin-payment-badge none">${lstr('Ohne Limit','Без ограничения','Без обмеження')}</span>`;
  const ms = new Date(u.access_until).getTime() - Date.now();
  if (ms <= 0) return `<span class="admin-payment-badge overdue">${lstr('Abgelaufen','Истёк','Закінчився')}</span>`;
  const cls = ms <= 3 * 86400000 ? 'soon' : 'ok';
  return `<span class="admin-payment-badge ${cls}">${lstr('Noch','Осталось','Залишилось')} ${formatCountdown(ms)}</span>`;
}
function computeUserStats(prog) {
  const p = prog || {};
  let total = 0, learned = 0;
  const seen = new Set();
  (window.VOCAB_DATA || []).forEach(cat => (cat.words || []).forEach(w => {
    if (seen.has(w.id)) return; seen.add(w.id);
    total++;
    if (p[w.id] && p[w.id].status === 'learned') learned++;
  }));
  return { total, learned, pct: total ? Math.round(learned / total * 100) : 0 };
}

async function renderAdminScreen() {
  show('admin');
  await renderAdminUsersList();
  if (!$('admin-dashboard').classList.contains('hidden')) await renderAdminDashboard();
}

async function renderAdminUsersList() {
  const wrap = $('admin-users-list');
  wrap.innerHTML = `<div class="loading-hint">${lstr('Lädt…','Загрузка…','Завантаження…')}</div>`;
  const users = await adminListProfiles();
  if (!users.length) {
    wrap.innerHTML = `<div class="loading-hint">${lstr('Keine Nutzer','Нет пользователей','Немає користувачів')}</div>`;
    return;
  }
  wrap.innerHTML = users.map(u => `
    <div class="admin-user-card">
      <div class="admin-user-main">
        <div class="admin-user-email">${escapeHtml(u.email)}${u.role==='admin' ? ' <span class="admin-badge-role">admin</span>' : ''}</div>
        <div class="admin-user-meta">${lstr('Registriert','Регистрация','Реєстрація')}: ${new Date(u.created_at).toLocaleDateString('ru-RU')}</div>
        <input type="text" class="admin-note-input" data-uid="${u.id}"
          placeholder="${lstr('Notiz (z.B. bezahlt für Juli)','Заметка (например: оплатил июль)','Нотатка (наприклад: оплатив липень)')}"
          value="${escapeHtml(u.note||'')}">
        <div class="admin-payment-row">
          <label>${lstr('Zugang','Доступ','Доступ')}:</label>
          ${accessBadgeHtml(u)}
          <button class="btn-secondary admin-unlimited-btn ${u.unlimited ? 'on' : ''}" data-uid="${u.id}" data-on="${!!u.unlimited}">
            ${u.unlimited ? lstr('Limit wieder an','Снять «без ограничений»','Зняти «без обмежень»') : '♾️ ' + lstr('Ohne Limit','Без ограничений','Без обмежень')}
          </button>
          <button class="btn-secondary admin-extend-btn" data-uid="${u.id}" ${u.unlimited ? 'disabled' : ''}>
            ${lstr('Verlängern (bis 20.)','Продлить (до 20-го числа)','Продовжити (до 20-го числа)')}
          </button>
          ${_extendUndoMap[u.id] !== undefined ? `
            <button class="btn-secondary admin-undo-extend-btn" data-uid="${u.id}">
              ${lstr('Rückgängig','Отменить продление','Скасувати продовження')}
            </button>` : ''}
        </div>
      </div>
      <div class="admin-user-actions">
        <span class="admin-status-badge ${u.is_active ? 'active' : 'inactive'}">${u.is_active ? lstr('Aktiv','Активен','Активний') : lstr('Inaktiv','Не активен','Не активний')}</span>
        ${u.hide_from_leaderboard ? `<span class="admin-status-badge hidden-lb">🙈 ${lstr('Nicht im Diagramm','Скрыт с графика','Прихований з графіка')}</span>` : ''}
        <button class="btn-secondary admin-hide-btn" data-uid="${u.id}" data-hidden="${!!u.hide_from_leaderboard}">
          ${u.hide_from_leaderboard ? '👁 ' + lstr('Im Diagramm zeigen','Показать на графике','Показати на графіку') : '🙈 ' + lstr('Aus Diagramm ausblenden','Скрыть с графика','Приховати з графіка')}
        </button>
        <button class="btn-secondary admin-toggle-btn" data-uid="${u.id}" data-active="${u.is_active}">
          ${u.is_active ? lstr('Deaktivieren','Деактивировать','Деактивувати') : lstr('Aktivieren','Активировать','Активувати')}
        </button>
        <button class="btn-secondary admin-reset-btn" data-email="${escapeHtml(u.email)}">${lstr('Passwort zurücksetzen','Сбросить пароль','Скинути пароль')}</button>
      </div>
    </div>`).join('');

  wrap.querySelectorAll('.admin-toggle-btn').forEach(btn => btn.addEventListener('click', async () => {
    btn.disabled = true;
    await adminSetActive(btn.dataset.uid, btn.dataset.active !== 'true');
    renderAdminUsersList();
  }));
  wrap.querySelectorAll('.admin-unlimited-btn').forEach(btn => btn.addEventListener('click', async () => {
    btn.disabled = true;
    const { error } = await adminSetUnlimited(btn.dataset.uid, btn.dataset.on !== 'true');
    if (error) { alert(lstr('Fehler: migration_7_admin_flags.sql in Supabase ausführen.','Ошибка: выполните migration_7_admin_flags.sql в Supabase.','Помилка: виконайте migration_7_admin_flags.sql у Supabase.')); btn.disabled = false; return; }
    renderAdminUsersList();
  }));
  wrap.querySelectorAll('.admin-hide-btn').forEach(btn => btn.addEventListener('click', async () => {
    btn.disabled = true;
    const { error } = await adminSetHiddenFromLeaderboard(btn.dataset.uid, btn.dataset.hidden !== 'true');
    if (error) { alert(lstr('Fehler: migration_7_admin_flags.sql in Supabase ausführen.','Ошибка: выполните migration_7_admin_flags.sql в Supabase.','Помилка: виконайте migration_7_admin_flags.sql у Supabase.')); btn.disabled = false; return; }
    renderAdminUsersList();
    if (typeof loadLeaderboard === 'function') loadLeaderboard();
  }));
  wrap.querySelectorAll('.admin-reset-btn').forEach(btn => btn.addEventListener('click', async () => {
    btn.disabled = true;
    await authResetPassword(btn.dataset.email);
    btn.textContent = lstr('Link gesendet ✓','Ссылка отправлена ✓','Посилання надіслано ✓');
  }));
  let noteTimer;
  wrap.querySelectorAll('.admin-note-input').forEach(inp => inp.addEventListener('input', () => {
    clearTimeout(noteTimer);
    const uid = inp.dataset.uid, val = inp.value;
    noteTimer = setTimeout(() => adminSetNote(uid, val), 800);
  }));
  wrap.querySelectorAll('.admin-extend-btn').forEach(btn => btn.addEventListener('click', async () => {
    btn.disabled = true;
    const u = users.find(x => x.id === btn.dataset.uid);
    _extendUndoMap[btn.dataset.uid] = (u && u.access_until) || null;
    await adminExtendAccess(btn.dataset.uid);
    renderAdminUsersList();
  }));
  wrap.querySelectorAll('.admin-undo-extend-btn').forEach(btn => btn.addEventListener('click', async () => {
    btn.disabled = true;
    await adminSetAccessUntil(btn.dataset.uid, _extendUndoMap[btn.dataset.uid] ?? null);
    delete _extendUndoMap[btn.dataset.uid];
    renderAdminUsersList();
  }));
}

/* Разбивает длинное название темы на строки под подписью столбика */
function wrapAxisLabel(text, x, y, maxChars) {
  const words = String(text).split(' ');
  const lines = [];
  let cur = '';
  words.forEach(w => {
    if ((cur + ' ' + w).trim().length > maxChars && cur) { lines.push(cur.trim()); cur = w; }
    else cur = (cur + ' ' + w).trim();
  });
  if (cur) lines.push(cur);
  return lines.slice(0, 2).map((line, i) =>
    `<tspan x="${x}" dy="${i === 0 ? 0 : 12}">${escapeHtml(line)}</tspan>`).join('');
}

/* Полноценная гистограмма (оси, сетка, подписи в процентах) — популярность тем в админке */
function categoryChartSvg(catRows, totalClicks) {
  const W = 640, H = 300, padL = 40, padR = 16, padT = 24, padB = 56;
  const innerW = W - padL - padR, innerH = H - padT - padB;
  const n = catRows.length;
  const pctOf = count => totalClicks ? (count / totalClicks * 100) : 0;
  const maxPct = Math.max(5, ...catRows.map(r => pctOf(r.count)));
  const slot = innerW / n;
  const barW = Math.min(48, slot * 0.55);
  const yOf = pct => padT + innerH - (pct / maxPct) * innerH;

  const gridLines = [0, 0.25, 0.5, 0.75, 1].map(f => {
    const y = padT + innerH * (1 - f);
    return `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" class="lb-grid"/><text x="${padL - 8}" y="${y + 4}" class="lb-axis-label" text-anchor="end">${Math.round(maxPct * f)}%</text>`;
  }).join('');

  const bars = catRows.map((r, i) => {
    const pct = pctOf(r.count);
    const cx = padL + slot * i + slot / 2;
    const y = yOf(pct);
    const h = Math.max((padT + innerH) - y, 2);
    return `
      <rect class="cat-bar-rect" x="${cx - barW / 2}" y="${y}" width="${barW}" height="${h}" rx="6"/>
      <text x="${cx}" y="${y - 10}" text-anchor="middle" class="cat-bar-pct">${pct.toFixed(1)}%</text>
      <text x="${cx}" y="${padT + innerH + 18}" text-anchor="middle" class="lb-axis-label">${wrapAxisLabel(r.name, cx, padT + innerH + 18, 12)}</text>`;
  }).join('');

  return `<svg viewBox="0 0 ${W} ${H}" class="lb-svg cat-svg" preserveAspectRatio="xMidYMid meet">${gridLines}${bars}</svg>`;
}

async function renderAdminDashboard() {
  const wrap = $('admin-dashboard');
  wrap.innerHTML = `<div class="loading-hint">${lstr('Lädt…','Загрузка…','Завантаження…')}</div>`;
  const [users, progressRows, snapshots, catEvents] = await Promise.all([
    adminListProfiles(), adminListAllProgress(), adminListRecentSnapshots(30), adminListCategoryEvents(30)
  ]);
  const progByUser = {};
  progressRows.forEach(r => { progByUser[r.user_id] = (r.data && r.data.prog) || {}; });

  const rows = users
    .map(u => ({ ...u, ...computeUserStats(progByUser[u.id]) }))
    .sort((a, b) => b.pct - a.pct);

  const activeThisMonth = new Set(snapshots.map(s => s.user_id)).size;

  const catCounts = {};
  catEvents.forEach(e => {
    const key = e.level + '|' + e.category;
    catCounts[key] = (catCounts[key] || 0) + 1;
  });
  const catRows = Object.entries(catCounts).map(([key, count]) => {
    const [level, category] = key.split('|');
    const cat = (window.VOCAB_DATA || []).find(c => c.level === level && c.category === category);
    return { name: cat ? (cat.name_ru || cat.name) : category, count };
  }).sort((a, b) => b.count - a.count).slice(0, 8);

  const statsHtml = `
    <div class="admin-stats-row">
      <div class="admin-stat-tile">
        <div class="admin-stat-num">${users.length}</div>
        <div class="admin-stat-label">${lstr('Registrierte Nutzer','Всего аккаунтов','Всього акаунтів')}</div>
      </div>
      <div class="admin-stat-tile">
        <div class="admin-stat-num">${activeThisMonth}</div>
        <div class="admin-stat-label">${lstr('Aktiv (30 Tage)','Активны за 30 дней','Активні за 30 днів')}</div>
      </div>
      <div class="admin-stat-tile">
        <div class="admin-stat-num">${catEvents.length}</div>
        <div class="admin-stat-label">${lstr('Themen geöffnet (30 Tage)','Открытий тем за 30 дней','Відкриттів тем за 30 днів')}</div>
      </div>
    </div>`;

  const chartHtml = catRows.length ? `
    <div class="admin-chart-card">
      <h3 class="admin-chart-title">${lstr('Beliebteste Themen (30 Tage)','Популярные темы за 30 дней','Популярні теми за 30 днів')}</h3>
      ${categoryChartSvg(catRows, catEvents.length)}
    </div>` : `<div class="loading-hint">${lstr('Noch keine Klicks erfasst','Пока нет данных по кликам','Поки немає даних по кліках')}</div>`;

  if (!rows.length) {
    wrap.innerHTML = statsHtml + chartHtml;
    return;
  }
  const rowsHtml = rows.map(r => `
    <div class="dash-row">
      <div class="dash-name">${escapeHtml(r.display_name || r.email)}${r.role==='admin' ? ' <span class="admin-badge-role">admin</span>' : ''}</div>
      <div class="dash-bar-wrap"><div class="dash-bar-fill" style="width:${r.pct}%"></div></div>
      <div class="dash-pct">${r.pct}%</div>
      <div class="dash-words">${r.learned} / ${r.total} ${lstr('Wörter','слов','слів')}</div>
    </div>`).join('');
  wrap.innerHTML = statsHtml + chartHtml + `<h3 class="admin-chart-title" style="margin-top:8px">${lstr('Fortschritt pro Nutzer','Прогресс по ученикам','Прогрес по учнях')}</h3>` + rowsHtml;
}

/* ══════════════════════════════════════════════════════════════
   МАГАЗИН
   S.cart = { 'sh_001': 2, 'sh_003': 1, ... }  (id → кол-во)
══════════════════════════════════════════════════════════════ */
function cartTotal() {
  return Object.entries(S.cart).reduce((sum,[id,qty])=>{
    const i=SHOP_ITEMS.find(x=>x.id===id); return sum+(i?i.price*qty:0);
  },0);
}
function cartCount() {
  return Object.values(S.cart).reduce((s,q)=>s+q, 0);
}

function addToCart(itemId) {
  S.cart[itemId] = (S.cart[itemId] || 0) + 1;
  renderShop();
}
function changeQty(itemId, delta) {
  const q = (S.cart[itemId] || 0) + delta;
  if (q <= 0) delete S.cart[itemId];
  else        S.cart[itemId] = q;
  renderShop();
}

function renderShop() {
  show('shop');
  updateCoinDisplay();
  updateEuroDisplay();

  /* ─ сетка товаров ─ */
  const grid = $('shop-items-grid');
  grid.innerHTML = SHOP_ITEMS.map(item => {
    const name  = lname(item);
    const qty   = S.cart[item.id] || 0;
    const inCart = qty > 0;
    return `
      <div class="shop-item-card ${inCart?'in-cart':''}" data-sid="${item.id}">
        <div class="si-emoji">${item.emoji}</div>
        <div class="si-name">${name}</div>
        <div class="si-price">€ ${item.price}</div>
        ${inCart
          ? `<div class="si-qty-ctrl">
               <button class="si-qty-btn" data-sid="${item.id}" data-d="-1">−</button>
               <span class="si-qty-num">${qty}</span>
               <button class="si-qty-btn" data-sid="${item.id}" data-d="1">+</button>
             </div>`
          : `<button class="si-btn" data-sid="${item.id}">${lstr('In den Warenkorb','В корзину','До кошика')}</button>`
        }
      </div>`;
  }).join('');
  grid.querySelectorAll('.si-btn').forEach(btn =>
    btn.addEventListener('click', e => { e.stopPropagation(); addToCart(btn.dataset.sid); }));
  grid.querySelectorAll('.si-qty-btn').forEach(btn =>
    btn.addEventListener('click', e => { e.stopPropagation(); changeQty(btn.dataset.sid, +btn.dataset.d); }));

  renderCart();
  renderPurchased();
}

function renderCart() {
  const list    = $('cart-items-list');
  const totalEl = $('cart-total-val');
  const buyBtn  = $('cart-buy-btn');
  const badge   = $('cart-count-badge');
  const count   = cartCount();
  if (!count) {
    list.innerHTML = `<div class="cart-empty">${lstr('Leer','Пусто','Порожньо')}</div>`;
    totalEl.textContent = '0';
    buyBtn.disabled = true;
    badge.textContent = '0';
    return;
  }
  let total = 0;
  list.innerHTML = Object.entries(S.cart).map(([id, qty]) => {
    const item = SHOP_ITEMS.find(i=>i.id===id);
    if (!item) return '';
    const line = item.price * qty;
    total += line;
    const name = lname(item);
    return `<div class="cart-item-row">
      <span class="cir-emoji">${item.emoji}</span>
      <span class="cir-name">${name}</span>
      <div class="cir-qty-ctrl">
        <button class="cir-qty-btn" data-sid="${id}" data-d="-1">−</button>
        <span class="cir-qty">${qty}</span>
        <button class="cir-qty-btn" data-sid="${id}" data-d="1">+</button>
      </div>
      <span class="cir-price">€ ${line}</span>
    </div>`;
  }).join('');
  list.querySelectorAll('.cir-qty-btn').forEach(btn =>
    btn.addEventListener('click', () => changeQty(btn.dataset.sid, +btn.dataset.d)));
  totalEl.textContent = total;
  badge.textContent   = count;
  const euros = loadEuros();
  buyBtn.disabled = total > euros;
  buyBtn.title    = total > euros ? (lang==='ru'?`Нужно ещё €${total-euros}`:`Noch €${total-euros} fehlen`) : '';
}

function renderPurchased() {
  const wrap = $('shop-purchased-wrap');
  const purchased = loadShop();
  if (!purchased.length) { wrap.innerHTML=''; return; }

  /* группируем по itemId → суммируем купленное */
  const grouped = {};
  purchased.forEach(e => { grouped[e.id] = (grouped[e.id]||0) + (e.qty||1); });

  const rewardsTitle = lang==='ru' ? '🎁 Мои награды' : '🎁 Meine Belohnungen';
  const histTitle    = lang==='ru' ? '📋 История использования' : '📋 Verwendungsverlauf';
  const pop = S.rewardPop;

  const rewardsHtml = Object.entries(grouped).map(([id, total]) => {
    const item   = SHOP_ITEMS.find(i=>i.id===id);
    if (!item) return '';
    const name   = lang==='ru' ? item.name_ru : item.name_de;
    const avail  = getAvailableQty(id);
    const isOpen = pop && pop.itemId === id;

    const popupHtml = isOpen ? `
      <div class="pur-popup">
        <div class="pp-header">
          <span>${item.emoji} ${name}</span>
          <button class="pp-close pp-cancel">✕</button>
        </div>
        <div class="pp-qty-row">
          <span>${lang==='ru'?'Кол-во:':'Anzahl:'}</span>
          <button class="pp-qty-btn" data-ppd="-1">−</button>
          <span class="pp-qty-num">${pop.useQty}</span>
          <button class="pp-qty-btn" data-ppd="1">+</button>
        </div>
        <button class="btn-primary pp-apply" style="width:100%;padding:7px;font-size:13px">
          ${lstr('Einlösen ✓','Использовать ✓','Використати ✓')}
        </button>
      </div>` : '';

    return `
      <div class="pur-item-wrap">
        <div class="pur-item ${avail===0?'pur-used':''} ${isOpen?'pur-active':''}" data-pid="${id}">
          <span class="pur-emoji">${item.emoji}</span>
          <div class="pur-info">
            <span class="pur-name">${name}</span>
            <span class="pur-avail">${lstr('Verfügbar','Осталось','Залишилось')}: <strong>${avail}</strong> / ${total}</span>
          </div>
          ${avail > 0
            ? `<span class="pur-arrow ${isOpen?'open':''}">▾</span>`
            : `<span class="pur-done-badge">${lstr('Verw.','Исп.','Вик.')}</span>`}
        </div>
        ${popupHtml}
      </div>`;
  }).join('');

  /* история использования */
  const used = loadUsed().slice().reverse();
  const histHtml = used.length ? used.map(entry => {
    const item = SHOP_ITEMS.find(i=>i.id===entry.id);
    if (!item) return '';
    const name = lname(item);
    const {date, time} = fmtDatetime(entry.datetime);
    return `
      <div class="used-card">
        <span class="uc-emoji">${item.emoji}</span>
        <div class="uc-info">
          <div class="uc-name">${name} <span class="uc-qty">× ${entry.qty}</span></div>
          <div class="uc-datetime">📅 ${date} &nbsp;&nbsp; 🕐 ${time}</div>
        </div>
      </div>`;
  }).join('') : `<div class="uc-empty">${lstr('Noch nichts eingelöst','Ещё ничего не использовано','Ще нічого не використано')}</div>`;

  wrap.innerHTML = `
    <h3 class="purchased-title">${rewardsTitle}</h3>
    <div class="purchased-grid">${rewardsHtml}</div>
    <h3 class="purchased-title" style="margin-top:1.8rem">${histTitle}</h3>
    <div class="used-history">${histHtml}</div>`;

  /* клик по карточке — открыть/закрыть попап */
  wrap.querySelectorAll('.pur-item').forEach(card => {
    if (card.classList.contains('pur-used')) return;
    card.addEventListener('click', () => {
      const pid = card.dataset.pid;
      S.rewardPop = (pop && pop.itemId===pid) ? null : { itemId: pid, useQty: 1 };
      renderPurchased();
    });
  });

  /* кнопки −/+ количества */
  wrap.querySelectorAll('.pp-qty-btn').forEach(btn =>
    btn.addEventListener('click', e => {
      e.stopPropagation();
      if (!S.rewardPop) return;
      const avail = getAvailableQty(S.rewardPop.itemId);
      S.rewardPop.useQty = Math.min(avail, Math.max(1, S.rewardPop.useQty + (+btn.dataset.ppd)));
      renderPurchased();
    }));

  /* Использовать */
  const applyBtn = wrap.querySelector('.pp-apply');
  if (applyBtn) applyBtn.addEventListener('click', e => {
    e.stopPropagation();
    useReward(S.rewardPop.itemId, S.rewardPop.useQty);
  });

  /* Закрыть */
  wrap.querySelectorAll('.pp-cancel').forEach(btn =>
    btn.addEventListener('click', e => {
      e.stopPropagation();
      S.rewardPop = null;
      renderPurchased();
    }));
}

function checkoutCart() {
  const total = cartTotal();
  const euros = loadEuros();
  if (total > euros) return;
  saveEuros(euros - total);
  updateEuroDisplay();
  const shop = loadShop();
  const date = new Date().toISOString().slice(0,10);
  Object.entries(S.cart).forEach(([id, qty]) => shop.push({id, qty, date}));
  saveShop(shop);
  S.cart = {};
  updateCoinDisplay();
  renderShop();
}

/* ══════════════════════════════════════════════════════════════
   ГЛОБАЛЬНЫЙ ЭКЗАМЕН
══════════════════════════════════════════════════════════════ */
/* ══════════════════════════════════════════════
   ПЕРЕВОД ПРЕДЛОЖЕНИЙ (RU/UK → DE)
   ══════════════════════════════════════════════ */
const TRP = { count:0, correct:0, current:null, answered:false, moving:false, last:null, pools:null };

// нормализация предложения для сравнения (+убираем пунктуацию)
function normSentence(s) {
  return normAnswer((s||'').replace(/[.,!?;:«»"'()–—]/g,' ')).replace(/\s+/g,' ').trim();
}
function _pickRand(a){ return a[Math.floor(Math.random()*a.length)]; }
// чистим перевод: берём первый вариант до "/", убираем скобки и пометки
function _cleanTr(s){ return (s||'').split('/')[0].replace(/\([^)]*\)/g,'').replace(/[…·]/g,'').trim(); }
function _ukTr(w){ return _cleanTr((window.TRANSLATIONS_UK && window.TRANSLATIONS_UK[w.id]) || w.translation); }

// собираем пулы выученных слов по типам для генератора
function buildTranslatePools() {
  const prog = loadProg();
  const learned = id => prog[id] && prog[id].status === 'learned';
  const THING = new Set(['essen','obst_gemuese','lebensmittel','moebel','tiere','transport_n','kleidung','koerperpflege','koerper','nuetzlich_n','einkaufen','arzt']);
  const VERB  = new Set(['verben','arbeitsverben','vokalwechsel','trennbar']);
  const nouns=[], verbs=[], profs=[];
  (window.VOCAB_FULL||window.VOCAB_DATA||[]).forEach(cat=>{
    (cat.words||[]).forEach(w=>{
      if (!learned(w.id)) return;
      if (cat.category === 'berufe') { if (w.article==='der'||w.article==='die') profs.push(w); }
      else if (THING.has(cat.category) && (w.article==='der'||w.article==='die'||w.article==='das')) nouns.push(w);
      else if (VERB.has(cat.category) && w.article==='-') verbs.push(w);
    });
  });
  return { nouns, verbs, profs };
}

// генерация одного случайного предложения (падежи корректны и в DE, и в RU)
function genSentence(pools) {
  const kinds=[];
  if (pools.nouns.length) kinds.push('noun');
  if (pools.verbs.length) kinds.push('verb');
  if (pools.profs.length) kinds.push('prof');
  if (!kinds.length) return null;
  const kind = _pickRand(kinds);

  if (kind === 'noun') {
    const w = _pickRand(pools.nouns);
    const ru = _cleanTr(w.translation), uk = _ukTr(w);
    const inN = w.article==='die' ? 'eine' : 'ein';
    const inA = w.article==='der' ? 'einen' : (w.article==='die' ? 'eine' : 'ein');
    return _pickRand([
      { ru:`Это ${ru}.`,        uk:`Це ${uk}.`,       de:[`das ist ${inN} ${w.word}`],
        gram:{ t:'noun', kase:'nom', art:w.article, ind:inN, word:w.word, verb:'ist',  subj:'das' } },
      { ru:`У меня есть ${ru}.`, uk:`У мене є ${uk}.`, de:[`ich habe ${inA} ${w.word}`],
        gram:{ t:'noun', kase:'akk', art:w.article, ind:inA, word:w.word, verb:'habe', subj:'ich' } },
    ]);
  }
  if (kind === 'prof') {
    const w = _pickRand(pools.profs);
    const ru = _cleanTr(w.translation), uk = _ukTr(w);
    const f = w.article === 'die';
    return { ru:`${f?'Она':'Он'} ${ru}.`, uk:`${f?'Вона':'Він'} ${uk}.`, de:[`${f?'sie':'er'} ist ${w.word}`],
      gram:{ t:'prof', word:w.word, verb:'ist', subj:(f?'sie':'er') } };
  }
  // verb
  const w = _pickRand(pools.verbs);
  const ru = _cleanTr(w.translation), uk = _ukTr(w);
  return _pickRand([
    { ru:`Я хочу ${ru}.`,   uk:`Я хочу ${uk}.`, de:[`ich möchte ${w.word}`, `ich will ${w.word}`], gram:{ t:'verb', word:w.word, modal:'möchte', subj:'ich' } },
    { ru:`Я умею ${ru}.`,   uk:`Я вмію ${uk}.`, de:[`ich kann ${w.word}`],                          gram:{ t:'verb', word:w.word, modal:'kann',   subj:'ich' } },
    { ru:`Я должен ${ru}.`, uk:`Я мушу ${uk}.`, de:[`ich muss ${w.word}`],                          gram:{ t:'verb', word:w.word, modal:'muss',   subj:'ich' } },
  ]);
}

/* ── Разбор ошибки перевода: сравниваем ответ с правильным и объясняем что не так ── */
const _ARTS = new Set(['ein','eine','einen','einem','einer','der','die','das','dem','den']);
function _stripUml(s){ return (s||'').replace(/ä/g,'a').replace(/ö/g,'o').replace(/ü/g,'u').replace(/ß/g,'ss'); }
function _lev(a,b){
  const m=a.length,n=b.length,d=Array.from({length:m+1},(_,i)=>[i,...Array(n).fill(0)]);
  for(let j=0;j<=n;j++)d[0][j]=j;
  for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)
    d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
  return d[m][n];
}
function _genderName(art){ return art==='der'?'мужской':art==='die'?'женский':'средний'; }

function explainTranslationError(raw, item) {
  const exp = (item.de && item.de[0]) || '';
  const e = normSentence(exp).split(' ').filter(Boolean);
  const u = normSentence(raw).split(' ').filter(Boolean);
  const g = item.gram || {};
  const uSet = new Set(u);
  const notes = [];

  // только умлауты/ß отличаются — по сути верно, остальное не разбираем
  if (u.length && _stripUml(u.join(' ')) === _stripUml(e.join(' ')) && u.join(' ') !== e.join(' ')) {
    return `<div class="tr-explain">🔤 Почти верно — проверь <b>умлауты</b> (ä/ö/ü) или <b>ß</b>.</div>`;
  }

  // позиция главного слова у пользователя (для поиска артикля перед ним)
  const mainw = _stripUml(normSentence(g.word || ''));
  const uStrip = u.map(_stripUml);
  const mainIdx = mainw ? uStrip.findIndex(x => x === mainw || _lev(x, mainw) <= 1) : -1;

  // артикль у существительного (берём слово перед существительным, иначе — явный ein/eine…)
  if (g.t === 'noun') {
    const need = g.ind;
    const INDEF = new Set(['ein','eine','einen','einem','einer']);
    let userArt = null;
    if (mainIdx > 0 && _ARTS.has(u[mainIdx-1])) userArt = u[mainIdx-1];
    else userArt = u.find(x => INDEF.has(x)) || null;
    if (!userArt) {
      notes.push(`❌ <b>Пропущен артикль.</b> Перед существительным нужен <b>${need}</b>.`);
      notes.push(_artWhy(need, g));
    } else if (userArt !== need) {
      notes.push(`❌ <b>Неверный артикль:</b> ты написал «${userArt}», а нужно <b>${need}</b>.`);
      notes.push(_artWhy(need, g));
    }
  }
  // у профессии артикль НЕ нужен
  if (g.t === 'prof') {
    const userArt = u.find(x => _ARTS.has(x));
    if (userArt) notes.push(`❌ С профессией <b>артикль не нужен</b>: «${g.subj} ist <b>${g.word}</b>» — без «${userArt}».`);
  }

  // глагол ist / habe для подлежащего
  if (g.verb === 'habe' && !uSet.has('habe')) {
    if (uSet.has('hat') || uSet.has('haben')) notes.push('❌ Глагол «haben» для <b>ich</b> → <b>habe</b> (не hat/haben).');
    else notes.push('❌ Пропущен глагол <b>habe</b>: «ich <b>habe</b> …».');
  }
  if (g.verb === 'ist' && !uSet.has('ist')) {
    notes.push(`❌ Пропущен глагол <b>ist</b>: «${g.subj} <b>ist</b> …».`);
  }

  // главное слово (существительное / глагол / профессия)
  if (mainw && !uStrip.includes(mainw)) {
    const near = u.find(x => { const d=_lev(_stripUml(x), mainw); return d>0 && d<=2; });
    if (near) notes.push(`✍️ Опечатка в слове: «${near}» → <b>${g.word}</b>.`);
    else      notes.push(`❌ Пропущено слово <b>${g.word}</b>.`);
  }

  // модальный глагол
  if (g.t === 'verb' && g.modal && !uSet.has(g.modal) && !(g.modal==='möchte' && uSet.has('will'))) {
    notes.push(`❌ Не хватает глагола <b>${g.modal}</b>: «ich <b>${g.modal}</b> ${g.word}».`);
  }

  // порядок слов (набор слов совпал, но порядок другой)
  if (!notes.length && u.length && u.slice().sort().join(' ') === e.slice().sort().join(' ')) {
    notes.push('↔️ Слова верные, но <b>порядок слов</b> другой.');
  }

  if (!notes.length) return '';
  return `<div class="tr-explain">${notes.join('<br>')}</div>`;
}

function _artWhy(need, g) {
  const gn = _genderName(g.art);
  if (g.kase === 'akk') {
    return `💡 После «ich habe» — <b>Akkusativ</b>: der→<b>einen</b>, die→eine, das→ein. «${g.word}» — ${gn} род (<b>${g.art}</b>) → <b>${need}</b>.`;
  }
  return `💡 В именительном падеже: der→<b>ein</b>, die→<b>eine</b>, das→<b>ein</b>. «${g.word}» — ${gn} род (<b>${g.art}</b>) → <b>${need}</b>.`;
}

/* ══════════════════════════════════════════════════════════════
   ГЕНЕРАТОР ПРЕДЛОЖЕНИЙ — настройки (тема, уровень, время,
   модальные глаголы, местоимения, режим). Движок — db/sentences.js
══════════════════════════════════════════════════════════════ */
const SENT_CFG_KEY = 'dl_sent_cfg';
const SENT_DEFAULT = { mode: 'translate', topic: 'all', level: 'A1', tenses: ['praes'], modals: 'no', pronouns: true, mix: false };
function loadSentCfg() {
  try { return { ...SENT_DEFAULT, ...JSON.parse(localStorage.getItem(SENT_CFG_KEY) || '{}') }; } catch { return { ...SENT_DEFAULT }; }
}
function saveSentCfg(c) { try { localStorage.setItem(SENT_CFG_KEY, JSON.stringify(c)); } catch {} }

function renderSentCfg() {
  const c = loadSentCfg();
  const chip = (group, val, label, on) => `<button class="sc-chip ${on?'active':''}" data-g="${group}" data-v="${val}">${label}</button>`;
  const topics = (window.SentenceGen ? window.SentenceGen.topics : []);
  const tName = tp => lstr(tp.de, tp.ru, tp.ru);
  $('sent-cfg').innerHTML = `
    <div class="sc-row"><div class="sc-label">${lstr('Modus','Режим','Режим')}</div><div class="sc-chips">
      ${chip('mode','translate','✍️ '+lstr('Übersetzen ins Deutsche','Переводить на немецкий','Перекладати німецькою'), c.mode==='translate')}
      ${chip('mode','read','👀 '+lstr('Lesen mit Übersetzung','Читать с переводом','Читати з перекладом'), c.mode==='read')}
    </div></div>
    <div class="sc-row"><div class="sc-label">${lstr('Thema','Тема','Тема')}</div><div class="sc-chips">
      ${chip('topic','all','🌐 '+lstr('Alle Themen','Все темы','Усі теми'), c.topic==='all')}
      ${topics.map(tp => chip('topic', tp.id, `${tp.emoji} ${tName(tp)}`, c.topic===tp.id)).join('')}
      ${chip('topic','learned','⭐ '+lstr('Meine gelernten Wörter','Мои выученные слова','Мої вивчені слова'), c.topic==='learned')}
    </div></div>
    <div class="sc-row sc-gen-only"><div class="sc-label">${lstr('Niveau','Уровень','Рівень')}</div><div class="sc-chips">
      ${['A1','A2','B1'].map(l => chip('level', l, l, c.level===l)).join('')}
      <span class="sc-note">${lstr('A2: Zeitangabe vorn (Inversion) · B1: Nebensatz mit „dass“','A2: время в начале (инверсия) · B1: придаточное с «dass»','A2: час на початку (інверсія) · B1: підрядне з «dass»')}</span>
    </div></div>
    <div class="sc-row sc-gen-only"><div class="sc-label">${lstr('Zeitform','Время','Час')}</div><div class="sc-chips">
      ${chip('tenses','praes','Präsens · '+lstr('Gegenwart','настоящее','теперішній'), c.tenses.includes('praes'))}
      ${chip('tenses','perf','Perfekt · '+lstr('Vergangenheit (gesprochen)','прошедшее (разговорное)','минулий (розмовний)'), c.tenses.includes('perf'))}
      ${chip('tenses','praet','Präteritum · '+lstr('Vergangenheit (geschrieben)','прошедшее (книжное)','минулий (книжний)'), c.tenses.includes('praet'))}
      <span class="sc-note">${lstr('mehrere wählbar','можно выбрать несколько','можна обрати кілька')}</span>
    </div><div class="sc-chips">
      ${chip('mix','1','🔀 '+lstr('Zwei Zeiten in einem Satz: „Gestern habe ich …, aber heute …“','Два времени в одном предложении: «Вчера я …, а сегодня …»','Два часи в одному реченні: «Вчора я …, а сьогодні …»'), c.mix)}
    </div></div>
    <div class="sc-row sc-gen-only"><div class="sc-label">${lstr('Modalverben','Модальные глаголы','Модальні дієслова')}</div><div class="sc-chips">
      ${chip('modals','no',lstr('Nein','Нет','Ні'), c.modals==='no')}
      ${chip('modals','some',lstr('Manchmal','Иногда','Іноді'), c.modals==='some')}
      ${chip('modals','always',lstr('Immer','Всегда','Завжди'), c.modals==='always')}
      <span class="sc-note">können, müssen, wollen, dürfen, sollen, möchten</span>
    </div></div>
    <div class="sc-row sc-gen-only"><div class="sc-label">${lstr('Subjekt','Подлежащее','Підмет')}</div><div class="sc-chips">
      ${chip('pronouns','1',lstr('Pronomen (ich, du, er, wir…)','Местоимения (ich, du, er, wir…)','Займенники (ich, du, er, wir…)'), c.pronouns)}
      ${chip('pronouns','0',lstr('Substantive (der Mann, die Kinder…)','Существительные (der Mann, die Kinder…)','Іменники (der Mann, die Kinder…)'), !c.pronouns)}
    </div></div>`;
  $('sent-cfg').classList.toggle('learned-mode', c.topic === 'learned');
  $('sent-cfg').querySelectorAll('.sc-chip').forEach(b => b.addEventListener('click', () => {
    const cfg = loadSentCfg(), g = b.dataset.g, v = b.dataset.v;
    if (g === 'tenses') {
      const set = new Set(cfg.tenses);
      set.has(v) ? set.delete(v) : set.add(v);
      if (!set.size) set.add(v);                 // хотя бы одно время
      cfg.tenses = ['praes','perf','praet'].filter(x => set.has(x));
    } else if (g === 'pronouns') cfg.pronouns = v === '1';
    else if (g === 'mix') {
      cfg.mix = !cfg.mix;
      // для смешанных предложений нужны Präsens и хотя бы одно прошедшее
      if (cfg.mix) { const set = new Set(cfg.tenses); set.add('praes'); if (!set.has('perf') && !set.has('praet')) set.add('perf'); cfg.tenses = ['praes','perf','praet'].filter(x => set.has(x)); }
    }
    else cfg[g] = v;
    saveSentCfg(cfg);
    renderTranslateScreen();
  }));
}

// следующий случайный элемент — без повтора подряд
function nextTranslateItem() {
  const cfg = TRP.cfg || loadSentCfg();
  const make = () => cfg.topic === 'learned'
    ? genSentence(TRP.pools)
    : window.SentenceGen.generate({ topic: cfg.topic, level: cfg.level, tenses: cfg.tenses,
        modals: cfg.modals === 'always' ? 'always' : cfg.modals === 'some', pronouns: cfg.pronouns,
        mix: !!cfg.mix && cfg.tenses.some(x => x !== 'praes') });
  let item = null, tries = 0;
  do { item = make(); tries++; } while (item && item.ru === TRP.last && tries < 12);
  if (item) TRP.last = item.ru;
  return item;
}

function translateHasContent() {
  const pools = buildTranslatePools();
  return pools.nouns.length || pools.verbs.length || pools.profs.length;
}

function renderTranslateScreen() {
  show('translate');
  $('translate-run').classList.add('hidden');
  $('translate-result').classList.add('hidden');
  $('translate-intro').classList.remove('hidden');
  renderSentCfg();

  const cfg = loadSentCfg();
  const startBtn = $('translate-start');
  const availBox = $('translate-avail');
  const needLearned = cfg.topic === 'learned';
  if (needLearned && !translateHasContent()) {
    startBtn.disabled = true;
    startBtn.textContent = t('translate_none');
    availBox.textContent = '';
  } else {
    startBtn.disabled = false;
    startBtn.textContent = cfg.mode === 'read' ? lstr('Lesen starten','Начать чтение','Почати читання') : t('translate_start');
    availBox.textContent = needLearned
      ? lstr('Zufällige Sätze aus deinen gelernten Wörtern ♾️','Случайные предложения из выученных слов ♾️','Випадкові речення з вивчених слів ♾️')
      : lstr('Unendlich viele Sätze — stell unten ein, was du üben willst ♾️','Бесконечно новые предложения — настрой ниже, что тренировать ♾️','Нескінченно нові речення — налаштуй нижче, що тренувати ♾️');
  }
}

function startTranslate() {
  TRP.cfg = loadSentCfg();
  if (TRP.cfg.topic === 'learned') {
    TRP.pools = buildTranslatePools();
    if (!(TRP.pools.nouns.length || TRP.pools.verbs.length || TRP.pools.profs.length)) return;
  }
  TRP.count = 0; TRP.correct = 0; TRP.last = null; TRP.answered = false; TRP.moving = false;
  $('translate-intro').classList.add('hidden');
  $('translate-result').classList.add('hidden');
  $('translate-run').classList.remove('hidden');
  const read = TRP.cfg.mode === 'read';
  $('translate-input-wrap').classList.toggle('hidden', read);
  $('translate-umlauts').classList.toggle('hidden', read);
  $('translate-score').classList.toggle('hidden', read);
  $('translate-skip').textContent = read ? lstr('Weiter →','Дальше →','Далі →') : t('translate_skip');
  drawTranslateCard();
}

const TENSE_LABEL = { praes: 'Präsens', perf: 'Perfekt', praet: 'Präteritum' };
function drawTranslateCard() {
  const item = nextTranslateItem();
  if (!item) { finishTranslate(); return; }
  TRP.current = item; TRP.answered = false; TRP.moving = false;
  const read = TRP.cfg && TRP.cfg.mode === 'read';
  const m = item.meta;
  $('translate-meta').innerHTML = m ? [m.mixLabel || TENSE_LABEL[m.tense], m.modal, m.level].filter(Boolean).map(x => `<span>${x}</span>`).join('') : '';
  $('translate-counter').textContent  = `№ ${TRP.count+1}`;
  $('translate-score').textContent    = `✓ ${TRP.correct}`;
  $('translate-input').value = '';
  $('translate-progress-fill').style.width = ((TRP.count % 20) / 20 * 100) + '%';
  if (read) {
    // режим чтения: немецкое предложение крупно, перевод и разбор под ним
    $('translate-ru').innerHTML = `${escapeHtml(item.de[0])} <button class="ce-speak" id="tr-speak" title="🔊">🔊</button>`;
    $('tr-speak').addEventListener('click', () => speakWord(item.de[0]));
    $('translate-feedback').innerHTML = `<div class="tr-read-ru">${escapeHtml((lang==='uk' && item.uk) ? item.uk : item.ru)}</div>`
      + (item.hint ? `<div class="tr-explain">💡 ${item.hint}</div>` : '');
    $('translate-feedback').className = 'exam-feedback';
    TRP.answered = true;
    return;
  }
  $('translate-ru').textContent = (lang==='uk' && item.uk) ? item.uk : item.ru;
  $('translate-feedback').textContent = '';
  $('translate-feedback').className    = 'exam-feedback';
  setTimeout(()=>{ try{$('translate-input').focus();}catch(e){} }, 80);
}

function handleTranslateSubmit() {
  if (TRP.moving) return;
  if (TRP.answered) { TRP.count++; drawTranslateCard(); return; }   // Enter после ответа = дальше
  const item = TRP.current;
  if (!item) return;
  const raw = $('translate-input').value.trim();
  if (!raw) return;
  const input = normSentence(raw);
  const accepted = (item.de||[]).map(normSentence);
  const fb = $('translate-feedback');
  const hint = item.hint ? `<div class="tr-explain">💡 ${item.hint}</div>` : '';
  if (accepted.includes(input)) {
    TRP.correct++;
    fb.innerHTML = `✓ ${lstr('Richtig','Верно','Вірно')}!` + (item.de.length > 1 ? `<div class="tr-alt">${lstr('Auch richtig','Тоже верно','Теж правильно')}: ${escapeHtml(item.de.find(d => normSentence(d) !== input) || '')}</div>` : '') + hint;
    fb.className = 'exam-feedback ok';
    $('translate-score').textContent = `✓ ${TRP.correct}`;
    TRP.answered = true;   // даём прочитать разбор; Enter/кнопка — дальше
  } else {
    fb.innerHTML = `<span class="tt-your-ans">${escapeHtml(raw)}</span><br>→ <strong class="tt-right-ans">${escapeHtml(item.de[0])}</strong>`
      + (item.de.length > 1 ? `<div class="tr-alt">${lstr('oder','или','або')}: ${escapeHtml(item.de[1])}</div>` : '')
      + explainTranslationError(raw, item) + hint;
    fb.className = 'exam-feedback bad';
    TRP.answered = true;   // следующий Enter/кнопка — дальше
  }
}

function revealTranslate() {
  if (TRP.moving) return;
  const item = TRP.current;
  if (!item) return;
  if (!TRP.answered) {
    $('translate-feedback').innerHTML = `→ <strong class="tt-right-ans">${escapeHtml(item.de[0])}</strong>`
      + (item.hint ? `<div class="tr-explain">💡 ${item.hint}</div>` : '');
    $('translate-feedback').className = 'exam-feedback bad';
    TRP.answered = true;
  } else {
    TRP.count++; drawTranslateCard();
  }
}

function finishTranslate() {
  $('translate-run').classList.add('hidden');
  $('translate-result').classList.remove('hidden');
  $('translate-result-title').textContent = lstr('Fertig!','Готово!','Готово!');
  const pct = TRP.count ? Math.round(TRP.correct / TRP.count * 100) : 0;
  $('translate-result-stats').innerHTML = `
    <div class="exam-rs-big">${TRP.correct} / ${TRP.count}</div>
    <div class="exam-rs-pct">${pct}%</div>`;
}

/* ══════════════════════════════════════════════════════════════
   МИНИ-ИГРА «СОБЕРИ ГЛАГОЛ» — trennbare Verben
   Перетащи приставку к основе (или тап по приставке → тап по строке).
   Глаголы собираются из всего словаря автоматически.
══════════════════════════════════════════════════════════════ */
const SEP_PREFIXES = ['zurück','zusammen','voraus','vorbei','vorher','weiter','kennen','fern','fest','statt','teil',
  'nach','frei','fort','hin','her','los','mit','weg','vor','auf','aus','bei','ein','ab','an','um','zu'];
const SEP_SKIP = new Set(['vorgestern','antworten','losgeworden','aufgegessen']);
const SEP_TR = {
  mitnehmen:   { ru: 'брать с собой',                    uk: 'брати з собою' },
  aufpassen:   { ru: 'быть внимательным, присматривать', uk: 'бути уважним, наглядати' },
  einnehmen:   { ru: 'принимать (лекарство)',            uk: 'приймати (ліки)' },
  aufheben:    { ru: 'поднимать; сохранять',             uk: 'піднімати; зберігати' },
  vorbeigehen: { ru: 'проходить мимо; заходить',         uk: 'проходити повз; заходити' },
  zugucken:    { ru: 'наблюдать, смотреть',              uk: 'спостерігати, дивитися' },
};
const PZ_DISTRACT = ['ab','an','auf','aus','ein','mit','vor','zu','um','weg','nach','zurück','fern','los'];
const PZ_SIZE = 5;
const PZ = { level: null, round: [], chips: [], sel: null, rounds: 0, firstTry: 0, total: 0, recent: [] };

let _sepCache = null;
function sepVerbs() {
  if (_sepCache) return _sepCache;
  const pre = SEP_PREFIXES.slice().sort((a, b) => b.length - a.length);
  const seen = new Map();
  for (const c of (window.VOCAB_DATA || [])) {
    if (c.mode === 'conjugation' && c.category !== 'trennbar') continue;
    for (const w of c.words) {
      const inf = w.word.replace(/^sich /, '');
      if (!/^[a-zäöü]+$/.test(inf) || !/(en|ern|eln)$/.test(inf) || SEP_SKIP.has(inf)) continue;
      const p = pre.find(x => inf.startsWith(x) && inf.length - x.length >= 4);
      if (!p) continue;
      const ex = (window.EXAMPLES && window.EXAMPLES[w.id])
        || (w.conj ? [`Ich ${w.conj.ich.replace(/ (\S+)$/, ' … $1')}.`, ''] : null);
      const prev = seen.get(inf);
      if (prev && prev.ex) continue;
      seen.set(inf, { id: w.id, inf, sich: /^sich /.test(w.word), prefix: p, stem: inf.slice(p.length), level: c.level, w, ex });
    }
  }
  return (_sepCache = [...seen.values()]);
}
function sepTr(v) {
  const o = SEP_TR[v.inf];
  if (o) return lang === 'uk' ? o.uk : o.ru;
  return (lang === 'uk' && window.TRANSLATIONS_UK && window.TRANSLATIONS_UK[v.id]) || v.w.translation;
}
// пример: подсвечиваем оторванную приставку (последнее вхождение) или весь глагол
function sepExampleHTML(v) {
  if (!v.ex) return '';
  const s = v.ex[0];
  const re = new RegExp(`(?<![\\p{L}])(${v.prefix}|${v.inf})(?![\\p{L}])`, 'giu');
  const ms = [...s.matchAll(re)];
  let html = escapeHtml(s);
  if (ms.length) {
    const m = ms[ms.length - 1];
    html = escapeHtml(s.slice(0, m.index)) + `<b>${escapeHtml(m[0])}</b>` + escapeHtml(s.slice(m.index + m[0].length));
  }
  return `<div class="pz-ex-de">${html}</div>` + (v.ex[1] ? `<div class="pz-ex-tr">${escapeHtml(v.ex[1])}</div>` : '');
}

function pzPool() {
  const all = sepVerbs();
  return PZ.level === 'all' ? all : all.filter(v => v.level === PZ.level);
}
function pzNewRound() {
  const pool = pzPool();
  let fresh = shuffle(pool.filter(v => !PZ.recent.includes(v.inf)));
  if (fresh.length < PZ_SIZE) fresh = shuffle(pool.slice());
  const round = [];
  for (const v of fresh) {
    if (round.length >= PZ_SIZE) break;
    if (round.filter(r => r.v.prefix === v.prefix).length >= 2) continue;   // не больше двух одинаковых приставок
    round.push({ v, done: false, err: 0 });
  }
  PZ.round = round;
  PZ.recent = [...round.map(r => r.v.inf), ...PZ.recent].slice(0, Math.max(0, pool.length - PZ_SIZE));
  const need = round.map(r => r.v.prefix);
  const distract = shuffle(PZ_DISTRACT.filter(p => !need.includes(p))).slice(0, 2);
  PZ.chips = shuffle([...need, ...distract]).map(p => ({ p, used: false }));
  PZ.sel = null;
  PZ.rounds++;
  pzDraw();
}

function renderPuzzleScreen() {
  show('puzzle');
  if (!PZ.level) {
    let saved = null; try { saved = localStorage.getItem('dl_pz_level'); } catch {}
    PZ.level = saved || (['A1', 'A2'].includes(S.level) ? S.level : 'all');
  }
  if (!PZ.round.length) pzNewRound(); else pzDraw();
}

function pzDraw() {
  $('puzzle-title').textContent = lstr('Verb zusammenbauen', 'Собери глагол', 'Збери дієслово');
  $('pz-desc').innerHTML = lstr(
    'Zieh die Vorsilbe zum passenden Verb (oder tippe erst die Vorsilbe, dann das Verb). Im Satz wandert sie ans Ende: Ich stehe um 7 Uhr <b>auf</b>.',
    'Перетащи приставку к нужному глаголу (или нажми на приставку, потом на глагол). В предложении она отрывается и уходит в конец: Ich stehe um 7 Uhr <b>auf</b>.',
    'Перетягни префікс до потрібного дієслова (або натисни на префікс, потім на дієслово). У реченні він відривається і йде в кінець: Ich stehe um 7 Uhr <b>auf</b>.');
  const lv = [['A1', 'A1'], ['A2', 'A2'], ['all', lstr('Alle', 'Все', 'Усі')]];
  $('pz-levels').innerHTML = lv.map(([k, l]) =>
    `<button class="sc-chip ${PZ.level === k ? 'active' : ''}" data-l="${k}">${l}</button>`).join('')
    + `<span class="sc-note">${pzPool().length} ${lstr('Verben', 'глаголов', 'дієслів')}</span>`;
  $('pz-levels').querySelectorAll('[data-l]').forEach(b => b.addEventListener('click', () => {
    if (PZ.level === b.dataset.l) return;
    PZ.level = b.dataset.l; PZ.recent = [];
    try { localStorage.setItem('dl_pz_level', PZ.level); } catch {}
    pzNewRound();
  }));
  $('pz-stats').innerHTML = `<span>${lstr('Runde', 'Раунд', 'Раунд')} ${PZ.rounds}</span>`
    + `<span>✓ ${lstr('beim ersten Versuch', 'с первой попытки', 'з першої спроби')}: ${PZ.firstTry} / ${PZ.total}</span>`;

  $('pz-tray').innerHTML = PZ.chips.map((c, i) =>
    `<button class="pz-chip ${c.used ? 'used' : ''} ${PZ.sel === i ? 'sel' : ''}" data-c="${i}">${c.p}-</button>`).join('');
  $('pz-rows').innerHTML = PZ.round.map((r, i) => {
    const v = r.v;
    const word = r.done
      ? `<span class="pz-glued">${v.sich ? 'sich ' : ''}<b>${v.prefix}</b>${v.stem}</span><button class="ce-speak pz-say" data-i="${i}">🔊</button>`
      : `${v.sich ? '<span class="pz-sich">sich</span>' : ''}<span class="pz-slot">${r.err >= 2 ? v.prefix[0] + '…' : '?'}</span><span class="pz-stem">${v.stem}</span>`;
    return `<div class="pz-row ${r.done ? 'done' : ''}" data-i="${i}">
      <div class="pz-tr">${escapeHtml(sepTr(v))}</div>
      <div class="pz-word">${word}</div>
      ${r.done ? `<div class="pz-ex">${sepExampleHTML(v)}</div>` : ''}
    </div>`;
  }).join('');

  const allDone = PZ.round.every(r => r.done);
  const done = $('pz-done');
  done.classList.toggle('hidden', !allDone);
  if (allDone) {
    const ok = PZ.round.filter(r => !r.err).length;
    done.innerHTML = `<div class="pz-done-h">${ok === PZ.round.length ? '🎉 ' + lstr('Perfekt!', 'Идеально!', 'Ідеально!') : '👍 ' + lstr('Runde geschafft', 'Раунд пройден', 'Раунд пройдено')}</div>
      <div>${lstr('Beim ersten Versuch', 'С первой попытки', 'З першої спроби')}: ${ok} / ${PZ.round.length}</div>
      <button class="btn-primary" id="pz-next">${lstr('Nächste Runde', 'Следующий раунд', 'Наступний раунд')} →</button>`;
    $('pz-next').addEventListener('click', pzNewRound);
  }

  $('pz-tray').querySelectorAll('.pz-chip').forEach(pzAttachChip);
  $('pz-rows').querySelectorAll('.pz-row').forEach(row => row.addEventListener('click', e => {
    if (e.target.closest('.pz-say')) return;
    if (PZ.sel != null && !row.classList.contains('done')) pzTry(PZ.sel, +row.dataset.i);
  }));
  $('pz-rows').querySelectorAll('.pz-say').forEach(b => b.addEventListener('click', () => speakWord(PZ.round[+b.dataset.i].v.inf)));
}

function pzAttachChip(chip) {
  const ci = +chip.dataset.c;
  chip.addEventListener('pointerdown', e => {
    if (PZ.chips[ci].used || e.button > 0) return;
    e.preventDefault();
    const sx = e.clientX, sy = e.clientY;
    let ghost = null, lastY = sy, raf = 0;
    // автопрокрутка, когда тащишь к краю экрана
    const edgeScroll = () => {
      if (!ghost) { raf = 0; return; }
      const top = 120, bottom = window.innerHeight - 60;
      if (lastY < top) window.scrollBy(0, -Math.ceil((top - lastY) / 6));
      else if (lastY > bottom) window.scrollBy(0, Math.ceil((lastY - bottom) / 4));
      raf = requestAnimationFrame(edgeScroll);
    };
    const clearOver = () => document.querySelectorAll('.pz-row.over').forEach(r => r.classList.remove('over'));
    const rowAt = (x, y) => { const el = document.elementFromPoint(x, y); return el && el.closest('.pz-row:not(.done)'); };
    const move = ev => {
      if (!ghost && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 6) {
        ghost = chip.cloneNode(true);
        ghost.className = 'pz-chip pz-ghost';
        document.body.appendChild(ghost);
        chip.classList.add('dragging');
      }
      if (!ghost) return;
      lastY = ev.clientY;
      if (!raf) raf = requestAnimationFrame(edgeScroll);
      ghost.style.left = ev.clientX + 'px'; ghost.style.top = ev.clientY + 'px';
      clearOver();
      const row = rowAt(ev.clientX, ev.clientY);
      if (row) row.classList.add('over');
    };
    const up = ev => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      clearOver();
      chip.classList.remove('dragging');
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      if (ghost) {
        ghost.remove(); ghost = null;
        const row = ev.type === 'pointerup' && rowAt(ev.clientX, ev.clientY);
        if (row) pzTry(ci, +row.dataset.i);
      } else {
        PZ.sel = PZ.sel === ci ? null : ci;     // тап — выбрать приставку
        $('pz-tray').querySelectorAll('.pz-chip').forEach(c => c.classList.toggle('sel', +c.dataset.c === PZ.sel));
      }
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
  });
}

function pzTry(ci, ri) {
  const chip = PZ.chips[ci], r = PZ.round[ri];
  if (!chip || chip.used || !r || r.done) return;
  if (chip.p === r.v.prefix) {
    chip.used = true; r.done = true; PZ.sel = null;
    PZ.total++; if (!r.err) PZ.firstTry++;
    speakWord(r.v.inf);
    if (PZ.round.every(x => x.done) && PZ.round.every(x => !x.err)) addCoins(3, $('pz-rows'));
    pzDraw();
    const row = $('pz-rows').querySelector(`.pz-row[data-i="${ri}"]`);
    if (row) row.classList.add('snap');
    if (PZ.round.every(x => x.done)) setTimeout(() => $('pz-done').scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 150);
  } else {
    r.err++;
    PZ.sel = null;
    pzDraw();
    const row = $('pz-rows').querySelector(`.pz-row[data-i="${ri}"]`);
    if (row) row.classList.add('shake');
  }
}

const EX = { cards:[], idx:0, correct:0, total:0 };

function loadExamHistory()    { try { return JSON.parse(localStorage.getItem(P().examKey)||'[]'); } catch { return []; } }
function saveExamHistory(arr) { localStorage.setItem(P().examKey, JSON.stringify(arr)); queueCloudSync(); }

/* все выученные слова (status 'learned') по всем категориям */
function getLearnedWords() {
  const p = loadProg();
  const words = [], seen = new Set();
  (window.VOCAB_DATA||[]).forEach(cat => (cat.words||[]).forEach(w => {
    if (seen.has(w.id)) return; seen.add(w.id);
    if (p[w.id] && p[w.id].status === 'learned') words.push(w);
  }));
  return words;
}

const EXAM_MODULE_SIZE = 100;

/* делит выученные слова на модули по 100 (последний может быть меньше) */
function getExamModules() {
  const learned = getLearnedWords();
  const mods = [];
  for (let i=0; i<learned.length; i+=EXAM_MODULE_SIZE) mods.push(learned.slice(i, i+EXAM_MODULE_SIZE));
  return mods;
}

function renderExamScreen() {
  show('exam');
  $('exam-run').classList.add('hidden');
  $('exam-result').classList.add('hidden');
  $('exam-intro').classList.remove('hidden');

  const learned  = getLearnedWords();
  const startBtn = $('exam-start');
  const modsWrap = $('exam-modules');
  if (modsWrap) modsWrap.innerHTML = '';

  if (!learned.length) {
    startBtn.classList.remove('hidden');
    startBtn.disabled = true;
    startBtn.textContent = t('exam_none');
  } else if (learned.length <= EXAM_MODULE_SIZE) {
    // мало слов — одна кнопка, как раньше
    startBtn.classList.remove('hidden');
    startBtn.disabled = false;
    startBtn.textContent = `${t('exam_start')} (${learned.length})`;
  } else {
    // много слов — показываем модули по 100
    startBtn.classList.add('hidden');
    const mods = getExamModules();
    modsWrap.innerHTML =
      `<p class="exam-modules-hint">${lstr(
        'Wähle ein Modul – max. 100 Wörter pro Prüfung:',
        'Выбери модуль — максимум 100 слов за раз:',
        'Обери модуль — максимум 100 слів за раз:')}</p>` +
      mods.map((m,i)=>{
        const from = i*EXAM_MODULE_SIZE+1, to = i*EXAM_MODULE_SIZE+m.length;
        return `<button class="exam-module-btn" data-mod="${i}">
          <span class="exam-mod-num">${lstr('Modul','Модуль','Модуль')} ${i+1}</span>
          <span class="exam-mod-range">${lstr('Wörter','слова','слова')} ${from}–${to} · ${m.length} ${lstr('W.','сл.','сл.')}</span>
        </button>`;
      }).join('') +
      `<button class="exam-module-btn exam-module-all" data-mod="all">
        <span class="exam-mod-num">🎲 ${lstr('Alle gemischt','Все вперемешку','Всі впереміш')}</span>
        <span class="exam-mod-range">${lstr('100 zufällige aus','100 случайных из','100 випадкових з')} ${learned.length}</span>
      </button>`;
    modsWrap.querySelectorAll('.exam-module-btn').forEach(b=>{
      b.addEventListener('click', ()=>{
        if (b.dataset.mod==='all') startExam(shuffle(learned.slice()).slice(0, EXAM_MODULE_SIZE));
        else startExam(getExamModules()[+b.dataset.mod]);
      });
    });
  }
  $('exam-chart').innerHTML = buildExamChart(loadExamHistory());
}

function startExam(pool) {
  const words = (pool && pool.length) ? pool : getLearnedWords();
  if (!words.length) return;
  EX.cards = shuffle(words.slice());
  EX.idx = 0; EX.correct = 0; EX.total = words.length;
  $('exam-intro').classList.add('hidden');
  $('exam-result').classList.add('hidden');
  $('exam-run').classList.remove('hidden');
  drawExamCard();
}

function drawExamCard() {
  if (EX.idx >= EX.cards.length) { finishExam(); return; }
  const card = EX.cards[EX.idx];
  setCardVisual($('exam-emoji'), card, '📝');
  $('exam-ru').textContent    = cardTr(card);
  $('exam-counter').textContent = `${EX.idx+1} / ${EX.cards.length}`;
  $('exam-score').textContent   = `✓ ${EX.correct}`;
  $('exam-feedback').textContent = '';
  $('exam-feedback').className   = 'exam-feedback';
  $('exam-input').value = '';
  const noArt = !card.article || card.article === '-';
  $('exam-input').placeholder = noArt ? 'Wort...' : 'der / die / das + Wort';
  $('exam-progress-fill').style.width = (EX.idx / EX.cards.length * 100) + '%';
  setTimeout(()=>{ try{$('exam-input').focus();}catch(e){} }, 80);
}

function handleExamSubmit() {
  const card = EX.cards[EX.idx];
  if (!card) return;
  const raw      = $('exam-input').value.trim();
  const noArt    = !card.article || card.article === '-';
  if (!normAnswer(raw)) return;
  const res = checkWordAnswer(raw, card);

  const fb = $('exam-feedback');
  if (res === 'ok') {
    EX.correct++;
    fb.textContent = '✓'; fb.className = 'exam-feedback ok';
  } else {
    const ans = noArt ? card.word : `${card.article} ${card.word}`;
    fb.innerHTML = `<span class="tt-your-ans">${escapeHtml(raw)||'—'}</span> → <strong class="tt-right-ans">${ans}</strong>`
      + (res === 'case' ? `<div class="tt-case-hint">🔠 ${CASE_HINT()}</div>` : '');
    fb.className = 'exam-feedback bad';
  }
  $('exam-score').textContent = `✓ ${EX.correct}`;
  const delay = res === 'ok' ? 500 : res === 'case' ? 2200 : 1400;
  setTimeout(()=>{ EX.idx++; drawExamCard(); }, delay);
}

function finishExam() {
  // сохраняем попытку
  const hist = loadExamHistory();
  hist.push({ t: Date.now(), total: EX.total, correct: EX.correct });
  saveExamHistory(hist);

  $('exam-run').classList.add('hidden');
  $('exam-result').classList.remove('hidden');
  $('exam-result-title').textContent = t('exam_done');
  const pct = EX.total ? Math.round(EX.correct / EX.total * 100) : 0;
  $('exam-result-stats').innerHTML = `
    <div class="exam-rs-big">${EX.correct} / ${EX.total}</div>
    <div class="exam-rs-pct">${pct}%</div>`;
}

/* SVG-график: серая линия — всего выученных слов, зелёная — правильных за попытку */
function buildExamChart(hist) {
  const title = `<h3 class="exam-chart-title">${t('exam_chart_title')}</h3>`;
  if (!hist.length) return title + `<div class="exam-chart-empty">—</div>`;

  const W = 340, H = 180, pad = 30, padB = 40;
  const n = hist.length;
  const maxY = Math.max(...hist.map(a => a.total), 1);
  const xOf = i => pad + (n === 1 ? (W-2*pad)/2 : (W - 2*pad) * i / (n - 1));
  const yOf = v => H - padB - (H - pad - padB) * (v / maxY);
  const fmtD = ts => { const d = new Date(ts); return `${String(d.getDate()).padStart(2,'0')}.${String(d.getMonth()+1).padStart(2,'0')}`; };

  const C_MUTED = '#7a7d9a', C_OK = '#4ecb71', C_BORDER = '#2a2f4a', C_DIM = '#6a6d8a';

  const lineOf = (key, color) => {
    // одна попытка — рисуем горизонтальную линию через весь график
    if (n === 1) {
      const y = yOf(hist[0][key]).toFixed(1);
      return `<line x1="${pad}" y1="${y}" x2="${W-pad}" y2="${y}" stroke="${color}" stroke-width="2.5"/>
              <circle cx="${xOf(0).toFixed(1)}" cy="${y}" r="3.5" fill="${color}"/>`;
    }
    const pts  = hist.map((a,i) => `${xOf(i).toFixed(1)},${yOf(a[key]).toFixed(1)}`).join(' ');
    const dots = hist.map((a,i) => `<circle cx="${xOf(i).toFixed(1)}" cy="${yOf(a[key]).toFixed(1)}" r="3" fill="${color}"/>`).join('');
    return `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/>${dots}`;
  };

  // оси
  const axis = `<line x1="${pad}" y1="${H-padB}" x2="${W-pad}" y2="${H-padB}" stroke="${C_BORDER}" stroke-width="1"/>
                <line x1="${pad}" y1="${pad}" x2="${pad}" y2="${H-padB}" stroke="${C_BORDER}" stroke-width="1"/>
                <text x="${pad-6}" y="${yOf(maxY)+4}" fill="${C_DIM}" font-size="9" text-anchor="end">${maxY}</text>
                <text x="${pad-6}" y="${H-padB+3}" fill="${C_DIM}" font-size="9" text-anchor="end">0</text>`;

  // подписи дат под точками (если попыток много — прореживаем)
  const step = n > 6 ? Math.ceil(n / 6) : 1;
  const dateLabels = hist.map((a,i) => {
    if (i % step !== 0 && i !== n-1) return '';
    return `<text x="${xOf(i).toFixed(1)}" y="${H-padB+15}" fill="${C_DIM}" font-size="8.5" text-anchor="middle">${fmtD(a.t)}</text>`;
  }).join('');

  // значение «правильных» над каждой точкой
  const valLabels = hist.map((a,i) => {
    if (n>1 && i % step !== 0 && i !== n-1) return '';
    return `<text x="${xOf(i).toFixed(1)}" y="${(yOf(a.correct)-7).toFixed(1)}" fill="${C_OK}" font-size="9" font-weight="700" text-anchor="middle">${a.correct}</text>`;
  }).join('');

  const legend = `
    <div class="exam-legend">
      <span><i style="background:${C_MUTED}"></i> ${t('exam_total')}</span>
      <span><i style="background:${C_OK}"></i> ${t('exam_correct')}</span>
    </div>`;

  return title + `<svg viewBox="0 0 ${W} ${H}" class="exam-svg">${axis}${lineOf('total',C_MUTED)}${lineOf('correct',C_OK)}${dateLabels}${valLabels}</svg>` + legend;
}

/* ══════════════════════════════════════════════════════════════
   ПИТОМЕЦ
══════════════════════════════════════════════════════════════ */
function renderPetScreen() {
  show('pet');
  const area = $('pet-area');
  if (!area) return;
  const pet = loadPet();
  if (pet.hatched) {
    showPetCharacter(area, false);
  } else {
    showEgg(area, pet.clicks);
  }
}

function showEgg(area, clicks) {
  const hints = lang==='ru'
    ? ['✨ Нажми на яйцо, чтобы разбудить питомца!', '🌟 Ещё раз!', '💫 Последний раз — давай!']
    : ['✨ Klicke auf das Ei!', '🌟 Nochmal!', '💫 Letztes Mal!'];
  area.innerHTML = `
    <div class="egg-scene">
      <p class="egg-hint">${hints[clicks] || hints[0]}</p>
      <div class="egg-wrap" id="egg-wrap">
        <img class="egg-img" id="egg-img" src="assets/images/EggPet2.png" alt="Egg"
             onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
        <div class="egg-fallback" style="display:none">🥚</div>
      </div>
      <div class="egg-dots">
        ${[0,1,2].map(i=>`<span class="ep-dot ${i<clicks?'filled':''}"></span>`).join('')}
      </div>
      <p class="egg-sub">${lstr(`${clicks}/3 Klicks`,`${clicks}/3 нажатий`,`${clicks}/3 натискань`)}</p>
    </div>`;
  $('egg-img').addEventListener('click', onEggClick);
  document.querySelector('.egg-fallback').addEventListener('click', onEggClick);
}

function onEggClick() {
  const pet  = loadPet();
  if (pet.hatched) return;
  const next = pet.clicks + 1;
  const img  = $('egg-img');
  if (next >= 3) {
    savePet({ clicks: 3, hatched: true });
    if (img) img.classList.add('egg-hatching');
    setTimeout(() => {
      const area = $('pet-area');
      if (area) showPetCharacter(area, true);
    }, 1100);
  } else {
    savePet({ clicks: next, hatched: false });
    if (img) {
      img.classList.remove('egg-wobble');
      void img.offsetWidth; // reflow to restart animation
      img.classList.add('egg-wobble');
    }
    // обновляем точки и подпись
    document.querySelectorAll('.ep-dot').forEach((d,i) => d.classList.toggle('filled', i < next));
    const hints = lang==='ru'
      ? ['✨ Нажми на яйцо, чтобы разбудить питомца!', '🌟 Ещё раз!', '💫 Последний раз — давай!']
      : ['✨ Klicke auf das Ei!', '🌟 Nochmal!', '💫 Letztes Mal!'];
    const hEl = document.querySelector('.egg-hint');
    const sEl = document.querySelector('.egg-sub');
    if (hEl) hEl.textContent = hints[next] || hints[0];
    if (sEl) sEl.textContent = lstr(`${next}/3 Klicks`,`${next}/3 нажатий`,`${next}/3 натискань`);
  }
}

function showPetCharacter(area, animate) {
  const prof = P();
  const name = escapeHtml(prof.name);
  const greeting = lang==='ru'
    ? `Питомец ${name} вылупился! 🎉`
    : `Das Haustier von ${name} ist geschlüpft! 🎉`;
  area.innerHTML = `
    <div class="pet-scene ${animate?'pet-appear':''}">
      <p class="pet-greeting">${animate ? greeting : ''}</p>
      <img class="pet-img" src="${prof.petImg}" alt="Pet"
           onerror="this.style.display='none';this.nextElementSibling.style.display='block'">
      <div class="pet-fallback" style="display:none">🦊</div>
      <div class="pet-name-badge">${name}</div>
    </div>`;
}

/* ══════════════════════════════════════════════════════════════
   ПОМОЩНИКИ
══════════════════════════════════════════════════════════════ */
function $(id)          { return document.getElementById(id); }
function getCats(lvl)   { return (window.VOCAB_DATA||[]).filter(c=>c.level===lvl); }
function findCat(lvl,c) { return (window.VOCAB_DATA||[]).find(c2=>c2.level===lvl&&c2.category===c)||{}; }
function shuffle(arr)   { for(let i=arr.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]];}return arr; }

/* ══════════════════════════════════════════════════════════════
   СОБЫТИЯ
══════════════════════════════════════════════════════════════ */
function closeMobileNav() {
  const nav = $('main-nav');
  const btn = $('burger-btn');
  nav.classList.remove('mobile-open');
  btn.classList.remove('open');
}

function initEvents() {
  /* Бургер-меню */
  $('burger-btn').addEventListener('click', ()=>{
    const nav = $('main-nav');
    const btn = $('burger-btn');
    const isOpen = nav.classList.toggle('mobile-open');
    btn.classList.toggle('open', isOpen);
  });

  /* Навигация */
  document.querySelectorAll('.nav-link').forEach(link=>{
    link.addEventListener('click',e=>{
      e.preventDefault();
      closeMobileNav();
      const s=link.dataset.screen;
      if(s==='home'||s==='lektionen'){show('home');renderHome();}
      else if(s==='wortschatz') openKarten();
      else if(s==='grammatik')  renderGrammarScreen();
      else if(s==='tables')     renderTablesScreen();
      else if(s==='prep')       renderPrepScreen();
      else if(s==='translate')  renderTranslateScreen();
      else if(s==='briefe')     renderLettersScreen();
      else if(s==='ausbildung') renderAusbildungScreen();
      else if(s==='kreuz')      renderKreuzScreen();
      else if(s==='profil')     renderProfile();
      else if(s==='exam')       renderExamScreen();
      else if(s==='admin')      renderAdminScreen();
    });
  });

  /* Уровни */
  document.querySelectorAll('.level-card').forEach(card=>
    card.addEventListener('click',()=>{S.level=card.dataset.level;renderHome();}));

  /* Разделы */
  /* Поиск во вкладке «Карточки» */
  $('karten-search').addEventListener('input', e => { S.kartenSearch = e.target.value; renderVocabScreen(); });
  $('karten-search').addEventListener('keydown', e => { if (e.key === 'Escape') $('karten-search-clear').click(); });
  $('karten-search-clear').addEventListener('click', () => { S.kartenSearch = ''; renderVocabScreen(); $('karten-search').focus(); });

  /* Weiter (для слов без артикля) */
  $('weiter-btn').addEventListener('click', ()=>{ if(!S.busy) handleArticle('-'); });

  /* Typing test */
  $('tt-submit').addEventListener('click', handleTypingSubmit);
  $('tt-input').addEventListener('keydown', e=>{ if(e.key==='Enter') handleTypingSubmit(); });
  /* Три поля форм глагола: Enter → следующее поле, на последнем — проверка */
  TT_FORM_IDS.forEach((id, i) => {
    $(id).addEventListener('focus', () => { S.ttLastInput = $(id); });
    $(id).addEventListener('keydown', e => {
      if (e.key !== 'Enter') return;
      e.preventDefault();
      if (i < TT_FORM_IDS.length - 1) $(TT_FORM_IDS[i+1]).focus();
      else handleTypingSubmit();
    });
  });
  $('tt-f-submit').addEventListener('click', handleTypingSubmit);

  /* Кнопка "На потом" / "Вернуть" */
  $('defer-btn')?.addEventListener('click', handleDefer);

  /* (Притяжательные кнопки рендерятся динамически в drawCard) */

  /* Umlaut buttons — вставляем символ в позицию курсора нужного поля */
  document.querySelectorAll('.uml-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      let inp;
      if (btn.closest('#exam-umlauts'))          inp = $('exam-input');
      else if (btn.closest('#translate-umlauts')) inp = $('translate-input');
      else if (btn.closest('#conj-umlauts'))     inp = CONJ.lastInput || $('conj-fields')?.querySelector('.conj-input');
      else if (!$('tt-forms').classList.contains('hidden')) inp = S.ttLastInput || $('tt-f-inf');
      else                                       inp = $('tt-input');
      if (!inp) return;
      const ch  = btn.dataset.char;
      const s   = inp.selectionStart ?? inp.value.length;
      const e2  = inp.selectionEnd   ?? inp.value.length;
      inp.value = inp.value.slice(0, s) + ch + inp.value.slice(e2);
      inp.setSelectionRange(s + 1, s + 1);
      inp.focus();
    });
  });

  /* Озвучка слова */
  $('speak-btn')?.addEventListener('click', () => { if (VLOOP.on) stopVerbLoop(); if (S.currentWord) speakWord(S.currentWord); });
  $('loop-btn')?.addEventListener('click', () => {
    if (VLOOP.on) { stopVerbLoop(); return; }
    const card = S.cards && S.cards[S.cardIdx];
    if (card && card.forms) startVerbLoop(card);
  });

  /* Спряжение */
  $('conj-submit')?.addEventListener('click', handleConjSubmit);

  /* Экзамен */
  $('exam-start')?.addEventListener('click', ()=>startExam(getLearnedWords()));
  $('exam-again')?.addEventListener('click', renderExamScreen);
  $('exam-submit')?.addEventListener('click', handleExamSubmit);
  $('exam-input')?.addEventListener('keydown', e=>{ if(e.key==='Enter') handleExamSubmit(); });
  $('exam-back')?.addEventListener('click', ()=>{ show('home'); renderHome(); });
  $('tables-back')?.addEventListener('click', ()=>{ show('home'); renderHome(); });
  $('prep-back')?.addEventListener('click', ()=>{ show('home'); renderHome(); });
  $('sg-back')?.addEventListener('click', renderGrammarScreen);

  /* Перевод предложений */
  $('translate-start')?.addEventListener('click', startTranslate);
  $('translate-again')?.addEventListener('click', renderTranslateScreen);
  $('translate-submit')?.addEventListener('click', handleTranslateSubmit);
  $('translate-input')?.addEventListener('keydown', e=>{ if(e.key==='Enter') handleTranslateSubmit(); });
  $('translate-skip')?.addEventListener('click', revealTranslate);
  $('translate-finish')?.addEventListener('click', finishTranslate);
  $('translate-back')?.addEventListener('click', ()=>{ show('home'); renderHome(); });
  $('puzzle-back')?.addEventListener('click', ()=>{ show('home'); renderHome(); });
  $('briefe-back')?.addEventListener('click', ()=>{ show('home'); renderHome(); });
  $('kw-back-btn')?.addEventListener('click', ()=>{ show('home'); renderHome(); });
  $('au-back-btn')?.addEventListener('click', ()=>{ if (typeof auStopTimer === 'function') auStopTimer(); show('home'); renderHome(); });

  /* Артикли */
  document.querySelectorAll('.art-btn').forEach(btn=>
    btn.addEventListener('click',()=>handleArticle(btn.dataset.article)));

  /* Подсмотреть правило грамматики во время карточек */
  $('rule-peek-btn')?.addEventListener('click', () => {
    if (!S.catRuleId) return;
    const rule = (window.GRAMMAR_DATA||[]).find(r => r.id === S.catRuleId);
    if (rule) openModal(rule);
  });

  /* Кнопки назад */
  const backFromCards = () => { if (S.cardsReturnTo === 'wortschatz') renderVocabScreen(); else { show('home'); renderHome(); } };
  $('cards-back').addEventListener('click', backFromCards);
  $('grammar-back').addEventListener('click',()=>{show('home');renderHome();});
  $('vocab-back').addEventListener('click',  ()=>{show('home');renderHome();});

  /* Конец сессии */
  $('btn-repeat').addEventListener('click',()=>{
    S.cardIdx=S.sessionCorrect=S.sessionWrong=S.sessionLearned=0;
    $('session-complete').classList.add('hidden');
    $('flashcard').classList.remove('hidden');
    drawCard();
  });
  $('btn-home').addEventListener('click', backFromCards);
  $('btn-home2').addEventListener('click', backFromCards);
  $('btn-review-learned').addEventListener('click',()=>{
    S.cardIdx=S.sessionCorrect=S.sessionWrong=S.sessionLearned=0;
    $('all-learned').classList.add('hidden');
    $('flashcard').classList.remove('hidden');
    drawCard();
  });

  /* Модал грамматики */
  $('modal-close').addEventListener('click',        ()=>$('grammar-modal').classList.add('hidden'));
  $('modal-needs-review').addEventListener('click', ()=>$('grammar-modal').classList.add('hidden'));
  $('modal-mark-done').addEventListener('click',()=>{
    if(S.openRuleId) setGrammarStudied(S.openRuleId);
    $('grammar-modal').classList.add('hidden');
    renderGrammarScreen();
  });
  $('grammar-modal').addEventListener('click',e=>{
    if(e.target===$('grammar-modal')) $('grammar-modal').classList.add('hidden');
  });

  /* Колокольчик "Что нового" */
  $('notif-btn')?.addEventListener('click', openChangelogModal);
  $('changelog-modal-close')?.addEventListener('click', () => $('changelog-modal').classList.add('hidden'));
  $('changelog-modal')?.addEventListener('click', e => {
    if (e.target === $('changelog-modal')) $('changelog-modal').classList.add('hidden');
  });

  /* Модал выбора количества слов перед занятием */
  function closeSessionSizeModal() { $('session-size-modal').classList.add('hidden'); S.pendingSessionCat = null; }
  function goSessionSize(limit) {
    const cat = S.pendingSessionCat;
    closeSessionSizeModal();
    if (cat) startSession(cat, limit);
  }
  $('session-size-presets').addEventListener('click', e => {
    const btn = e.target.closest('.ssm-btn');
    if (!btn) return;
    goSessionSize(btn.dataset.n === 'all' ? null : parseInt(btn.dataset.n, 10));
  });
  $('session-size-go').addEventListener('click', () => {
    const val = parseInt($('session-size-custom').value, 10);
    goSessionSize(val > 0 ? val : null);
  });
  $('session-size-custom').addEventListener('keydown', e => {
    if (e.key === 'Enter') $('session-size-go').click();
  });
  $('session-pick-toggle').addEventListener('click', () => $('session-pick').classList.toggle('hidden'));
  $('session-pick-list').addEventListener('change', updateSessionPickCount);
  const setVisiblePicks = on => {
    document.querySelectorAll('#session-pick-list .ssm-pick-item').forEach(l => {
      if (l.style.display !== 'none') l.querySelector('input').checked = on;
    });
    updateSessionPickCount();
  };
  $('session-pick-all').addEventListener('click', () => setVisiblePicks(true));
  $('session-pick-none').addEventListener('click', () => setVisiblePicks(false));
  $('session-pick-search').addEventListener('input', e => {
    const q = normAnswer(e.target.value);
    document.querySelectorAll('#session-pick-list .ssm-pick-item').forEach(l => {
      l.style.display = !q || l.dataset.search.includes(q) ? '' : 'none';
    });
  });
  $('session-pick-go').addEventListener('click', () => {
    const ids = [...document.querySelectorAll('#session-pick-list input:checked')].map(i => i.value);
    if (ids.length) goSessionSize(ids);
  });
  // 📌 отмеченные слова — в мою карточку (добавляются к уже лежащим там)
  $('session-ud-add').addEventListener('click', () => {
    const ids = [...document.querySelectorAll('#session-pick-list input:checked')].map(i => i.value);
    if (!ids.length) return;
    let id = $('session-ud-sel').value;
    if (id === '__new') { id = udList().length ? udPromptCreate() : udCreate(); if (!id) return; }
    const added = udAddWords(id, ids), d = udGet(id);
    renderSessionUdSelect(S.pendingSessionCat);
    $('session-ud-sel').value = id;
    $('session-ud-msg').textContent = added
      ? `✓ ${lstr(`${added} hinzugefügt zu «${d.name}» — jetzt ${d.words.length} Wörter`, `Добавлено ${added} в «${d.name}» — теперь там ${d.words.length} слов`, `Додано ${added} до «${d.name}» — тепер там ${d.words.length} слів`)}`
      : lstr(`Diese Wörter sind schon in «${d.name}».`, `Эти слова уже есть в «${d.name}».`, `Ці слова вже є в «${d.name}».`);
  });
  $('session-size-modal-close').addEventListener('click', closeSessionSizeModal);
  $('session-size-modal').addEventListener('click', e => {
    if (e.target === $('session-size-modal')) closeSessionSizeModal();
  });

  /* Модал "Текст с пропусками" */
  $('cloze-modal-close').addEventListener('click', () => $('cloze-modal').classList.add('hidden'));
  $('cloze-modal').addEventListener('click', e => {
    if (e.target === $('cloze-modal')) $('cloze-modal').classList.add('hidden');
  });

  /* Вкладки админ-панели */
  document.querySelectorAll('.admin-tab-btn').forEach(btn => btn.addEventListener('click', () => {
    document.querySelectorAll('.admin-tab-btn').forEach(b => b.classList.toggle('active', b === btn));
    const tab = btn.dataset.tab;
    $('admin-users-list').classList.toggle('hidden', tab !== 'users');
    $('admin-dashboard').classList.toggle('hidden', tab !== 'dashboard');
    if (tab === 'dashboard') renderAdminDashboard();
  }));

  /* Переключатель профиля */
  $('header-avatar').addEventListener('click', e => {
    e.stopPropagation();
    updateProfileUI(); // перерисовываем свежий список аккаунтов
    $('profile-dropdown').classList.toggle('hidden');
  });
  document.addEventListener('click', () => {
    const dd = $('profile-dropdown');
    if (dd) dd.classList.add('hidden');
  });

  /* Переключатель языка */
  $('lang-btn').addEventListener('click',()=>{
    lang = lang==='de' ? 'ru' : lang==='ru' ? 'uk' : 'de';
    localStorage.setItem('dl_lang', lang);
    applyLang();                          // обновляет data-i18n элементы
    rerenderCurrent();                    // обновляет динамический контент экрана
    rerenderModalIfOpen();                // обновляет модал если открыт
  });

  /* Горячие клавиши 1/2/3 */
  document.addEventListener('keydown',e=>{
    if(S.screen!=='cards') return;
    if(e.key==='1') handleArticle('der');
    if(e.key==='2') handleArticle('die');
    if(e.key==='3') handleArticle('das');
  });
}

/* ══════════════════════════════════════════════════════════════
   РЕГИСТРАЦИЯ / ВХОД (Supabase Auth)
══════════════════════════════════════════════════════════════ */
function hideRegOverlay() { $('reg-overlay').classList.add('hidden'); }
function showAuthError(msg) {
  const el = $('auth-error');
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('hidden');
}

function renderAuthCard(mode) {
  const card = $('reg-card');
  const logo = `<div class="reg-logo"><div class="logo-badge">D</div><span class="logo-text">DEUTSCHLERNEN</span></div>`;
  $('reg-overlay').classList.remove('hidden');

  if (mode === 'login') {
    card.innerHTML = `
      ${logo}
      <h1 class="reg-title">${lstr('Anmelden','Вход','Вхід')}</h1>
      <p class="reg-sub">${lstr('Melde dich mit deiner E-Mail an','Войди по своей почте и паролю','Увійди своєю поштою та паролем')}</p>
      <div id="auth-error" class="auth-error hidden"></div>
      <input type="email" id="auth-email" class="reg-input" placeholder="E-Mail" autocomplete="username" spellcheck="false">
      <input type="password" id="auth-password" class="reg-input" placeholder="${lstr('Passwort','Пароль','Пароль')}" autocomplete="current-password">
      <button class="btn-primary reg-btn" id="auth-submit-btn">${lstr('Anmelden →','Войти →','Увійти →')}</button>
      <button class="reg-back-btn" id="auth-forgot-btn">${lstr('Passwort vergessen?','Забыли пароль?','Забули пароль?')}</button>
      <div class="reg-divider"><span>${lstr('oder','или','або')}</span></div>
      <button class="reg-new-btn" id="auth-goto-register">${lstr('Konto erstellen','Создать аккаунт','Створити акаунт')}</button>`;

    $('auth-submit-btn').addEventListener('click', async () => {
      const email = $('auth-email').value.trim();
      const password = $('auth-password').value;
      if (!email || !password) return showAuthError(lstr('Bitte alles ausfüllen','Заполните все поля','Заповніть усі поля'));
      $('auth-submit-btn').disabled = true;
      const { data, error } = await authSignIn(email, password);
      $('auth-submit-btn').disabled = false;
      if (error) return showAuthError(error.message);
      await handleAuthenticatedSession(data.session);
    });
    $('auth-forgot-btn').addEventListener('click', async () => {
      const email = $('auth-email').value.trim();
      if (!email) return showAuthError(lstr('Gib zuerst deine E-Mail ein','Сначала введите почту','Спочатку введіть пошту'));
      await authResetPassword(email);
      showAuthError(lstr('Link zum Zurücksetzen wurde gesendet ✓','Ссылка для сброса пароля отправлена на почту ✓','Посилання для скидання пароля надіслано на пошту ✓'));
    });
    $('auth-goto-register').addEventListener('click', () => renderAuthCard('register'));

  } else if (mode === 'register') {
    card.innerHTML = `
      ${logo}
      <h1 class="reg-title">${lstr('Konto erstellen','Регистрация','Реєстрація')}</h1>
      <p class="reg-sub">${lstr('Nach der Registrierung muss der Zugang vom Administrator bestätigt werden.','После регистрации доступ должен подтвердить администратор.','Після реєстрації доступ повинен підтвердити адміністратор.')}</p>
      <div id="auth-error" class="auth-error hidden"></div>
      <input type="text" id="auth-name" class="reg-input" placeholder="${lstr('Dein Name','Твоё имя','Твоє ім’я')}" maxlength="20" autocomplete="name">
      <input type="email" id="auth-email" class="reg-input" placeholder="E-Mail" autocomplete="username" spellcheck="false">
      <input type="password" id="auth-password" class="reg-input" placeholder="${lstr('Passwort (min. 6 Zeichen)','Пароль (мин. 6 символов)','Пароль (мін. 6 символів)')}" autocomplete="new-password">
      <button class="btn-primary reg-btn" id="auth-submit-btn">${lstr('Registrieren →','Зарегистрироваться →','Зареєструватися →')}</button>
      <button class="reg-back-btn" id="auth-goto-login">${lstr('← Zurück zur Anmeldung','← Назад ко входу','← Назад до входу')}</button>`;

    $('auth-submit-btn').addEventListener('click', async () => {
      const name = $('auth-name').value.trim();
      const email = $('auth-email').value.trim();
      const password = $('auth-password').value;
      if (!name || !email || !password) return showAuthError(lstr('Bitte alles ausfüllen','Заполните все поля','Заповніть усі поля'));
      if (password.length < 6) return showAuthError(lstr('Passwort zu kurz (min. 6 Zeichen)','Пароль слишком короткий (мин. 6 символов)','Пароль закороткий (мін. 6 символів)'));
      $('auth-submit-btn').disabled = true;
      const { data, error } = await authSignUp(email, password, name);
      $('auth-submit-btn').disabled = false;
      if (error) return showAuthError(error.message);
      if (data.session) await handleAuthenticatedSession(data.session);
      else renderAuthCard('confirm-email');
    });
    $('auth-goto-login').addEventListener('click', () => renderAuthCard('login'));

  } else if (mode === 'confirm-email') {
    card.innerHTML = `
      ${logo}
      <div class="reg-flag">📧</div>
      <h1 class="reg-title">${lstr('Bestätige deine E-Mail','Подтвердите почту','Підтвердіть пошту')}</h1>
      <p class="reg-sub">${lstr('Wir haben einen Bestätigungslink gesendet. Öffne ihn und melde dich danach an.','Мы отправили ссылку подтверждения на вашу почту. Перейдите по ней, а затем войдите.','Ми надіслали посилання підтвердження на вашу пошту. Перейдіть за ним, а потім увійдіть.')}</p>
      <button class="reg-back-btn" id="auth-goto-login">${lstr('← Zurück zur Anmeldung','← Назад ко входу','← Назад до входу')}</button>`;
    $('auth-goto-login').addEventListener('click', () => renderAuthCard('login'));

  } else if (mode === 'blocked') {
    const expired = currentUserProfile.is_active && currentUserProfile.access_until && new Date(currentUserProfile.access_until) <= new Date();
    const icon  = expired ? '⌛' : '⏳';
    const title = expired
      ? lstr('Testzeitraum abgelaufen','Пробный период закончился','Пробний період закінчився')
      : lstr('Zugang gesperrt','Доступ отключён','Доступ вимкнено');
    const sub = expired
      ? lstr('Um weiterzulernen, wende dich an den Administrator, damit er den Zugang verlängert.','Чтобы продолжить занятия, напишите администратору — он продлит доступ.','Щоб продовжити заняття, напишіть адміністратору — він продовжить доступ.')
      : lstr('Der Administrator hat den Zugang deaktiviert. Wende dich an ihn für Details.','Администратор отключил доступ. Напишите ему, чтобы уточнить детали.','Адміністратор вимкнув доступ. Напишіть йому, щоб уточнити деталі.');
    card.innerHTML = `
      ${logo}
      <div class="reg-flag">${icon}</div>
      <h1 class="reg-title">${title}</h1>
      <p class="reg-sub">${sub}</p>
      <button class="reg-back-btn" id="auth-logout-btn">${lstr('Abmelden','Выйти','Вийти')}</button>`;
    $('auth-logout-btn').addEventListener('click', doLogout);

  } else if (mode === 'claim') {
    const legacy = getUnclaimedLegacyAccounts();
    card.innerHTML = `
      ${logo}
      <h1 class="reg-title">${lstr('Alten Fortschritt übernehmen?','Перенести старый прогресс?','Перенести старий прогрес?')}</h1>
      <p class="reg-sub">${lstr('Auf diesem Gerät wurden alte lokale Profile gefunden. Wähle deins, um den Fortschritt in dein neues Konto zu übernehmen.','На этом устройстве найдены старые локальные профили. Выберите свой, чтобы перенести прогресс в новый аккаунт.','На цьому пристрої знайдено старі локальні профілі. Оберіть свій, щоб перенести прогрес у новий акаунт.')}</p>
      <div class="reg-accounts">
        ${legacy.map(acc => `
          <div class="reg-acc-card" data-id="${acc.id}">
            <div class="reg-acc-avatar">${acc.name[0]?.toUpperCase() || '?'}</div>
            <div class="reg-acc-name">${acc.name}</div>
          </div>`).join('')}
      </div>
      <button class="reg-new-btn" id="auth-skip-claim">${lstr('Nein danke, überspringen','Нет, пропустить','Ні, пропустити')}</button>`;

    card.querySelectorAll('.reg-acc-card').forEach(el => el.addEventListener('click', async () => {
      el.style.opacity = '.5';
      await claimLegacyAccount(currentUser.id, el.dataset.id);
      await continueAfterClaim();
    }));
    $('auth-skip-claim').addEventListener('click', async () => {
      markLegacyDecided(currentUser.id);
      await continueAfterClaim();
    });
  }
}

async function doLogout() {
  await authSignOut();
  currentUser = null;
  currentUserProfile = null;
  activeProfile = null;
  location.reload();
}

/* Продолжение входа после экрана переноса старого прогресса */
async function continueAfterClaim() {
  if (!hasAccess(currentUserProfile)) { renderAuthCard('blocked'); return; }
  await finishLogin();
}

async function finishLogin() {
  hideRegOverlay();
  await pullCloudProgress(activeProfile);
  if ($('nav-admin')) $('nav-admin').classList.toggle('hidden', currentUserProfile.role !== 'admin');
  updateNotifBadge();
  loadLeaderboard();
  if (appStarted) { S.cart = {}; updateProfileUI(); migrateCoins(); updateCoinDisplay(); updateEuroDisplay(); rerenderCurrent(); refreshOverallBar(); }
  else startApp();
}

/* Вызывается после успешного входа/регистрации, и при восстановлении сессии на старте */
async function handleAuthenticatedSession(session) {
  currentUser = session.user;
  activeProfile = currentUser.id;
  currentUserProfile = await fetchMyProfile(currentUser.id);
  if (!currentUserProfile) { renderAuthCard('login'); return; }

  if (getUnclaimedLegacyAccounts().length && !hasDecidedLegacyClaim(currentUser.id)) {
    renderAuthCard('claim');
    return;
  }
  if (!hasAccess(currentUserProfile)) {
    renderAuthCard('blocked');
    return;
  }
  await finishLogin();
}

/* ══════════════════════════════════════════════════════════════
   СТАРТ
══════════════════════════════════════════════════════════════ */
let appStarted = false;

/* локальный прогресс: перенос с id-дублей на основные (db/aliases.js) */
function migrateAliasProgress() {
  try {
    const p = loadProg();
    if (typeof applyIdAliases === 'function' && applyIdAliases(p)) saveProg(p);
    const A = window.ID_ALIASES || {}, d = loadDeferred();
    if (d.some(id => A[id])) saveDeferred(d.map(id => A[id] || id));
  } catch (e) { console.warn('alias migration', e); }
}

function startApp() {
  appStarted = true;
  migrateAliasProgress();
  resetLearnedWords();
  initEvents();
  applyLang();
  migrateCoins();
  updateCoinDisplay();
  updateEuroDisplay();
  renderHome();
  show('home');
}

/* Переносит данные со старых хардкодных ключей на новые динамические */
function migrateOldProfileData() {
  if (localStorage.getItem('_prof_mig_done')) return;
  const OLD = {
    'Кирилл': { prog:'dl_prog_kirill', coins:'dl_coins_kirill', shop:'dl_shop_kirill', used:'dl_used_kirill', pet:'dl_pet_kirill' },
    'Альбина': { prog:'dl_prog_albina', coins:'dl_coins_albina', shop:'dl_shop_albina', used:'dl_used_albina', pet:'dl_pet_albina' },
  };
  getAccounts().forEach(acc => {
    const old = OLD[acc.name];
    if (!old) return;
    const map = [
      [old.prog,  `dl_prog_${acc.id}`],
      [old.coins, `dl_coins_${acc.id}`],
      [old.shop,  `dl_shop_${acc.id}`],
      [old.used,  `dl_used_${acc.id}`],
      [old.pet,   `dl_pet_${acc.id}`],
    ];
    map.forEach(([oldKey, newKey]) => {
      const val = localStorage.getItem(oldKey);
      if (val !== null && localStorage.getItem(newKey) === null)
        localStorage.setItem(newKey, val);
    });
  });
  localStorage.setItem('_prof_mig_done', '1');
}

document.addEventListener('DOMContentLoaded', async () => {
  buildWordCache();
  migrateOldProfileData();
  const session = await authGetSession();
  if (session) await handleAuthenticatedSession(session);
  else renderAuthCard('login');

  sb.auth.onAuthStateChange((event) => {
    if (event === 'PASSWORD_RECOVERY') {
      const newPass = prompt(lstr('Neues Passwort eingeben:','Введите новый пароль:','Введіть новий пароль:'));
      if (newPass && newPass.length >= 6) authUpdatePassword(newPass);
    }
  });
});
