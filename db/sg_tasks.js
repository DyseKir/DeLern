/* ══════════════════════════════════════════════════════════════
   ЧТО СДЕЛАТЬ В ЗАДАНИИ (грамматика по учебнику)
   window.SG_TASK(it) → понятная инструкция для заданий из учебника
   (db/schritte_grammar*.js, db/aberhallo_grammar.js). У заданий из генератора
   инструкция уже есть (it.task), сюда они не попадают.

   Из подсказки в скобках, самого предложения и ответа определяем:
   • что вставить — глагол, артикль, местоимение, прилагательное, предлог …;
   • для глагола — лицо С ПЕРЕВОДОМ («sie» (она, ед. ч.) / «sie» (они, мн. ч.) / «Sie» (Вы — вежливо)) и время.
   Проверка всех заданий: tools/check_sg_tasks.js
══════════════════════════════════════════════════════════════ */
(function () {
  const WHO = { ich: 'я', du: 'ты', er: 'он', sie: 'она, ед. ч.', es: 'оно', man: 'безличное', wir: 'мы', ihr: 'вы — несколько человек', siePl: 'они, мн. ч.', Sie: 'Вы — вежливо' };
  const who = p => `«${p === 'siePl' ? 'sie' : p}» (${WHO[p]})`;
  const HABEN = /^(habe|hast|hat|haben|habt)$/, SEIN = /^(bin|bist|ist|sind|seid)$/, WERDEN = /^(werde|wirst|wird|werden|werdet)$/;
  const PLUSQ = /^(hatte|hattest|hatten|hattet|war|warst|waren|wart)$/;
  const PREFIX = /^(ab|an|auf|aus|ein|fern|her|hin|los|mit|nach|um|vor|weg|zu|zurück|zusammen)$/;
  const K2 = /^(hätte|wäre?|würde|könnte|müsste|dürfte|möchte)/;
  const NOVERB = /^(selten|gern|kein|mein|dein|ein|schön|braun|grün|an)$/;
  const PRAET_X = { rennen: 'rannte', stehen: 'stand', laden: 'lud', schaffen: 'schaffte', ziehen: 'zog', bleiben: 'blieb' };
  // русское слово целиком (\b с кириллицей не работает)
  const ruHas = (ru, words) => new RegExp('(^|[^а-яё])(' + words + ')(?![а-яё])', 'i').test(ru || '');

  /* подсказка в скобках в конце предложения; внутри могут быть свои скобки */
  function hintOf(de) {
    const m = de.match(/\s\(((?:[^()]|\([^()]*\))*)\)\s*$/);
    return m ? { h: m[1].trim(), s: de.slice(0, m.index) } : { h: '', s: de };
  }
  /* часть предложения, где стоит первый пропуск */
  function clauseOf(s) {
    const i = s.indexOf('___');
    const from = Math.max(...['.', '!', '?', ',', '–', '…'].map(c => s.lastIndexOf(c, i))) + 1;
    const rest = s.slice(i).search(/[.!?,–]/);
    return s.slice(from, rest < 0 ? s.length : i + rest).trim();
  }

  const isPlural = v => /(en|ern|eln|sind|seien)$/.test(v) || /^(waren|hatten|hätten|wären|würden)$/.test(v);
  /* sie / Sie: она, они или Вы — по немецкой форме глагола и переводу */
  function resolveSie(word, verb, ru, atStart) {
    if (!isPlural(verb.toLowerCase())) return 'sie';
    if (word === 'Sie' && !atStart) return 'Sie';
    if (word === 'sie') return 'siePl';
    return ruHas(ru, 'они|им|их|у них|ими') ? 'siePl' : 'Sie';
  }
  /* подлежащее-местоимение в части с пропуском; null — подлежащее не местоимение (Lara, der Bus …) */
  function personOf(s, verb, ru) {
    const cl = clauseOf(s), at = cl.indexOf('___');
    const near = cl.match(/(?:^|\s)(ich|du|er|es|wir|ihr|sie|man)\s+___/i) || cl.match(/___\s+(ich|du|er|es|wir|ihr|sie|man)(?=\s|$|[.,?!])/i);
    let w = near && near[1];
    if (!w) {
      const all = [...cl.matchAll(/(^|\s)(ich|du|er|wir|ihr|sie|man)(?=\s|$)/gi)];
      if (all.length) w = all[0][2];
    }
    if (!w) return null;
    const lw = w.toLowerCase();
    if (lw === 'sie') return resolveSie(w, verb, ru, cl.startsWith(w) && at !== 0);
    if (lw === 'ihr') return /t$/i.test(verb) || /^(seid|wart|habt)$/i.test(verb) ? 'ihr' : null;   // иначе это «ей» или «её»
    if (lw === 'es') return null;
    return lw;
  }

  /* ── время / форма глагола ── */
  const praetForms = inf => {
    const T = window.SG_GEN_TEST, out = new Set(), base = PRAET_X[inf];
    ['ich', 'du', 'wir', 'ihr'].forEach(p => { if (T) out.add(T.praet(inf, p)); });
    if (base) { const e = /e$/.test(base); [base, base + (e ? 'st' : 'est'), base + (e ? 'n' : 'en'), base + (e ? 't' : 'et')].forEach(x => out.add(x)); }
    return out;
  };
  const isPraet = (inf, v) => {
    if (praetForms(inf).has(v)) return true;
    const m = inf.match(/^(ab|an|auf|aus|ein|fern|mit|um|vor|zu|zurück)(.+)$/);      // aufstehen → stand … auf
    return !!m && praetForms(m[2]).has(v);
  };
  const T_PRAES = 'Präsens (настоящее время)', T_PRAET = 'Präteritum (прошедшее время)', T_K2 = 'Konjunktiv II («бы»: желание, совет, вежливая просьба)';

  function verbTask(inf, extra, s, ans, ru, gaps) {
    const parts = ans.split(' … '), v1 = parts[0].toLowerCase(), v2 = (parts[1] || '').toLowerCase();
    const exP = (extra.match(/^(ich|du|er|es|wir|ihr|Sie)$/) || [])[1] || (extra === 'она' ? 'sie' : null);
    const p = exP || personOf(s, v1, ru);
    const third = isPlural(v1) ? '3-го лица мн. ч. (они)' : '3-го лица ед. ч. (он / она)';   // подлежащее — не местоимение: Lara, der Bus …
    const to = p ? `в форму для ${who(p)}` : `в форму ${third}`;
    if (gaps > 1) {
      const two = ' (два пропуска)';
      if (WERDEN.test(v1) && v2 === inf) return `Поставь «${inf}» в Futur I ${p ? 'для ' + who(p) : ''}: werden в нужной форме + инфинитив в конце${two}`;
      if (PLUSQ.test(v1) && !PREFIX.test(v2)) return `Поставь «${inf}» в Plusquamperfekt ${p ? 'для ' + who(p) : ''}: hatte/war в нужной форме + Partizip II${two}`;
      if ((HABEN.test(v1) || SEIN.test(v1)) && !PREFIX.test(v2)) return `Поставь «${inf}» в Perfekt ${p ? 'для ' + who(p) : ''}: haben/sein в нужной форме + Partizip II в конце${two}`;
      return `Поставь отделяемый глагол «${inf}» ${to} — ${isPraet(inf, v1) ? T_PRAET : T_PRAES}: приставка уходит в конец${two}`;
    }
    const cl = clauseOf(s), others = cl.replace('___', '').toLowerCase();
    if (v1 !== inf && v1.replace('zu', '') === inf) return `Поставь глагол «${inf}» в инфинитив с zu (приставка + zu + глагол одним словом)`;
    if (/(^|\s)zu ___/.test(s) && v1 === inf) return `Вставь инфинитив «${inf}» (после zu форма не меняется)`;
    if (v1 === inf && /(^|\s)(soll|sollst|sollen|kann|kannst|können|muss|will|darf|würden?|könnten?|möchten?)(\s|$)/.test(others)) return `Вставь инфинитив «${inf}»: спрягается уже другой глагол, поэтому форма не меняется`;
    // просьба
    if (/!/.test(s) && (/^(du|ihr|Sie)$/.test(extra) || /___ Sie(\s|$)/.test(s)) && !K2.test(v1))
      return `Образуй повелительное наклонение (Imperativ, просьба) от «${inf}» для ${who(exP || 'Sie')}${/ Sie$/.test(ans) ? ' (глагол + Sie)' : ''}`;
    // Partizip II: haben / sein / werden уже есть в предложении, пропуск в конце
    if (/(^|\s)(habe|hast|hat|haben|habt|bin|bist|ist|sind|wird|werden)(\s|$)/.test(others) && /___$/.test(cl) && !HABEN.test(v1) && !SEIN.test(v1) && !WERDEN.test(v1) && !/^(kann|muss)$/.test(v1))
      return /(^|\s)(wird|werden)(\s|$)/.test(others) ? `Поставь «${inf}» в Partizip II (Passiv: werden уже есть в предложении)` : `Поставь «${inf}» в Partizip II (Perfekt: haben/sein уже есть в предложении)`;
    if (K2.test(v1) || (/^sollte/.test(v1) && !ruHas(ru, 'был|была|было|были|пришлось'))) return `Поставь глагол «${inf}» ${to} — ${T_K2}`;
    return `Поставь глагол «${inf}» ${to} — ${isPraet(inf, v1) ? T_PRAET : T_PRAES}`;
  }

  /* ── артикли, притяжательные, местоимения ── */
  const POSS = { mein: 'мой', dein: 'твой', sein: 'его', ihr: 'её / их', unser: 'наш', euer: 'ваш' };
  const AKK = /^(mich|dich|ihn)$/, DAT = /^(mir|dir|ihm|ihr|ihnen)$/i;
  const CASES = 'в нужный падеж: кого? что? куда? → Akkusativ, кому? где? → Dativ';
  function pronTask(h, ans, ru) {
    const a = ans.toLowerCase();
    let p = h;
    if (h === 'sie') p = a === 'ihnen' || ruHas(ru, 'их|им|ними|них') ? 'siePl' : 'sie';
    if (a === h.toLowerCase()) return `Вставь местоимение ${who(p)} в Akkusativ (кого? что?) — здесь форма не меняется`;
    const c = AKK.test(a) ? 'в Akkusativ (кого? что?)' : DAT.test(a) ? 'в Dativ (кому?)' : CASES;
    return `Поставь местоимение ${who(p)} ${c}`;
  }

  function gapTask(it) {
    const { h, s } = hintOf(it.de), ans = it.ans[0], ru = it.ru || '', gaps = (it.de.match(/___/g) || []).length;
    const [h1, ...hr] = h.split(/,\s*/), h2 = hr.join(', '), a = ans.toLowerCase();

    // пропуск — часть слова
    if (/___über/.test(s)) return 'Допиши начало вопросительного слова: wo(r) + предлог';
    if (/[a-zäöüß]___/.test(s)) {
      if (/^versamm/.test(h)) return `Допиши вторую часть слова: существительное от глагола «${h}»`;
      return `Допиши окончание слова — только недостающие буквы${h && h !== 'Endung' ? ` («${h}» в нужном падеже)` : ''}`;
    }
    if (!h) {
      if (/→|\+/.test(s)) return 'Сложи два слова в одно сложное слово (артикль уже стоит)';
      if (/– Nein, /.test(s)) return 'Напиши слово с противоположным значением (смотри перевод)';
      return 'Вставь пропущенное слово — смысл подскажет перевод';
    }

    // множественное число, словообразование
    if (h === 'Plural') return 'Напиши это существительное во множественном числе';
    if (/→ мн\. ч\./.test(h)) return `Напиши «${h.split(' →')[0]}» во множественном числе`;
    if (/-ung/.test(h)) return 'Образуй от глагола существительное на -ung';
    if (/^[A-ZÄÖÜ]\S* \+ [A-ZÄÖÜ]/.test(h)) return `Сложи два слова в одно: ${h}`;
    if (h === 'Konjunktiv II') return 'Напиши форму Konjunktiv II («бы») для «ich» (я)';
    if (/^\d+\.$/.test(h)) return `Напиши число ${h} словом как порядковое, в нужной форме`;

    // выбор из вариантов
    if (h === 'er / sie / es') return 'Вставь местоимение er, sie или es — по роду немецкого слова (der → er, die → sie, das → es)';
    if (h === 'der / die / das') return /,\s*___/.test(s) ? 'Вставь относительное местоимение «который / которая / которые» — der, die или das (в этом падеже)' : 'Вставь артикль der, die или das — по роду слова';
    if (/\S\s?\/\s?\S/.test(h) && !/-/.test(h)) return `Выбери подходящее слово и впиши его: ${h}`;

    if (h === 'предлог' || h === 'Präposition') return 'Вставь предлог, который нужен этому глаголу';

    // местоимения и артикли
    if (/→/.test(h)) { const [o, ps] = h.split(/\s*→\s*/); return `Вставь притяжательное «${ps}» (${POSS[ps] || ''}; от «${o}») с правильным окончанием — по роду слова рядом`; }
    if (h === 'sich') {
      const T = { mich: 'ich', mir: 'ich', dich: 'du', dir: 'du', uns: 'wir', euch: 'ihr' }[a], dat = /^(mir|dir)$/.test(a);
      const p = T || personOf(s.replace('___', '').replace(/(\S+)\s+(ich|du|er|sie|wir|ihr)(?=[\s?.!]|$)/i, '___ $2'), 'geht', ru);
      return `Поставь возвратное местоимение «sich» ${p ? 'в форму для ' + who(p) : 'в форму 3-го лица (он / она / они)'}${dat ? ' — в Dativ, потому что «что?» уже есть в предложении' : ''}`;
    }
    if (/^(ich|du), /.test(h) && gaps > 1) return `Впиши два слова: кому? → «${h1}» (${WHO[h1]}) в Dativ, что? → «${h2}» в Akkusativ`;
    const nextNoun = /___\s+([a-zäöüß]+\s+)?[A-ZÄÖÜ]/.test(s);
    if (/^(ich|du|er|sie|es|wir|ihr|Sie)$/.test(h) && !(h === 'ihr' && nextNoun)) return pronTask(h, ans, ru);
    if (h === 'sein' && /^(bin|bist|ist|sind|seid|sei|war|warst|waren|wart|wär\w*)$/.test(a)) return verbTask('sein', '', s, ans, ru, gaps);
    if (h === 'seine') return gapTask({ ...it, de: `${s} (sein)` });
    if (POSS[h]) return a === h ? `Вставь притяжательное «${h}» (${POSS[h]}) — проверь, нужно ли окончание` : `Поставь притяжательное «${h}» (${POSS[h]}) в нужную форму: смотри на род и падеж слова рядом`;
    if (/^(ein-|kein-|eine)$/.test(h)) return `Замени существительное местоимением («${h.replace('-', '')}» без существительного) — по роду слова`;
    if (/^(die), (Plural|Pl\.)$/.test(h)) return `Поставь артикль «die» (мн. число) в нужный падеж`;
    if (/^(ein|kein)$/.test(h) && /(ist|sind)( doch)? ___/.test(s)) return `Поставь «${h}» в нужную форму — по роду и числу слова рядом (Nominativ)`;
    if (/^(der|die|das|ein|kein)$/.test(h)) return `Поставь артикль «${h}» ${/^(des)$/.test(a) || (h === 'die' && /\S+ ___ [A-ZÄÖÜ]\S+ ist/.test(s)) ? 'в Genitiv (чей? чего?)' : CASES}`;
    if (/^(das|der|die) [A-ZÄÖÜ]/.test(h)) return `Поставь «${h}» в Genitiv (чей? чего?)`;
    if (/^dieser/.test(h)) return `Поставь «dieser» (этот) в нужную форму: окончание как у der/die/das${h2 ? ', здесь ' + h2 : ''}`;
    if (/^[A-ZÄÖÜ][a-zäöüß]+$/.test(h)) return `Поставь существительное «${h}» в нужную форму: в Akkusativ и Dativ добавляется -(e)n`;

    // предлоги и слитные формы
    if (h === 'da- + предлог') return 'Вставь da(r)- + предлог (dafür, darauf …) — вместо повторения';
    if (/^(an|zu|von|in|bei) (\+ )?(dem|der|die|das)$/.test(h)) return `Вставь предлог, слитый с артиклем: ${h.replace(/ \+ | /, ' + ')}`;
    if (/^предлоги?:/.test(h)) return `Вставь ${h}${gaps > 1 ? ' (два пропуска)' : ''}`;
    if (/^(Wo|Wohin)\?/.test(h)) return `Вставь предлог: ${h.replace('Wo?', 'Wo? (где?)').replace('Wohin?', 'Wohin? (куда?)')}`;
    if (/^(auf|über|an)$/.test(h)) return /^wo/i.test(a) ? `Спроси о предмете: wo(r) + «${h}» одним словом` : `Замени повтор: da(r) + «${h}» одним словом`;

    // подсказка по-русски
    if (h === 'опр.') return 'Вставь определённый артикль (der / die / das) в нужном падеже';
    if (h === 'неопр.') return 'Вставь неопределённый артикль (ein / eine) в нужном падеже';
    if (h === 'и сейчас') return 'Вставь предлог времени: началось раньше и продолжается сейчас';
    if (h === 'частица перед инфинитивом') return 'Вставь частицу, которая стоит перед инфинитивом';
    if (/^[а-яё]/i.test(h)) return `Вставь немецкое слово со значением «${h1}»${h2 ? ` (${h2})` : ''}`;

    // глагол
    const inf = h1 === 'könnten' ? 'können' : h1;
    if (/^[a-zäöüß]+(en|ern|eln|tun)$/.test(inf) && !NOVERB.test(inf) || inf === 'sein') return verbTask(inf, h2, s, ans, ru, gaps);

    // прилагательные и наречия
    if (a === h.toLowerCase()) return `Вставь слово «${h}» — форма здесь не меняется`;
    if (/am ___/.test(s)) return `Поставь «${h}» в превосходную степень: самый … (am …sten)`;
    if (/___ (\S+ )?als/.test(s) || h === 'viel') return `Поставь «${h}» в сравнительную степень (Komparativ: … als)`;
    if (/^[a-zäöüß]+$/.test(h)) return `Добавь к прилагательному «${h}» правильное окончание — по артиклю, роду и падежу слова рядом`;
    return `Вставь подходящее слово. Подсказка: ${h}`;
  }

  /* ── выбор варианта: называем, что выбираем ── */
  const all = (xs, re) => xs.every(x => re.test(x));
  function choiceTask(it) {
    const o = [...it.ans, ...it.wrong].map(x => x.trim().toLowerCase());
    if (all(o, /^(der|die|das|den|dem|des)$/)) return 'Выбери правильный артикль — по роду и падежу';
    if (all(o, /^((k|m|d|s)?ein|ihr|unser|euer|eur|jed|dies|welch)(e|en|em|er|es|s)?$/)) return 'Выбери правильную форму: смотри на род и падеж слова рядом';
    if (all(o, /^(ich|du|er|sie|es|wir|ihr|mich|dich|ihn|uns|euch|mir|dir|ihm|ihnen|sich|man)$/)) return 'Выбери правильное местоимение';
    if (all(o, /^(in|im|ins|an|am|ans|auf|aus|bei|beim|bis|durch|entlang|für|gegen|gegenüber|hinter|mit|nach|neben|ohne|seit|über|um|unter|von|vom|vor|während|wegen|zu|zum|zur|zwischen|ab)$/)) return 'Выбери правильный предлог';
    if (all(o, /^(weil|dass|wenn|ob|als|denn|deshalb|trotzdem|aber|und|oder|sondern|damit|obwohl|bevor|nachdem|da|falls|um|dann|sonst|bis|seitdem|während|sobald|außerdem|darum)$/)) return 'Выбери союз или слово-связку, подходящую по смыслу';
    if (all(o, /^(wer|wen|wem|was|wo|wohin|woher|wie|wann|warum|wessen|wo\w+|wie \S+|was für.*|um wie viel uhr)$/)) return 'Выбери правильное вопросительное слово';
    return 'Выбери вариант, который подходит в пропуск по смыслу и по грамматике';
  }

  window.SG_TASK = function (it) {
    if (it.task) return it.task;
    if (it.type === 'g') return gapTask(it).replace(/\s+/g, ' ').replace(/ :/g, ':');
    if (it.type === 'c') return choiceTask(it);
    if (it.type === 'o') return 'Собери предложение по переводу: нажимай на слова в правильном порядке';
    if (it.type === 't') return 'Переведи предложение на немецкий (пиши целиком, точка не обязательна)'
      + (!ruHas(it.ru, 'вы|вас|вам') ? '' : /(^|\s)Sie(\s|[.,?!]|$)/.test(it.ans[0]) ? '. «Вы» здесь — вежливое Sie' : /(^|\s)(ihr|euch)(\s|[.,?!]|$)/i.test(it.ans[0]) ? '. «Вы» здесь — ihr (несколько человек)' : '');
    if (it.type === 'text') return 'Впиши пропущенные слова в текст — по смыслу и по грамматике этого урока';
    return '';
  };
})();
