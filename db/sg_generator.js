/* ══════════════════════════════════════════════════════════════
   ГЕНЕРАТОР ЗАДАНИЙ ДЛЯ ГРАММАТИКИ ПО УЧЕБНИКУ
   window.SG_GEN[id темы]() → новое случайное задание, каждый раз другое:
     { type: 'g'|'c'|'o', de, ans: [...], wrong: [...], ru, hint, task }
   ru   — перевод всего предложения на русский (собирается вместе с немецким);
   hint — короткая грамматическая подсказка (показывается отдельной строкой);
   task — что именно нужно сделать. Лицо в задании всегда с переводом:
          «sie» (она), «sie» (они), «Sie» (Вы — вежливо), «ihr» (вы — несколько человек).
   В заданиях на вставку в скобках всегда начальная форма (инфинитив, der/die/das, ich/du …).
══════════════════════════════════════════════════════════════ */
(function () {
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

  /* ── лица ── */
  const P = { ich: 'я', du: 'ты', er: 'он', sie: 'она', es: 'оно', wir: 'мы', ihr: 'вы (ihr)', siePl: 'они', Sie: 'Вы (вежл.)' };
  const PERS = ['ich', 'du', 'er', 'sie', 'wir', 'ihr', 'siePl', 'Sie'];
  const subj = p => p === 'siePl' ? 'sie' : p;              // как писать в предложении
  const slot = p => ({ ich: 0, du: 1, er: 2, sie: 2, es: 2, wir: 3, ihr: 4, siePl: 5, Sie: 5 })[p];
  // лицо с переводом — для текста задания: «sie» (она), «Sie» (Вы — вежливо)
  const WHO = { ich: 'я', du: 'ты', er: 'он', sie: 'она, ед. ч.', es: 'оно', wir: 'мы', ihr: 'вы — несколько человек', siePl: 'они, мн. ч.', Sie: 'Вы — вежливо' };
  const who = p => `«${subj(p)}» (${WHO[p]})`;

  /* ── русский перевод: лица ──
     ri — форма русского глагола (Sie → «вы»-форма), g — род для прошедшего времени:
     x — я/ты (мужчина или женщина), m, f, n, pl */
  const RP = {
    ich:   { s: 'я',   ri: 0, g: 'x',  dat: 'мне',  u: 'у меня', acc: 'меня', gn: 'меня' },
    du:    { s: 'ты',  ri: 1, g: 'x',  dat: 'тебе', u: 'у тебя', acc: 'тебя', gn: 'тебя' },
    er:    { s: 'он',  ri: 2, g: 'm',  dat: 'ему',  u: 'у него', acc: 'его',  gn: 'него' },
    sie:   { s: 'она', ri: 2, g: 'f',  dat: 'ей',   u: 'у неё',  acc: 'её',   gn: 'неё' },
    es:    { s: 'оно', ri: 2, g: 'n',  dat: 'ему',  u: 'у него', acc: 'его',  gn: 'него' },
    wir:   { s: 'мы',  ri: 3, g: 'pl', dat: 'нам',  u: 'у нас',  acc: 'нас',  gn: 'нас' },
    ihr:   { s: 'вы',  ri: 4, g: 'pl', dat: 'вам',  u: 'у вас',  acc: 'вас',  gn: 'вас' },
    siePl: { s: 'они', ri: 5, g: 'pl', dat: 'им',   u: 'у них',  acc: 'их',   gn: 'них' },
    Sie:   { s: 'Вы',  ri: 4, g: 'pl', dat: 'Вам',  u: 'у Вас',  acc: 'Вас',  gn: 'Вас' },
  };
  const GI = { m: 0, f: 1, n: 2, pl: 3, p: 3 };
  // форма по роду: [м, ж, ср, мн]; для «я/ты» — обе: устал(а), шёл/шла (или своя запись x)
  function gf(forms, g, x) {
    if (g !== 'x') return forms[GI[g]];
    if (x) return x;
    const [m, f] = forms;
    return f.startsWith(m) ? `${m}(${f.slice(m.length)})` : `${m}/${f}`;
  }
  const sent = s => cap(s.replace(/\s+/g, ' ').trim());
  const say = (p, rest) => sent(`${RP[p].s} ${rest}`) + '.';

  /* ── русские глаголы ── */
  const pastOf = inf => /ться$/.test(inf) ? ['лся', 'лась', 'лось', 'лись'].map(e => inf.slice(0, -4) + e)
    : ['л', 'ла', 'ло', 'ли'].map(e => inf.slice(0, -2) + e);
  const rv = (pres, inf, imp, past) => ({ pres: pres.split(' '), inf, imp, past: past ? past.split(' ') : pastOf(inf) });
  const rvA = (st, past) => rv(['ю', 'ешь', 'ет', 'ем', 'ете', 'ют'].map(e => st + e).join(' '), st + 'ть', st + 'й', past);   // покупа-ть
  const impPl = imp => /ся$/.test(imp) ? imp.slice(0, -2) + 'тесь' : imp + 'те';   // занимайся → занимайтесь
  const R_IDTI = 'иду идёшь идёт идём идёте идут', R_SMOTR = 'смотрю смотришь смотрит смотрим смотрите смотрят';
  // немецкий инфинитив → [русский глагол, продолжение предложения по-русски]
  const RV = {
    wohnen:    [rv('живу живёшь живёт живём живёте живут', 'жить', 'живи'), 'в Берлине'],
    lernen:    [rv('учу учишь учит учим учите учат', 'учить', 'учи'), 'немецкий'],
    machen:    [rv('занимаюсь занимаешься занимается занимаемся занимаетесь занимаются', 'заниматься', 'занимайся'), 'спортом'],
    spielen:   [rvA('игра'), 'в футбол'],
    kaufen:    [rvA('покупа', 'купил купила купило купили'), 'хлеб'],
    kochen:    [rv('готовлю готовишь готовит готовим готовите готовят', 'готовить', 'готовь', 'приготовил приготовила приготовило приготовили'), 'суп'],
    arbeiten:  [rvA('работа'), 'в офисе'],
    warten:    [rv('жду ждёшь ждёт ждём ждёте ждут', 'ждать', 'жди'), 'автобус'],
    hören:     [rvA('слуша'), 'музыку'],
    suchen:    [rv('ищу ищешь ищет ищем ищете ищут', 'искать', 'ищи'), 'ключ'],
    trinken:   [rv('пью пьёшь пьёт пьём пьёте пьют', 'пить', 'пей'), 'кофе'],
    essen:     [rv('ем ешь ест едим едите едят', 'есть', 'ешь', 'ел ела ело ели'), 'пиццу'],
    fahren:    [rv('еду едешь едет едем едете едут', 'ехать', 'поезжай', 'ездил ездила ездило ездили'), 'в Гамбург'],
    schlafen:  [rv('сплю спишь спит спим спите спят', 'спать', 'спи'), 'долго'],
    lesen:     [rvA('чита'), 'книгу'],
    sprechen:  [rv('говорю говоришь говорит говорим говорите говорят', 'говорить', 'говори'), 'по-немецки'],
    sehen:     [rv(R_SMOTR, 'смотреть', 'смотри'), 'фильм'],
    nehmen:    [rv('еду едешь едет едем едете едут', 'ехать', 'поезжай', 'ездил ездила ездило ездили'), 'на автобусе'],
    helfen:    [rvA('помога', 'помог помогла помогло помогли'), 'бабушке'],
    kommen:    [rv('прихожу приходишь приходит приходим приходите приходят', 'приходить', 'приходи', 'пришёл пришла пришло пришли'), 'домой'],
    gehen:     [rv(R_IDTI, 'идти', 'иди', 'ходил ходила ходило ходили'), 'в кино'],
    schreiben: [rv('пишу пишешь пишет пишем пишете пишут', 'писать', 'пиши', 'написал написала написало написали'), 'электронное письмо'],
    finden:    [rv('нахожу находишь находит находим находите находят', 'находить', 'находи', 'нашёл нашла нашло нашли'), 'дорогу'],
    tanzen:    [rv('танцую танцуешь танцует танцуем танцуете танцуют', 'танцевать', 'танцуй'), 'сальсу'],
    reisen:    [rv('путешествую путешествуешь путешествует путешествуем путешествуете путешествуют', 'путешествовать', 'путешествуй'), 'по Италии'],
    fragen:    [rvA('спрашива', 'спросил спросила спросило спросили'), 'учителя'],
    öffnen:    [rvA('открыва', 'открыл открыла открыло открыли'), 'окно'],
    laufen:    [rvA('бега'), 'в парке'],
    waschen:   [rv('мою моешь моет моем моете моют', 'мыть', 'мой', 'помыл помыла помыло помыли'), 'машину'],
    treffen:   [rvA('встреча', 'встретил встретила встретило встретили'), 'друзей'],
    bezahlen:  [rvA('оплачива', 'оплатил оплатила оплатило оплатили'), 'счёт'],
    besuchen:  [rvA('навеща', 'навестил навестила навестило навестили'), 'бабушку'],
    verstehen: [rvA('понима', 'понял поняла поняло поняли'), 'вопрос'],
    bekommen:  [rvA('получа', 'получил получила получило получили'), 'письмо'],
    vergessen: [rvA('забыва', 'забыл забыла забыло забыли'), 'о встрече'],
    erzählen:  [rvA('рассказыва', 'рассказал рассказала рассказало рассказали'), 'историю'],
    studieren: [rvA('изуча'), 'медицину'],
    telefonieren: [rvA('разговарива'), 'по телефону с мамой'],
    reparieren: [rv('чиню чинишь чинит чиним чините чинят', 'чинить', 'чини', 'починил починила починило починили'), 'велосипед'],
    geben:     [rv('даю даёшь даёт даём даёте дают', 'давать', 'давай', 'дал дала дало дали'), 'ребёнку деньги'],
    // отделяемые
    aufstehen: [rv('встаю встаёшь встаёт встаём встаёте встают', 'вставать', 'вставай'), 'в семь часов'],
    einkaufen: [rvA('дела', 'сделал сделала сделало сделали'), 'покупки в супермаркете'],
    anrufen:   [rv('звоню звонишь звонит звоним звоните звонят', 'звонить', 'звони', 'позвонил позвонила позвонило позвонили'), 'маме'],
    fernsehen: [rv(R_SMOTR, 'смотреть', 'смотри'), 'телевизор вечером'],
    aufräumen: [rvA('убира', 'убрал убрала убрало убрали'), 'комнату'],
    mitkommen: [rv(R_IDTI, 'идти', 'иди', 'ходил ходила ходило ходили'), 'с нами в кино'],
    abholen:   [rvA('забира', 'забрал забрала забрало забрали'), 'детей'],
    einladen:  [rvA('приглаша', 'пригласил пригласила пригласило пригласили'), 'друзей'],
    anfangen:  [rvA('начина', 'начал начала начало начали'), 'работу'],
    aufmachen: [rvA('открыва', 'открыл открыла открыло открыли'), 'окно'],
    zumachen:  [rvA('закрыва', 'закрыл закрыла закрыло закрыли'), 'дверь'],
    ausgehen:  [rv(R_IDTI, 'идти', 'иди', 'ходил ходила ходило ходили'), 'развлекаться в субботу'],
  };
  const rPres = (inf, p) => RV[inf][0].pres[RP[p].ri];
  const rPast = (inf, p) => gf(RV[inf][0].past, RP[p].g);
  const rInf = inf => RV[inf][0].inf;
  // после «хочу / могу / должен» и в просьбе по-русски естественнее совершенный вид: купить, открой
  const PF = { kaufen: ['купить', 'купи'], kochen: ['приготовить', 'приготовь'], fahren: ['поехать', 'поезжай'], nehmen: ['поехать', 'поезжай'], helfen: ['помочь', 'помоги'],
    kommen: ['прийти', 'приди'], gehen: ['пойти', 'сходи'], schreiben: ['написать', 'напиши'], finden: ['найти', 'найди'], fragen: ['спросить', 'спроси'], öffnen: ['открыть', 'открой'],
    waschen: ['помыть', 'помой'], treffen: ['встретить', 'встреть'], bezahlen: ['оплатить', 'оплати'], besuchen: ['навестить', 'навести'], verstehen: ['понять', 'пойми'],
    bekommen: ['получить', 'получи'], vergessen: ['забыть', 'забудь'], erzählen: ['рассказать', 'расскажи'], reparieren: ['починить', 'почини'], geben: ['дать', 'дай'],
    einkaufen: ['сделать', 'сделай'], anrufen: ['позвонить', 'позвони'], aufräumen: ['убрать', 'убери'], abholen: ['забрать', 'забери'], einladen: ['пригласить', 'пригласи'],
    anfangen: ['начать', 'начни'], aufmachen: ['открыть', 'открой'], zumachen: ['закрыть', 'закрой'] };
  const rInfP = inf => PF[inf] ? PF[inf][0] : rInf(inf);
  const rImp = inf => PF[inf] ? PF[inf][1] : RV[inf][0].imp;
  const rRest = inf => RV[inf][1];
  const BUDU = 'буду будешь будет будем будете будут'.split(' ');
  const HOTET = 'хочу хочешь хочет хотим хотите хотят'.split(' ');

  /* ── существительные: [артикль, слово, перевод, теги] t вещь, m мебель, f еда, p место, v транспорт ── */
  const N = [
    ['der', 'Tisch', 'стол', 'tm'], ['der', 'Stuhl', 'стул', 'tm'], ['der', 'Schrank', 'шкаф', 'tm'], ['das', 'Bett', 'кровать', 'tm'],
    ['das', 'Sofa', 'диван', 'tm'], ['die', 'Lampe', 'лампа', 't'], ['das', 'Regal', 'полка', 'tm'], ['der', 'Kühlschrank', 'холодильник', 'tm'],
    ['die', 'Kommode', 'комод', 'tm'], ['der', 'Sessel', 'кресло', 'tm'],
    ['der', 'Apfel', 'яблоко', 'f'], ['die', 'Banane', 'банан', 'f'], ['das', 'Brot', 'хлеб', 'f'], ['der', 'Käse', 'сыр', 'f'],
    ['die', 'Wurst', 'колбаса', 'f'], ['das', 'Ei', 'яйцо', 'f'], ['die', 'Tomate', 'помидор', 'f'], ['der', 'Kuchen', 'пирог', 'f'],
    ['die', 'Pizza', 'пицца', 'f'], ['das', 'Brötchen', 'булочка', 'f'], ['die', 'Suppe', 'суп', 'f'], ['der', 'Salat', 'салат', 'f'],
    ['der', 'Pullover', 'свитер', 't'], ['die', 'Jacke', 'куртка', 't'], ['das', 'Kleid', 'платье', 't'], ['der', 'Rock', 'юбка', 't'],
    ['das', 'Hemd', 'рубашка', 't'], ['der', 'Hut', 'шляпа', 't'], ['die', 'Tasche', 'сумка', 't'], ['das', 'Buch', 'книга', 't'],
    ['das', 'Handy', 'телефон', 't'], ['der', 'Computer', 'компьютер', 't'], ['die', 'Uhr', 'часы', 't'], ['der', 'Schlüssel', 'ключ', 't'],
    ['das', 'Fahrrad', 'велосипед', 'tv'], ['das', 'Auto', 'машина', 'tv'], ['der', 'Bus', 'автобус', 'v'], ['die', 'U-Bahn', 'метро', 'v'],
    ['der', 'Zug', 'поезд', 'v'], ['die', 'Straßenbahn', 'трамвай', 'v'], ['das', 'Taxi', 'такси', 'v'],
    ['der', 'Supermarkt', 'супермаркет', 'p'], ['die', 'Apotheke', 'аптека', 'p'], ['das', 'Kino', 'кино', 'p'], ['die', 'Schule', 'школа', 'p'],
    ['der', 'Park', 'парк', 'p'], ['das', 'Restaurant', 'ресторан', 'p'], ['die', 'Bank', 'банк', 'p'], ['das', 'Krankenhaus', 'больница', 'p'],
    ['die', 'Post', 'почта', 'p'], ['der', 'Bahnhof', 'вокзал', 'p'], ['das', 'Café', 'кафе', 'p'], ['die', 'Bäckerei', 'пекарня', 'p'],
    ['das', 'Büro', 'офис', 'p'], ['die', 'Küche', 'кухня', 'p'], ['der', 'Garten', 'сад', 'p'],
  ];
  const noun = tag => pick(N.filter(n => n[3].includes(tag)));
  const PEOPLE = [['der', 'Vater', 'отец'], ['die', 'Mutter', 'мама'], ['das', 'Kind', 'ребёнок'], ['der', 'Bruder', 'брат'],
    ['die', 'Schwester', 'сестра'], ['der', 'Freund', 'друг'], ['die', 'Freundin', 'подруга'], ['der', 'Lehrer', 'учитель'],
    ['die', 'Lehrerin', 'учительница'], ['der', 'Opa', 'дедушка'], ['die', 'Oma', 'бабушка'], ['der', 'Chef', 'шеф'], ['die', 'Kollegin', 'коллега']];

  /* ── русский род слов (часто не такой, как в немецком: das Bett — кровать, ж. р.) и падежи ── */
  const RG = { стол: 'm', стул: 'm', шкаф: 'm', кровать: 'f', диван: 'm', лампа: 'f', полка: 'f', холодильник: 'm', комод: 'm', кресло: 'n',
    яблоко: 'n', банан: 'm', хлеб: 'm', сыр: 'm', колбаса: 'f', яйцо: 'n', помидор: 'm', пирог: 'm', пицца: 'f', булочка: 'f', суп: 'm', салат: 'm',
    свитер: 'm', куртка: 'f', платье: 'n', юбка: 'f', рубашка: 'f', шляпа: 'f', сумка: 'f', книга: 'f', телефон: 'm', компьютер: 'm', часы: 'p', ключ: 'm',
    велосипед: 'm', машина: 'f', автобус: 'm', метро: 'n', поезд: 'm', трамвай: 'm', такси: 'n',
    супермаркет: 'm', аптека: 'f', кино: 'n', школа: 'f', парк: 'm', ресторан: 'm', банк: 'm', больница: 'f', почта: 'f', вокзал: 'm', кафе: 'n',
    пекарня: 'f', офис: 'm', кухня: 'f', сад: 'm', стена: 'f', бутылка: 'f', ваза: 'f', стакан: 'm', картина: 'f' };
  const RPRP = { шкаф: 'шкафу', сад: 'саду' };   // на шкафу, в саду
  const rg = w => RG[w] || 'm';
  const INDECL = /^(кино|кафе|такси|метро)$/;
  function rcase(w, c) {               // c: acc (вин.), ins (твор.), prp (предл.); только неодушевлённые
    const g = rg(w);
    if (INDECL.test(w)) return w;
    if (g === 'p') return { acc: w, ins: w.replace(/ы$/, 'ами'), prp: w.replace(/ы$/, 'ах') }[c];
    if (c === 'acc') return g === 'f' ? w.replace(/а$/, 'у').replace(/я$/, 'ю') : w;
    if (c === 'ins') {
      if (/а$/.test(w)) return w.slice(0, -1) + (/[жшчщц]$/.test(w.slice(0, -1)) ? 'ей' : 'ой');
      if (/я$/.test(w)) return w.slice(0, -1) + 'ей';
      if (/ь$/.test(w)) return g === 'f' ? w + 'ю' : w.slice(0, -1) + 'ем';
      if (/й$/.test(w)) return w.slice(0, -1) + 'ем';
      if (/[ое]$/.test(w)) return w + 'м';
      return w + 'ом';
    }
    if (RPRP[w]) return RPRP[w];
    if (/ия$/.test(w)) return w.slice(0, -1) + 'и';
    if (/[ая]$/.test(w)) return w.slice(0, -1) + 'е';
    if (/ь$/.test(w)) return w.slice(0, -1) + (g === 'f' ? 'и' : 'е');
    if (/[йо]$/.test(w)) return w.slice(0, -1) + 'е';
    if (/е$/.test(w)) return w;
    return w + 'е';
  }
  const ag = (forms, w) => forms[GI[rg(w)]];     // согласовать с русским словом: ag(['новый','новая','новое','новые'], 'лампа')
  const s_ = w => /^[сзшж][^аеёиоуыэюя]/.test(w) ? 'со' : 'с';
  // русский предлог места: wo — где? (предл./твор.), wohin — куда? (вин./твор.)
  const RPREP = { auf: ['на', 'prp', 'acc'], unter: ['под', 'ins', 'acc'], neben: ['рядом с', 'ins', 'ins'], vor: ['перед', 'ins', 'ins'], hinter: ['за', 'ins', 'acc'], an: ['на', 'prp', 'acc'] };
  function rPlace(prep, w, wohin) {
    const [pr, cWo, cWohin] = RPREP[prep], f = rcase(w, wohin ? cWohin : cWo);
    return (pr === 'рядом с' ? 'рядом ' + s_(f) : pr) + ' ' + f;
  }

  /* артикли по падежам: [der, die, das] */
  const ART = {
    def: { nom: ['der', 'die', 'das'], akk: ['den', 'die', 'das'], dat: ['dem', 'der', 'dem'] },
    ein: { nom: ['ein', 'eine', 'ein'], akk: ['einen', 'eine', 'ein'], dat: ['einem', 'einer', 'einem'] },
    kein: { nom: ['kein', 'keine', 'kein'], akk: ['keinen', 'keine', 'kein'], dat: ['keinem', 'keiner', 'keinem'] },
  };
  const gi = art => ({ der: 0, die: 1, das: 2 })[art];
  const POSS = { ich: 'mein', du: 'dein', er: 'sein', sie: 'ihr', es: 'sein', wir: 'unser', ihr: 'euer', siePl: 'ihr', Sie: 'Ihr' };
  const possForm = (base, art, cas) => {      // mein + окончание как у ein; euer → eure
    const end = ART.ein[cas][gi(art)].slice(3);   // ein-em, ein-e, ein-en
    const b = base === 'euer' && end ? 'eur' : base;
    return b + end;
  };
  // русские притяжательные: [м, ж, ср, мн] или неизменяемое слово
  const RPOSS = { ich: ['мой', 'моя', 'моё', 'мои'], du: ['твой', 'твоя', 'твоё', 'твои'], er: 'его', sie: 'её', es: 'его', wir: ['наш', 'наша', 'наше', 'наши'],
    ihr: ['ваш', 'ваша', 'ваше', 'ваши'], siePl: 'их', Sie: ['Ваш', 'Ваша', 'Ваше', 'Ваши'] };
  const rPoss = (p, w) => typeof RPOSS[p] === 'string' ? RPOSS[p] : ag(RPOSS[p], w);

  /* ── глаголы: [инфинитив, перевод, 3 л. ед. ч., haben/sein, Partizip II, продолжение предложения] ── */
  const V = [
    ['wohnen', 'жить', 'wohnt', 'hat', 'gewohnt', 'in Berlin'], ['lernen', 'учить', 'lernt', 'hat', 'gelernt', 'Deutsch'],
    ['machen', 'делать', 'macht', 'hat', 'gemacht', 'Sport'], ['spielen', 'играть', 'spielt', 'hat', 'gespielt', 'Fußball'],
    ['kaufen', 'покупать', 'kauft', 'hat', 'gekauft', 'Brot'], ['kochen', 'готовить', 'kocht', 'hat', 'gekocht', 'Suppe'],
    ['arbeiten', 'работать', 'arbeitet', 'hat', 'gearbeitet', 'im Büro'], ['warten', 'ждать', 'wartet', 'hat', 'gewartet', 'auf den Bus'],
    ['hören', 'слушать', 'hört', 'hat', 'gehört', 'Musik'], ['suchen', 'искать', 'sucht', 'hat', 'gesucht', 'den Schlüssel'],
    ['trinken', 'пить', 'trinkt', 'hat', 'getrunken', 'Kaffee'], ['essen', 'есть', 'isst', 'hat', 'gegessen', 'Pizza'],
    ['fahren', 'ехать', 'fährt', 'ist', 'gefahren', 'nach Hamburg'], ['schlafen', 'спать', 'schläft', 'hat', 'geschlafen', 'lange'],
    ['lesen', 'читать', 'liest', 'hat', 'gelesen', 'ein Buch'], ['sprechen', 'говорить', 'spricht', 'hat', 'gesprochen', 'Deutsch'],
    ['sehen', 'смотреть, видеть', 'sieht', 'hat', 'gesehen', 'einen Film'], ['nehmen', 'брать', 'nimmt', 'hat', 'genommen', 'den Bus'],
    ['helfen', 'помогать', 'hilft', 'hat', 'geholfen', 'der Oma'], ['kommen', 'приходить', 'kommt', 'ist', 'gekommen', 'nach Hause'],
    ['gehen', 'идти', 'geht', 'ist', 'gegangen', 'ins Kino'], ['schreiben', 'писать', 'schreibt', 'hat', 'geschrieben', 'eine E-Mail'],
    ['finden', 'находить', 'findet', 'hat', 'gefunden', 'den Weg'], ['tanzen', 'танцевать', 'tanzt', 'hat', 'getanzt', 'Salsa'],
    ['reisen', 'путешествовать', 'reist', 'ist', 'gereist', 'nach Italien'], ['fragen', 'спрашивать', 'fragt', 'hat', 'gefragt', 'den Lehrer'],
    ['öffnen', 'открывать', 'öffnet', 'hat', 'geöffnet', 'das Fenster'], ['laufen', 'бегать', 'läuft', 'ist', 'gelaufen', 'im Park'],
    ['waschen', 'мыть, стирать', 'wäscht', 'hat', 'gewaschen', 'das Auto'], ['treffen', 'встречать', 'trifft', 'hat', 'getroffen', 'Freunde'],
    ['bezahlen', 'платить', 'bezahlt', 'hat', 'bezahlt', 'die Rechnung'], ['besuchen', 'навещать', 'besucht', 'hat', 'besucht', 'die Oma'],
    ['verstehen', 'понимать', 'versteht', 'hat', 'verstanden', 'die Frage'], ['bekommen', 'получать', 'bekommt', 'hat', 'bekommen', 'einen Brief'],
    ['vergessen', 'забывать', 'vergisst', 'hat', 'vergessen', 'den Termin'], ['erzählen', 'рассказывать', 'erzählt', 'hat', 'erzählt', 'eine Geschichte'],
    ['studieren', 'учиться (в вузе)', 'studiert', 'hat', 'studiert', 'Medizin'], ['telefonieren', 'говорить по телефону', 'telefoniert', 'hat', 'telefoniert', 'mit Mama'],
    ['reparieren', 'чинить', 'repariert', 'hat', 'repariert', 'das Fahrrad'], ['geben', 'давать', 'gibt', 'hat', 'gegeben', 'dem Kind Geld'],
  ];
  // отделяемые: [инфинитив, перевод, приставка, корень-глагол (3 л.), haben/sein, Partizip II, продолжение]
  const SEP = [
    ['aufstehen', 'вставать', 'auf', 'steht', 'ist', 'aufgestanden', 'um sieben Uhr'], ['einkaufen', 'делать покупки', 'ein', 'kauft', 'hat', 'eingekauft', 'im Supermarkt'],
    ['anrufen', 'звонить', 'an', 'ruft', 'hat', 'angerufen', 'die Mama'], ['fernsehen', 'смотреть телевизор', 'fern', 'sieht', 'hat', 'ferngesehen', 'am Abend'],
    ['aufräumen', 'убирать', 'auf', 'räumt', 'hat', 'aufgeräumt', 'das Zimmer'], ['mitkommen', 'идти вместе', 'mit', 'kommt', 'ist', 'mitgekommen', 'ins Kino'],
    ['abholen', 'забирать', 'ab', 'holt', 'hat', 'abgeholt', 'die Kinder'], ['einladen', 'приглашать', 'ein', 'lädt', 'hat', 'eingeladen', 'die Freunde'],
    ['anfangen', 'начинать', 'an', 'fängt', 'hat', 'angefangen', 'mit der Arbeit'], ['aufmachen', 'открывать', 'auf', 'macht', 'hat', 'aufgemacht', 'das Fenster'],
    ['zumachen', 'закрывать', 'zu', 'macht', 'hat', 'zugemacht', 'die Tür'], ['ausgehen', 'выходить (развлечься)', 'aus', 'geht', 'ist', 'ausgegangen', 'am Samstag'],
  ];

  /* ── спряжение в Präsens ── */
  const TABLE = {
    sein: ['bin', 'bist', 'ist', 'sind', 'seid', 'sind'], haben: ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'],
    werden: ['werde', 'wirst', 'wird', 'werden', 'werdet', 'werden'], wissen: ['weiß', 'weißt', 'weiß', 'wissen', 'wisst', 'wissen'],
    können: ['kann', 'kannst', 'kann', 'können', 'könnt', 'können'], müssen: ['muss', 'musst', 'muss', 'müssen', 'müsst', 'müssen'],
    dürfen: ['darf', 'darfst', 'darf', 'dürfen', 'dürft', 'dürfen'], wollen: ['will', 'willst', 'will', 'wollen', 'wollt', 'wollen'],
    sollen: ['soll', 'sollst', 'soll', 'sollen', 'sollt', 'sollen'], mögen: ['mag', 'magst', 'mag', 'mögen', 'mögt', 'mögen'],
    möchten: ['möchte', 'möchtest', 'möchte', 'möchten', 'möchtet', 'möchten'],
  };
  const stemOf = inf => /[lr]n$/.test(inf) && !/en$/.test(inf) ? inf.slice(0, -1) : inf.slice(0, -2);
  const needE = st => /[td]$/.test(st) || /[^aeiouäöülrhmn][mn]$/.test(st);   // arbeit-et, öffn-et (но räum-t: перед m гласная)
  const sEnd = st => /(s|ß|z|x)$/.test(st);
  function conjRegular3(inf) { const st = stemOf(inf); return st + (needE(st) ? 'et' : 't'); }
  function conj(inf, p, er3) {
    if (TABLE[inf]) return TABLE[inf][slot(p)];
    const st = stemOf(inf), i = slot(p);
    const reg3 = st + (needE(st) ? 'et' : 't');
    const e3 = er3 || reg3;
    if (i === 0) return st + 'e';
    if (i === 3 || i === 5) return inf;
    if (i === 4) return reg3;
    if (i === 2) return e3;
    // du
    if (e3 === reg3) return st + (needE(st) ? 'est' : sEnd(st) ? 't' : 'st');
    if (/[td]$/.test(st) && !/et$/.test(e3) && /t$/.test(e3) && !/[td]t$/.test(e3)) return e3 + 'st';   // hält → hältst
    const base = e3.replace(/t$/, '');
    return base + (sEnd(base) ? 't' : 'st');
  }
  const IRREG3 = V.filter(v => conjRegular3(v[0]) !== v[2]);   // глаголы со сменой гласной
  const vRu = v => `${v[0]} — ${v[1]}`;
  const VM = V.filter(v => !/^(vergessen|bekommen|verstehen|wohnen|finden)$/.test(v[0]));        // после модальных: «должен понять / забыть» звучит странно
  const VF = VM.filter(v => !/^(öffnen|kommen|treffen|geben|bezahlen)$/.test(v[0]));              // Futur: «буду …»

  /* ── Präteritum ── */
  const PRAET = { gehen: 'ging', kommen: 'kam', fahren: 'fuhr', sehen: 'sah', finden: 'fand', bleiben: 'blieb', geben: 'gab', ziehen: 'zog',
    schreiben: 'schrieb', lesen: 'las', sprechen: 'sprach', nehmen: 'nahm', essen: 'aß', trinken: 'trank', schlafen: 'schlief', laufen: 'lief',
    helfen: 'half', treffen: 'traf', wissen: 'wusste', denken: 'dachte', bringen: 'brachte', kennen: 'kannte', haben: 'hatte', sein: 'war',
    werden: 'wurde', bekommen: 'bekam', verstehen: 'verstand', vergessen: 'vergaß', waschen: 'wusch', können: 'konnte', müssen: 'musste', dürfen: 'durfte', wollen: 'wollte', sollen: 'sollte', mögen: 'mochte' };
  function praet(inf, p) {
    const i = slot(p);
    let s = PRAET[inf];
    if (!s) { const st = stemOf(inf); s = st + (needE(st) ? 'ete' : 'te'); }
    const vowelEnd = /e$/.test(s);
    if (i === 0 || i === 2) return s;
    if (i === 1) return s + (vowelEnd ? 'st' : sEnd(s) || /[td]$/.test(s) ? 'est' : 'st');
    if (i === 3 || i === 5) return s + (vowelEnd ? 'n' : 'en');
    return s + (/[td]$/.test(s) ? 'et' : 't');      // fand → ihr fandet
  }

  /* ── Konjunktiv II ── */
  const K2 = { werden: 'würde', haben: 'hätte', sein: 'wäre', können: 'könnte', müssen: 'müsste', sollen: 'sollte', dürfen: 'dürfte' };
  const k2 = (inf, p) => { const s = K2[inf], i = slot(p); return inf === 'sein' ? ['wäre', 'wärst', 'wäre', 'wären', 'wärt', 'wären'][i] : [s, s + 'st', s, s + 'n', s + 't', s + 'n'][i]; };

  /* ── вспомогательные конструкторы ── */
  const G = (de, ans, ru, task, hint) => ({ type: 'g', de, ans: [].concat(ans), ru, task, hint });
  const C = (de, ans, wrong, ru, task, hint) => ({ type: 'c', de, ans: [ans], wrong: [...new Set(wrong.filter(w => w !== ans))].slice(0, 3), ru, task, hint });
  const O = (de, ru, task, hint) => ({ type: 'o', de, ru, task: task || 'Собери предложение: расставь слова в правильном порядке', hint });
  const persPick = list => pick(list || PERS);
  const S = p => cap(subj(p));

  /* ═════════════ генераторы по темам ═════════════ */
  const conjTask = (inf, p, tense) => `Поставь глагол «${inf}» в форму для ${who(p)}${tense ? ' — ' + tense : ' — Präsens (настоящее время)'}`;
  // sein / haben с продолжением: [по-немецки, перевод (лицо → предложение)]
  const SEIN_R = [['müde', p => say(p, gf(['устал', 'устала', 'устало', 'устали'], RP[p].g))], ['zu Hause', p => say(p, 'дома')],
    ['aus Polen', p => say(p, 'из Польши')], ['in Berlin', p => say(p, 'в Берлине')]];
  const HABEN_R = [['Hunger', p => say(p, HOTET[RP[p].ri] + ' есть')], ['Zeit', p => sent(RP[p].u + ' есть время') + '.'],
    ['ein Auto', p => sent(RP[p].u + ' есть машина') + '.'], ['zwei Kinder', p => sent(RP[p].u + ' двое детей') + '.']];
  function genConj(persons, withSein) {
    return () => {
      const p = persPick(persons);
      if (withSein && Math.random() < 0.3) {
        const inf = pick(['sein', 'haben']), r = pick(inf === 'sein' ? SEIN_R : HABEN_R);
        return G(`${S(p)} ___ ${r[0]}. (${inf})`, conj(inf, p), r[1](p), conjTask(inf, p), `${inf} — ${inf === 'sein' ? 'быть' : 'иметь'} · ${P[p]}`);
      }
      const v = pick(V);
      return G(`${S(p)} ___ ${v[5]}. (${v[0]})`, conj(v[0], p, v[2]), say(p, `${rPres(v[0], p)} ${rRest(v[0])}`), conjTask(v[0], p), `${vRu(v)} · ${P[p]}`);
    };
  }
  function genVokal() {
    const v = pick(IRREG3), p = pick(['du', 'er', 'sie', 'ich', 'wir']);
    return G(`${S(p)} ___ ${v[5]}. (${v[0]})`, conj(v[0], p, v[2]), say(p, `${rPres(v[0], p)} ${rRest(v[0])}`), conjTask(v[0], p),
      `${vRu(v)} · ${P[p]} — смена гласной только у du и er/sie/es`);
  }
  const RUM = { können: 'мочь, уметь', müssen: 'быть должным', dürfen: 'сметь, иметь разрешение', wollen: 'хотеть', sollen: 'быть должным (по указанию)', möchten: 'хотел бы' };
  // перевод модального глагола: «сегодня могу …», «мне сегодня можно …»
  function rModal(m, p, when, body) {
    const r = RP[p];
    if (m === 'dürfen') return sent(`${r.dat} ${when} можно ${body}`) + '.';
    const f = m === 'können' ? 'могу можешь может можем можете могут'.split(' ')[r.ri] : m === 'wollen' ? HOTET[r.ri]
      : m === 'möchten' ? gf(['хотел', 'хотела', 'хотело', 'хотели'], r.g) + ' бы'
      : gf(['должен', 'должна', 'должно', 'должны'], r.g, 'должен(-на)');
    return say(p, `${when} ${f} ${body}`);
  }
  function genModal(list) {
    return () => {
      const m = pick(list), p = persPick(), v = pick(VM);
      const ru = rModal(m, p, 'сегодня', `${rInfP(v[0])} ${rRest(v[0])}`);
      if (Math.random() < 0.6) return G(`${S(p)} ___ heute ${v[5]} ${v[0]}. (${m})`, conj(m, p), ru, conjTask(m, p),
        `${m} — ${RUM[m]} · ${P[p]}; второй глагол стоит в конце в инфинитиве`);
      return O(`${S(p)} ${conj(m, p)} heute ${v[5]} ${v[0]}.`, ru, `Собери предложение для ${who(p)}: модальный глагол на 2-м месте, инфинитив в конце`,
        `${m} (${RUM[m]}) + ${v[0]} (${v[1]})`);
    };
  }
  function genPerf(opts = {}) {
    return () => {
      const p = persPick(), useSep = Math.random() < 0.3;
      let inf, aux, part, rest, ru;
      if (useSep) { const s = pick(SEP.filter(x => x[0] !== 'ausgehen')); [inf, , , , aux, part, rest] = s; ru = `${s[0]} — ${s[1]}`; }   // не «gestern … am Samstag»
      else {
        let pool = V;
        if (opts.haben) pool = V.filter(v => v[3] === 'hat');
        if (opts.noge) pool = Math.random() < 0.6 ? V.filter(v => /^(be|ver|er|ent|emp|zer|ge)/.test(v[0]) && v[0] !== 'geben' && v[0] !== 'gehen' || /ieren$/.test(v[0])) : V;
        const v = pick(pool); [inf, , , aux, part, rest] = v; ru = vRu(v);
      }
      const auxInf = aux === 'ist' ? 'sein' : 'haben';
      return G(`${S(p)} ___ gestern ${rest} ___. (${inf})`, `${conj(auxInf, p)} … ${part}`, sent(`вчера ${RP[p].s} ${rPast(inf, p)} ${rRest(inf)}`) + '.',
        `Поставь «${inf}» в Perfekt для ${who(p)}: ${auxInf} в нужной форме + Partizip II в конце (два пропуска)`,
        `${ru} · ${P[p]} · вспомогательный: ${auxInf}`);
    };
  }
  function genSep() {
    const s = pick(SEP), p = persPick();
    const f = conj(s[0].slice(s[2].length), p, s[3]);
    const ru = say(p, `${rPres(s[0], p)} ${rRest(s[0])}`);
    if (Math.random() < 0.65) return G(`${S(p)} ___ ${s[6]} ___. (${s[0]})`, `${f} … ${s[2]}`, ru,
      `Поставь отделяемый глагол «${s[0]}» в форму для ${who(p)}: глагол на 2-м месте, приставка «${s[2]}» в конце (два пропуска)`, `${s[0]} — ${s[1]} · ${P[p]}`);
    return O(`${S(p)} ${f} ${s[6]} ${s[2]}.`, ru, 'Собери предложение: приставка уходит в конец', `${s[0]} — ${s[1]} · ${P[p]}`);
  }
  const IMP_WHO = { du: '«du» (ты — одному человеку)', ihr: '«ihr» (вы — нескольким людям)', Sie: '«Sie» (Вы — вежливо)' };
  function genImp() {
    const sep = Math.random() < 0.35, form = pick(['du', 'ihr', 'Sie']);
    let inf, er3, pre = '', rest, ru, full;
    if (sep) { const s = pick(SEP.filter(x => x[4] === 'hat')); inf = s[0].slice(s[2].length); er3 = s[3]; pre = s[2]; rest = s[6]; ru = `${s[0]} — ${s[1]}`; full = s[0]; }
    else { const v = pick(V.filter(x => !/^(bekommen|vergessen|verstehen|wohnen|finden)$/.test(x[0]))); inf = v[0]; er3 = v[2]; rest = v[5]; ru = vRu(v); full = v[0]; }
    let verb;
    if (form === 'Sie') verb = inf;
    else if (form === 'ihr') verb = conj(inf, 'ihr', er3);
    else {
      const st = stemOf(inf), reg3 = conjRegular3(inf);
      if (er3 !== reg3 && /[iI]/.test(er3) && !/[äöü]/.test(er3)) verb = er3.replace(/t$/, '');      // nimmt → nimm, liest → lies
      else verb = st + (needE(st) ? 'e' : '');
    }
    const word = cap(verb) + (form === 'Sie' ? ' Sie' : '');
    const hint = (pre ? pre : '') + inf;
    const imp = rImp(full), tr = `${cap(form === 'du' ? imp : impPl(imp))}, пожалуйста, ${rRest(full)}!`;
    if (pre) return G(`___ bitte ${rest} ___! (${hint}, ${form})`, `${word} … ${pre}`, tr,
      `Образуй повелительное наклонение (Imperativ) для ${IMP_WHO[form]}; приставка «${pre}» в конце`, `${ru} · просьба к «${form}»`);
    return G(`___ bitte ${rest}! (${hint}, ${form})`, word, tr,
      `Образуй повелительное наклонение (Imperativ) от «${hint}» для ${IMP_WHO[form]}${form === 'Sie' ? ' (глагол + Sie)' : ''}`, `${ru} · просьба к «${form}»`);
  }
  const UST = 'устаю устаёшь устаёт устаём устаёте устают'.split(' '), NACHN = 'начинаю начинаешь начинает начинаем начинаете начинают'.split(' ');
  const WERDEN_R = [['morgen 30', p => sent(`${RP[p].dat} завтра исполнится 30`) + '.'], ['im Mai 18', p => sent(`${RP[p].dat} в мае исполнится 18`) + '.'],
    ['bald 20', p => sent(`${RP[p].dat} скоро исполнится 20`) + '.'], ['schnell müde', p => say(p, `быстро ${UST[RP[p].ri]}`)], ['schnell nervös', p => say(p, `быстро ${NACHN[RP[p].ri]} нервничать`)]];
  function genWerden() {
    const p = persPick(), r = pick(WERDEN_R);
    return G(`${S(p)} ___ ${r[0]}. (werden)`, conj('werden', p), r[1](p), conjTask('werden', p), `werden — становиться · ${P[p]}`);
  }
  const PSEIN_R = [['gestern müde', p => sent(`вчера ${RP[p].s} ${gf(['устал', 'устала', 'устало', 'устали'], RP[p].g)}`)],
    ['letzte Woche krank', p => sent(`на прошлой неделе ${RP[p].s} ${gf(['болел', 'болела', 'болело', 'болели'], RP[p].g)}`)],
    ['im Urlaub in Spanien', p => sent(`в отпуске ${RP[p].s} ${gf(['был', 'была', 'было', 'были'], RP[p].g)} в Испании`)],
    ['gestern im Kino', p => sent(`вчера ${RP[p].s} ${gf(['был', 'была', 'было', 'были'], RP[p].g)} в кино`)]];
  const PHABEN_R = [['gestern keine Zeit', p => sent(`вчера ${RP[p].u} не было времени`)], ['letzte Woche Fieber', p => sent(`на прошлой неделе ${RP[p].u} была температура`)],
    ['früher ein Auto', p => sent(`раньше ${RP[p].u} была машина`)], ['gestern Kopfschmerzen', p => sent(`вчера ${RP[p].u} болела голова`)]];
  function genPraetSeinHaben() {
    const p = persPick(), inf = pick(['sein', 'haben']), r = pick(inf === 'sein' ? PSEIN_R : PHABEN_R);
    return G(`${S(p)} ___ ${r[0]}. (${inf})`, praet(inf, p), r[1](p) + '.', conjTask(inf, p, 'Präteritum (прошедшее время)'), `${inf} в прошедшем (Präteritum) · ${P[p]}`);
  }
  function rModalPast(m, p, body) {
    const r = RP[p];
    if (m === 'dürfen') return sent(`вчера ${r.dat} можно было ${body}`) + '.';
    const f = m === 'können' ? gf(['мог', 'могла', 'могло', 'могли'], r.g) : m === 'wollen' ? gf(['хотел', 'хотела', 'хотело', 'хотели'], r.g)
      : gf(['должен был', 'должна была', 'должно было', 'должны были'], r.g, 'должен(-на) был(а)');
    return sent(`вчера ${r.s} ${f} ${body}`) + '.';
  }
  function genPraetModal() {
    const m = pick(['können', 'müssen', 'dürfen', 'wollen', 'sollen']), p = persPick(), v = pick(VM);
    return G(`Gestern ___ ${subj(p)} ${v[5]} ${v[0]}. (${m})`, praet(m, p), rModalPast(m, p, `${rInfP(v[0])} ${rRest(v[0])}`),
      conjTask(m, p, 'Präteritum (прошедшее время)'), `${m} — Präteritum · ${P[p]} (без умляута, + -te)`);
  }
  function genPraet() {
    const pool = V.filter(v => PRAET[v[0]] || !IRREG3.includes(v)), v = pick(pool), p = persPick();
    return G(`Gestern ___ ${subj(p)} ${v[5]}. (${v[0]})`, praet(v[0], p, v), sent(`вчера ${RP[p].s} ${rPast(v[0], p)} ${rRest(v[0])}`) + '.',
      conjTask(v[0], p, 'Präteritum (прошедшее время)'), `${vRu(v)} · ${P[p]} · ${PRAET[v[0]] ? 'неправильный глагол' : 'правильный: основа + -te'}`);
  }
  const K2HABEN = [['gern mehr Zeit', 'больше времени'], ['gern einen Hund', 'собаку'], ['gern ein großes Haus', 'большой дом']];
  const K2SEIN = [['jetzt gern am Meer', p => say(p, `с удовольствием ${gf(['был', 'была', 'было', 'были'], RP[p].g)} бы сейчас на море`)],
    ['gern reich', p => say(p, `${gf(['хотел', 'хотела', 'хотело', 'хотели'], RP[p].g)} бы быть ${gf(['богатым', 'богатой', 'богатым', 'богатыми'], RP[p].g, 'богатым(-ой)')}`)],
    ['gern in Urlaub', p => say(p, `с удовольствием ${gf(['был', 'была', 'было', 'были'], RP[p].g)} бы в отпуске`)]];
  function genK2() {
    const p = persPick(), r = Math.random();
    if (r < 0.4) {
      const v = pick(VM);
      return G(`${S(p)} ___ gern ${v[5]} ${v[0]}. (werden)`, k2('werden', p), say(p, `с удовольствием ${rPast(v[0], p)} бы ${rRest(v[0])}`),
        conjTask('werden', p, 'Konjunktiv II (würde)'), `würde + инфинитив = «бы» · ${P[p]}`);
    }
    if (r < 0.7) {
      const h = pick(K2HABEN);
      return G(`${S(p)} ___ ${h[0]}. (haben)`, k2('haben', p), sent(`${RP[p].dat} хотелось бы ${h[1]}`) + '.', conjTask('haben', p, 'Konjunktiv II (hätte)'), `hätte = «имел бы» · ${P[p]}`);
    }
    const s = pick(K2SEIN);
    return G(`${S(p)} ___ ${s[0]}. (sein)`, k2('sein', p), s[1](p), conjTask('sein', p, 'Konjunktiv II (wäre)'), `wäre = «был бы» · ${P[p]}`);
  }
  function genRat() {
    const p = pick(['du', 'Sie', 'ihr', 'wir']), m = p === 'wir' ? 'können' : 'sollen', v = pick(VM);
    const body = `${rInfP(v[0])} ${rRest(v[0])}`;
    const ru = p === 'wir' ? sent(`мы могли бы ${body}`) + '.' : sent(`${{ du: 'тебе', Sie: 'Вам', ihr: 'вам всем' }[p]} стоило бы ${body}`) + '.';
    return G(`${S(p)} ___ ${v[5]} ${v[0]}. (${m}, Konjunktiv II)`, k2(m, p), ru, conjTask(m, p, 'Konjunktiv II'),
      p === 'wir' ? 'könnten — предложение «мы могли бы»' : 'solltest/sollten — совет «тебе (Вам) стоило бы»');
  }

  /* артикли и падежи */
  function genDer() {
    const n = pick(N), w = ART.def.nom;
    return C(`___ ${n[1]} ist neu.`, cap(n[0]), w.map(cap), `${cap(n[2])} ${ag(['новый', 'новая', 'новое', 'новые'], n[2])}.`,
      'Выбери правильный определённый артикль (der, die или das)', `${n[1]} — ${n[2]}`);
  }
  function genEin() {
    const n = pick(N.filter(x => !x[3].includes('p'))), neg = Math.random() < 0.4;
    const t = neg ? 'kein' : 'ein';
    return G(`Das ist ___ ${n[1]}. (${t})`, ART[t].nom[gi(n[0])], `Это ${neg ? 'не ' : ''}${n[2]}.`,
      `Поставь «${t}» в нужную форму по роду слова «${n[1]}» (Nominativ)`, `${n[0]} ${n[1]} — ${n[2]}`);
  }
  const AKK_V = { 'Ich kaufe': ['Я покупаю', 'Я не покупаю', 'acc'], 'Ich brauche': ['Мне нужен', 'Мне не нужен', 'need'], 'Wir suchen': ['Мы ищем', 'Мы не ищем', 'acc'],
    'Ich nehme': ['Я беру', 'Я не беру', 'acc'], 'Hast du': ['У тебя есть', null, 'nom'] };
  const NEED = ['нужен', 'нужна', 'нужно', 'нужны'];
  function genAkk() {
    const n = pick(N.filter(x => /[tf]/.test(x[3]))), verb = pick(Object.keys(AKK_V));
    let t = pick(['ein', 'kein', 'def']);
    if (verb === 'Hast du' && t === 'kein') t = 'ein';
    const base = t === 'def' ? 'der/die/das' : t, [ruV, ruNeg, how] = AKK_V[verb], w = n[2];
    const ru = how === 'need' ? `Мне ${t === 'kein' ? 'не ' : ''}${ag(NEED, w)} ${w}.`
      : how === 'nom' ? `У тебя есть ${w}?` : `${t === 'kein' ? ruNeg : ruV} ${rcase(w, 'acc')}.`;
    return G(`${verb} ___ ${n[1]}${verb === 'Hast du' ? '?' : '.'} (${base})`, ART[t].akk[gi(n[0])], ru,
      `Поставь артикль в Akkusativ (кого? что?). Меняется только мужской род: der → den, ein → einen`, `${n[0]} ${n[1]} — ${n[2]} · кого? что? → Akkusativ`);
  }
  function genWoDat() {
    if (Math.random() < 0.5) {
      const thing = pick(N.filter(x => x[3] === 't')), furn = pick(N.filter(x => x[3].includes('m'))), prep = pick(['auf', 'unter', 'neben', 'vor', 'hinter']);
      return G(`${cap(thing[0])} ${thing[1]} liegt ${prep} ___ ${furn[1]}. (${furn[0]})`, ART.def.dat[gi(furn[0])], `${cap(thing[2])} ${thing[2] === 'часы' ? 'лежат' : 'лежит'} ${rPlace(prep, furn[2])}.`,
        `Где? → Dativ. Поставь «${furn[0]}» в Dativ (der → dem, die → der, das → dem)`, `${prep} + Dativ (где?) · ${furn[0]} ${furn[1]} — ${furn[2]}`);
    }
    const place = pick(N.filter(x => x[3] === 'p')), prep = pick(['vor', 'neben', 'hinter']);
    return G(`Ich warte ${prep} ___ ${place[1]}. (${place[0]})`, ART.def.dat[gi(place[0])], `Я жду ${rPlace(prep, place[2])}.`,
      `Где? → Dativ. Поставь «${place[0]}» в Dativ`, `${prep} + Dativ (где?) · ${place[1]} — ${place[2]}`);
  }
  function genMit() {
    const v = pick(N.filter(x => x[3].includes('v')));
    return G(`Ich fahre mit ___ ${v[1]}. (${v[0]})`, ART.def.dat[gi(v[0])], `Я еду на ${rcase(v[2], 'prp')}.`, `После «mit» всегда Dativ. Поставь «${v[0]}» в Dativ`, `mit + Dativ · ${v[1]} — ${v[2]}`);
  }
  function genWechsel() {
    const thing = pick(N.filter(x => x[3] === 't' && !x[3].includes('v'))), furn = pick(N.filter(x => x[3].includes('m'))), prep = pick(['auf', 'unter', 'neben', 'vor', 'hinter']);
    const wohin = Math.random() < 0.5;
    if (wohin) return G(`Ich lege ${thing[0] === 'der' ? 'den' : thing[0]} ${thing[1]} ${prep} ___ ${furn[1]}. (${furn[0]})`, ART.def.akk[gi(furn[0])],
      `Я кладу ${rcase(thing[2], 'acc')} ${rPlace(prep, furn[2], true)}.`, `Куда? (движение) → Akkusativ. Поставь «${furn[0]}» в нужную форму`, `Wohin? (куда кладу) → Akkusativ · ${furn[1]} — ${furn[2]}`);
    return G(`${cap(thing[0])} ${thing[1]} liegt ${prep} ___ ${furn[1]}. (${furn[0]})`, ART.def.dat[gi(furn[0])],
      `${cap(thing[2])} ${thing[2] === 'часы' ? 'лежат' : 'лежит'} ${rPlace(prep, furn[2])}.`, `Где? (место) → Dativ. Поставь «${furn[0]}» в нужную форму`, `Wo? (где лежит) → Dativ · ${furn[1]} — ${furn[2]}`);
  }
  function genStellen() {
    const items = [['die', 'Flasche', 'бутылка', 'stehen', 'stellen'], ['die', 'Vase', 'ваза', 'stehen', 'stellen'], ['das', 'Glas', 'стакан', 'stehen', 'stellen'],
      ['das', 'Buch', 'книга', 'liegen', 'legen'], ['der', 'Schlüssel', 'ключ', 'liegen', 'legen'], ['das', 'Handy', 'телефон', 'liegen', 'legen'],
      ['das', 'Bild', 'картина', 'hängen', 'hängen'], ['die', 'Jacke', 'куртка', 'hängen', 'hängen']];
    const it = pick(items), furn = it[3] === 'hängen' ? ['die', 'Wand', 'стена'] : pick(N.filter(x => x[3].includes('m')));
    const prep = it[3] === 'hängen' ? 'an' : pick(['auf', 'neben', 'unter']);
    const state = Math.random() < 0.5;
    const conj3 = { stehen: 'steht', liegen: 'liegt', hängen: 'hängt', stellen: 'stellt', legen: 'legt' };
    if (state) return C(`${cap(it[0])} ${it[1]} ___ ${prep} ${ART.def.dat[gi(furn[0])]} ${furn[1]}.`, conj3[it[3]], ['steht', 'stellt', 'liegt', 'legt', 'hängt'],
      `${cap(it[2])} ${{ stehen: 'стоит', liegen: 'лежит', hängen: 'висит' }[it[3]]} ${rPlace(prep, furn[2])}.`,
      'Где находится? Выбери глагол состояния (stehen / liegen / hängen)', `Wo? (где — состояние) · ${it[1]} — ${it[2]}`);
    const ich = { stellen: 'stelle', legen: 'lege', hängen: 'hänge' }[it[4]];
    return C(`Ich ___ ${it[0] === 'der' ? 'den' : it[0]} ${it[1]} ${prep} ${ART.def.akk[gi(furn[0])]} ${furn[1]}.`, ich, ['stelle', 'stehe', 'lege', 'liege', 'hänge'],
      `Я ${{ stellen: 'ставлю', legen: 'кладу', hängen: 'вешаю' }[it[4]]} ${rcase(it[2], 'acc')} ${rPlace(prep, furn[2], true)}.`,
      'Куда кладу/ставлю? Выбери глагол действия (stellen / legen / hängen)', `Wohin? (куда — действие) · ${it[1]} — ${it[2]}`);
  }
  function genPoss(persons) {
    return () => {
      const p = pick(persons), n = pick(N.filter(x => /[tm]/.test(x[3])));
      const owner = { ich: 'ich', du: 'du', er: 'er', sie: 'sie', wir: 'wir', ihr: 'ihr', Sie: 'Sie' }[p];
      return G(`Das ist ___ ${n[1]}. (${owner} → ${POSS[p]})`, possForm(POSS[p], n[0], 'nom'), `Это ${rPoss(p, n[2])} ${n[2]}.`,
        `Поставь притяжательное «${POSS[p]}» (от «${subj(p)}» — ${WHO[p]}) с правильным окончанием по роду слова «${n[1]}»`,
        `${POSS[p]} — притяжательное от «${owner}» · ${n[0]} ${n[1]} — ${n[2]}`);
    };
  }
  const PEOPLE_R = { Vater: ['m', 'отцу'], Mutter: ['f', 'маме'], Kind: ['m', 'ребёнку'], Bruder: ['m', 'брату'], Schwester: ['f', 'сестре'], Freund: ['m', 'другу'],
    Freundin: ['f', 'подруге'], Lehrer: ['m', 'учителю'], Lehrerin: ['f', 'учительнице'], Opa: ['m', 'дедушке'], Oma: ['f', 'бабушке'], Chef: ['m', 'шефу'], Kollegin: ['f', 'коллеге'] };
  const RPOSS_DAT = { ich: ['моему', 'моей'], du: ['твоему', 'твоей'], er: 'его', sie: 'её', wir: ['нашему', 'нашей'] };
  function genPossDat() {
    const p = pick(['ich', 'du', 'er', 'sie', 'wir']), pers = pick(PEOPLE), thing = pick(N.filter(x => x[3] === 't'));
    const [pg, pdat] = PEOPLE_R[pers[1]], pd = typeof RPOSS_DAT[p] === 'string' ? RPOSS_DAT[p] : RPOSS_DAT[p][pg === 'f' ? 1 : 0];
    return G(`Ich schenke ___ ${pers[1]} ${thing[0] === 'der' ? 'einen' : thing[0] === 'die' ? 'eine' : 'ein'} ${thing[1]}. (${POSS[p]})`, possForm(POSS[p], pers[0], 'dat'),
      `Я дарю ${pd} ${pdat} ${rcase(thing[2], 'acc')}.`,
      `Кому дарю? → Dativ. Поставь «${POSS[p]}» (от «${subj(p)}» — ${WHO[p]}) в Dativ (-em для der/das, -er для die)`, `кому? → Dativ · ${pers[0]} ${pers[1]} — ${pers[2]}`);
  }
  function genIndef() {
    const n = pick(N.filter(x => /[tf]/.test(x[3]))), neg = Math.random() < 0.4, w = n[2];
    const pron = neg ? ['keinen', 'keine', 'keins'] : ['einen', 'eine', 'eins'];
    const de = neg ? `Hast du ${ART.ein.akk[gi(n[0])]} ${n[1]}? – Nein, ich habe ___. (kein-)` : `Ich brauche ${ART.ein.akk[gi(n[0])]} ${n[1]}. Hast du ___? (ein-)`;
    const ru = neg ? `У тебя есть ${w}? — Нет, у меня нет.` : `Мне ${ag(NEED, w)} ${w}. У тебя есть?`;
    return G(de, pron[gi(n[0])], ru, `Замени существительное местоимением: einen/eine/eins (или keinen/keine/keins) по роду`,
      `${n[0]} ${n[1]} — ${n[2]} · вместо существительного — местоимение`);
  }
  function genPronEr() {
    const n = pick(N), r = { der: 'Er', die: 'Sie', das: 'Es' }[n[0]];
    return C(`Wo ist ${n[0]} ${n[1]}? – ___ ist hier.`, r, ['Er', 'Sie', 'Es'], `Где ${n[2]}? — ${ag(['Он', 'Она', 'Оно', 'Они'], n[2])} здесь.`,
      'Замени существительное личным местоимением по роду НЕМЕЦКОГО слова: der → er, die → sie, das → es', `${n[0]} ${n[1]} — ${n[2]}`);
  }
  const PRON = { akk: { ich: 'mich', du: 'dich', er: 'ihn', sie: 'sie', es: 'es', wir: 'uns', ihr: 'euch', Sie: 'Sie' }, dat: { ich: 'mir', du: 'dir', er: 'ihm', sie: 'ihr', es: 'ihm', wir: 'uns', ihr: 'euch', Sie: 'Ihnen' } };
  function genPron(cas) {
    return () => {
      const p = pick(['ich', 'du', 'er', 'sie', 'wir', 'ihr', 'Sie']), r = RP[p];
      const frames = cas === 'akk' ? [['Ich besuche ___ morgen.', 'besuchen (+ Akk.)', `Я навещу ${r.acc} завтра.`], ['Ich sehe ___ jeden Tag.', 'sehen (+ Akk.)', `Я вижу ${r.acc} каждый день.`],
        ['Wir laden ___ ein.', 'einladen (+ Akk.)', `Мы приглашаем ${r.acc}.`], ['Das Geschenk ist für ___.', 'für (+ Akk.)', `Подарок для ${r.gn}.`]]
        : [['Ich helfe ___ gern.', 'helfen (+ Dat.)', `Я охотно помогаю ${r.dat}.`], ['Das Buch gefällt ___.', 'gefallen (+ Dat.)', `${cap(r.dat)} нравится книга.`],
          ['Ich danke ___.', 'danken (+ Dat.)', `Я благодарю ${r.acc}.`], ['Ich gebe ___ das Geld.', 'geben (кому? + Dat.)', `Я даю ${r.dat} деньги.`]];
      const f = pick(frames.filter(x => !((p === 'ich' || p === 'wir') && /^(Ich|Wir) /.test(x[0]))));   // не «ich danke uns»
      return G(`${f[0]} (${p})`, PRON[cas][p], f[2], `Поставь местоимение ${who(p)} в ${cas === 'akk' ? 'Akkusativ: mich, dich, ihn …' : 'Dativ: mir, dir, ihm …'}`,
        `${f[1]} · «${p}» в ${cas === 'akk' ? 'Akkusativ (кого?)' : 'Dativ (кому?)'}`);
    };
  }
  function genRefl() {
    // [sich + глагол, корень, 3 л. ед. ч., продолжение, русский глагол по лицам, русское продолжение, наречие перед глаголом]
    const verbs = [['sich waschen', 'waschen', 'wäscht', 'jeden Morgen', 'моюсь моешься моется моемся моетесь моются', 'каждое утро'],
      ['sich beeilen', 'beeilen', null, 'heute', 'тороплюсь торопишься торопится торопимся торопитесь торопятся', '', 'сегодня'],
      ['sich freuen', 'freuen', null, 'auf den Urlaub', 'жду ждёшь ждёт ждём ждёте ждут', 'отпуска с радостью'],
      ['sich treffen', 'treffen', 'trifft', 'mit Freunden', 'встречаюсь встречаешься встречается встречаемся встречаетесь встречаются', 'с друзьями'],
      ['sich ärgern', 'ärgern', null, 'über den Stau', 'злюсь злишься злится злимся злитесь злятся', 'из-за пробки'],
      ['sich interessieren', 'interessieren', null, 'für Sport', 'интересуюсь интересуешься интересуется интересуемся интересуетесь интересуются', 'спортом'],
      ['sich bewegen', 'bewegen', null, 'zu wenig', 'двигаюсь двигаешься двигается двигаемся двигаетесь двигаются', '', 'слишком мало']];
    const v = pick(verbs), p = persPick(['ich', 'du', 'er', 'sie', 'wir', 'ihr', 'Sie']);
    const REFL = { ich: 'mich', du: 'dich', er: 'sich', sie: 'sich', wir: 'uns', ihr: 'euch', Sie: 'sich' };
    const rForms = v[4].split(' ');
    return G(`${S(p)} ${conj(v[1], p, v[2])} ___ ${v[3]}. (sich)`, REFL[p], say(p, `${v[6] || ''} ${rForms[RP[p].ri]} ${v[5]}`),
      `Поставь возвратное местоимение «sich» в форму для ${who(p)}: mich, dich, sich, uns, euch, sich`, `${v[0]} · ${P[p]}`);
  }
  /* сравнение */
  const KOMP = { schnell: ['schneller', 'schnellsten', 'быстрый'], groß: ['größer', 'größten', 'большой'], klein: ['kleiner', 'kleinsten', 'маленький'], alt: ['älter', 'ältesten', 'старый'],
    jung: ['jünger', 'jüngsten', 'молодой'], teuer: ['teurer', 'teuersten', 'дорогой'], billig: ['billiger', 'billigsten', 'дешёвый'], lang: ['länger', 'längsten', 'длинный'],
    warm: ['wärmer', 'wärmsten', 'тёплый'], kalt: ['kälter', 'kältesten', 'холодный'], gut: ['besser', 'besten', 'хороший'], hoch: ['höher', 'höchsten', 'высокий'], schön: ['schöner', 'schönsten', 'красивый'] };
  // русское сравнение и превосходная степень
  const KOMP_R = { schnell: ['быстрее', 'самое быстрое'], groß: ['больше', 'самое большое'], klein: ['меньше', 'самое маленькое'], alt: ['старше', 'самое старое'],
    jung: ['младше', 'самое молодое'], teuer: ['дороже', 'самое дорогое'], billig: ['дешевле', 'самое дешёвое'], lang: ['длиннее', 'самое длинное'],
    warm: ['теплее', 'самое тёплое'], kalt: ['холоднее', 'самое холодное'], gut: ['лучше', 'самое лучшее'], hoch: ['выше', 'самое высокое'], schön: ['красивее', 'самое красивое'] };
  const KOMPF = [['Das Auto ist ___ als das Fahrrad.', ['schnell', 'teuer'], 'Машина {}, чем велосипед.'], ['Mein Opa ist ___ als mein Vater.', ['alt'], 'Мой дедушка {}, чем мой отец.'],
    ['Meine Schwester ist ___ als ich.', ['jung', 'alt', 'groß', 'klein'], 'Моя сестра {}, чем я.'],
    ['Im Sommer ist es ___ als im Winter.', ['warm'], 'Летом {}, чем зимой.'], ['Im Winter ist es ___ als im Sommer.', ['kalt'], 'Зимой {}, чем летом.'],
    ['Der Berg ist ___ als das Haus.', ['hoch'], 'Гора {}, чем дом.'], ['Das Hotel ist ___ als die Jugendherberge.', ['teuer', 'schön'], 'Отель {}, чем хостел.'],
    ['Das Fahrrad ist ___ als das Auto.', ['billig'], 'Велосипед {}, чем машина.'], ['Der Film ist ___ als das Buch.', ['lang', 'gut'], 'Фильм {}, чем книга.']];
  function genKomp() {
    if (Math.random() < 0.7) {
      const f = pick(KOMPF), a = pick(f[1]);
      const ra = f[0].startsWith('Meine Schwester') && (a === 'groß' || a === 'klein') ? (a === 'groß' ? 'выше' : 'ниже') : KOMP_R[a][0];
      return G(`${f[0]} (${a})`, KOMP[a][0], f[2].replace('{}', ra), `Поставь прилагательное «${a}» в сравнительную степень (Komparativ)`, `${a} — ${KOMP[a][2]} · сравнение: -er + als`);
    }
    const a = pick(Object.keys(KOMP));
    return G(`Was ist am ___? (${a})`, KOMP[a][1], a === 'gut' ? 'Что лучше всего?' : `Что ${KOMP_R[a][1]}?`, `Поставь «${a}» в превосходную степень (am …sten)`, `${a} — ${KOMP[a][2]} · превосходная: am …sten`);
  }
  /* окончания прилагательных */
  const ADJ = [['neu', 'новый'], ['alt', 'старый'], ['groß', 'большой'], ['klein', 'маленький'], ['schön', 'красивый'], ['rot', 'красный'], ['blau', 'синий'], ['billig', 'дешёвый'], ['warm', 'тёплый'], ['schwarz', 'чёрный']];
  // русские формы: им. м/ж/ср/мн, вин. ж, твор. м/ср, твор. ж, твор. мн
  const hard = st => [st + 'ый', st + 'ая', st + 'ое', st + 'ые', st + 'ую', st + 'ым', st + 'ой', st + 'ыми'];
  const ADJ_R = { neu: hard('нов'), alt: hard('стар'), groß: 'большой большая большое большие большую большим большой большими'.split(' '),
    klein: 'маленький маленькая маленькое маленькие маленькую маленьким маленькой маленькими'.split(' '), schön: hard('красив'), rot: hard('красн'),
    blau: 'синий синяя синее синие синюю синим синей синими'.split(' '), billig: hard('дешёв'), warm: hard('тёпл'), schwarz: hard('чёрн') };
  const DOROG = ['дорогой', 'дорогая', 'дорогое', 'дорогие'];
  function adjR(a, w, cas) {
    const F = ADJ_R[a], g = rg(w);
    if (cas === 'nom') return ag(F, w);
    if (cas === 'acc') return g === 'f' ? F[4] : ag(F, w);
    return g === 'f' ? F[6] : g === 'p' ? F[7] : F[5];
  }
  function genAdj(kind) {
    return () => {
      const a = pick(ADJ), n = pick(N.filter(x => x[3].includes('t') && !x[3].includes('v'))), g = gi(n[0]), cas = pick(['nom', 'akk', 'dat']), w = n[2];
      const art = kind === 'def' ? ART.def[cas][g] : ART.ein[cas][g];
      let end;
      if (kind === 'def') end = cas === 'nom' || (cas === 'akk' && g !== 0) ? 'e' : 'en';
      else end = cas === 'dat' ? 'en' : cas === 'akk' && g === 0 ? 'en' : ['er', 'e', 'es'][g];
      const frame = { nom: kind === 'def' ? `${cap(art)} ___ ${n[1]} ist teuer.` : `Das ist ${art} ___ ${n[1]}.`, akk: `Ich kaufe ${art} ___ ${n[1]}.`, dat: `Ich bin mit ${art} ___ ${n[1]} zufrieden.` }[cas];
      const ru = { nom: kind === 'def' ? `${cap(adjR(a[0], w, 'nom'))} ${w} ${ag(DOROG, w)}.` : `Это ${adjR(a[0], w, 'nom')} ${w}.`,
        akk: `Я покупаю ${adjR(a[0], w, 'acc')} ${rcase(w, 'acc')}.`, dat: `Я доволен(-льна) ${adjR(a[0], w, 'ins')} ${rcase(w, 'ins')}.` }[cas];
      const casName = { nom: 'Nominativ', akk: 'Akkusativ', dat: 'Dativ' }[cas];
      return G(`${frame} (${a[0]})`, a[0] + end, ru, `Добавь к прилагательному «${a[0]}» правильное окончание (${kind === 'def' ? 'после der/die/das' : 'после ein/eine'}, ${casName})`,
        `${a[0]} — ${a[1]} · ${n[0]} ${n[1]} — ${n[2]} · ${casName}`);
    };
  }
  /* weil / dass / wenn */
  const CL = [ // [подлежащее, середина, глагол (форма), инфинитив, русский, подходящие MAINS (weil), подходящие WENN_RES, годится для «Ich hoffe / Es ist schön, dass»]
    ['ich', 'krank', 'bin', 'sein', 'я болен(-льна)', [0, 1, 3], [0, 3], 0], ['ich', 'keine Zeit', 'habe', 'haben', 'у меня нет времени', [1, 0], [3, 2], 0], ['er', 'viel', 'arbeitet', 'arbeiten', 'он много работает', [4], [2], 0],
    ['es', 'heute', 'regnet', 'regnen', 'сегодня идёт дождь', [0, 1, 2], [0, 3], 0], ['wir', 'Deutsch', 'lernen', 'lernen', 'мы учим немецкий', [0, 1], [0], 1], ['sie', 'in Berlin', 'wohnt', 'wohnen', 'она живёт в Берлине', [4], [2], 0],
    ['du', 'müde', 'bist', 'sein', 'ты устал(а)', [0, 2], [0], 0], ['der Bus', 'Verspätung', 'hat', 'haben', 'автобус опаздывает', [1, 3], [3, 2], 0], ['ich', 'den Schlüssel', 'suche', 'suchen', 'я ищу ключ', [1], [3], 0],
    ['das Wetter', 'schön', 'ist', 'sein', 'погода хорошая', [3], [1, 2], 1], ['meine Mutter', 'heute', 'kommt', 'kommen', 'мама сегодня приходит', [0, 2], [0], 1], ['ihr', 'Hunger', 'habt', 'haben', 'вы голодны', [3], [2], 0],
  ];
  const CL_WHO = { ich: 'ich', du: 'du', er: 'er', sie: 'sie', wir: 'wir', ihr: 'ihr' };
  const clWho = c => CL_WHO[c[0]] ? ` (подлежащее ${who(c[0])})` : '';
  const MAINS = [['Ich bleibe zu Hause', 'Я остаюсь дома'], ['Ich komme später', 'Я приду позже'], ['Wir gehen nicht spazieren', 'Мы не идём гулять'],
    ['Ich rufe dich an', 'Я тебе позвоню'], ['Er ist traurig', 'Ему грустно'], ['Sie geht früh ins Bett', 'Она рано ложится спать']];
  const DASS_HEADS = [['Ich glaube', 'Я думаю'], ['Ich denke', 'Я думаю'], ['Ich weiß', 'Я знаю'], ['Ich hoffe', 'Я надеюсь'], ['Es ist schön', 'Хорошо']];
  function genSub(conjWord) {
    return () => {
      const c = pick(CL);
      const [head, headRu] = conjWord === 'dass' ? pick(c[7] ? DASS_HEADS : DASS_HEADS.slice(0, 3)) : MAINS[pick(c[5])];
      const full = `${head}, ${conjWord} ${c[0]} ${c[1]} ${c[2]}.`;
      const ru = `${headRu}, ${conjWord === 'weil' ? 'потому что' : 'что'} ${c[4]}.`;
      const hint = `${conjWord} — ${conjWord === 'weil' ? 'потому что' : 'что'}`;
      if (Math.random() < 0.5) return O(full, ru, `Собери предложение: после «${conjWord}» спрягаемый глагол уходит в самый конец`, hint);
      return G(`${head}, ${conjWord} ${c[0]} ${c[1]} ___. (${c[3]})`, c[2], ru,
        `Поставь «${c[3]}» в нужную форму${clWho(c)} — в придаточном с «${conjWord}» глагол стоит в конце`, hint);
    };
  }
  const WENN_RES = [[['bleibe', 'ich', 'zu Hause'], 'я остаюсь дома'], [['gehe', 'ich', 'spazieren'], 'я иду гулять'], [['rufe', 'ich', 'dich an'], 'я тебе позвоню'], [['komme', 'ich', 'später'], 'я приду позже']];
  function genWenn() {
    const c = pick(CL), [res, resRu] = WENN_RES[pick(c[6])];
    const full = `Wenn ${c[0]} ${c[1]} ${c[2]}, ${res[0]} ${res[1]} ${res[2]}.`;
    const ru = `Если ${c[4]}, ${resRu}.`;
    if (Math.random() < 0.5) return O(full.charAt(0).toUpperCase() + full.slice(1), ru, 'Собери предложение: в «wenn»-части глагол в конце, потом сразу глагол главного предложения', 'wenn = если');
    return G(`Wenn ${c[0]} ${c[1]} ___, ${res[0]} ${res[1]} ${res[2]}. (${c[3]})`, c[2], ru, `Поставь «${c[3]}» в нужную форму${clWho(c)} — в части с «wenn» глагол стоит в конце`, 'wenn = если');
  }
  /* Passiv */
  const PASS = [['Das Auto', 'reparieren', 'repariert', 'Машину сегодня ремонтируют.'], ['Die Pizza', 'liefern', 'geliefert', 'Пиццу сегодня доставляют.'],
    ['Das Paket', 'schicken', 'geschickt', 'Посылку сегодня отправляют.'], ['Die Rechnung', 'bezahlen', 'bezahlt', 'Счёт сегодня оплачивают.'],
    ['Das Haus', 'bauen', 'gebaut', 'Дом сегодня строят.'], ['Das Fenster', 'öffnen', 'geöffnet', 'Окно сегодня открывают.'], ['Die Wohnung', 'putzen', 'geputzt', 'Квартиру сегодня убирают.'],
    ['Der Tisch', 'reservieren', 'reserviert', 'Столик сегодня бронируют.'], ['Das Essen', 'kochen', 'gekocht', 'Еду сегодня готовят.'],
    ['Die Briefe', 'schreiben', 'geschrieben', 'Письма сегодня пишут.'], ['Die Kinder', 'abholen', 'abgeholt', 'Детей сегодня забирают.']];
  function genPassiv() {
    const x = pick(PASS), pl = /^Die (Briefe|Kinder)/.test(x[0]);
    return G(`${x[0]} ___ heute ___. (${x[1]})`, `${pl ? 'werden' : 'wird'} … ${x[2]}`, x[3],
      `Образуй Passiv Präsens от «${x[1]}»: werden по числу подлежащего (один или несколько?) + Partizip II в конце (два пропуска)`,
      `Passiv: werden + Partizip II · ${x[1]}`);
  }
  /* время, даты */
  const NUM = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf'];
  function genUhr() {
    const h = 1 + Math.floor(Math.random() * 11), kind = pick(['nach15', 'vor15', 'halb', 'nach5', 'vor10', 'voll']);
    const hn = NUM[h], hn1 = NUM[h + 1 > 12 ? 1 : h + 1];
    const map = { nach15: [`${h}:15`, `Viertel nach ${hn}`], vor15: [`${h}:45`, `Viertel vor ${hn1}`], halb: [`${h}:30`, `halb ${hn1}`], nach5: [`${h}:05`, `fünf nach ${hn}`], vor10: [`${h}:50`, `zehn vor ${hn1}`], voll: [`${h}:00`, `${h === 1 ? 'ein' : hn} Uhr`] };
    const [time, ans] = map[kind];
    const wrong = Object.values(map).map(x => x[1]).filter(x => x !== ans);
    return C(`Es ist ${time.replace(/^(\d):/, '0$1:')}. Wie spät ist es? – Es ist ___.`, ans, [pick([`halb ${hn}`, `Viertel nach ${hn1}`]), ...wrong.sort(() => Math.random() - 0.5)],
      `Сейчас ${time}. Который час? — Сейчас …`, 'Выбери, как сказать это время в разговоре (Viertel nach / vor, halb …)', `${time} — разговорный вариант`);
  }
  const ORD = ['', 'erste', 'zweite', 'dritte', 'vierte', 'fünfte', 'sechste', 'siebte', 'achte', 'neunte', 'zehnte', 'elfte', 'zwölfte', 'dreizehnte', 'vierzehnte', 'fünfzehnte', 'sechzehnte', 'siebzehnte', 'achtzehnte', 'neunzehnte',
    'zwanzigste', 'einundzwanzigste', 'zweiundzwanzigste', 'dreiundzwanzigste', 'vierundzwanzigste', 'fünfundzwanzigste', 'sechsundzwanzigste', 'siebenundzwanzigste', 'achtundzwanzigste', 'neunundzwanzigste', 'dreißigste', 'einunddreißigste'];
  const MON = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
  const MON_R = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
  function genDatum() {
    const d = 1 + Math.floor(Math.random() * 28), mi = Math.floor(Math.random() * 12), m = MON[mi];
    if (Math.random() < 0.5) return G(`Heute ist der ___ ${m}. (${d}.)`, ORD[d], `Сегодня ${d} ${MON_R[mi]}.`,
      `Напиши число ${d}. словом как порядковое: der …te (до 19), der …ste (с 20)`, `Какое сегодня число? — der + …te/…ste`);
    return G(`Ich habe am ___ ${m} Geburtstag. (${d}.)`, ORD[d] + 'n', `У меня день рождения ${d} ${MON_R[mi]}.`,
      `Напиши число ${d}. словом после «am»: am …ten / am …sten`, `Когда? — am + …ten/…sten`);
  }

  /* Plusquamperfekt: hatte/war + Partizip II */
  function genPlusq() {
    const p = persPick(), useSep = Math.random() < 0.3;
    let inf, aux, part, rest, ru;
    if (useSep) { const s = pick(SEP); [inf, , , , aux, part, rest] = s; ru = `${s[0]} — ${s[1]}`; }
    else { const v = pick(V); [inf, , , aux, part, rest] = v; ru = vRu(v); }
    const auxInf = aux === 'ist' ? 'sein' : 'haben';
    return G(`Vorher ___ ${subj(p)} ${rest} ___. (${inf})`, `${praet(auxInf, p)} … ${part}`, sent(`до этого ${RP[p].s} ${rPast(inf, p)} ${rRest(inf)}`) + '.',
      `Поставь «${inf}» в Plusquamperfekt для ${who(p)}: ${auxInf === 'sein' ? 'war' : 'hatte'} в нужной форме + Partizip II в конце (два пропуска)`,
      `${ru} · ${P[p]} · раньше другого действия в прошлом`);
  }
  /* Futur I: werden + инфинитив */
  function genFutur() {
    const p = persPick(), v = pick(VF), adv = pick(['sicher', 'bestimmt', 'wohl']);
    const ra = { sicher: 'точно', bestimmt: 'наверняка', wohl: ', наверное,' }[adv];
    return G(`${S(p)} ___ morgen ${adv} ${v[5]} ___. (${v[0]})`, `${conj('werden', p)} … ${v[0]}`, say(p, `завтра${adv === 'wohl' ? '' : ' '}${ra} ${BUDU[RP[p].ri]} ${rInf(v[0])} ${rRest(v[0])}`),
      `Поставь «${v[0]}» в Futur I для ${who(p)}: werden в нужной форме + инфинитив в конце (два пропуска)`,
      `${vRu(v)} · ${P[p]} · ${adv === 'wohl' ? 'предположение' : 'обещание/намерение'}`);
  }
  /* dieser / diese / dieses */
  const DIES = { nom: ['dieser', 'diese', 'dieses'], akk: ['diesen', 'diese', 'dieses'], dat: ['diesem', 'dieser', 'diesem'] };
  const ETOT = { nom: ['этот', 'эта', 'это', 'эти'], acc: ['этот', 'эту', 'это', 'эти'], prp: ['этом', 'этой', 'этом', 'этих'] };
  function genDies() {
    const n = pick(N.filter(x => /[tf]/.test(x[3]))), g = gi(n[0]), cas = pick(['nom', 'akk', 'dat']), w = n[2];
    const frame = { nom: `___ ${n[1]} ist sehr teuer.`, akk: `Ich nehme ___ ${n[1]}.`, dat: `Was hältst du von ___ ${n[1]}?` }[cas];
    const ru = { nom: `${cap(ag(ETOT.nom, w))} ${w} очень ${ag(DOROG, w)}.`, akk: `Я беру ${ag(ETOT.acc, w)} ${rcase(w, 'acc')}.`, dat: `Что ты думаешь об ${ag(ETOT.prp, w)} ${rcase(w, 'prp')}?` }[cas];
    const casName = { nom: 'Nominativ', akk: 'Akkusativ', dat: 'Dativ' }[cas];
    const ans = DIES[cas][g];
    return G(`${frame} (dieser)`, cas === 'nom' ? cap(ans) : ans, ru, `Поставь «dieser» в нужную форму: окончание как у артикля der/die/das в этом падеже — ${casName}`,
      `${n[0]} ${n[1]} — ${n[2]} · ${casName}`);
  }
  const genAdjMix = () => (Math.random() < 0.5 ? genAdj('def') : genAdj('ein'))();

  /* ═════════════ темы → генераторы ═════════════ */
  window.SG_GEN = {
    sg01_konj: genConj(['ich', 'du', 'Sie'], true),
    sg02_konj: genConj(PERS, true),
    sg02_poss: genPoss(['ich', 'du', 'Sie']),
    sg03_ein: genEin,
    sg04_der: genDer,
    sg04_pron: genPronEr,
    sg05_trenn: genSep,
    sg05_zeit: genUhr,
    sg06_akk: genAkk,
    sg06_vokal: genVokal,
    sg07_modal: genModal(['können', 'wollen']),
    sg07_perf: genPerf({ haben: true }),
    sg08_praet: genPraetSeinHaben,
    sg09_muss: genModal(['müssen', 'dürfen']),
    sg09_imp: genImp,
    sg10_poss: genPoss(['er', 'sie', 'wir', 'ihr', 'Sie']),
    sg10_sollen: genModal(['sollen']),
    sg11_wo: genWoDat,
    sg11_mit: genMit,
    sg13_dativ: genPron('dat'),
    sg13_komp: genKomp,
    sg14_datum: genDatum,
    sg14_akk: genPron('akk'),
    sg14_werden: genWerden,
    sg3_01_weil: genSub('weil'),
    sg3_01_perf: genPerf({ noge: true }),
    sg3_02_wechsel: genWechsel,
    sg3_02_verben: genStellen,
    sg3_03_indef: genIndef,
    sg3_04_wenn: genWenn,
    sg3_05_refl: genRefl,
    sg3_06_dass: genSub('dass'),
    sg3_06_praet: genPraetModal,
    sg3_07_dativ: genPossDat,
    sg4_08_konj: genK2,
    sg4_08_rat: genRat,
    sg4_09_adjunb: genAdj('ein'),
    sg4_09_komp: genKomp,
    sg4_10_adjbest: genAdj('def'),
    sg4_13_passiv: genPassiv,
    sg4_14_praet: genPraet,
    /* «Deutsch – ABER HALLO!» (db/aberhallo_grammar.js) */
    ah1_11_konj: genConj(PERS, true),
    ah1_12_pron: genPronEr,
    ah1_21_stark: genVokal,
    ah1_22_artikel: genDer,
    ah1_41_trenn: genSep,
    ah1_42_akk: genAkk,
    ah1_43_pronakk: genPron('akk'),
    ah1_51_poss: genPoss(['ich', 'du', 'er', 'sie', 'wir', 'ihr', 'Sie']),
    ah1_52_praet: genPraetSeinHaben,
    ah1_62_pdat: genPron('dat'),
    ah1_63_imp: genImp,
    ah1_72_modal: genModal(['können', 'dürfen', 'müssen', 'sollen', 'wollen', 'möchten']),
    ah1_73_pdat: genMit,
    ah1_81_perf: genPerf(),
    ah2_11_kausal: genSub('weil'),
    ah2_13_modpraet: genPraetModal,
    ah2_23_adjdekl: genAdjMix,
    ah2_31_dass: genSub('dass'),
    ah2_32_steig: genKomp,
    ah2_33_refl: genRefl,
    ah2_43_kond: genWenn,
    ah2_51_k2: genK2,
    ah2_52_wechsel: genWechsel,
    ah2_53_aehnl: genStellen,
    ah2_61_praet: genPraet,
    ah2_63_plusq: genPlusq,
    ah2_72_unbest: genIndef,
    ah2_81_dies: genDies,
    ah2_82_futur: genFutur,
  };
  // для проверок
  window.SG_GEN_TEST = { conj, praet, k2, possForm, rcase };
})();
