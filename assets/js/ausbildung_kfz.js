/* ══════════════════════════════════════════════════════════════
   AUSBILDUNG — КУРС KFZ-MECHATRONIKER (лекции: db/ausbildung_kfz*.js).
   Здесь: схемы курса, расчётные задачи (AU_KCALC[id лекции](подтип)), вопросы к лекциям,
   регистрация лекций в AU_TOPICS / AU_GEN и задания плана (AU_KFZ_DRILLS), экран курса (auKfzView).
   Использует общие функции из assets/js/ausbildung.js (T, MC, auR, auP, auF, auE, auRound, auSvg, auTxt…).
   id заданий: <лекция>_q — вопросы к лекции, <лекция>_<суффикс> — расчёты. Их НЕ менять (прогресс aud_<id>).
══════════════════════════════════════════════════════════════ */

/* ── схемы ── */
Object.assign(AU_SVG, {
  kReifen: () => {
    const seg = [[40, '205', 'Breite, mm'], [78, '/', ''], [106, '55', 'Flanke 55 %'], [160, 'R', 'Radial'], [205, '16', 'Felge, Zoll'], [262, '91', '615 kg'], [310, 'V', '240 km/h']];
    let g = seg.map(([x, t, l]) => auTxt(x, 30, t, 24) + (l ? auTxt(x, 50, l, 10, 'middle', 500) : '')).join('');
    g += '<path d="M126 212 C 96 202, 90 132, 116 114 L 244 114 C 270 132, 264 202, 234 212"/>' +
      [146, 166, 194, 214].map(x => `<line x1="${x}" y1="114" x2="${x}" y2="124" stroke-width="2"/>`).join('') +
      '<polyline points="112,206 112,226 248,226 248,206" stroke-width="3"/>' +
      '<line x1="100" y1="98" x2="260" y2="98" stroke-width="1.4"/><line x1="100" y1="92" x2="100" y2="104" stroke-width="1.4"/><line x1="260" y1="92" x2="260" y2="104" stroke-width="1.4"/>' +
      auTxt(180, 90, 'Breite 205 mm', 11, 'middle', 600) +
      '<line x1="284" y1="114" x2="284" y2="212" stroke-width="1.4"/><line x1="278" y1="114" x2="290" y2="114" stroke-width="1.4"/><line x1="278" y1="212" x2="290" y2="212" stroke-width="1.4"/>' +
      auTxt(294, 158, 'Flanke =', 11, 'start', 600) + auTxt(294, 172, '55 % · 205', 11, 'start', 600) + auTxt(294, 186, '≈ 113 mm', 11, 'start', 500) +
      auTxt(180, 246, 'Felge 16 Zoll = 406,4 mm', 11, 'middle', 600);
    return auSvg('0 0 360 252', g);
  },
  kRelais: () => auSvg('0 0 330 190',
    '<rect x="40" y="40" width="70" height="110" rx="6" stroke-dasharray="5 4"/>' +
    '<rect x="58" y="70" width="34" height="50"/><line x1="58" y1="120" x2="92" y2="70" stroke-width="1.6"/>' +
    '<line x1="75" y1="20" x2="75" y2="70"/><line x1="75" y1="120" x2="75" y2="170"/>' + auTxt(88, 26, '86', 13, 'start') + auTxt(88, 172, '85', 13, 'start') +
    '<rect x="190" y="40" width="80" height="110" rx="6" stroke-dasharray="5 4"/>' +
    '<line x1="230" y1="170" x2="230" y2="124"/><circle cx="230" cy="124" r="2.4" fill="currentColor"/><line x1="230" y1="124" x2="246" y2="80"/>' +
    '<line x1="250" y1="76" x2="250" y2="20"/><line x1="214" y1="76" x2="214" y2="20"/><line x1="214" y1="76" x2="226" y2="76"/>' +
    auTxt(238, 186, '30', 13, 'start') + auTxt(258, 24, '87', 13, 'start') + auTxt(204, 24, '87a', 13, 'end') +
    '<line x1="110" y1="95" x2="190" y2="95" stroke-dasharray="3 4" stroke-width="1.6"/>' +
    auTxt(75, 186, 'Steuerstromkreis', 11, 'middle', 600) + auTxt(150, 88, 'Magnetfeld', 10, 'middle', 500) + auTxt(300, 100, 'Arbeits-', 11, 'middle', 600) + auTxt(300, 114, 'stromkreis', 11, 'middle', 600)),
  kViertakt: () => {
    const cyl = (x, n, t, vIn, vEx, piston) => {
      let s = `<rect x="${x}" y="40" width="64" height="96"/><line x1="${x + 14}" y1="40" x2="${x + 14}" y2="${vIn ? 52 : 44}"/><line x1="${x + 50}" y1="40" x2="${x + 50}" y2="${vEx ? 52 : 44}"/>` +
        `<line x1="${x + 6}" y1="${vIn ? 52 : 44}" x2="${x + 22}" y2="${vIn ? 52 : 44}" stroke-width="3"/><line x1="${x + 42}" y1="${vEx ? 52 : 44}" x2="${x + 58}" y2="${vEx ? 52 : 44}" stroke-width="3"/>` +
        `<rect x="${x + 4}" y="${piston}" width="56" height="20" fill="currentColor" fill-opacity="0.25"/><line x1="${x + 32}" y1="${piston + 20}" x2="${x + 32}" y2="150"/><circle cx="${x + 32}" cy="156" r="6"/>`;
      s += auTxt(x + 32, 24, n + '. ' + t, 11, 'middle', 700);
      return s;
    };
    return auSvg('0 0 330 180', cyl(6, 1, 'Ansaugen', true, false, 104) + cyl(88, 2, 'Verdichten', false, false, 60) + auTxt(120, 52, '', 1) +
      cyl(170, 3, 'Arbeiten', false, false, 104) + auTxt(202, 70, '✶', 18) + cyl(252, 4, 'Ausstoßen', false, true, 60) +
      auTxt(165, 178, 'Kolben: UT unten · OT oben · 2 Umdrehungen = 1 Arbeitsspiel', 10, 'middle', 500));
  },
  kKaelte: () => auSvg('0 0 340 210',
    '<rect x="20" y="20" width="96" height="40" rx="6"/>' + auTxt(68, 45, 'Verdichter', 12) +
    '<rect x="224" y="20" width="96" height="40" rx="6"/>' + auTxt(272, 45, 'Kondensator', 12) +
    '<rect x="224" y="150" width="96" height="40" rx="6"/>' + auTxt(272, 175, 'Expansionsventil', 11) +
    '<rect x="20" y="150" width="96" height="40" rx="6"/>' + auTxt(68, 175, 'Verdampfer', 12) +
    '<line x1="116" y1="40" x2="224" y2="40"/><polyline points="214,34 224,40 214,46"/>' + auTxt(170, 32, 'Gas, heiß, hoher Druck', 9.5, 'middle', 500) +
    '<line x1="272" y1="60" x2="272" y2="150"/><polyline points="266,140 272,150 278,140"/>' + auTxt(280, 100, 'flüssig', 10, 'start', 500) + auTxt(280, 113, '(Trockner)', 10, 'start', 500) +
    '<line x1="224" y1="170" x2="116" y2="170"/><polyline points="126,164 116,170 126,176"/>' + auTxt(170, 162, 'kalt, niedriger Druck', 9.5, 'middle', 500) +
    '<line x1="68" y1="150" x2="68" y2="60"/><polyline points="62,70 68,60 74,70"/>' + auTxt(60, 100, 'Gas', 10, 'end', 500) +
    auTxt(170, 100, 'gibt Wärme ab ↗', 10, 'middle', 600) + auTxt(170, 120, '↙ nimmt Wärme auf', 10, 'middle', 600)),
  kCan: () => {
    let g = '<line x1="30" y1="40" x2="310" y2="40"/><line x1="30" y1="80" x2="310" y2="80" stroke-dasharray="7 4"/>' +
      auTxt(320, 44, 'H', 12, 'start') + auTxt(320, 84, 'L', 12, 'start') +
      '<rect x="12" y="46" width="18" height="28"/><rect x="310" y="46" width="18" height="28"/>' +
      '<line x1="21" y1="40" x2="21" y2="46"/><line x1="21" y1="74" x2="21" y2="80"/><line x1="319" y1="40" x2="319" y2="46"/><line x1="319" y1="74" x2="319" y2="80"/>' +
      auTxt(21, 100, '120 Ω', 10, 'middle', 600) + auTxt(319, 100, '120 Ω', 10, 'middle', 600);
    [[80, 'Motor'], [170, 'Getriebe'], [260, 'ABS/ESP']].forEach(([x, t]) => {
      g += `<line x1="${x - 8}" y1="40" x2="${x - 8}" y2="120"/><line x1="${x + 8}" y1="80" x2="${x + 8}" y2="120"/><rect x="${x - 34}" y="120" width="68" height="34" rx="5"/>` + auTxt(x, 142, t, 11);
    });
    return auSvg('0 0 340 180', g + auTxt(170, 174, 'zwischen H und L gemessen: 120 ‖ 120 = 60 Ω', 10, 'middle', 600));
  },
  kHydraulik: () => auSvg('0 0 340 170',
    '<rect x="20" y="60" width="110" height="40"/><rect x="40" y="64" width="16" height="32" fill="currentColor" fill-opacity="0.3"/><line x1="20" y1="80" x2="40" y2="80" stroke-width="4"/>' +
    auTxt(80, 54, 'Hauptzylinder', 11) + auTxt(80, 118, 'A₁ klein', 11, 'middle', 600) + auTxt(14, 74, 'F₁', 12, 'end') +
    '<line x1="130" y1="80" x2="220" y2="80"/>' + auTxt(175, 72, 'p überall gleich', 10, 'middle', 600) +
    '<rect x="220" y="30" width="80" height="100"/><rect x="240" y="40" width="40" height="80" fill="currentColor" fill-opacity="0.3"/>' +
    '<line x1="300" y1="80" x2="326" y2="80" stroke-width="4"/>' + auTxt(260, 146, 'Radzylinder A₂ groß', 11, 'middle', 600) + auTxt(330, 72, 'F₂', 12, 'end') +
    auTxt(170, 164, 'F₂ = F₁ · A₂ / A₁', 12, 'middle', 700)),
});

/* ── вопросы к лекции: по кругу, без повторов подряд ── */
const AU_KQ = {};
function auKQuiz(t) {
  let st = AU_KQ[t.id];
  if (!st || !st.q.length) {
    const last = st ? st.last : -1, q = auShuffle(t.quiz.map((_, i) => i));
    if (q.length > 1 && q[q.length - 1] === last) [q[0], q[q.length - 1]] = [q[q.length - 1], q[0]];
    st = AU_KQ[t.id] = { q, last };
  }
  const i = st.q.pop(); st.last = i;
  const x = t.quiz[i];
  return MC(x[0], x[1], x[2], [x[3], x[4], x[5]], [x[6]], { quiz: true });
}

/* ── расчётные задачи по лекциям ── */
const auKm = n => auF(n);   // километры с пробелом от 10 000
const AU_FR = { 0.25: ['einem Viertel', 'четверти'], 0.5: ['der Hälfte', 'половине'], 0.75: ['drei Vierteln', 'трёх четвертях'] };
const AU_LI = [[82, 475], [84, 500], [86, 530], [88, 560], [89, 580], [91, 615], [92, 630], [94, 670], [95, 690], [97, 730], [98, 750], [100, 800]];
const AU_KCALC = {
  /* LF 1 */
  kfz_betriebsstoffe(sub) {
    const t = sub != null ? sub : auR(0, 1);
    if (t === 0) {
      if (Math.random() < 0.5) {
        const v = auP([1, 1.2, 1.5, 1.8, 2, 2.5]), n = auR(5, 20), r = auRound(v * n);
        return T(`Ein Diesel verbraucht ${auF(v)} l AdBlue auf 1000 km. Wie viel AdBlue braucht er für ${auKm(n * 1000)} km?`,
          `Дизель расходует ${auF(v)} л AdBlue на 1000 км. Сколько AdBlue нужно на ${auKm(n * 1000)} км?`, r,
          [`${auKm(n * 1000)} km : 1000 km = ${n}`, `${n} · ${auF(v)} l = ${auF(r)} l`], { unit: 'l' });
      }
      const v = auP([1, 1.5, 2, 2.5]), n = auP([4, 6, 8, 10, 12]), tank = auRound(n * v);
      return T(`Der AdBlue-Tank fasst ${auF(tank)} l, der Verbrauch beträgt ${auF(v)} l pro 1000 km. Wie viele Kilometer reicht eine Tankfüllung?`,
        `Бак AdBlue — ${auF(tank)} л, расход ${auF(v)} л на 1000 км. На сколько километров хватит бака?`, n * 1000,
        [`${auF(tank)} l : ${auF(v)} l = ${n} (столько раз по 1000 км)`, `${n} · 1000 km = ${auKm(n * 1000)} km`], { unit: 'km' });
    }
    if (Math.random() < 0.5) {
      const k = auR(1, 4), c = auP([0.5, 1, 1.5, 2]), V = auRound((k + 1) * c), water = Math.random() < 0.35;
      return T(`Der Behälter fasst ${auF(V)} l. Mischung Konzentrat : Wasser = 1 : ${k}. Wie viel Liter ${water ? 'Wasser' : 'Konzentrat'} brauchen Sie?`,
        `Бачок — ${auF(V)} л. Пропорция концентрат : вода = 1 : ${k}. Сколько литров ${water ? 'воды' : 'концентрата'} нужно?`, water ? auRound(k * c) : c,
        [`1 + ${k} = ${k + 1} частей`, `одна часть: ${auF(V)} l : ${k + 1} = ${auF(c)} l`, water ? `вода — ${k} части: ${k} · ${auF(c)} = ${auF(k * c)} l` : `концентрат — 1 часть = ${auF(c)} l`], { unit: 'l' });
    }
    const V = auR(5, 10), p = auP([30, 40, 50]), r = auRound(V * p / 100);
    return T(`Das Kühlsystem fasst ${V} l. Es sollen ${p} % Frostschutzkonzentrat hinein. Wie viel Liter Konzentrat sind das?`,
      `В системе охлаждения ${V} л. Нужно ${p} % концентрата антифриза. Сколько это литров?`, r,
      [`${p} % = ${auF(p / 100)}`, `${V} l · ${auF(p / 100)} = ${auF(r)} l`], { unit: 'l' });
  },
  kfz_wartung(sub) {
    const t = sub != null ? sub : auR(0, 1);
    if (t === 0) {
      const last = auR(100, 1500) * 100, iv = auP([15000, 20000, 30000]), next = last + iv;
      if (Math.random() < 0.5)
        return T(`Die letzte Inspektion war bei ${auKm(last)} km. Das Intervall beträgt ${auKm(iv)} km. Bei welchem Kilometerstand ist die nächste Inspektion fällig?`,
          `Последняя инспекция была на ${auKm(last)} км, интервал — ${auKm(iv)} км. На каком пробеге следующая?`, next,
          [`${auKm(last)} + ${auKm(iv)} = ${auKm(next)} km`], { unit: 'km' });
      const now = next - auR(5, Math.floor(iv / 100) - 10) * 100, rest = next - now;
      return T(`Letzte Inspektion bei ${auKm(last)} km, Intervall ${auKm(iv)} km. Der Tacho zeigt jetzt ${auKm(now)} km. Wie viele Kilometer bleiben bis zur nächsten Inspektion?`,
        `Последняя инспекция на ${auKm(last)} км, интервал ${auKm(iv)} км. Сейчас на одометре ${auKm(now)} км. Сколько километров осталось до инспекции?`, rest,
        [`следующая: ${auKm(last)} + ${auKm(iv)} = ${auKm(next)} km`, `осталось: ${auKm(next)} − ${auKm(now)} = ${auKm(rest)} km`], { unit: 'km' });
    }
    if (Math.random() < 0.6) {
      const d = auP([1, 1, 1.5]), f = auP([0, 0.25, 0.5, 0.75]), r = auRound(d * (1 - f));
      const de = f ? `bei ${AU_FR[f][0]} zwischen MIN und MAX` : 'genau an MIN', ru = f ? `на ${AU_FR[f][1]} между MIN и MAX` : 'ровно на MIN';
      return T(`Zwischen MIN und MAX am Ölmessstab liegen ${auF(d)} l. Der Ölstand steht ${de}. Wie viel Öl fehlt bis MAX?`,
        `Между MIN и MAX на щупе — ${auF(d)} л. Уровень ${ru}. Сколько масла долить до MAX?`, r,
        [f ? `уровень уже на ${f * 100} % пути от MIN к MAX — не хватает ${(1 - f) * 100} %` : 'от MIN до MAX не хватает всего промежутка', `${auF(d)} l · ${auF(1 - f)} = ${auF(r)} l`], { unit: 'l' });
    }
    const cap = auP([3.6, 3.8, 4, 4.3, 4.5, 4.7]), r = auRound(5 - cap);
    return T(`Füllmenge beim Ölwechsel mit Filter: ${auF(cap)} l. Sie haben einen 5-Liter-Kanister. Wie viel Öl bleibt übrig?`,
      `Объём при замене масла с фильтром — ${auF(cap)} л. Есть канистра 5 л. Сколько масла останется?`, r, [`5 l − ${auF(cap)} l = ${auF(r)} l`], { unit: 'l' });
  },
  kfz_auftrag(sub) {
    const t = sub != null ? sub : auR(0, 2);
    if (t === 0) {
      if (Math.random() < 0.7) {
        const aw = auP([6, 9, 12, 15, 18, 24, 30, 36]), rate = 96 + 4 * auR(0, 11), min = aw * 5, h = aw / 12, r = auRound(h * rate);
        return T(`Arbeitszeit laut Hersteller: ${aw} AW (1 AW = 5 Minuten). Stundenverrechnungssatz: ${rate} €. Wie hoch sind die Lohnkosten (netto)?`,
          `Норма производителя: ${aw} AW (1 AW = 5 минут). Ставка мастерской: ${rate} € в час. Сколько стоит работа (без НДС)?`, r,
          [`${aw} · 5 min = ${min} min = ${auF(h)} h`, `${auF(h)} h · ${rate} € = ${auE(r)} €`], { unit: '€', tol: 0.01 });
      }
      const aw = auR(3, 30), rate = 10 * auR(9, 15), h = aw / 10, r = auRound(h * rate);
      return T(`Ein Hersteller rechnet 1 AW = 6 Minuten (10 AW = 1 Stunde). Die Arbeit dauert ${aw} AW, der Stundensatz beträgt ${rate} €. Lohnkosten netto?`,
        `У производителя 1 AW = 6 минут (10 AW = 1 час). Работа — ${aw} AW, ставка ${rate} € в час. Сколько стоит работа без НДС?`, r,
        [`${aw} AW : 10 = ${auF(h)} h`, `${auF(h)} h · ${rate} € = ${auE(r)} €`], { unit: '€', tol: 0.01 });
    }
    if (t === 1) {
      const net = auR(60, 900), v = auR(0, 2);
      if (v === 0) { const r = auRound(net * 1.19); return T(`Nettobetrag der Rechnung: ${net} €. Wie hoch ist der Bruttobetrag mit 19 % MwSt.?`, `Сумма без НДС — ${net} €. Сколько с НДС 19 %?`, r,
        [`${net} € · 1,19 = ${auE(r)} €`], { unit: '€', tol: 0.01 }); }
      if (v === 1) { const r = auRound(net * 0.19); return T(`Nettobetrag: ${net} €. Wie viel Euro Mehrwertsteuer (19 %) kommen dazu?`, `Сумма без НДС — ${net} €. Сколько евро НДС (19 %)?`, r,
        [`${net} € · 0,19 = ${auE(r)} €`], { unit: '€', tol: 0.01 }); }
      const br = auRound(net * 1.19);
      return T(`Der Kunde hat brutto ${auE(br)} € bezahlt (inkl. 19 % MwSt.). Wie hoch war der Nettobetrag?`, `Клиент заплатил ${auE(br)} € с НДС 19 %. Сколько без НДС?`, net,
        [`brutto = netto · 1,19 → netto = brutto : 1,19`, `${auE(br)} € : 1,19 = ${net} €`], { unit: '€', tol: 0.01 });
    }
    const pr = auR(40, 400), rb = auP([5, 10, 15, 20]), r = auRound(pr * (100 - rb) / 100);
    if (Math.random() < 0.6)
      return T(`Ein Ersatzteil kostet ${pr} €. Der Kunde bekommt ${rb} % Rabatt. Wie viel kostet das Teil dann?`, `Запчасть стоит ${pr} €. Клиенту скидка ${rb} %. Сколько стоит деталь со скидкой?`, r,
        [`без скидки — 100 %, со скидкой — ${100 - rb} %`, `${pr} € · ${auF((100 - rb) / 100)} = ${auE(r)} €`], { unit: '€', tol: 0.01 });
    const lohn = auP([60, 90, 120, 150, 180]), net = auRound(lohn + r);
    return T(`Lohn ${lohn} €, Teile ${pr} € mit ${rb} % Rabatt auf die Teile. Wie hoch ist der Nettobetrag der Rechnung?`, `Работа ${lohn} €, детали ${pr} € со скидкой ${rb} % на детали. Сколько сумма без НДС?`, net,
      [`детали: ${pr} € · ${auF((100 - rb) / 100)} = ${auE(r)} €`, `${lohn} € + ${auE(r)} € = ${auE(net)} €`], { unit: '€', tol: 0.01 });
  },
  /* LF 2 */
  kfz_reifen(sub) {
    const t = sub != null ? sub : auR(0, 3);
    const w = auP([175, 185, 195, 205, 215, 225, 235, 245]), q = auP([45, 50, 55, 60, 65]), rim = auP([15, 16, 17, 18]), code = `${w}/${q} R${rim}`, h = auRound(w * q / 100);
    if (t === 0) return T(`Reifen ${code}: Wie hoch ist die Reifenflanke in mm?`, `Шина ${code}: какая высота боковины в мм?`, h,
      [`${q} — высота боковины в процентах от ширины`, `${w} mm · ${auF(q / 100)} = ${auF(h)} mm`], { unit: 'mm', tol: 0.01 });
    if (t === 1) { const dr = auRound(rim * 25.4), d = auRound(dr + 2 * h);
      return T(`Reifen ${code}: Wie groß ist der Außendurchmesser des Rades in mm? (1 Zoll = 25,4 mm)`, `Шина ${code}: какой наружный диаметр колеса в мм? (1 дюйм = 25,4 мм)`, d,
        [`диск: ${rim} · 25,4 = ${auF(dr)} mm`, `боковина: ${w} · ${auF(q / 100)} = ${auF(h)} mm — сверху и снизу, значит две`, `${auF(dr)} + 2 · ${auF(h)} = ${auF(d)} mm`], { unit: 'mm', tol: 0.1 }); }
    if (t === 2) {
      const wk = auR(1, 52), yr = auR(16, 25), c = String(wk).padStart(2, '0') + yr, askY = Math.random() < 0.6;
      return T(`Auf dem Reifen steht die DOT-Nummer „… ${c}“. ${askY ? 'In welchem Jahr wurde der Reifen hergestellt?' : 'In welcher Kalenderwoche wurde er hergestellt?'}`,
        `На шине код DOT «… ${c}». ${askY ? 'В каком году её изготовили?' : 'На какой неделе её изготовили?'}`, askY ? 2000 + yr : wk,
        [`последние 4 цифры: первые две — неделя (${String(wk).padStart(2, '0')}), последние две — год (20${yr})`], askY ? {} : { pre: 'KW' });
    }
    const [li, kg] = auP(AU_LI), n = auP([2, 4]);
    return T(`Tragfähigkeitsindex ${li} bedeutet ${kg} kg pro Reifen. Wie viel kg dürfen ${n === 2 ? 'auf einer Achse (2 Reifen)' : 'auf allen 4 Reifen'} höchstens lasten?`,
      `Индекс нагрузки ${li} — это ${kg} кг на одну шину. Какая максимальная нагрузка ${n === 2 ? 'на ось (2 шины)' : 'на все 4 шины'}?`, n * kg, [`${n} · ${kg} kg = ${n * kg} kg`], { unit: 'kg' });
  },
  kfz_messtechnik(sub) {
    const t = sub != null ? sub : auR(0, 2);
    if (t === 0) {
      const pr = auP([0.1, 0.05, 0.05, 0.02]), a = auR(5, 120), k = auR(1, Math.round(1 / pr) - 1), r = auRound(a + k * pr);
      return T(`Messschieber, Nonius ${auF(pr)} mm: Der Nullstrich des Nonius steht knapp rechts von ${a} mm. Der ${k}. Noniusstrich deckt sich genau mit einem Strich der Hauptskala. Wie groß ist der Messwert?`,
        `Штангенциркуль с нониусом ${auF(pr)} мм: ноль нониуса стоит сразу правее отметки ${a} мм. С отметкой основной шкалы совпадает ${k}-й штрих нониуса. Каков результат?`, r,
        [`целые миллиметры — по нулю нониуса: ${a} mm`, `доли: ${k} · ${auF(pr)} mm = ${auF(auRound(k * pr))} mm`, `${a} + ${auF(auRound(k * pr))} = ${auF(r)} mm`], { unit: 'mm' });
    }
    if (t === 1) {
      const mm = auR(5, 24), half = Math.random() < 0.5 ? 0.5 : 0, dr = auR(1, 49), r = auRound(mm + half + dr * 0.01);
      return T(`Bügelmessschraube: Auf der Skalenhülse sind ${auF(mm + half)} mm zu sehen${half ? ' (der Halbmillimeterstrich ist sichtbar)' : ''}, die Messtrommel steht auf ${dr} Teilstrichen. Messwert?`,
        `Микрометр: на гильзе видно ${auF(mm + half)} мм${half ? ' (виден штрих половины миллиметра)' : ''}, барабан показывает ${dr} делений. Каков результат?`, r,
        [`гильза: ${auF(mm + half)} mm`, `барабан: ${dr} · 0,01 mm = ${auF(dr / 100)} mm`, `${auF(mm + half)} + ${auF(dr / 100)} = ${auF(r)} mm`], { unit: 'mm' });
    }
    const N = auP([10, 20, 25, 30, 40, 50, 60, 80]), es = auP([0.01, 0.02, 0.03, 0.04, 0.05]), ei = -auP([0, 0.01, 0.02, 0.03, 0.05]);
    const hi = auRound(N + es), lo = auRound(N + ei), tol = auRound(es - ei), v = auR(0, 3);
    const sgn = x => (x >= 0 ? '+' : '−') + auF(Math.abs(x));
    const head = `Nennmaß ${N} mm, oberes Abmaß ${sgn(es)} mm, unteres Abmaß ${ei === 0 ? '0' : sgn(ei)} mm.`, headR = `Номинал ${N} мм, верхнее отклонение ${sgn(es)} мм, нижнее ${ei === 0 ? '0' : sgn(ei)} мм.`;
    if (v === 0) return T(`${head} Wie groß ist das Höchstmaß?`, `${headR} Каков наибольший размер?`, hi, [`Höchstmaß = Nennmaß + oberes Abmaß = ${N} ${sgn(es)} = ${auF(hi)} mm`], { unit: 'mm' });
    if (v === 1) return T(`${head} Wie groß ist das Mindestmaß?`, `${headR} Каков наименьший размер?`, lo, [`Mindestmaß = Nennmaß + unteres Abmaß = ${N} ${ei === 0 ? '+ 0' : sgn(ei)} = ${auF(lo)} mm`], { unit: 'mm' });
    if (v === 2) return T(`${head} Wie groß ist die Toleranz?`, `${headR} Каков допуск?`, tol,
      [`Höchstmaß ${auF(hi)} mm, Mindestmaß ${auF(lo)} mm`, `Toleranz = ${auF(hi)} − ${auF(lo)} = ${auF(tol)} mm`], { unit: 'mm' });
    const ist = auRound(N + auP([es + 0.01, ei - 0.01, (es + ei) / 2, es, ei])), ok = ist <= hi + 1e-9 && ist >= lo - 1e-9;
    return MC(`${head} Gemessen werden ${auF(ist)} mm. Ist das Teil in Ordnung?`, `${headR} Измерено ${auF(ist)} мм. Деталь годна?`,
      ok ? 'Ja, das Maß liegt innerhalb der Toleranz.' : (ist > hi ? 'Nein, das Höchstmaß ist überschritten.' : 'Nein, das Mindestmaß ist unterschritten.'),
      ok ? ['Nein, das Höchstmaß ist überschritten.', 'Nein, das Mindestmaß ist unterschritten.', 'Das kann man ohne Messuhr nicht sagen.'] : [ist > hi ? 'Nein, das Mindestmaß ist unterschritten.' : 'Nein, das Höchstmaß ist überschritten.', 'Ja, das Maß liegt innerhalb der Toleranz.', 'Das kann man ohne Messuhr nicht sagen.'],
      [`допустимо от ${auF(lo)} до ${auF(hi)} mm`, `${auF(ist)} mm — ${ok ? 'внутри допуска' : 'вне допуска — брак'}`]);
  },
  kfz_fuegen(sub) {
    const t = sub != null ? sub : auR(0, 2);
    if (t === 0) {
      const [a, b] = auP([[4, 6], [5, 6], [5, 8], [6, 8], [8, 8], [9, 8], [10, 9], [12, 9]]), cl = `${a}.${b}`, askRe = Math.random() < 0.5;
      return T(`Schraube der Festigkeitsklasse ${cl}: Wie groß ist ${askRe ? 'die Streckgrenze Re' : 'die Zugfestigkeit Rm'} in N/mm²?`,
        `Болт класса прочности ${cl}: чему равен ${askRe ? 'предел текучести Re' : 'предел прочности на разрыв Rm'} в Н/мм²?`, askRe ? a * b * 10 : a * 100,
        askRe ? [`Re = первое · второе · 10`, `${a} · ${b} · 10 = ${a * b * 10} N/mm²`] : [`Rm = первое число · 100`, `${a} · 100 = ${a * 100} N/mm²`], { unit: 'N/mm²' });
    }
    if (t === 1) {
      const l = auP([0.2, 0.25, 0.3, 0.4, 0.5, 0.6]);
      if (Math.random() < 0.55) { const F = auP([100, 150, 200, 250, 300, 350, 400]), M = auRound(F * l);
        return T(`Sie ziehen mit ${F} N am Ende eines ${auF(l * 100)} cm langen Schlüssels. Welches Drehmoment wirkt auf die Schraube?`, `Вы тянете с силой ${F} Н за конец ключа длиной ${auF(l * 100)} см. Какой момент действует на болт?`, M,
          [`M = F · l, длина в метрах: ${auF(l * 100)} cm = ${auF(l)} m`, `${F} N · ${auF(l)} m = ${auF(M)} Nm`], { unit: 'Nm' }); }
      const F = auP([100, 120, 150, 200, 250, 300, 400]), M = auRound(F * l);
      return T(`Eine Radschraube soll mit ${auF(M)} Nm angezogen werden. Der Hebelarm ist ${auF(l * 100)} cm lang. Mit welcher Kraft müssen Sie ziehen?`, `Колёсный болт затягивают моментом ${auF(M)} Нм. Плечо ключа ${auF(l * 100)} см. С какой силой тянуть?`, F,
        [`M = F · l → F = M : l`, `${auF(M)} Nm : ${auF(l)} m = ${F} N`], { unit: 'N' });
    }
    const [th, p] = auP([['M6', 1], ['M8', 1.25], ['M10', 1.5], ['M12', 1.75], ['M10×1,25', 1.25], ['M12×1,5', 1.5], ['M14×1,5', 1.5]]), n = auR(6, 16), d = auRound(n * p);
    if (Math.random() < 0.5)
      return T(`Eine Schraube ${th} (Steigung ${auF(p)} mm) soll ${auF(d)} mm tief eingeschraubt werden. Wie viele Umdrehungen sind das?`, `Болт ${th} (шаг ${auF(p)} мм) нужно вкрутить на ${auF(d)} мм. Сколько это оборотов?`, n,
        [`за один оборот болт проходит один шаг — ${auF(p)} mm`, `${auF(d)} mm : ${auF(p)} mm = ${n}`], { unit: lstr('Umdrehungen', 'оборотов', 'обертів') });
    return T(`Eine Schraube ${th} hat ${auF(p)} mm Steigung. Wie tief dringt sie nach ${n} Umdrehungen ein?`, `У болта ${th} шаг ${auF(p)} мм. На сколько миллиметров он войдёт за ${n} оборотов?`, d,
      [`${n} · ${auF(p)} mm = ${auF(d)} mm`], { unit: 'mm' });
  },
  kfz_bremse(sub) {
    const t = sub != null ? sub : auR(0, 1);
    if (t === 0) {
      let w, lim, j, m, meas, nw, guard = 0;
      do { w = auP([1, 1.5, 2]); lim = auP([2, 3]); j = auR(2, 6); m = auR(1, 3); meas = auRound(lim + j * w); nw = auRound(meas + m * w); } while ((nw < 10 || nw > 14) && ++guard < 200);
      return T(`Neue Bremsbeläge: ${auF(nw)} mm. Nach ${auKm(m * 10000)} km messen Sie ${auF(meas)} mm. Verschleißgrenze: ${lim} mm. Wie viele Kilometer halten die Beläge bei gleichem Verschleiß noch?`,
        `Новые колодки — ${auF(nw)} мм. Через ${auKm(m * 10000)} км намерили ${auF(meas)} мм. Предел износа — ${lim} мм. Сколько ещё километров прослужат колодки при таком же износе?`, j * 10000,
        [`износ: ${auF(nw)} − ${auF(meas)} = ${auF(m * w)} mm за ${auKm(m * 10000)} km → ${auF(w)} mm на 10 000 km`, `запас до предела: ${auF(meas)} − ${lim} = ${auF(j * w)} mm`,
          `${auF(j * w)} : ${auF(w)} = ${j} → ${j} · 10 000 km = ${auKm(j * 10000)} km`], { unit: 'km' });
    }
    const nw = auP([22, 25, 28, 30]), min = nw - 2, d = auRound(auR(-6, 15) / 10), meas = auRound(min + d);
    if (d > 0)
      return T(`Bremsscheibe: neu ${nw} mm, MIN TH ${min} mm. Sie messen ${auF(meas)} mm. Wie viele Millimeter darf die Scheibe noch verschleißen?`,
        `Тормозной диск: новый ${nw} мм, MIN TH ${min} мм. Намерили ${auF(meas)} мм. Сколько миллиметров ещё можно износить?`, d,
        [`запас = измерено − MIN TH`, `${auF(meas)} − ${min} = ${auF(d)} mm`], { unit: 'mm' });
    return MC(`Bremsscheibe: MIN TH ${min} mm, gemessen ${auF(meas)} mm. Was ist richtig?`, `Тормозной диск: MIN TH ${min} мм, намерили ${auF(meas)} мм. Что правильно?`,
      'Die Scheiben (beide Seiten der Achse) zusammen mit neuen Belägen erneuern.',
      ['Die Scheibe abdrehen und wieder einbauen.', 'Nur neue Beläge einbauen, die Scheibe ist in Ordnung.', 'Nur die Scheibe auf der Fahrerseite erneuern.'],
      [d === 0 ? `${auF(meas)} mm = MIN TH: запаса нет, с новыми колодками диск сразу уйдёт ниже минимума` : `${auF(meas)} mm меньше MIN TH ${min} mm — диск ниже допустимого`, 'диски и колодки меняют на всей оси'], {});
  },
  /* LF 3 */
  kfz_e_grund(sub) {
    const t = sub != null ? sub : auR(0, 5);
    const ctx = auP([['eine Lampe', 'лампа'], ['eine Glühkerze', 'свеча накаливания'], ['eine Sitzheizung', 'подогрев сиденья'], ['ein Lüftermotor', 'мотор вентилятора'], ['eine Heckscheibenheizung', 'обогрев заднего стекла']]);
    if (t <= 2) {
      let U, I, R, g = 0;
      do { U = auP([12, 12, 14, 24]); I = auP([0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]); R = auRound(U / I); } while (Math.abs(R * 100 - Math.round(R * 100)) > 1e-6 && ++g < 100);
      if (t === 0) return T(`${ctx[0][0].toUpperCase() + ctx[0].slice(1)} hat einen Widerstand von ${auF(R)} Ω und liegt an ${U} V. Welcher Strom fließt?`, `${ctx[1][0].toUpperCase() + ctx[1].slice(1)}: сопротивление ${auF(R)} Ом, напряжение ${U} В. Какой ток?`, I,
        [`I = U : R`, `${U} V : ${auF(R)} Ω = ${auF(I)} A`], { unit: 'A' });
      if (t === 1) return T(`${ctx[0][0].toUpperCase() + ctx[0].slice(1)} hat ${auF(R)} Ω, es fließen ${auF(I)} A. Welche Spannung liegt an?`, `${ctx[1][0].toUpperCase() + ctx[1].slice(1)}: сопротивление ${auF(R)} Ом, ток ${auF(I)} А. Какое напряжение?`, U,
        [`U = R · I`, `${auF(R)} Ω · ${auF(I)} A = ${U} V`], { unit: 'V' });
      return T(`${ctx[0][0].toUpperCase() + ctx[0].slice(1)} nimmt bei ${U} V einen Strom von ${auF(I)} A auf. Wie groß ist der Widerstand?`, `${ctx[1][0].toUpperCase() + ctx[1].slice(1)}: напряжение ${U} В, ток ${auF(I)} А. Какое сопротивление?`, R,
        [`R = U : I`, `${U} V : ${auF(I)} A = ${auF(R)} Ω`], { unit: 'Ω' });
    }
    if (t === 3) {
      if (Math.random() < 0.55) { const P = auP([6, 18, 21, 42, 60, 120, 180, 240, 300, 360]), I = auRound(P / 12);
        return T(`Ein Verbraucher nimmt bei 12 V ${P} W auf. Wie groß ist der Strom?`, `Потребитель при 12 В берёт ${P} Вт. Какой ток?`, I, [`I = P : U`, `${P} W : 12 V = ${auF(I)} A`], { unit: 'A' }); }
      const U = auP([12, 14]), I = auP([2.5, 5, 8, 12.5, 15, 20, 25]), P = auRound(U * I);
      return T(`Bei ${U} V fließen ${auF(I)} A durch einen Verbraucher. Welche Leistung nimmt er auf?`, `При ${U} В через потребитель течёт ${auF(I)} А. Какая мощность?`, P, [`P = U · I`, `${U} V · ${auF(I)} A = ${auF(P)} W`], { unit: 'W' });
    }
    if (t === 4) {
      if (Math.random() < 0.5) { const R1 = auR(1, 12), R2 = auR(1, 12), R3 = Math.random() < 0.4 ? auR(1, 8) : 0, Rg = R1 + R2 + R3;
        return T(`Widerstände ${R1} Ω, ${R2} Ω${R3 ? ` und ${R3} Ω` : ''} sind in Reihe geschaltet. Gesamtwiderstand?`, `Резисторы ${R1} Ом, ${R2} Ом${R3 ? ` и ${R3} Ом` : ''} включены последовательно. Общее сопротивление?`, Rg,
          [`последовательно — сопротивления складываются`, `${R1} + ${R2}${R3 ? ' + ' + R3 : ''} = ${Rg} Ω`], { unit: 'Ω' }); }
      const Rg = auP([2, 3, 4, 6, 8, 12, 24]), R1 = auR(1, Rg - 1) || 1, R2 = Rg - R1, I = auRound(12 / Rg);
      return T(`Ein Gebläsemotor (${R2} Ω) ist mit einem Vorwiderstand (${R1} Ω) in Reihe an 12 V geschaltet. Welcher Strom fließt?`, `Мотор вентилятора (${R2} Ом) включён последовательно с добавочным резистором (${R1} Ом) на 12 В. Какой ток?`, I,
        [`R = ${R1} + ${R2} = ${Rg} Ω`, `I = 12 V : ${Rg} Ω = ${auF(I)} A`], { unit: 'A' });
    }
    if (Math.random() < 0.5) { const [a, c] = auP([[6, 3], [12, 6], [4, 4], [12, 4], [20, 5], [6, 6], [10, 10], [8, 8], [24, 12], [30, 20], [60, 30], [12, 12], [15, 10], [36, 18]]), R = auRound(a * c / (a + c));
      return T(`Zwei Widerstände (${a} Ω und ${c} Ω) sind parallel geschaltet. Gesamtwiderstand?`, `Два резистора (${a} Ом и ${c} Ом) включены параллельно. Общее сопротивление?`, R,
        [a === c ? `два одинаковых — половина: ${a} : 2` : `R = R₁ · R₂ : (R₁ + R₂) = ${a} · ${c} : ${a + c}`, `= ${auF(R)} Ω`], { unit: 'Ω' }); }
    const P1 = auP([21, 42, 60, 110, 120]), P2 = auP([18, 36, 60, 120, 180]), I = auRound((P1 + P2) / 12), r2 = Math.round(I * 100) / 100;
    return T(`Zwei Verbraucher (${P1} W und ${P2} W) sind parallel an 12 V. Wie groß ist der Gesamtstrom? (auf 2 Stellen)`, `Два потребителя (${P1} Вт и ${P2} Вт) параллельно на 12 В. Общий ток? (2 знака после запятой)`, r2,
      [`параллельно — мощности (и токи) складываются: ${P1} + ${P2} = ${P1 + P2} W`, `I = ${P1 + P2} W : 12 V ≈ ${auF(r2)} A`], { unit: 'A', tol: 0.011 });
  },
  kfz_bordnetz(sub) {
    const t = sub != null ? sub : auR(0, 1);
    if (t === 0) {
      const l = auP([2, 3, 4, 5, 6, 8]), A = auP([0.5, 0.75, 1, 1.5, 2.5, 4]), I = auP([2, 5, 8, 10, 15, 20]), R = 0.0178 * l / A, dU = I * R;
      if (Math.random() < 0.4) { const r3 = Math.round(R * 1000) / 1000;
        return T(`Kupferleitung: Länge ${l} m, Querschnitt ${auF(A)} mm², ρ = 0,0178 Ω·mm²/m. Wie groß ist ihr Widerstand? (auf 3 Stellen)`, `Медный провод: длина ${l} м, сечение ${auF(A)} мм², ρ = 0,0178 Ом·мм²/м. Каково его сопротивление? (3 знака)`, r3,
          [`R = ρ · l : A`, `0,0178 · ${l} : ${auF(A)} ≈ ${auF(r3)} Ω`], { unit: 'Ω', tol: 0.0011 }); }
      const r2 = Math.round(dU * 100) / 100;
      return T(`Durch eine Kupferleitung (${l} m, ${auF(A)} mm², ρ = 0,0178 Ω·mm²/m) fließen ${I} A. Wie groß ist der Spannungsfall? (auf 2 Stellen)`, `По медному проводу (${l} м, ${auF(A)} мм², ρ = 0,0178) течёт ${I} А. Какое падение напряжения? (2 знака)`, r2,
        [`R = 0,0178 · ${l} : ${auF(A)} ≈ ${auF(Math.round(R * 10000) / 10000)} Ω`, `ΔU = I · R = ${I} · ${auF(Math.round(R * 10000) / 10000)} ≈ ${auF(r2)} V`], { unit: 'V', tol: 0.011 });
    }
    const [n, nr, P] = auP([['Sitzheizung', 'подогрев сиденья', 100], ['Zusatzlüfter', 'доп. вентилятор', 150], ['Heckscheibenheizung', 'обогрев заднего стекла', 200], ['Kühlerlüfter', 'вентилятор радиатора', 300],
      ['Verstärker', 'усилитель', 80], ['Zusatzscheinwerfer (2 × 55 W)', 'доп. фары (2 × 55 W)', 110], ['Innenraumgebläse', 'вентилятор салона', 220], ['Signalhorn', 'звуковой сигнал', 45], ['Kühlbox', 'автохолодильник', 60]]);
    const I = P / 12, F = [5, 7.5, 10, 15, 20, 25, 30].find(f => f >= I - 1e-9), r2 = Math.round(I * 100) / 100;
    return T(`${n}: ${P} W an 12 V. Welche Sicherung (A) wählen Sie? (Normwerte 5 · 7,5 · 10 · 15 · 20 · 25 · 30 A)`, `${nr}: ${P} Вт при 12 В. Какой предохранитель (А) выбрать? (5 · 7,5 · 10 · 15 · 20 · 25 · 30 А)`, F,
      [`I = ${P} W : 12 V ≈ ${auF(r2)} A`, `ближайший номинал не меньше тока: ${auF(F)} A`], { unit: 'A' });
  },
  kfz_relais(sub) {
    const t = sub != null ? sub : auR(0, 1);
    if (t === 0) {
      const K = [['30', 'Dauerplus von der Batterie'], ['15', 'Plus bei eingeschalteter Zündung'], ['31', 'Masse'], ['50', 'Ansteuerung des Starters'], ['75', 'Plus bei Zündung, beim Starten abgeschaltet'], ['58', 'Standlicht / Schlusslicht'],
        ['56a', 'Fernlicht'], ['56b', 'Abblendlicht'], ['61', 'Ladekontrolle (Generator)'], ['85 / 86', 'Relaisspule'], ['87', 'Relais-Arbeitskontakt (Schließer)'], ['87a', 'Relais-Ruhekontakt (Öffner)']];
      const sh = auShuffle(K), [k, m] = sh[0], w = sh.slice(1, 4);
      if (Math.random() < 0.5) return MC(`Was bedeutet Klemme ${k}?`, `Что означает клемма ${k}?`, m, w.map(x => x[1]), [`Kl. ${k} — ${m}`]);
      return MC(`Welche Klemme ist: ${m}?`, `Какая клемма: «${m}»?`, 'Kl. ' + k, w.map(x => 'Kl. ' + x[0]), [`${m} — Kl. ${k}`]);
    }
    const v = auR(0, 4), O = ['30 ist mit 87 verbunden.', '30 ist mit 87a verbunden.', '30 ist mit keinem Kontakt verbunden.', '85 ist mit 87 verbunden.'];
    if (v === 0) return MC('Ein Wechselrelais ist nicht angesteuert (Spule stromlos). Was gilt?', 'Переключающее реле без тока в обмотке. Что верно?', O[1], [O[0], O[2], O[3]], ['в покое у переключающего реле 30 соединён с 87a']);
    if (v === 1) return MC('Ein Wechselrelais ist angesteuert (Strom durch 85/86). Was gilt?', 'Через обмотку переключающего реле идёт ток. Что верно?', O[0], [O[1], O[2], O[3]], ['магнит притянул контакт: 30 соединён с 87']);
    if (v === 2) return MC('Ein Schließer-Relais ist nicht angesteuert. Was gilt?', 'Замыкающее реле без тока в обмотке. Что верно?', O[2], [O[0], O[1], O[3]], ['у замыкающего реле в покое 30 и 87 разомкнуты']);
    if (v === 3) return MC('Das Lüfterrelais klickt hörbar, aber an Klemme 87 liegt keine Spannung. Was prüfen Sie zuerst?', 'Реле вентилятора щёлкает, но на клемме 87 нет напряжения. Что проверить сначала?',
      'Spannung an Klemme 30 (Sicherung, Zuleitung) und den Relaiskontakt', ['die Relaisspule 85/86', 'den Lüftermotor', 'die Kühlmitteltemperatur'], ['щелчок — обмотка работает', 'нет напряжения на 87 — нет плюса на 30 (предохранитель) или подгорел контакт']);
    return MC('Das Relais klickt nicht. An 86 liegen 12 V, 85 hat Masse. Was ist wahrscheinlich defekt?', 'Реле не щёлкает. На 86 есть 12 В, на 85 — масса. Что вероятно неисправно?',
      'die Relaisspule (Unterbrechung)', ['der Verbraucher', 'die Sicherung an Klemme 30', 'der Schalter im Steuerstromkreis'], ['управление в порядке (плюс и масса есть)', 'обмотка не тянет — обрыв обмотки, реле заменить']);
  },
  kfz_messen(sub) {
    const t = sub != null ? sub : auR(0, 1);
    if (t === 0) {
      if (Math.random() < 0.6) { const Q = auP([12, 18, 24, 30, 36]), mA = auP([25, 40, 50, 60, 75, 100, 120, 150, 200, 250, 300]), h = Math.round(Q * 1000 / mA * 10) / 10;
        return T(`Aus der Batterie dürfen noch ${Q} Ah entnommen werden. Der Ruhestrom beträgt ${mA} mA. Nach wie vielen Stunden ist diese Menge verbraucht?`, `Из аккумулятора можно взять ещё ${Q} Ач. Ток покоя ${mA} мА. Через сколько часов этот запас кончится?`, h,
          [`${mA} mA = ${auF(mA / 1000)} A`, `t = Q : I = ${Q} Ah : ${auF(mA / 1000)} A ≈ ${auF(h)} h`, h >= 48 ? `это примерно ${auF(Math.round(h / 24 * 10) / 10)} дн.` : ''], { unit: 'h', tol: 0.11 }); }
      const mA = auP([25, 50, 75, 100]), d = auP([5, 10, 15, 20]), Q = auRound(mA / 1000 * d * 24);
      return T(`Ein Auto soll ${d} Tage stehen können. Es dürfen höchstens ${auF(Q)} Ah entnommen werden. Wie groß darf der Ruhestrom höchstens sein (in mA)?`, `Машина должна простоять ${d} дней, взять можно не больше ${auF(Q)} Ач. Какой максимальный ток покоя (мА)?`, mA,
        [`${d} дн. = ${d * 24} h`, `I = ${auF(Q)} Ah : ${d * 24} h = ${auF(mA / 1000)} A = ${mA} mA`], { unit: 'mA' });
    }
    const v = auR(0, 2);
    if (v === 0) { const Ub = auR(122, 128) / 10, d = auR(1, 12) / 10, Uv = auRound(Ub - d);
      return T(`An der Batterie messen Sie ${auF(Ub)} V, direkt am eingeschalteten Verbraucher nur ${auF(Uv)} V. Wie groß ist der Spannungsfall?`, `На аккумуляторе ${auF(Ub)} В, прямо на включённом потребителе — ${auF(Uv)} В. Какое падение напряжения?`, d,
        [`ΔU = ${auF(Ub)} − ${auF(Uv)} = ${auF(d)} V`, d > 0.5 ? 'это много — ищи окисленный разъём или плохую массу' : 'небольшое падение — в пределах обычного'], { unit: 'V' }); }
    if (v === 1) { const d = auP([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.2]), I = auP([2, 4, 5, 8, 10]), R = auRound(d / I);
      return T(`Über einem Stecker fallen bei ${I} A Strom ${auF(d)} V ab. Wie groß ist der Übergangswiderstand?`, `На разъёме при токе ${I} А падает ${auF(d)} В. Каково переходное сопротивление?`, R, [`R = ΔU : I`, `${auF(d)} V : ${I} A = ${auF(R)} Ω`], { unit: 'Ω' }); }
    const plus = Math.random() < 0.5;
    return MC(`Bei eingeschaltetem Verbraucher messen Sie zwischen ${plus ? 'Batterie-Plus und Verbraucher-Plus' : 'Verbraucher-Minus und Batterie-Minus'} 0,9 V. Wo liegt der Fehler?`,
      `При включённом потребителе между ${plus ? 'плюсом аккумулятора и плюсом потребителя' : 'минусом потребителя и минусом аккумулятора'} 0,9 В. Где неисправность?`,
      plus ? 'Übergangswiderstand im Plusweg (Leitung, Stecker, Sicherung, Schalter)' : 'schlechte Masseverbindung', [plus ? 'schlechte Masseverbindung' : 'Übergangswiderstand im Plusweg (Leitung, Stecker, Sicherung, Schalter)', 'Die Batterie ist zu voll.', 'Der Verbraucher hat zu wenig Widerstand.'],
      ['вольтметр показывает потерю напряжения на том участке, к которому подключён', plus ? 'участок — плюсовая цепь' : 'участок — масса']);
  },
  kfz_licht(sub) {
    const t = sub != null ? sub : auR(0, 1);
    if (t === 0) {
      const pc = auP([1, 1.2, 1.3, 1.5, 2]), dist = auP([10, 10, 5]), cm = auRound(pc * dist);
      if (Math.random() < 0.7) return T(`Am Scheinwerfer ist eine Neigung von ${auF(pc)} % angegeben. Um wie viele Zentimeter muss die Hell-Dunkel-Grenze auf ${dist} m Entfernung tiefer liegen?`,
        `На фаре указан наклон ${auF(pc)} %. На сколько сантиметров ниже должна быть светотеневая граница на расстоянии ${dist} м?`, cm, [`1 % = 1 cm на каждый метр`, `${auF(pc)} · ${dist} = ${auF(cm)} cm`], { unit: 'cm' });
      return T(`Auf ${dist} m liegt die Hell-Dunkel-Grenze ${auF(cm)} cm tiefer als die Scheinwerfermitte. Wie viel Prozent Neigung sind das?`, `На ${dist} м граница на ${auF(cm)} см ниже центра фары. Сколько это процентов наклона?`, pc,
        [`% = cm : метры`, `${auF(cm)} : ${dist} = ${auF(pc)} %`], { unit: '%' });
    }
    const [de, ru, P] = auP([['2 Abblendlichtlampen (55 W) und 2 Standlichtlampen (5 W)', '2 лампы ближнего (55 Вт) и 2 габарита (5 Вт)', 120], ['2 Fernlichtlampen (60 W)', '2 лампы дальнего (60 Вт)', 120], ['2 Bremsleuchten (21 W)', '2 стоп-сигнала (21 Вт)', 42],
      ['2 Nebelscheinwerfer (55 W)', '2 противотуманки (55 Вт)', 110], ['eine H7-Lampe (55 W)', 'одна лампа H7 (55 Вт)', 55], ['2 Blinkerlampen (21 W) und eine Kontrolllampe (1,2 W)', '2 лампы поворотников (21 Вт) и контрольная (1,2 Вт)', 43.2], ['2 Rückfahrscheinwerfer (21 W)', '2 фонаря заднего хода (21 Вт)', 42]]);
    const I = Math.round(P / 12 * 100) / 100;
    return T(`Wie groß ist der Strom, wenn ${de} an 12 V eingeschaltet sind? (auf 2 Stellen)`, `Какой ток, если включены ${ru} при 12 В? (2 знака)`, I, [`сумма мощностей: ${auF(P)} W`, `I = ${auF(P)} W : 12 V ≈ ${auF(I)} A`], { unit: 'A', tol: 0.011 });
  },
  kfz_hv(sub) {
    const t = sub != null ? sub : auR(0, 1);
    if (t === 0) { const U = auP([300, 350, 360, 400, 650, 800]), Q = auP([50, 60, 75, 100, 120, 150, 180]), E = auRound(U * Q / 1000);
      return T(`Eine Hochvoltbatterie hat ${U} V Nennspannung und ${Q} Ah Kapazität. Wie viel Energie speichert sie (kWh)?`, `HV-батарея: ${U} В, ёмкость ${Q} Ач. Сколько энергии она хранит (кВт·ч)?`, E,
        [`E = U · Q = ${U} V · ${Q} Ah = ${auF(U * Q)} Wh`, `${auF(U * Q)} : 1000 = ${auF(E)} kWh`], { unit: 'kWh' }); }
    const P = auP([50, 80, 100, 120, 150, 200]), U = auP([400, 800]), I = auRound(P * 1000 / U);
    return T(`Ein Elektromotor nimmt ${P} kW bei ${U} V auf. Wie groß ist der Strom?`, `Электромотор берёт ${P} кВт при ${U} В. Какой ток?`, I, [`${P} kW = ${P * 1000} W`, `I = P : U = ${P * 1000} : ${U} = ${auF(I)} A`], { unit: 'A' });
  },
  /* LF 4 */
  kfz_umruest() {
    const S = [[195, 65, 15], [205, 55, 16], [225, 45, 17], [225, 40, 18], [205, 60, 16], [215, 55, 17], [235, 35, 19], [185, 65, 15], [215, 50, 18]];
    const d = ([w, q, r]) => r * 25.4 + 2 * w * q / 100, sh = auShuffle(S), a = sh[0], b = sh[1], da = d(a), db = d(b), pc = Math.round(Math.abs(db - da) / da * 1000) / 10;
    const nm = x => `${x[0]}/${x[1]} R${x[2]}`;
    return T(`Bisher: ${nm(a)}, neu: ${nm(b)}. Um wie viel Prozent ändert sich der Raddurchmesser (Betrag, auf 1 Stelle)?`, `Было: ${nm(a)}, станет: ${nm(b)}. На сколько процентов меняется диаметр колеса (по модулю, 1 знак)?`, pc,
      [`старое: ${a[2]} · 25,4 + 2 · ${a[0]} · ${auF(a[1] / 100)} = ${auF(Math.round(da * 10) / 10)} mm`, `новое: ${b[2]} · 25,4 + 2 · ${b[0]} · ${auF(b[1] / 100)} = ${auF(Math.round(db * 10) / 10)} mm`,
        `разница ${auF(Math.round(Math.abs(db - da) * 10) / 10)} mm : ${auF(Math.round(da * 10) / 10)} · 100 ≈ ${auF(pc)} %`, db > da ? 'колесо больше — спидометр покажет меньше реальной скорости' : 'колесо меньше — спидометр покажет больше'], { unit: '%', tol: 0.11 });
  },
  kfz_zubehoer(sub) {
    const t = sub != null ? sub : auR(0, 1);
    const D = [['Dashcam', 'видеорегистратор', 6], ['Kühlbox', 'автохолодильник', 48], ['Zusatzscheinwerfer', 'доп. фара', 55], ['USB-Ladegerät', 'USB-зарядка', 24], ['Wechselrichter', 'инвертор', 150], ['Sitzheizung', 'подогрев сиденья', 90], ['Funkgerät', 'рация', 36]];
    if (t === 0) {
      const sel = auShuffle(D).slice(0, auR(2, 3)), P = sel.reduce((s, x) => s + x[2], 0), I = P / 12, F = [5, 7.5, 10, 15, 20, 25, 30].find(f => f >= I - 1e-9), r2 = Math.round(I * 100) / 100;
      const de = sel.map(x => `${x[0]} (${x[2]} W)`).join(', '), ru = sel.map(x => `${x[1]} (${x[2]} Вт)`).join(', ');
      if (Math.random() < 0.5) return T(`An einer gemeinsamen Leitung (12 V) hängen: ${de}. Wie groß ist der Gesamtstrom? (auf 2 Stellen)`, `На одном проводе (12 В): ${ru}. Общий ток? (2 знака)`, r2,
        [`P = ${sel.map(x => x[2]).join(' + ')} = ${P} W`, `I = ${P} : 12 ≈ ${auF(r2)} A`], { unit: 'A', tol: 0.011 });
      return T(`An einer gemeinsamen Leitung (12 V) hängen: ${de}. Welche Sicherung wählen Sie? (5 · 7,5 · 10 · 15 · 20 · 25 · 30 A)`, `На одном проводе (12 В): ${ru}. Какой предохранитель выбрать?`, F,
        [`P = ${P} W, I = ${P} : 12 ≈ ${auF(r2)} A`, `ближайший номинал не меньше: ${auF(F)} A`], { unit: 'A' });
    }
    const [de, ru, P] = auP(D), h = auP([2, 4, 5, 6, 8, 10, 12]), I = P / 12, Ah = Math.round(I * h * 100) / 100;
    return T(`Ein Gerät (${de}, ${P} W) läuft bei abgestelltem Motor ${h} Stunden an 12 V. Wie viele Ah entnimmt es der Batterie? (auf 2 Stellen)`, `Устройство (${ru}, ${P} Вт) работает ${h} ч при заглушенном моторе (12 В). Сколько Ач оно заберёт из аккумулятора? (2 знака)`, Ah,
      [`I = ${P} : 12 = ${auF(Math.round(I * 1000) / 1000)} A`, `Q = I · t = ${auF(Math.round(I * 1000) / 1000)} · ${h} ≈ ${auF(Ah)} Ah`], { unit: 'Ah', tol: 0.011 });
  },
  /* LF 5 */
  kfz_motor_grund(sub) {
    const t = sub != null ? sub : auR(0, 2);
    if (t === 0) {
      const d = auP([72, 76.5, 79.5, 81, 82.5, 84, 86]), s = auP([72, 80, 86.4, 90, 92.8, 95.5]), z = auP([3, 4, 4, 6]), Vh = Math.PI / 4 * (d / 10) ** 2 * (s / 10), VH = Math.round(Vh * z);
      return T(`Bohrung ${auF(d)} mm, Hub ${auF(s)} mm, ${z} Zylinder. Wie groß ist der Gesamthubraum in cm³? (ganze Zahl)`, `Диаметр ${auF(d)} мм, ход ${auF(s)} мм, ${z} цилиндра(ов). Каков рабочий объём мотора в см³? (целое число)`, VH,
        [`в сантиметрах: d = ${auF(d / 10)} cm, s = ${auF(s / 10)} cm`, `Vh = 0,7854 · ${auF(d / 10)}² · ${auF(s / 10)} ≈ ${auF(Math.round(Vh * 10) / 10)} cm³`, `VH = Vh · ${z} ≈ ${VH} cm³`], { unit: 'cm³', tol: Math.max(2, VH * 0.003) });
    }
    if (t === 1) {
      if (Math.random() < 0.5) { const Vh = auP([400, 450, 499, 500, 550, 600]), Vc = auP([28, 30, 35, 40, 45, 48, 50, 55, 60]), e = Math.round((Vh + Vc) / Vc * 10) / 10;
        return T(`Hubraum eines Zylinders ${Vh} cm³, Verdichtungsraum ${Vc} cm³. Wie groß ist das Verdichtungsverhältnis? (auf 1 Stelle)`, `Объём цилиндра ${Vh} см³, камера сгорания ${Vc} см³. Какова степень сжатия? (1 знак)`, e,
          [`ε = (Vh + Vc) : Vc = (${Vh} + ${Vc}) : ${Vc}`, `= ${Vh + Vc} : ${Vc} ≈ ${auF(e)}`], { pre: 'ε =', tol: 0.051 }); }
      const [Vh, e] = auP([[500, 11], [450, 10], [480, 17], [495, 12], [520, 14], [532, 20], [440, 12], [510, 18]]), Vc = Vh / (e - 1);
      return T(`Ein Zylinder hat ${Vh} cm³ Hubraum und ε = ${e} : 1. Wie groß ist der Verdichtungsraum?`, `Цилиндр ${Vh} см³, степень сжатия ${e} : 1. Каков объём камеры сгорания?`, Vc,
        [`ε = (Vh + Vc) : Vc → Vc = Vh : (ε − 1)`, `${Vh} : ${e - 1} = ${auF(Vc)} cm³`], { unit: 'cm³' });
    }
    const M = auR(12, 45) * 10, n = auR(6, 24) * 250;
    if (Math.random() < 0.6) { const P = Math.round(M * n / 9550 * 10) / 10;
      return T(`Ein Motor gibt bei ${auF(n)} 1/min ein Drehmoment von ${M} Nm ab. Welche Leistung ist das? (kW, auf 1 Stelle)`, `Мотор при ${auF(n)} об/мин даёт ${M} Нм. Какая это мощность? (кВт, 1 знак)`, P,
        [`P = M · n : 9550`, `${M} · ${auF(n)} : 9550 ≈ ${auF(P)} kW`], { unit: 'kW', tol: 0.11 }); }
    const P = auR(40, 180), Mr = Math.round(P * 9550 / n);
    return T(`Ein Motor leistet ${P} kW bei ${auF(n)} 1/min. Wie groß ist das Drehmoment bei dieser Drehzahl? (ganze Nm)`, `Мотор даёт ${P} кВт при ${auF(n)} об/мин. Какой крутящий момент? (целые Нм)`, Mr,
      [`M = P · 9550 : n`, `${P} · 9550 : ${auF(n)} ≈ ${Mr} Nm`], { unit: 'Nm', tol: 1 });
  },
  kfz_kurbeltrieb(sub) {
    const t = sub != null ? sub : auR(0, 1);
    if (t === 0) {
      const n = auR(8, 28) * 250, v = auR(0, 2);
      if (v === 0) return T(`Die Kurbelwelle dreht mit ${auF(n)} 1/min. Wie schnell dreht die Nockenwelle?`, `Коленвал вращается с ${auF(n)} об/мин. С какой скоростью вращается распредвал?`, n / 2,
        [`распредвал вдвое медленнее: ${auF(n)} : 2 = ${auF(n / 2)} 1/min`], { unit: '1/min' });
      if (v === 1) return T(`Wie oft öffnet ein Einlassventil pro Minute, wenn der Motor mit ${auF(n)} 1/min läuft?`, `Сколько раз в минуту открывается впускной клапан при ${auF(n)} об/мин?`, n / 2,
        [`клапан открывается один раз за цикл = 2 оборота`, `${auF(n)} : 2 = ${auF(n / 2)}`], { unit: lstr('mal', 'раз', 'разів') });
      const z = auP([3, 4, 6]);
      return T(`Ein ${z}-Zylinder-Viertaktmotor läuft mit ${auF(n)} 1/min. Wie viele Arbeitstakte (Zündungen) gibt es pro Minute insgesamt?`, `${z}-цилиндровый четырёхтактный мотор, ${auF(n)} об/мин. Сколько всего рабочих ходов (вспышек) в минуту?`, n / 2 * z,
        [`в каждом цилиндре — 1 рабочий ход за 2 оборота: ${auF(n)} : 2 = ${auF(n / 2)}`, `${auF(n / 2)} · ${z} = ${auF(n / 2 * z)}`], {});
    }
    const s = auP([72, 80, 86, 86.4, 90, 95.5]), n = auR(6, 14) * 500, vm = Math.round(s / 1000 * n / 30 * 10) / 10;
    return T(`Hub ${auF(s)} mm, Drehzahl ${auF(n)} 1/min. Wie groß ist die mittlere Kolbengeschwindigkeit? (m/s, auf 1 Stelle)`, `Ход ${auF(s)} мм, ${auF(n)} об/мин. Какая средняя скорость поршня? (м/с, 1 знак)`, vm,
      [`s = ${auF(s / 1000)} m`, `vm = s · n : 30 = ${auF(s / 1000)} · ${auF(n)} : 30 ≈ ${auF(vm)} m/s`], { unit: 'm/s', tol: 0.051 });
  },
  kfz_schmierung() {
    const mu = auP([0.05, 0.1, 0.15, 0.2, 0.3, 0.4, 0.5]), FN = auP([500, 800, 1000, 1500, 2000, 2500, 4000, 5000]), FR = auRound(mu * FN), v = auR(0, 2);
    if (v === 0) return T(`Ein Bauteil wird mit ${auF(FN)} N angedrückt, die Reibungszahl ist μ = ${auF(mu)}. Wie groß ist die Reibungskraft?`, `Деталь прижата силой ${auF(FN)} Н, коэффициент трения μ = ${auF(mu)}. Какова сила трения?`, FR,
      [`F_R = μ · F_N = ${auF(mu)} · ${auF(FN)} = ${auF(FR)} N`], { unit: 'N' });
    if (v === 1) return T(`Die Reibungskraft beträgt ${auF(FR)} N bei μ = ${auF(mu)}. Wie groß ist die Normalkraft?`, `Сила трения ${auF(FR)} Н, μ = ${auF(mu)}. Какова сила прижатия?`, FN,
      [`F_N = F_R : μ = ${auF(FR)} : ${auF(mu)} = ${auF(FN)} N`], { unit: 'N' });
    return T(`Bei ${auF(FN)} N Anpresskraft entsteht eine Reibungskraft von ${auF(FR)} N. Wie groß ist die Reibungszahl μ?`, `При силе прижатия ${auF(FN)} Н сила трения ${auF(FR)} Н. Каков коэффициент трения μ?`, mu,
      [`μ = F_R : F_N = ${auF(FR)} : ${auF(FN)} = ${auF(mu)}`], { pre: 'μ =' });
  },
  kfz_motor_pruefen() {
    const base = auR(110, 140) / 10, bad = Math.random() < 0.6, vals = [0, 1, 2, 3].map(() => auRound(base + auR(-3, 3) / 10));
    if (bad) vals[auR(0, 3)] = auRound(base - auR(15, 35) / 10);
    const mx = Math.max(...vals), mn = Math.min(...vals), pc = Math.round((mx - mn) / mx * 1000) / 10, ci = vals.indexOf(mn) + 1;
    if (Math.random() < 0.55) return T(`Kompressionsdruck der Zylinder 1–4: ${vals.map(auF).join(' / ')} bar. Wie groß ist der Unterschied zwischen höchstem und niedrigstem Wert in Prozent? (auf 1 Stelle)`,
      `Компрессия цилиндров 1–4: ${vals.map(auF).join(' / ')} бар. Какова разница между максимумом и минимумом в процентах? (1 знак)`, pc,
      [`max = ${auF(mx)}, min = ${auF(mn)}`, `(${auF(mx)} − ${auF(mn)}) : ${auF(mx)} · 100 ≈ ${auF(pc)} %`], { unit: '%', tol: 0.11 });
    const ok = (mx - mn) <= 1.5 + 1e-9;
    return MC(`Kompression der Zylinder 1–4: ${vals.map(auF).join(' / ')} bar. Laut Hersteller sind höchstens 1,5 bar Unterschied zulässig. Was ist richtig?`, `Компрессия 1–4: ${vals.map(auF).join(' / ')} бар. По данным производителя разница не больше 1,5 бар. Что верно?`,
      ok ? 'Die Werte sind in Ordnung.' : `Zylinder ${ci} ist auffällig — Ölprobe und Druckverlustprüfung machen.`,
      ok ? [`Zylinder ${ci} ist auffällig — Ölprobe und Druckverlustprüfung machen.`, 'Alle Zylinder sind defekt.', 'Die Werte sagen nichts aus.'] : ['Die Werte sind in Ordnung.', 'Alle Zylinder sind defekt.', 'Die Werte sagen nichts aus.'],
      [`разница: ${auF(mx)} − ${auF(mn)} = ${auF(auRound(mx - mn))} bar`, ok ? 'в пределах допуска' : `больше допуска — слабый ${ci}-й цилиндр, дальше масляная проба и проверка утечки`]);
  },
  /* LF 6 */
  kfz_batterie(sub) {
    const t = sub != null ? sub : auR(0, 2);
    if (t === 0) {
      if (Math.random() < 0.35) { const C = auP([44, 50, 60, 70, 72, 74, 80, 95]), soc = auP([25, 40, 50, 60, 75, 80]), Q = auRound(C * (100 - soc) / 100);
        return T(`Eine ${C}-Ah-Batterie ist nur noch zu ${soc} % geladen. Wie viele Ah fehlen bis zur Volladung?`, `Аккумулятор ${C} Ач заряжен только на ${soc} %. Сколько Ач не хватает до полного заряда?`, Q,
          [`не хватает ${100 - soc} %`, `${C} · ${auF((100 - soc) / 100)} = ${auF(Q)} Ah`], { unit: 'Ah' }); }
      let I, k, Q, g = 0;
      do { I = auP([4, 5, 6, 7, 8, 10, 12]); k = auP([2, 2.5, 3, 4, 5, 6, 7.5, 8]); Q = auRound(I * k); } while (!Number.isInteger(Q) && ++g < 60);
      const h = auRound(k * 1.2);
      return T(`Einer Batterie fehlen ${Q} Ah. Sie wird mit ${I} A geladen, Ladefaktor 1,2. Wie lange dauert das Laden?`, `Аккумулятору не хватает ${Q} Ач. Ток зарядки ${I} А, коэффициент потерь 1,2. Сколько длится зарядка?`, h,
        [`t = Q : I · 1,2`, `${Q} : ${I} = ${auF(k)} h`, `${auF(k)} · 1,2 = ${auF(h)} h`], { unit: 'h' });
    }
    if (t === 1) {
      const Q = auP([40, 44, 50, 60, 70, 74, 80, 92, 95, 105]), E = 12 * Q;
      if (Math.random() < 0.55) return T(`Eine Starterbatterie hat 12 V und ${Q} Ah. Wie viel Energie speichert sie (Wh)?`, `Аккумулятор 12 В, ${Q} Ач. Сколько энергии он хранит (Вт·ч)?`, E,
        [`E = U · Q`, `12 V · ${Q} Ah = ${auF(E)} Wh`], { unit: 'Wh' });
      return T(`Eine 12-V-Batterie speichert ${auF(E)} Wh. Welche Kapazität hat sie (Ah)?`, `Аккумулятор 12 В хранит ${auF(E)} Вт·ч. Какая у него ёмкость (Ач)?`, Q,
        [`Q = E : U`, `${auF(E)} Wh : 12 V = ${Q} Ah`], { unit: 'Ah' });
    }
    const S = [['etwa 100 % — voll geladen', '≈ 100 %, заряжен'], ['etwa 75 %', '≈ 75 %'], ['etwa 50 % — nachladen', '≈ 50 %, подзарядить'], ['fast leer — sofort laden', 'почти разряжен — сразу зарядить']];
    const V = [[12.7, 12.8], [12.5], [12.2, 12.3], [11.8, 11.9]], i = auR(0, 3), u = auP(V[i]);
    if (Math.random() < 0.8) return MC(`Ruhespannung einer 12-V-Batterie (nach mehreren Stunden ohne Last): ${auF(u)} V. Wie ist der Ladezustand?`, `Напряжение покоя аккумулятора 12 В (после нескольких часов без нагрузки): ${auF(u)} В. Какой заряд?`,
      S[i][0], S.filter((_, j) => j !== i).map(x => x[0]), [`таблица: 12,7 V ≈ 100 %, 12,5 V ≈ 75 %, 12,2 V ≈ 50 %, ниже 12,0 V — почти разряжен`, `${auF(u)} V → ${S[i][1]}`]);
    return MC('Welche Ruhespannung hat eine voll geladene 12-V-Bleibatterie etwa?', 'Какое напряжение покоя у полностью заряженного свинцового аккумулятора 12 В?', '12,7 V', ['12,0 V', '14,4 V', '11,5 V'],
      ['6 ячеек · ~2,1 V ≈ 12,7 V', '14,4 V — это напряжение зарядки, а не покоя']);
  },
  kfz_generator(sub) {
    const t = sub != null ? sub : auR(0, 1);
    if (t === 0) {
      const [dk, dg] = auP([[150, 50], [140, 56], [165, 55], [156, 60], [130, 52], [144, 48], [160, 64], [168, 60], [135, 50], [150, 60], [176, 64]]), i = auRound(dk / dg), v = auR(0, 2);
      if (v === 0) return T(`Riemenscheibe Kurbelwelle ${dk} mm, Riemenscheibe Generator ${dg} mm. Wie groß ist die Übersetzung i?`, `Шкив коленвала ${dk} мм, шкив генератора ${dg} мм. Каково передаточное число i?`, i,
        [`i = d Kurbelwelle : d Generator`, `${dk} : ${dg} = ${auF(i)}`], { pre: 'i =' });
      if (v === 1) { let n, g = 0; do { n = auP([750, 800, 850, 900, 1000, 1500, 2000, 2500, 3000]); } while (!Number.isInteger(auRound(n * i)) && ++g < 60); const ng = auRound(n * i);
        return T(`Der Motor dreht mit ${auF(n)} 1/min. Riemenscheibe Kurbelwelle ${dk} mm, Generator ${dg} mm. Wie schnell dreht der Generator?`, `Мотор вращается с ${auF(n)} об/мин. Шкив коленвала ${dk} мм, генератора ${dg} мм. С какой скоростью вращается генератор?`, ng,
          [`i = ${dk} : ${dg} = ${auF(i)}`, `n Gen = ${auF(n)} · ${auF(i)} = ${auF(ng)} 1/min`], { unit: '1/min' }); }
      const nmax = auP([15000, 16000, 18000, 20000]), nm = auRound(nmax / i), r = Math.round(nm / 10) * 10;
      return T(`Der Generator darf höchstens ${auF(nmax)} 1/min drehen, i = ${auF(i)}. Wie hoch darf die Motordrehzahl höchstens sein? (auf 10 1/min gerundet)`, `Генератор может вращаться максимум ${auF(nmax)} об/мин, i = ${auF(i)}. Какие максимальные обороты мотора? (округлить до 10)`, r,
        [`n Motor = n Gen : i`, `${auF(nmax)} : ${auF(i)} ≈ ${auF(r)} 1/min`], { unit: '1/min', tol: 5.1 });
    }
    if (Math.random() < 0.4) { const U = 14, I = auP([70, 90, 110, 120, 140, 150, 180, 200]), P = U * I;
      return T(`Ein Generator liefert ${I} A bei ${U} V. Welche elektrische Leistung gibt er ab?`, `Генератор даёт ${I} А при ${U} В. Какую электрическую мощность он отдаёт?`, P,
        [`P = U · I`, `${U} V · ${I} A = ${auF(P)} W`], { unit: 'W' }); }
    const C = [['Motor- und Getriebesteuerung', 'блоки мотора и коробки', 25], ['Abblendlicht und Standlicht', 'ближний свет и габариты', 10], ['Heckscheibenheizung', 'обогрев заднего стекла', 15], ['Innenraumgebläse (Stufe 4)', 'вентилятор салона (4-я скорость)', 20],
      ['Sitzheizung (2 Sitze)', 'подогрев двух сидений', 12], ['Scheibenwischer', 'дворники', 5], ['Radio und Navi', 'магнитола и навигация', 5], ['Kühlerlüfter', 'вентилятор радиатора', 25], ['Frontscheibenheizung', 'обогрев лобового стекла', 40]];
    let sel, sum, gen, g = 0;
    do { sel = auShuffle(C).slice(0, auR(4, 5)); sum = sel.reduce((s, x) => s + x[2], 0); gen = auP([40, 50, 60, 70]); } while (gen >= sum && ++g < 60);
    if (gen >= sum) { sel = [C[0], C[3], C[8], C[2]]; sum = 100; gen = 60; }
    return T(`Im Winter im Leerlauf liefert der Generator ${gen} A. Eingeschaltet sind: ${sel.map(x => `${x[0]} ${x[2]} A`).join(', ')}. Wie viel Strom muss die Batterie zusätzlich liefern?`,
      `Зимой на холостых генератор даёт ${gen} А. Включены: ${sel.map(x => `${x[1]} ${x[2]} А`).join(', ')}. Сколько тока должен дополнительно отдавать аккумулятор?`, sum - gen,
      [`потребители: ${sel.map(x => x[2]).join(' + ')} = ${sum} A`, `${sum} − ${gen} = ${sum - gen} A — эти амперы берутся из аккумулятора, он разряжается`], { unit: 'A' });
  },
  kfz_starter(sub) {
    const t = sub != null ? sub : auR(0, 1);
    if (t === 0) {
      const [zk, zr] = auP([[135, 9], [130, 10], [132, 11], [132, 12], [126, 9], [140, 10], [144, 12], [121, 11], [150, 10], [117, 9]]), i = zk / zr, v = auR(0, 2);
      if (v === 0) return T(`Zahnkranz am Schwungrad ${zk} Zähne, Starterritzel ${zr} Zähne. Wie groß ist die Übersetzung?`, `Венец маховика ${zk} зубьев, шестерня стартера ${zr} зубьев. Каково передаточное число?`, i,
        [`i = z Zahnkranz : z Ritzel`, `${zk} : ${zr} = ${i}`], { pre: 'i =' });
      const nm = auP([150, 180, 200, 220, 250, 300]), ns = nm * i;
      if (v === 1) return T(`Der Motor soll beim Starten mit ${nm} 1/min durchgedreht werden. Zahnkranz ${zk} Zähne, Ritzel ${zr} Zähne. Mit welcher Drehzahl muss der Starter drehen?`, `Мотор нужно прокрутить с ${nm} об/мин. Венец ${zk} зубьев, шестерня ${zr}. С какими оборотами должен вращаться стартер?`, ns,
        [`i = ${zk} : ${zr} = ${i}`, `n Starter = ${nm} · ${i} = ${auF(ns)} 1/min`], { unit: '1/min' });
      return T(`Der Starter dreht mit ${auF(ns)} 1/min, die Übersetzung Ritzel/Zahnkranz ist i = ${i}. Mit welcher Drehzahl dreht der Motor?`, `Стартер вращается с ${auF(ns)} об/мин, передаточное число i = ${i}. С какими оборотами вращается мотор?`, nm,
        [`n Motor = n Starter : i`, `${auF(ns)} : ${i} = ${nm} 1/min`], { unit: '1/min' });
    }
    const v = auR(0, 2);
    if (v === 0) { const U = auP([9.5, 10, 10.5, 11]), I = auP([100, 120, 150, 180, 200, 250]), P = auRound(U * I);
      return T(`Beim Starten liegen am Starter ${auF(U)} V an, er nimmt ${I} A auf. Welche elektrische Leistung nimmt er auf?`, `При пуске на стартере ${auF(U)} В, он берёт ${I} А. Какую электрическую мощность он потребляет?`, P,
        [`P = U · I`, `${auF(U)} V · ${I} A = ${auF(P)} W`], { unit: 'W' }); }
    if (v === 1) { const Ub = auR(100, 108) / 10, d = auR(2, 9) / 10, Us = auRound(Ub - d);
      return T(`Beim Starten messen Sie an der Batterie ${auF(Ub)} V und direkt an Klemme 30 des Starters ${auF(Us)} V. Wie groß ist der Spannungsfall im Pluskabel?`, `При пуске на аккумуляторе ${auF(Ub)} В, прямо на клемме 30 стартера — ${auF(Us)} В. Какое падение напряжения на плюсовом кабеле?`, d,
        [`ΔU = ${auF(Ub)} − ${auF(Us)} = ${auF(d)} V`, d > 0.5 ? 'это много: проверь клеммы, кабель и контакты' : 'небольшое падение — нормально (сравни с данными производителя)'], { unit: 'V' }); }
    const dU = auP([0.2, 0.3, 0.4, 0.5, 0.6]), I = auP([100, 150, 200, 250]), mO = auRound(dU / I * 1000);
    return T(`Bei ${I} A Starterstrom fallen über dem Massekabel ${auF(dU)} V ab. Wie groß ist sein Widerstand in mΩ?`, `При токе стартера ${I} А на кабеле массы падает ${auF(dU)} В. Каково его сопротивление в мОм?`, mO,
      [`R = ΔU : I = ${auF(dU)} V : ${I} A = ${auF(auRound(dU / I))} Ω`, `· 1000 = ${auF(mO)} mΩ`], { unit: 'mΩ' });
  },
  /* LF 7 */
  kfz_bremshydraulik(sub) {
    const t = sub != null ? sub : auR(0, 2);
    if (t === 0) {
      const v = auR(0, 2);
      if (v === 2) { const d = auP([19, 20, 22, 24, 25]), F = auP([1000, 1500, 2000, 2500, 3000]), A = Math.PI / 4 * (d / 10) ** 2, p = Math.round(F / A / 10);
        return T(`Der Kolben im Hauptbremszylinder hat d = ${d} mm und wird mit ${auF(F)} N gedrückt. Welcher Druck entsteht? (ganze bar)`, `Поршень главного цилиндра d = ${d} мм, на него давят ${auF(F)} Н. Какое давление создаётся? (целые бар)`, p,
          [`A = 0,7854 · d² = 0,7854 · ${auF(d / 10)}² ≈ ${auF(Math.round(A * 100) / 100)} cm²`, `p = F : A = ${auF(F)} : ${auF(Math.round(A * 100) / 100)} ≈ ${auF(Math.round(F / A))} N/cm²`, `: 10 ≈ ${p} bar`], { unit: 'bar', tol: 0.51 }); }
      let F, A, g = 0;
      do { F = auP([500, 600, 800, 1000, 1200, 1500, 1800, 2000, 2400, 3000]); A = auP([2, 2.5, 3, 4, 5, 6]); } while (!Number.isInteger(auRound(F / A)) && ++g < 60);
      const pN = auRound(F / A), pb = auRound(pN / 10);
      if (v === 0) return T(`Auf einen Kolben mit A = ${auF(A)} cm² wirkt eine Kraft von ${auF(F)} N. Wie groß ist der Druck in bar?`, `На поршень площадью ${auF(A)} см² действует сила ${auF(F)} Н. Какое давление в барах?`, pb,
        [`p = F : A = ${auF(F)} N : ${auF(A)} cm² = ${auF(pN)} N/cm²`, `10 N/cm² = 1 bar → ${auF(pb)} bar`], { unit: 'bar' });
      return T(`In der Bremsanlage herrschen ${auF(pb)} bar. Welche Kraft wirkt auf einen Kolben mit A = ${auF(A)} cm²?`, `В тормозной системе давление ${auF(pb)} бар. Какая сила действует на поршень площадью ${auF(A)} см²?`, F,
        [`${auF(pb)} bar = ${auF(pN)} N/cm²`, `F = p · A = ${auF(pN)} · ${auF(A)} = ${auF(F)} N`], { unit: 'N' });
    }
    if (t === 1) {
      const A1 = auP([2, 2.5, 3, 4, 5]), k = auP([2, 2.5, 3, 4, 5, 6]), A2 = auRound(A1 * k), v = auR(0, 2);
      if (v === 2) { let s1, g = 0; do { s1 = auP([10, 12, 15, 18, 20, 24, 25, 30]); } while (!Number.isInteger(auRound(s1 / k * 10)) && ++g < 60);
        const s2 = auRound(s1 / k);
        return T(`Hauptzylinderkolben A₁ = ${auF(A1)} cm², Radkolben A₂ = ${auF(A2)} cm². Der Hauptzylinderkolben bewegt sich um ${s1} mm. Wie weit bewegt sich der Radkolben?`, `Главный цилиндр A₁ = ${auF(A1)} см², колёсный поршень A₂ = ${auF(A2)} см². Поршень главного цилиндра прошёл ${s1} мм. Сколько пройдёт колёсный поршень?`, s2,
          [`объём жидкости одинаковый: s₂ = s₁ · A₁ : A₂`, `${s1} · ${auF(A1)} : ${auF(A2)} = ${auF(s2)} mm`, 'сила больше — ход меньше'], { unit: 'mm' }); }
      const F1 = auP([300, 400, 500, 600, 800, 1000, 1200]), F2 = auRound(F1 * k);
      if (v === 0) return T(`Hauptbremszylinder A₁ = ${auF(A1)} cm², Bremssattelkolben A₂ = ${auF(A2)} cm², Kraft am Hauptzylinder F₁ = ${auF(F1)} N. Wie groß ist die Kraft am Bremssattelkolben?`,
        `Главный цилиндр A₁ = ${auF(A1)} см², поршень суппорта A₂ = ${auF(A2)} см², сила на главном цилиндре F₁ = ${auF(F1)} Н. Какая сила на поршне суппорта?`, F2,
        [`F₂ = F₁ · A₂ : A₁`, `${auF(F1)} · ${auF(A2)} : ${auF(A1)} = ${auF(F2)} N`], { unit: 'N' });
      return T(`Am Bremssattelkolben (A₂ = ${auF(A2)} cm²) sollen ${auF(F2)} N wirken. Der Hauptzylinderkolben hat A₁ = ${auF(A1)} cm². Welche Kraft ist am Hauptzylinder nötig?`,
        `На поршне суппорта (A₂ = ${auF(A2)} см²) нужно ${auF(F2)} Н. Поршень главного цилиндра A₁ = ${auF(A1)} см². Какая сила нужна на главном цилиндре?`, F1,
        [`F₁ = F₂ · A₁ : A₂`, `${auF(F2)} · ${auF(A1)} : ${auF(A2)} = ${auF(F1)} N`], { unit: 'N' });
    }
    const [l1, l2] = auP([[300, 75], [280, 70], [320, 80], [240, 60], [360, 90], [300, 60], [280, 56], [270, 90], [350, 70]]), i = l1 / l2, F1 = auP([100, 120, 150, 200, 250, 300]), F2 = F1 * i;
    if (Math.random() < 0.3) return T(`Bremspedal: Hebelarm zum Fuß ${l1} mm, Hebelarm zur Kolbenstange ${l2} mm. Wie groß ist die Pedalübersetzung?`, `Педаль тормоза: плечо до ноги ${l1} мм, плечо до штока ${l2} мм. Каково передаточное отношение педали?`, i,
      [`i = l₁ : l₂ = ${l1} : ${l2} = ${i}`], { pre: 'i =' });
    return T(`Der Fahrer tritt mit ${F1} N auf das Bremspedal. Hebelarm Fuß ${l1} mm, Hebelarm Kolbenstange ${l2} mm. Welche Kraft wirkt auf die Kolbenstange (ohne Verstärker)?`, `Водитель давит на педаль с силой ${F1} Н. Плечо до ноги ${l1} мм, до штока ${l2} мм. Какая сила на штоке (без усилителя)?`, F2,
      [`F₂ = F₁ · l₁ : l₂`, `${F1} · ${l1} : ${l2} = ${auF(F2)} N`], { unit: 'N' });
  },
  kfz_kupplung() {
    const v = auR(0, 3), r1 = x => Math.round(auRound(x) * 10) / 10;
    if (v === 0) { const F = auP([2500, 3000, 3500, 4000, 4500, 5000, 6000]), mu = auP([0.25, 0.27, 0.3, 0.35]), r = auP([0.08, 0.09, 0.1, 0.11, 0.12]), M = r1(F * mu * r * 2);
      return T(`Einscheibenkupplung: Anpresskraft ${auF(F)} N, μ = ${auF(mu)}, mittlerer Reibradius ${auF(r)} m. Welches Drehmoment kann sie übertragen? (Nm, auf 1 Stelle)`, `Однодисковое сцепление: сила прижатия ${auF(F)} Н, μ = ${auF(mu)}, средний радиус ${auF(r)} м. Какой момент оно передаст? (Нм, 1 знак)`, M,
        [`z = 2 (диск трётся с двух сторон)`, `M = F · μ · r_m · z = ${auF(F)} · ${auF(mu)} · ${auF(r)} · 2 ≈ ${auF(M)} Nm`], { unit: 'Nm', tol: 0.051 }); }
    if (v === 1) { const [Da, Di] = auP([[200, 130], [215, 145], [228, 150], [240, 160], [190, 130], [210, 140]]), rm = (Da + Di) / 4, F = auP([3000, 3500, 4000, 4500]), mu = auP([0.25, 0.3]), M = r1(F * mu * rm / 1000 * 2);
      return T(`Kupplungsbelag: Außendurchmesser ${Da} mm, Innendurchmesser ${Di} mm. Anpresskraft ${auF(F)} N, μ = ${auF(mu)}, z = 2. Welches Drehmoment wird übertragen? (Nm, auf 1 Stelle)`, `Накладка: наружный диаметр ${Da} мм, внутренний ${Di} мм. Сила прижатия ${auF(F)} Н, μ = ${auF(mu)}, z = 2. Какой момент передаётся? (Нм, 1 знак)`, M,
        [`r_m = (r_a + r_i) : 2 = (${Da / 2} + ${Di / 2}) : 2 = ${auF(rm)} mm = ${auF(rm / 1000)} m`, `M = ${auF(F)} · ${auF(mu)} · ${auF(rm / 1000)} · 2 ≈ ${auF(M)} Nm`], { unit: 'Nm', tol: 0.051 }); }
    if (v === 2) { let M, mu, r, F, g = 0;
      do { [mu, r] = auP([[0.3, 0.1], [0.25, 0.12], [0.25, 0.1], [0.3, 0.12], [0.3, 0.09]]); M = auP([150, 180, 200, 240, 270, 300, 360]); F = auRound(M / (mu * r * 2)); } while (!Number.isInteger(F) && ++g < 60);
      return T(`Die Kupplung soll ${M} Nm übertragen. μ = ${auF(mu)}, r_m = ${auF(r)} m, z = 2. Wie groß muss die Anpresskraft sein?`, `Сцепление должно передавать ${M} Нм. μ = ${auF(mu)}, r_m = ${auF(r)} м, z = 2. Какая нужна сила прижатия?`, F,
        [`F = M : (μ · r_m · z)`, `${M} : (${auF(mu)} · ${auF(r)} · 2) = ${M} : ${auF(auRound(mu * r * 2))} = ${auF(F)} N`], { unit: 'N' }); }
    const F = auP([3000, 3500, 4000, 4500]), mu = 0.3, r = 0.1, M = auRound(F * mu * r * 2), Mm = auRound(M + auP([-60, -40, -20, 20, 40, 60])), ok = M > Mm;
    const yes = 'Ja — das Kupplungsmoment ist größer als das Motormoment.', no = 'Nein — die Kupplung rutscht, das Kupplungsmoment ist kleiner als das Motormoment.';
    return MC(`Motor: maximal ${Mm} Nm. Kupplung: Anpresskraft ${auF(F)} N, μ = 0,3, r_m = 0,1 m, z = 2. Reicht die Kupplung?`, `Мотор: максимум ${Mm} Нм. Сцепление: прижатие ${auF(F)} Н, μ = 0,3, r_m = 0,1 м, z = 2. Хватит ли сцепления?`,
      ok ? yes : no, [ok ? no : yes, 'Das lässt sich ohne Motordrehzahl nicht sagen.', 'Nur im ersten Gang reicht es.'],
      [`M = ${auF(F)} · 0,3 · 0,1 · 2 = ${auF(M)} Nm`, ok ? `${auF(M)} > ${Mm} — сцепление передаст момент мотора` : `${auF(M)} < ${Mm} — сцепление будет буксовать`]);
  },
  kfz_fahrwerk() {
    let F, s, c, g = 0;
    do { F = auP([1500, 1800, 2000, 2400, 3000, 3600, 4000, 4500, 6000]); s = auP([30, 40, 45, 50, 60, 75, 80, 100]); c = auRound(F / s); } while (!Number.isInteger(auRound(c * 10)) && ++g < 60);
    const v = auR(0, 2);
    if (v === 0) return T(`Eine Schraubenfeder wird mit ${auF(F)} N um ${s} mm zusammengedrückt. Wie groß ist die Federrate?`, `Пружину сжимают силой ${auF(F)} Н на ${s} мм. Какова жёсткость пружины?`, c,
      [`c = F : s`, `${auF(F)} N : ${s} mm = ${auF(c)} N/mm`], { unit: 'N/mm' });
    if (v === 1) return T(`Eine Feder hat c = ${auF(c)} N/mm. Um wie viele Millimeter wird sie bei ${auF(F)} N zusammengedrückt?`, `Жёсткость пружины ${auF(c)} Н/мм. На сколько миллиметров она сожмётся при ${auF(F)} Н?`, s,
      [`s = F : c`, `${auF(F)} : ${auF(c)} = ${s} mm`], { unit: 'mm' });
    return T(`Eine Feder mit c = ${auF(c)} N/mm wird um ${s} mm zusammengedrückt. Welche Kraft wirkt?`, `Пружину с жёсткостью ${auF(c)} Н/мм сжали на ${s} мм. Какая сила действует?`, F,
      [`F = c · s`, `${auF(c)} · ${s} = ${auF(F)} N`], { unit: 'N' });
  },
  /* LF 8 */
  kfz_otto() {
    const v = auR(0, 2), L = auP([0.8, 0.85, 0.9, 0.95, 1, 1.05, 1.1, 1.2, 1.3]), mk = auP([0.5, 1, 2, 4, 5]), ml = auRound(L * 14.7 * mk);
    const kind = L < 1 ? ['fettes Gemisch (Luftmangel)', 'богатая смесь (воздуха мало)'] : L > 1 ? ['mageres Gemisch (Luftüberschuss)', 'бедная смесь (воздуха много)'] : ['stöchiometrisches Gemisch (ideal)', 'стехиометрическая смесь (идеал)'];
    if (v === 0) return T(`Für ${auF(mk)} kg Kraftstoff werden ${auF(ml)} kg Luft angesaugt. Wie groß ist das Luftverhältnis λ?`, `На ${auF(mk)} кг топлива засасывается ${auF(ml)} кг воздуха. Каков коэффициент λ?`, L,
      [`λ = m Luft : (14,7 · m Kraftstoff)`, `${auF(ml)} : (14,7 · ${auF(mk)}) = ${auF(ml)} : ${auF(auRound(14.7 * mk))} = ${auF(L)}`, `→ ${kind[1]}`], { pre: 'λ =' });
    if (v === 1) return T(`Ein Motor soll mit λ = ${auF(L)} laufen. Wie viel Luft (kg) braucht er für ${auF(mk)} kg Kraftstoff?`, `Мотор должен работать с λ = ${auF(L)}. Сколько воздуха (кг) нужно на ${auF(mk)} кг топлива?`, ml,
      [`m Luft = λ · 14,7 · m Kraftstoff`, `${auF(L)} · 14,7 · ${auF(mk)} = ${auF(ml)} kg`], { unit: 'kg' });
    const all = ['fettes Gemisch (Luftmangel)', 'mageres Gemisch (Luftüberschuss)', 'stöchiometrisches Gemisch (ideal)', 'Das Gemisch enthält keinen Kraftstoff.'];
    return MC(`Das Motorsteuergerät zeigt λ = ${auF(L)}. Was bedeutet das?`, `Блок управления показывает λ = ${auF(L)}. Что это значит?`, kind[0], all.filter(x => x !== kind[0]),
      [`λ < 1 — богатая, λ = 1 — идеал, λ > 1 — бедная`, `λ = ${auF(L)} → ${kind[1]}`]);
  },
  kfz_diesel() {
    const v = auR(0, 3);
    if (v <= 1) { const pa = auP([1, 1, 0.98, 0.95, 1.01]), pe = auP([0.6, 0.8, 1, 1.2, 1.3, 1.5, 1.8, 2, 2.2]), ab = auRound(pe + pa);
      if (v === 0) return T(`Der Ladedrucksensor zeigt ${auF(ab)} bar absolut, der Umgebungsdruck beträgt ${auF(pa)} bar. Wie hoch ist der Ladedruck (Überdruck)?`, `Датчик наддува показывает ${auF(ab)} бар абсолютных, атмосферное давление ${auF(pa)} бар. Каков избыточный наддув?`, pe,
        [`p_e = p_abs − p_amb`, `${auF(ab)} − ${auF(pa)} = ${auF(pe)} bar`], { unit: 'bar' });
      return T(`Der Turbolader erzeugt ${auF(pe)} bar Überdruck, der Umgebungsdruck beträgt ${auF(pa)} bar. Welchen Absolutdruck zeigt der Sensor?`, `Турбина создаёт ${auF(pe)} бар избыточного давления, атмосферное ${auF(pa)} бар. Какое абсолютное давление покажет датчик?`, ab,
        [`p_abs = p_e + p_amb`, `${auF(pe)} + ${auF(pa)} = ${auF(ab)} bar`], { unit: 'bar' }); }
    if (v === 2) { const kab = auP([150, 180, 200, 220, 240, 250, 280]), kam = 100, pe = auRound((kab - kam) / 100);
      return T(`Der Ladedrucksensor meldet ${kab} kPa absolut, Umgebung ${kam} kPa. Wie groß ist der Ladedruck (Überdruck) in bar?`, `Датчик наддува: ${kab} кПа абсолютных, атмосфера ${kam} кПа. Каков избыточный наддув в барах?`, pe,
        [`${kab} − ${kam} = ${kab - kam} kPa`, `100 kPa = 1 bar → ${auF(pe)} bar`], { unit: 'bar' }); }
    const bar = auP([1350, 1600, 1800, 2000, 2200, 2500]);
    return T(`Der Raildruck beträgt ${auF(bar)} bar. Wie viel ist das in MPa?`, `Давление в рейке ${auF(bar)} бар. Сколько это в МПа?`, bar / 10, [`1 MPa = 10 bar`, `${auF(bar)} : 10 = ${auF(bar / 10)} MPa`], { unit: 'MPa' });
  },
  kfz_abgas() {
    const v = auR(0, 4);
    if (v === 0) { const L = [['P', 'Antrieb (Motor, Getriebe)', 'силовой агрегат (мотор, коробка)'], ['B', 'Karosserie (Body)', 'кузов'], ['C', 'Fahrwerk (Chassis)', 'ходовая'], ['U', 'Netzwerk (Datenbus)', 'сеть, шины данных']], sh = auShuffle(L), [l, de, ru] = sh[0];
      return MC(`Ein Fehlercode beginnt mit „${l}“. Welchen Bereich betrifft er?`, `Код ошибки начинается с «${l}». К какой области он относится?`, de, sh.slice(1).map(x => x[1]), [`P — мотор/коробка, B — кузов, C — ходовая, U — сеть`, `${l} → ${ru}`]); }
    if (v === 1) { const z = auR(1, 6), w = auP([1, 2, 3, 4, 5, 6].filter(x => x !== z));
      return MC(`Was bedeutet der Fehlercode P030${z}?`, `Что означает код P030${z}?`, `Verbrennungsaussetzer in Zylinder ${z}`, [`Verbrennungsaussetzer in Zylinder ${w}`, 'zufällige Aussetzer in mehreren Zylindern', 'Kommunikationsfehler im CAN-Bus'],
        [`P030x — пропуски зажигания, последняя цифра — номер цилиндра`, `P030${z} → ${z}-й цилиндр (P0300 — случайные пропуски в разных цилиндрах)`]); }
    if (v === 2) { const C = [['P0171', 'Gemisch zu mager (Bank 1)', 'смесь слишком бедная'], ['P0172', 'Gemisch zu fett (Bank 1)', 'смесь слишком богатая'], ['P0420', 'Wirkungsgrad des Katalysators unter Schwellwert (Bank 1)', 'катализатор работает хуже порога'],
        ['P0335', 'Kurbelwellensensor — Stromkreis', 'цепь датчика коленвала'], ['P0300', 'zufällige Verbrennungsaussetzer', 'случайные пропуски зажигания']], sh = auShuffle(C), [c, de, ru] = sh[0];
      return MC(`Was bedeutet der genormte Fehlercode ${c}?`, `Что означает стандартный код ${c}?`, de, sh.slice(1, 4).map(x => x[1]), [`${c} — ${ru}`, 'код говорит, что заметила система; причину ищут дальше: датчики, подсос воздуха, свечи…']); }
    if (v === 3) return MC('Was bedeutet die Ziffer 1 an zweiter Stelle, z. B. P1xxx?', 'Что значит цифра 1 на втором месте, например P1xxx?', 'herstellerspezifischer Fehlercode', ['genormter, für alle Hersteller gleicher Code', 'Fehler im Zylinder 1', 'leichter Fehler der Stufe 1'],
      ['P0xxx — общий стандартный код (одинаков у всех)', 'P1xxx — код производителя: смотреть в его документации']);
    const bl = Math.random() < 0.5;
    return MC(bl ? 'Die Motorkontrollleuchte (MIL) blinkt während der Fahrt. Was bedeutet das?' : 'Die Motorkontrollleuchte (MIL) leuchtet dauerhaft. Was bedeutet das?', bl ? 'Лампа Check Engine мигает на ходу. Что это значит?' : 'Лампа Check Engine горит постоянно. Что это значит?',
      bl ? 'starke Verbrennungsaussetzer — der Katalysator kann beschädigt werden, Last sofort reduzieren' : 'ein abgasrelevanter Fehler ist gespeichert — bald Fehlerspeicher auslesen',
      bl ? ['ein abgasrelevanter Fehler ist gespeichert — bald Fehlerspeicher auslesen', 'Der Ölwechsel ist fällig.', 'Die Batterie wird geladen.'] : ['starke Verbrennungsaussetzer — der Katalysator kann beschädigt werden, Last sofort reduzieren', 'Der Ölwechsel ist fällig.', 'Die Batterie wird geladen.'],
      [bl ? 'мигание — сильные пропуски: топливо догорает в катализаторе и может его разрушить' : 'постоянно горит — в памяти ошибка, влияющая на выхлоп', 'дальше — тестер: память ошибок и условия']);
  },
  kfz_hybrid(sub) {
    const t = sub != null ? sub : auR(0, 1), r1 = x => Math.round(auRound(x) * 10) / 10;
    if (t === 0) {
      const v = auR(0, 2);
      if (v === 0) { const P = auP([3.7, 7.4, 11, 11, 22]), h = auP([2, 3, 4, 5, 6, 8]), E = auRound(P * h);
        return T(`An einer Wallbox mit ${auF(P)} kW werden ${auF(E)} kWh nachgeladen. Wie lange dauert das ohne Verluste?`, `На wallbox ${auF(P)} кВт заряжают ${auF(E)} кВт·ч. Сколько времени без потерь?`, h,
          [`t = E : P`, `${auF(E)} : ${auF(P)} = ${h} h`], { unit: 'h' }); }
      if (v === 1) { const C = auP([40, 50, 58, 64, 77, 82]), [a, b] = auP([[20, 80], [10, 80], [30, 90], [20, 100], [10, 60]]), P = auP([7.4, 11, 22]), E = auRound(C * (b - a) / 100), h = r1(E / P);
        return T(`Nutzbare Kapazität ${C} kWh. Die Batterie wird an ${auF(P)} kW von ${a} % auf ${b} % geladen. Wie lange dauert das ohne Verluste? (h, auf 1 Stelle)`, `Полезная ёмкость ${C} кВт·ч. Батарею заряжают от ${auF(P)} кВт с ${a} % до ${b} %. Сколько времени без потерь? (ч, 1 знак)`, h,
          [`энергия: ${C} · ${auF((b - a) / 100)} = ${auF(E)} kWh`, `t = ${auF(E)} : ${auF(P)} ≈ ${auF(h)} h`], { unit: 'h', tol: 0.051 }); }
      let E, P, m, g = 0;
      do { E = auP([20, 25, 30, 40, 45, 50, 60]); P = auP([50, 75, 100, 120, 150]); m = auRound(E / P * 60); } while (!Number.isInteger(m) && ++g < 60);
      return T(`An einer DC-Schnellladesäule werden mit durchschnittlich ${P} kW ${E} kWh geladen. Wie viele Minuten dauert das?`, `На быстрой DC-станции со средней мощностью ${P} кВт заряжают ${E} кВт·ч. Сколько минут это займёт?`, m,
        [`t = E : P = ${E} : ${P} = ${auF(auRound(E / P))} h`, `· 60 = ${m} min`], { unit: 'min' });
    }
    const v = auR(0, 2), C = auP([40, 50, 58, 64, 77, 82]), k = auP([14, 15, 16, 17, 18, 20, 22]);
    if (v === 0) { const R = Math.round(auRound(C / k * 100));
      return T(`Nutzbare Batteriekapazität ${C} kWh, Verbrauch ${k} kWh/100 km. Wie groß ist die Reichweite? (ganze km)`, `Полезная ёмкость батареи ${C} кВт·ч, расход ${k} кВт·ч/100 км. Каков запас хода? (целые км)`, R,
        [`Reichweite = E : Verbrauch · 100`, `${C} : ${k} · 100 ≈ ${R} km`], { unit: 'km', tol: 0.51 }); }
    if (v === 1) { const R = auP([250, 300, 320, 350, 400, 450]), c = r1(C / R * 100);
      return T(`Mit ${C} kWh fährt ein Elektroauto ${R} km. Wie hoch ist der Verbrauch? (kWh/100 km, auf 1 Stelle)`, `На ${C} кВт·ч электромобиль проезжает ${R} км. Каков расход? (кВт·ч/100 км, 1 знак)`, c,
        [`Verbrauch = E : km · 100`, `${C} : ${R} · 100 ≈ ${auF(c)} kWh/100 km`], { unit: 'kWh/100 km', tol: 0.051 }); }
    const pr = auP([0.3, 0.32, 0.35, 0.39, 0.45, 0.59]), cost = Math.round(k * pr * 100) / 100;
    return T(`Ein Elektroauto verbraucht ${k} kWh/100 km, Strom kostet ${auE(pr)} €/kWh. Wie viel kosten 100 km?`, `Электромобиль расходует ${k} кВт·ч/100 км, электричество стоит ${auE(pr)} €/кВт·ч. Сколько стоят 100 км?`, cost,
      [`${k} kWh · ${auE(pr)} € = ${auE(cost)} €`], { unit: '€', tol: 0.01 });
  },
  /* LF 9 */
  kfz_assistenz(sub) {
    const t = sub != null ? sub : auR(0, 1), r1 = x => Math.round(auRound(x) * 10) / 10;
    if (t === 0) {
      if (Math.random() < 0.6) { const ms = auP([1, 1.5, 2, 3, 4, 5, 6, 8, 10]), cm = r1(343 * ms / 2000 * 100);
        return T(`Ein Ultraschall-Parksensor empfängt das Echo nach ${auF(ms)} ms (Schall: 343 m/s). Wie weit ist das Hindernis entfernt? (cm, auf 1 Stelle)`, `Датчик парковки получил эхо через ${auF(ms)} мс (звук 343 м/с). Как далеко препятствие? (см, 1 знак)`, cm,
          [`${auF(ms)} ms = ${auF(ms / 1000)} s`, `s = 343 · ${auF(ms / 1000)} : 2 = ${auF(auRound(343 * ms / 2000))} m ≈ ${auF(cm)} cm`], { unit: 'cm', tol: 0.051 }); }
      const cm = auP([20, 30, 40, 50, 60, 80, 100, 120, 150]), ms = Math.round(auRound(2 * cm / 100 / 343 * 1000) * 100) / 100;
      return T(`Ein Hindernis ist ${cm} cm vom Parksensor entfernt (Schall: 343 m/s). Nach wie vielen Millisekunden kommt das Echo zurück? (auf 2 Stellen)`, `Препятствие в ${cm} см от датчика (звук 343 м/с). Через сколько миллисекунд вернётся эхо? (2 знака)`, ms,
        [`путь туда и обратно: 2 · ${auF(cm / 100)} = ${auF(2 * cm / 100)} m`, `t = ${auF(2 * cm / 100)} : 343 ≈ ${auF(ms)} ms`], { unit: 'ms', tol: 0.011 });
    }
    const v = auP([36, 54, 72, 90, 108, 126, 144]), gap = auP([1, 1.2, 1.5, 1.8, 2]), mps = v / 3.6, d = auRound(mps * gap);
    if (Math.random() < 0.6) return T(`Der Abstandsregeltempomat (ACC) ist auf ${auF(gap)} s Zeitlücke eingestellt. Welchen Abstand hält er bei ${v} km/h?`, `ACC настроен на интервал ${auF(gap)} с. Какую дистанцию он держит при ${v} км/ч?`, d,
      [`${v} km/h : 3,6 = ${auF(mps)} m/s`, `${auF(mps)} · ${auF(gap)} = ${auF(d)} m`], { unit: 'm' });
    return T(`Bei ${v} km/h fährt ein Auto ${auF(d)} m hinter dem Vorderfahrzeug. Wie groß ist die Zeitlücke?`, `При ${v} км/ч машина едет в ${auF(d)} м за передней. Каков временной интервал?`, gap,
      [`${v} : 3,6 = ${auF(mps)} m/s`, `t = ${auF(d)} : ${auF(mps)} = ${auF(gap)} s`], { unit: 's' });
  },
  /* LF 10 */
  kfz_lenkung(sub) {
    const t = sub != null ? sub : auR(0, 1);
    if (t === 0) {
      const a = auR(1480, 1520), dmm = auP([-2, -1.5, -1, 0.5, 1, 1.5, 2, 2.5, 3, 4]), b = auRound(a + dmm);
      if (dmm > 0 && Math.random() < 0.6) return T(`Achsvermessung: Abstand der Felgenhörner vorne ${auF(a)} mm, hinten ${auF(b)} mm. Wie groß ist die Gesamtspur (Vorspur) in mm?`, `Расстояние между закраинами ободов спереди ${auF(a)} мм, сзади ${auF(b)} мм. Каково суммарное схождение (Vorspur) в мм?`, dmm,
        [`Spur = b − a = ${auF(b)} − ${auF(a)} = ${auF(dmm)} mm`, 'плюс → Vorspur: спереди колёса ближе'], { unit: 'mm' });
      const right = dmm > 0 ? `${auF(dmm)} mm Vorspur` : `${auF(-dmm)} mm Nachspur`, wrong = dmm > 0 ? `${auF(dmm)} mm Nachspur` : `${auF(-dmm)} mm Vorspur`;
      return MC(`Abstand der Felgen vorne ${auF(a)} mm, hinten ${auF(b)} mm. Was liegt vor?`, `Расстояние между ободами спереди ${auF(a)} мм, сзади ${auF(b)} мм. Что это?`, right, [wrong, `${auF(Math.abs(dmm))}° Sturz`, 'keine Spur (0 mm)'],
        [`b − a = ${auF(b)} − ${auF(a)} = ${auF(dmm)} mm`, dmm > 0 ? 'плюс — Vorspur: спереди колёса ближе друг к другу' : 'минус — Nachspur: спереди колёса дальше друг от друга']);
    }
    if (Math.random() < 0.6) { const l = auR(1, 12), r = auR(1, 12), g = l + r;
      return T(`Einzelspur links +${l}′, rechts +${r}′. Wie groß ist die Gesamtspur in Winkelminuten?`, `Схождение левого колеса +${l}′, правого +${r}′. Каково суммарное схождение в угловых минутах?`, g,
        [`Gesamtspur = links + rechts`, `${l}′ + ${r}′ = ${g}′`], { unit: '′' }); }
    const [dg, mn] = auP([[0, 30], [1, 15], [1, 30], [0, 45], [1, 20], [2, 0], [0, 20], [1, 45], [0, 15], [1, 10]]), fr = Math.round(auRound(mn / 60) * 100) / 100, dec = Math.round(auRound(dg + mn / 60) * 100) / 100;
    return T(`Der Sturz beträgt −${dg}°${mn ? ` ${mn}′` : ''}. Wie viel Grad sind das als Dezimalzahl (Betrag, auf 2 Stellen)?`, `Развал −${dg}°${mn ? ` ${mn}′` : ''}. Сколько это градусов десятичной дробью (по модулю, 2 знака)?`, dec,
      [`1° = 60′ → ${mn}′ = ${mn} : 60 ≈ ${auF(fr)}°`, `${dg} + ${auF(fr)} = ${auF(dec)}°`], { unit: '°', tol: 0.011 });
  },
  kfz_abs_esp(sub) {
    const t = sub != null ? sub : auR(0, 2);
    if (t === 0) {
      const calc = Math.random() < 0.6, vF = auP([40, 50, 60, 80, 100, 120]), s = calc ? auP([5, 10, 15, 20, 25, 30, 40, 50]) : auP([10, 15, 20, 25, 30]), vR = auRound(vF * (100 - s) / 100);
      if (calc) return T(`Beim Bremsen: Fahrzeug ${vF} km/h, Radumfangsgeschwindigkeit ${auF(vR)} km/h. Wie groß ist der Bremsschlupf?`, `При торможении: машина ${vF} км/ч, окружная скорость колеса ${auF(vR)} км/ч. Каково проскальзывание?`, s,
        [`Schlupf = (vF − vR) : vF · 100`, `(${vF} − ${auF(vR)}) : ${vF} · 100 = ${s} %`], { unit: '%' });
      return T(`Das Fahrzeug fährt ${vF} km/h, das ABS regelt auf ${s} % Schlupf. Welche Umfangsgeschwindigkeit hat das Rad?`, `Машина едет ${vF} км/ч, ABS держит проскальзывание ${s} %. Какая окружная скорость колеса?`, vR,
        [`vR = vF · (100 − Schlupf) : 100`, `${vF} · ${100 - s} : 100 = ${auF(vR)} km/h`], { unit: 'km/h' });
    }
    if (t === 1) {
      const v = auP([36, 54, 72, 90, 108, 126]), mps = v / 3.6;
      if (Math.random() < 0.55) { const a = auP([4, 5, 6, 7.5, 8, 9]), s = Math.round(auRound(mps * mps / (2 * a)) * 10) / 10;
        return T(`Ein Auto bremst aus ${v} km/h mit ${auF(a)} m/s² Verzögerung bis zum Stillstand. Wie lang ist der Bremsweg? (m, auf 1 Stelle)`, `Машина тормозит с ${v} км/ч до остановки с замедлением ${auF(a)} м/с². Каков тормозной путь? (м, 1 знак)`, s,
          [`${v} : 3,6 = ${auF(mps)} m/s`, `s = v² : (2a) = ${auF(mps * mps)} : ${auF(2 * a)} ≈ ${auF(s)} m`], { unit: 'm', tol: 0.051 }); }
      const tr = auP([0.8, 1, 1.2, 1.5]), sr = auRound(mps * tr);
      return T(`Reaktionszeit ${auF(tr)} s bei ${v} km/h. Wie weit fährt das Auto, bevor der Fahrer überhaupt bremst (Reaktionsweg)?`, `Время реакции ${auF(tr)} с при ${v} км/ч. Сколько проедет машина, пока водитель ещё не начал тормозить (путь реакции)?`, sr,
        [`${v} : 3,6 = ${auF(mps)} m/s`, `s = v · t = ${auF(mps)} · ${auF(tr)} = ${auF(sr)} m`], { unit: 'm' });
    }
    if (Math.random() < 0.5) { let v, tt, a, g = 0;
      do { v = auP([36, 54, 72, 90, 108]); tt = auP([2, 2.5, 3, 4, 5]); a = auRound(v / 3.6 / tt); } while ((!Number.isInteger(auRound(a * 100)) || a > 9) && ++g < 60);
      return T(`Ein Auto bremst in ${auF(tt)} s gleichmäßig von ${v} km/h auf 0. Wie groß ist die Verzögerung?`, `Машина равномерно тормозит с ${v} км/ч до 0 за ${auF(tt)} с. Каково замедление?`, a,
        [`${v} : 3,6 = ${auF(v / 3.6)} m/s`, `a = v : t = ${auF(v / 3.6)} : ${auF(tt)} = ${auF(a)} m/s²`], { unit: 'm/s²' }); }
    const aa = auP([4.9, 5.5, 6, 6.5, 7, 7.5, 8, 9]), z = Math.round(auRound(aa / 9.81 * 100) * 10) / 10;
    return T(`Auf dem Bremsenprüfstand ergibt sich eine Verzögerung von ${auF(aa)} m/s². Wie groß ist die Abbremsung z in % (g = 9,81 m/s², auf 1 Stelle)?`, `На стенде замедление ${auF(aa)} м/с². Каково замедление z в % от g (g = 9,81, 1 знак)?`, z,
      [`z = a : g · 100`, `${auF(aa)} : 9,81 · 100 ≈ ${auF(z)} %`], { unit: '%', tol: 0.051 });
  },
  /* LF 11 */
  kfz_bus(sub) {
    const t = sub != null ? sub : auR(0, 1);
    if (t === 0) {
      const C = [[60, 'in Ordnung — beide Abschlusswiderstände vorhanden', 'норма — оба резистора на месте'], [120, 'Ein Abschlusswiderstand fehlt oder die Leitung ist unterbrochen.', 'нет одного резистора или обрыв линии'],
        [0, 'Kurzschluss zwischen CAN-High und CAN-Low', 'замыкание между CAN-H и CAN-L']];
      const opts = [...C.map(x => x[1]), 'Die Batterie ist zu schwach.'], [R, de, ru] = auP(C), shown = R === 0 ? auP(['0,2', '0,5', '0']) : R === 60 ? auP(['59', '60', '61', '62']) : auP(['118', '120', '121']);
      return MC(`Bei abgeklemmter Batterie messen Sie zwischen CAN-High und CAN-Low (High-Speed-CAN) ${shown} Ω. Was bedeutet das?`, `При отключённом аккумуляторе между CAN-H и CAN-L (High-Speed) ${shown} Ом. Что это значит?`, de, opts.filter(x => x !== de),
        ['норма: 120 ‖ 120 = 60 Ω', `${shown} Ω → ${ru}`]);
    }
    const v = auR(0, 2);
    if (v === 0) { const R2 = auP([120, 120, 60, 240]), R = auRound(120 * R2 / (120 + R2));
      return T(`Zwei Abschlusswiderstände (120 Ω und ${R2} Ω) liegen parallel zwischen CAN-H und CAN-L. Welchen Widerstand messen Sie?`, `Два оконечных резистора (120 Ом и ${R2} Ом) параллельно между CAN-H и CAN-L. Какое сопротивление вы намерите?`, R,
        [`R = R₁ · R₂ : (R₁ + R₂) = 120 · ${R2} : ${120 + R2}`, `= ${auF(R)} Ω`], { unit: 'Ω' }); }
    const [kb, nm] = auP([[500, 'High-Speed-CAN'], [125, 'Low-Speed-CAN'], [100, 'Komfort-CAN'], [20, 'LIN'], [250, 'CAN im Lkw'], [2000, 'CAN FD (Datenphase)']]), us = auRound(1000 / kb);
    if (v === 1) return T(`Wie lange dauert ein Bit bei ${nm} mit ${auF(kb)} kbit/s? (µs)`, `Сколько длится один бит в ${nm} при ${auF(kb)} кбит/с? (мкс)`, us,
      [`t = 1 : ${auF(kb * 1000)} bit/s`, `= ${auF(us)} µs`], { unit: 'µs' });
    const bits = auP([64, 100, 108, 128, 135]), tot = auRound(bits * us);
    return T(`Eine Botschaft hat ${bits} Bit und wird mit ${auF(kb)} kbit/s übertragen (${nm}). Wie lange dauert die Übertragung? (µs)`, `Сообщение длиной ${bits} бит передаётся со скоростью ${auF(kb)} кбит/с (${nm}). Сколько длится передача? (мкс)`, tot,
      [`1 Bit = 1 : ${auF(kb * 1000)} s = ${auF(us)} µs`, `${bits} · ${auF(us)} = ${auF(tot)} µs`], { unit: 'µs' });
  },
  kfz_diagnose(sub) {
    const t = sub != null ? sub : auR(0, 1);
    if (t === 0) {
      const T0 = auP([1, 2, 4, 5, 8, 10, 20, 25, 50]), pc = auP([10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90]), on = auRound(T0 * pc / 100), v = auR(0, 2);
      if (v === 0) return T(`PWM-Signal: Periodendauer ${auF(T0)} ms, davon ${auF(on)} ms eingeschaltet. Wie groß ist das Tastverhältnis?`, `ШИМ-сигнал: период ${auF(T0)} мс, из них включено ${auF(on)} мс. Каков коэффициент заполнения?`, pc,
        [`Tastverhältnis = t ein : T · 100`, `${auF(on)} : ${auF(T0)} · 100 = ${pc} %`], { unit: '%' });
      if (v === 1) { const f = auRound(1000 / T0);
        return T(`Ein PWM-Signal hat eine Periodendauer von ${auF(T0)} ms. Wie groß ist die Frequenz?`, `Период ШИМ-сигнала ${auF(T0)} мс. Какая частота?`, f,
          [`${auF(T0)} ms = ${auF(T0 / 1000)} s`, `f = 1 : T = 1 : ${auF(T0 / 1000)} = ${auF(f)} Hz`], { unit: 'Hz' }); }
      const U = auP([12, 13.5, 14]), Um = auRound(U * pc / 100);
      return T(`Ein Lüfter wird per PWM angesteuert: ${auF(U)} V, Tastverhältnis ${pc} %. Wie groß ist die mittlere Spannung?`, `Вентилятор управляется ШИМ: ${auF(U)} В, коэффициент заполнения ${pc} %. Каково среднее напряжение?`, Um,
        [`U m = U · Tastverhältnis`, `${auF(U)} · ${auF(pc / 100)} = ${auF(Um)} V`], { unit: 'V' });
    }
    const [de, ru, wde, wru, z, ns] = auP([['Kurbelwellensensor, Geberrad mit 36 Zähnen', 'датчик коленвала, задающий диск с 36 зубьями', 'die Kurbelwelle', 'коленвал', 36, [600, 750, 900, 1200, 1500, 3000]],
      ['Raddrehzahlsensor, Encoder mit 48 Polpaaren', 'датчик скорости колеса, энкодер с 48 парами полюсов', 'das Rad', 'колесо', 48, [300, 450, 600, 750, 900]],
      ['Nockenwellensensor, Geberrad mit 4 Segmenten', 'датчик распредвала, диск с 4 сегментами', 'die Nockenwelle', 'распредвал', 4, [300, 450, 600, 750, 1500]]]);
    const n = auP(ns), f = auRound(n / 60 * z);
    if (Math.random() < 0.6) return T(`${de}: ${wde[0].toUpperCase() + wde.slice(1)} dreht mit ${auF(n)} 1/min. Welche Signalfrequenz zeigt das Oszilloskop?`, `${ru}: ${wru} вращается с ${auF(n)} об/мин. Какую частоту сигнала покажет осциллограф?`, f,
      [`f = n : 60 · z`, `${auF(n)} : 60 = ${auF(auRound(n / 60))} 1/s`, `· ${z} = ${auF(f)} Hz`], { unit: 'Hz' });
    return T(`${de}: Das Oszilloskop zeigt ${auF(f)} Hz. Mit welcher Drehzahl dreht ${wde}?`, `${ru}: осциллограф показывает ${auF(f)} Гц. С какими оборотами вращается ${wru}?`, n,
      [`n = f · 60 : z`, `${auF(f)} · 60 : ${z} = ${auF(n)} 1/min`], { unit: '1/min' });
  },
  /* LF 12 */
  kfz_hu(sub) {
    const t = sub != null ? sub : auR(0, 2);
    const MON = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
    const MRU = ['январе', 'феврале', 'марте', 'апреле', 'мае', 'июне', 'июле', 'августе', 'сентябре', 'октябре', 'ноябре', 'декабре'];
    const fm = (m, y) => `${MON[m]} ${y}`;
    if (t === 0) {
      const m = auR(0, 11), y = auR(2019, 2026);
      if (Math.random() < 0.5) return MC(`Ein neuer Pkw wurde im ${MON[m]} ${y} erstmals zugelassen. Wann ist die erste Hauptuntersuchung fällig?`, `Новая легковая машина впервые зарегистрирована в ${MRU[m]} ${y}. Когда первый HU?`,
        fm(m, y + 3), [fm(m, y + 2), fm(m, y + 1), fm(m, y + 4)], ['первый HU — через 36 месяцев = 3 года', `${MON[m]} ${y} + 3 года = ${fm(m, y + 3)}`]);
      return MC(`Die letzte Hauptuntersuchung eines Pkw war im ${MON[m]} ${y}. Wann ist die nächste fällig?`, `Последний HU легковой машины был в ${MRU[m]} ${y}. Когда следующий?`,
        fm(m, y + 2), [fm(m, y + 1), fm(m, y + 3), fm((m + 6) % 12, y + 1)], ['после первого HU — каждые 24 месяца', `${MON[m]} ${y} + 2 года = ${fm(m, y + 2)}`]);
    }
    if (t === 2) {
      const m = auR(0, 11), yy = auR(26, 29);
      return MC(`Auf der Prüfplakette steht in der Mitte „${yy}“, oben (bei 12 Uhr) steht die Zahl ${m + 1}. Wann ist die nächste HU fällig?`, `На наклейке в центре «${yy}», наверху (на 12 часов) — число ${m + 1}. Когда следующий HU?`,
        fm(m, 2000 + yy), [fm((m + 6) % 12, 2000 + yy), fm(m, 1999 + yy), fm((m + 1) % 12, 2000 + yy)], ['в центре — год, наверху (на 12 часов) — месяц', `${m + 1} → ${MON[m]}, ${yy} → 20${yy}`]);
    }
    const E = { OM: 'Die Plakette wird zugeteilt, es ist nichts weiter zu tun.', GM: 'Die Plakette wird zugeteilt, die Mängel sind unverzüglich zu beheben (ohne Nachprüfung).',
      EM: 'Keine Plakette — Mängel beheben und innerhalb eines Monats zur Nachprüfung.', VU: 'Das Fahrzeug darf nicht weitergefahren werden, die Plakette wird entfernt.' };
    const K = [['OM', 'ohne Mängel', 'OM', 'без дефектов'], ['GM', 'geringe Mängel', 'GM', 'мелкие дефекты'], ['EM', 'erhebliche Mängel', 'EM', 'серьёзные дефекты'], ['GefM', 'gefährliche Mängel', 'EM', 'опасные дефекты'], ['VU', 'verkehrsunsicher', 'VU', 'небезопасна для движения']];
    if (Math.random() < 0.75) { const [c, de, eff, ru] = auP(K);
      return MC(`Das HU-Ergebnis lautet „${de}“ (${c}). Was folgt daraus?`, `Результат HU: «${de}» (${c}) — ${ru}. Что из этого следует?`, E[eff], Object.keys(E).filter(k => k !== eff).map(k => E[k]),
        ['OM и GM — наклейка есть (GM: устранить сразу)', 'EM и GefM — наклейки нет, повторная проверка в течение 1 месяца', 'VU — ездить нельзя, наклейку удаляют']); }
    return MC('Welche Mängelklasse bedeutet: Das Fahrzeug darf nicht mehr gefahren werden?', 'Какой класс дефектов означает: ездить на машине больше нельзя?', 'VU — verkehrsunsicher', ['GM — geringe Mängel', 'EM — erhebliche Mängel', 'OM — ohne Mängel'],
      ['VU — небезопасна для движения: наклейку удаляют, машину эвакуируют или ремонтируют на месте']);
  },
  /* LF 13 */
  kfz_getriebe(sub) {
    const t = sub != null ? sub : auR(0, 1);
    if (t === 0) {
      const v = auR(0, 3), [z1, z2] = auP([[20, 50], [15, 45], [18, 36], [16, 40], [24, 30], [22, 33], [12, 42], [20, 30], [25, 40], [14, 49]]), i = auRound(z2 / z1);
      if (v === 0) return T(`Zahnradpaar: treibendes Rad ${z1} Zähne, getriebenes Rad ${z2} Zähne. Wie groß ist die Übersetzung i?`, `Пара шестерён: ведущая ${z1} зубьев, ведомая ${z2}. Каково передаточное число i?`, i,
        [`i = z getrieben : z treibend = ${z2} : ${z1} = ${auF(i)}`], { pre: 'i =' });
      if (v === 1) { let n, g = 0; do { n = auP([1500, 2000, 2400, 2500, 3000, 3600, 4000, 4200, 4500]); } while (!Number.isInteger(auRound(n / i)) && ++g < 60); const nab = auRound(n / i);
        return T(`Eingangsdrehzahl ${auF(n)} 1/min, Übersetzung i = ${auF(i)}. Wie groß ist die Abtriebsdrehzahl?`, `На входе ${auF(n)} об/мин, i = ${auF(i)}. Какие обороты на выходе?`, nab,
          [`n ab = n an : i = ${auF(n)} : ${auF(i)} = ${auF(nab)} 1/min`], { unit: '1/min' }); }
      if (v === 2) { const M = auP([120, 150, 180, 200, 250, 280, 320, 350]), Mab = auRound(M * i);
        return T(`Eingangsdrehmoment ${M} Nm, Übersetzung i = ${auF(i)} (ohne Verluste). Wie groß ist das Abtriebsdrehmoment?`, `Момент на входе ${M} Нм, i = ${auF(i)} (без потерь). Какой момент на выходе?`, Mab,
          [`M ab = M an · i = ${M} · ${auF(i)} = ${auF(Mab)} Nm`], { unit: 'Nm' }); }
      const i1 = auP([1.5, 2, 2.5, 3]), i2 = auP([1.2, 1.5, 2, 3, 4]), ig = auRound(i1 * i2);
      return T(`Zwei Zahnradstufen hintereinander: i₁ = ${auF(i1)}, i₂ = ${auF(i2)}. Wie groß ist die Gesamtübersetzung?`, `Две ступени подряд: i₁ = ${auF(i1)}, i₂ = ${auF(i2)}. Каково общее передаточное число?`, ig,
        [`i ges = i₁ · i₂ = ${auF(i1)} · ${auF(i2)} = ${auF(ig)}`], { pre: 'i =' });
    }
    const n = auP([2000, 2500, 3000, 3500, 4000]), U = auP([1.8, 1.9, 1.95, 2, 2.05]), ig = auP([3.2, 4, 4.5, 5, 6, 8, 10, 12]), nr = auRound(n / ig), v = Math.round(auRound(n * U * 60 / (ig * 1000)) * 10) / 10, nr1 = Math.round(nr * 10) / 10;
    return T(`Motordrehzahl ${auF(n)} 1/min, Gesamtübersetzung (Gang · Achsgetriebe) i = ${auF(ig)}, dynamischer Radumfang ${auF(U)} m. Wie schnell fährt das Auto? (km/h, auf 1 Stelle)`,
      `Обороты мотора ${auF(n)} об/мин, общее передаточное число (передача · главная пара) ${auF(ig)}, окружность колеса ${auF(U)} м. С какой скоростью едет машина? (км/ч, 1 знак)`, v,
      [`n Rad = ${auF(n)} : ${auF(ig)} ≈ ${auF(nr1)} 1/min`, `v = n Rad · U · 60 : 1000 = ${auF(nr1)} · ${auF(U)} · 60 : 1000 ≈ ${auF(v)} km/h`], { unit: 'km/h', tol: 0.11 });
  },
  kfz_achsantrieb(sub) {
    const t = sub != null ? sub : auR(0, 1);
    if (t === 0) {
      const iG = auP([3.5, 2, 1.5, 1.2, 1, 0.8]), iA = auP([3.2, 3.5, 3.9, 4, 4.2]), ig = auRound(iG * iA);
      if (Math.random() < 0.45) return T(`Gangübersetzung i = ${auF(iG)}, Achsgetriebe i = ${auF(iA)}. Wie groß ist die Gesamtübersetzung?`, `Передача i = ${auF(iG)}, главная пара i = ${auF(iA)}. Каково общее передаточное число?`, ig,
        [`i ges = ${auF(iG)} · ${auF(iA)} = ${auF(ig)}`], { pre: 'i =' });
      const n = auP([1500, 2000, 2500, 3000, 3500, 4000]), nr = Math.round(auRound(n / ig));
      return T(`Motor ${auF(n)} 1/min, Gang i = ${auF(iG)}, Achsgetriebe i = ${auF(iA)}. Mit welcher Drehzahl drehen die Räder bei Geradeausfahrt? (ganze 1/min)`, `Мотор ${auF(n)} об/мин, передача i = ${auF(iG)}, главная пара i = ${auF(iA)}. С какими оборотами вращаются колёса при движении прямо? (целые)`, nr,
        [`i ges = ${auF(iG)} · ${auF(iA)} = ${auF(ig)}`, `n Rad = ${auF(n)} : ${auF(ig)} ≈ ${nr} 1/min`], { unit: '1/min', tol: 0.51 });
    }
    const nk = auP([300, 400, 450, 500, 600, 750]), d = auP([20, 30, 40, 50, 60, 80, 100]);
    if (Math.random() < 0.65) return T(`In einer Kurve dreht das Differenzialgehäuse mit ${nk} 1/min, das kurvenäußere Rad mit ${nk + d} 1/min. Wie schnell dreht das kurveninnere Rad?`, `В повороте корпус дифференциала вращается с ${nk} об/мин, наружное колесо — с ${nk + d}. С какой скоростью вращается внутреннее колесо?`, nk - d,
      [`n außen + n innen = 2 · n Korb`, `n innen = 2 · ${nk} − ${nk + d} = ${nk - d} 1/min`], { unit: '1/min' });
    return T(`Das linke Antriebsrad steht auf trockenem Asphalt still, das rechte dreht auf Eis durch. Das Differenzialgehäuse dreht mit ${nk} 1/min. Wie schnell dreht das rechte Rad?`, `Левое ведущее колесо стоит на сухом асфальте, правое буксует на льду. Корпус дифференциала вращается с ${nk} об/мин. С какой скоростью вращается правое колесо?`, 2 * nk,
      [`n links + n rechts = 2 · n Korb`, `0 + n rechts = 2 · ${nk} = ${2 * nk} 1/min`, 'поэтому одно буксующее колесо «съедает» весь привод — нужна блокировка'], { unit: '1/min' });
  },
  kfz_motor_rep(sub) {
    const t = sub != null ? sub : auR(0, 1);
    if (t === 0) {
      if (Math.random() < 0.7) { const [de, ru, a] = auP([['Stahl', 'сталь', 0.000012], ['Aluminium', 'алюминий', 0.000023], ['Grauguss', 'чугун', 0.000011]]), l = auP([50, 80, 82, 100, 120, 250, 400, 500]), dT = auP([50, 80, 100, 120, 150, 180, 200]), dl = Math.round(auRound(a * l * dT) * 1000) / 1000;
        return T(`Ein Bauteil aus ${de} (α = ${auF(a)} 1/K) ist ${l} mm lang und wird um ${dT} K erwärmt. Um wie viel mm dehnt es sich aus? (auf 3 Stellen)`, `Деталь (${ru}, α = ${auF(a)} 1/K) длиной ${l} мм нагревают на ${dT} K. На сколько мм она удлинится? (3 знака)`, dl,
          [`Δl = α · l · ΔT`, `${auF(a)} · ${l} · ${dT} ≈ ${auF(dl)} mm`], { unit: 'mm', tol: 0.0011 }); }
      const d = auP([40, 50, 60, 80, 100]), dT = auP([80, 100, 120, 150]), dl = auRound(0.000012 * d * dT);
      return T(`Ein Wälzlager aus Stahl (Innendurchmesser ${d} mm, α = 0,000012 1/K) soll zum Aufziehen um ${auF(dl)} mm größer werden. Um wie viel Kelvin muss es erwärmt werden?`, `Стальной подшипник (внутренний диаметр ${d} мм, α = 0,000012 1/K) для посадки должен увеличиться на ${auF(dl)} мм. На сколько кельвинов его нагреть?`, dT,
        [`ΔT = Δl : (α · l)`, `${auF(dl)} : (0,000012 · ${d}) = ${auF(dl)} : ${auF(auRound(0.000012 * d))} = ${dT} K`], { unit: 'K' });
    }
    const D = auP([76.5, 79.5, 81, 82.5, 84, 86]), Dz = auRound(D + auP([0.01, 0.02, 0.03]));
    if (Math.random() < 0.55) { const sp = auP([0.02, 0.03, 0.04, 0.05, 0.06]), Dk = auRound(Dz - sp);
      return T(`Zylinderdurchmesser ${auF(Dz, 2)} mm, Kolbendurchmesser ${auF(Dk, 2)} mm. Wie groß ist das Kolbenspiel?`, `Диаметр цилиндра ${auF(Dz, 2)} мм, диаметр поршня ${auF(Dk, 2)} мм. Каков зазор поршня?`, sp,
        [`Kolbenspiel = Zylinder − Kolben`, `${auF(Dz, 2)} − ${auF(Dk, 2)} = ${auF(sp, 2)} mm`], { unit: 'mm' }); }
    const o = auP([0.01, 0.02, 0.03, 0.04, 0.05]), d1 = auRound(Dz + o);
    return T(`Ein Zylinder wird in einer Höhe in zwei Richtungen gemessen: ${auF(d1, 2)} mm (quer) und ${auF(Dz, 2)} mm (längs). Wie groß ist die Ovalität?`, `Цилиндр измерили на одной высоте в двух направлениях: ${auF(d1, 2)} мм (поперёк) и ${auF(Dz, 2)} мм (вдоль). Какова овальность?`, o,
      [`Ovalität = größter − kleinster Durchmesser`, `${auF(d1, 2)} − ${auF(Dz, 2)} = ${auF(o, 2)} mm`, 'сравнить с допуском производителя'], { unit: 'mm' });
  },
  /* LF 14 */
  kfz_ahk(sub) {
    const t = sub != null ? sub : auR(0, 1);
    if (t === 0) {
      const T0 = auP([1.6, 1.8, 2, 2.2, 2.4, 2.5, 3]), R = auP([0.75, 1, 1.2, 1.5, 1.8, 2, 2.5].filter(x => x <= T0)), num = auRound(9.81 * T0 * R), den = auRound(T0 + R), D = Math.round(auRound(num / den) * 100) / 100;
      return T(`Zugfahrzeug: zulässige Gesamtmasse ${auF(T0)} t, Anhänger: ${auF(R)} t. Welchen D-Wert muss die Anhängerkupplung mindestens haben? (kN, auf 2 Stellen)`, `Тягач: полная масса ${auF(T0)} т, прицеп: ${auF(R)} т. Какое минимальное D-значение должно быть у фаркопа? (кН, 2 знака)`, D,
        [`D = 9,81 · T · R : (T + R)`, `9,81 · ${auF(T0)} · ${auF(R)} : ${auF(den)} = ${auF(num)} : ${auF(den)} ≈ ${auF(D)} kN`], { unit: 'kN', tol: 0.011 });
    }
    const v = auR(0, 2);
    if (v === 0) { const a = auP([50, 55, 60, 75, 80, 85, 90, 100]), b = auP([50, 60, 75, 80, 90, 100]), c = auP([75, 100, 150]), m = Math.min(a, b, c);
      return T(`Erlaubte Stützlast: Fahrzeug ${a} kg, Anhängerkupplung ${b} kg, Anhänger ${c} kg. Welche Stützlast darf höchstens genutzt werden?`, `Допустимая нагрузка на шар: машина ${a} кг, фаркоп ${b} кг, прицеп ${c} кг. Какую нагрузку можно использовать максимум?`, m,
        ['действует наименьшее значение', `наименьшее из ${a}, ${b}, ${c} = ${m} kg`], { unit: 'kg' }); }
    if (v === 1) { let zg, leer, pers, s, g = 0;
      do { zg = auP([1900, 2000, 2100, 2200, 2400]); leer = auP([1350, 1450, 1500, 1550, 1600]); pers = auP([150, 225, 240, 300]); s = auP([50, 60, 75, 80]); } while (zg - leer - pers - s < 30 && ++g < 60);
      const rest = zg - leer - pers - s;
      return T(`Pkw: zulässige Gesamtmasse ${auF(zg)} kg, Leermasse ${auF(leer)} kg, Insassen ${pers} kg, Stützlast ${s} kg. Wie viel Gepäck darf noch ins Auto?`, `Машина: допустимая полная масса ${auF(zg)} кг, снаряжённая ${auF(leer)} кг, люди ${pers} кг, нагрузка на шар ${s} кг. Сколько багажа ещё можно положить?`, rest,
        ['Gepäck = zul. Gesamtmasse − Leermasse − Insassen − Stützlast', `${auF(zg)} − ${auF(leer)} − ${pers} − ${s} = ${auF(rest)} kg`], { unit: 'kg' }); }
    const O1 = auP([1200, 1400, 1500, 1600, 1800, 2000]), tr = O1 + auP([-300, -200, -100, 100, 200, 300]), ok = tr <= O1;
    const yes = 'Ja, die tatsächliche Anhängermasse liegt unter der zulässigen Anhängelast.', no = 'Nein, die zulässige Anhängelast wird überschritten.';
    return MC(`Zulässige Anhängelast gebremst (O.1): ${auF(O1)} kg. Der gebremste Anhänger wiegt beladen ${auF(tr)} kg. Darf er gezogen werden?`, `Допустимая масса прицепа с тормозами (O.1): ${auF(O1)} кг. Прицеп с тормозами весит с грузом ${auF(tr)} кг. Можно ли его тянуть?`,
      ok ? yes : no, [ok ? no : yes, 'Ja, wenn langsamer als 80 km/h gefahren wird.', 'Das hängt nur von der Stützlast ab.'], [`O.1 = ${auF(O1)} kg, прицеп ${auF(tr)} kg`, ok ? 'не больше допустимого — можно' : 'больше допустимого — нельзя']);
  },
  kfz_nachruesten(sub) {
    const t = sub != null ? sub : auR(0, 1);
    if (t === 0) {
      const [de, ru, P] = auP([['Standheizung', 'автономный отопитель', 36], ['Standheizung', 'автономный отопитель', 24], ['Kühlbox', 'автохолодильник', 48], ['Standlüftung', 'вентиляция на стоянке', 30], ['Dashcam im Parkmodus', 'видеорегистратор в режиме парковки', 6]]);
      const min = auP([20, 30, 40, 45, 60, 90, 120]), I = auRound(P / 12), Q = Math.round(auRound(I * min / 60) * 100) / 100;
      if (Math.random() < 0.6) return T(`Eine ${de} (${P} W) läuft ${min} Minuten an 12 V. Wie viele Ah entnimmt sie der Batterie? (auf 2 Stellen)`, `${ru[0].toUpperCase() + ru.slice(1)} (${P} Вт) работает ${min} минут от 12 В. Сколько Ач берёт из аккумулятора? (2 знака)`, Q,
        [`I = ${P} : 12 = ${auF(I)} A`, `Q = I · t = ${auF(I)} · ${min} : 60 ≈ ${auF(Q)} Ah`], { unit: 'Ah', tol: 0.011 });
      const C = auP([60, 70, 80, 95]), use = C / 2, q = auRound(I * min / 60), n = Math.floor(auRound(use / q));
      return T(`Batterie ${C} Ah, davon darf höchstens die Hälfte entnommen werden. Eine ${de} (${P} W) läuft jeweils ${min} Minuten. Wie oft kann sie laufen, ohne dass nachgeladen wird? (ganze Zahl)`,
        `Аккумулятор ${C} Ач, взять можно не больше половины. ${ru[0].toUpperCase() + ru.slice(1)} (${P} Вт) работает каждый раз ${min} минут. Сколько раз можно включить без подзарядки? (целое число)`, n,
        [`можно взять: ${C} : 2 = ${auF(use)} Ah`, `за один раз: ${auF(I)} A · ${min} : 60 = ${auF(q)} Ah`, `${auF(use)} : ${auF(q)} ≈ ${auF(Math.round(auRound(use / q) * 100) / 100)} → полных ${n}`], {});
    }
    const v = auR(0, 2);
    if (v === 0) { const L = auP([40, 50, 55, 60, 68, 72, 80, 90, 95]), u = auRound(L * 0.8);
      return T(`Ein LPG-Tank hat ${L} Liter Nennvolumen. Wie viele Liter Autogas passen höchstens hinein (Füllgrenze 80 %)?`, `Бак LPG объёмом ${L} литров. Сколько литров газа можно заправить максимум (предел 80 %)?`, u,
        [`${L} · 0,8 = ${auF(u)} l`], { unit: 'l' }); }
    const bv = auP([6, 6.5, 7, 7.5, 8]), bp = auP([1.65, 1.7, 1.75, 1.8, 1.85]), gp = auP([0.89, 0.95, 0.99, 1.05, 1.09]), gv = auRound(bv * 1.2), c2 = x => Math.round(auRound(x * 100)) / 100, cb = c2(bv * bp), cg = c2(gv * gp);
    if (v === 1) return T(`Ein Auto verbraucht mit Autogas ${auF(gv)} l/100 km, LPG kostet ${auE(gp)} €/l. Was kosten 100 km?`, `Машина на газу расходует ${auF(gv)} л/100 км, LPG стоит ${auE(gp)} €/л. Сколько стоят 100 км?`, cg,
      [`${auF(gv)} · ${auE(gp)} = ${auE(cg)} €`], { unit: '€', tol: 0.011 });
    const s = auRound(cb - cg);
    return T(`Benzin: ${auF(bv)} l/100 km zu ${auE(bp)} €/l. Autogas: 20 % mehr Verbrauch, also ${auF(gv)} l/100 km, zu ${auE(gp)} €/l. Wie viel spart man pro 100 km?`, `Бензин: ${auF(bv)} л/100 км по ${auE(bp)} €/л. Газ: расход на 20 % больше, то есть ${auF(gv)} л/100 км, по ${auE(gp)} €/л. Сколько экономия на 100 км?`, s,
      [`Benzin: ${auF(bv)} · ${auE(bp)} = ${auE(cb)} €`, `Autogas: ${auF(gv)} · ${auE(gp)} = ${auE(cg)} €`, `Ersparnis: ${auE(cb)} − ${auE(cg)} = ${auE(s)} €`], { unit: '€', tol: 0.011 });
  },
};

/* ── регистрация лекций: AU_TOPICS, AU_GEN, задания плана ── */
window.AU_KFZ_DRILLS = [];
(function () {
  const all = window.AU_KFZ_TOPICS || [];
  window.AU_TOPICS = window.AU_TOPICS || [];
  all.sort((a, b) => a.lf - b.lf);
  all.forEach(t => {
    if (!window.AU_TOPICS.some(x => x.id === t.id)) window.AU_TOPICS.push(t);
    const calc = AU_KCALC[t.id], subs = calc ? (t.drills || []).flatMap(d => d[1]) : [];
    AU_GEN[t.id] = sub => {
      if (sub === 'q' || !subs.length || (sub == null && Math.random() < 0.6)) return auKQuiz(t);
      return calc(sub != null ? sub : auP(subs));
    };
    window.AU_KFZ_DRILLS.push({ id: t.id + '_q', st: t.lf - 1, gen: t.id, subs: ['q'], track: 'kfz', quiz: true,
      ru: lstr('Fragen zur Vorlesung', 'Вопросы к лекции', 'Питання до лекції') + ': ' + t.short, de: 'Fragen: ' + t.shortDe,
      how: 'Вопросы по лекции — как в Berufsschule и на экзамене. Выбери ответ — после ответа будет пояснение. Вопросы идут по кругу: пока не ответишь на все, не повторяются. Ошибаешься — перечитай лекцию.' });
    if (calc) (t.drills || []).forEach(d => window.AU_KFZ_DRILLS.push({ id: t.id + '_' + d[0], st: t.lf - 1, gen: t.id, subs: d[1], track: 'kfz', ru: d[2], de: d[3], how: d[4] }));
  });
})();

/* ── экран курса ── */
function auKfzView(b) {
  const p = loadProg(), P = auPathInfo(p, 'kfz'), nx = auNextItem(p, 'kfz'), T0 = auKfzTopics();
  const allC = T0.reduce((s, t) => s + t.cards.length, 0), knC = T0.reduce((s, t) => s + t.cards.filter(c => auKnown(t.id, p).has(auCardKey(c))).length, 0);
  const lr = T0.filter(t => auItemDone({ lesson: t.id }, p)).length, dr = auDrills('kfz'), dd = dr.filter(d => auDrillStat(d.id, p).done).length;
  if (!AU.kopen) AU.kopen = new Set([Math.min(P.cur, P.st.length - 1)]);
  const kt = n => { const bst = auBest('au__kt' + n, p); return `<button class="au-act au-act-test" data-kt="${n}"><span class="au-act-i">🎓</span><span><b>${lstr('Probeprüfung Teil', 'Пробный экзамен Teil', 'Пробний іспит Teil')} ${n}</b>
    <small>${n === 1 ? 'LF 1–6' : 'LF 7–14'} · 30 ${lstr('Aufgaben', 'заданий', 'завдань')}${bst ? ` · ${lstr('bestes', 'лучший', 'найкращий')}: ${bst}%` : ''}</small></span></button>`; };
  b.innerHTML = `<button class="au-back" id="au-home">← ${lstr('Ausbildung', 'Ausbildung — все разделы', 'Ausbildung')}</button>
    <div class="au-head"><span class="au-head-e">🚗</span><div>
      <h2 class="au-h2">Kfz-Mechatroniker/in — Berufsschule</h2>
      <div class="au-head-ru">${lstr('14 Lernfelder: Vorlesung → Karten → Aufgaben', 'Курс по 14 Lernfeldern: лекция → карточки → задания', 'Курс за 14 Lernfeldern')}</div></div></div>
    <div class="au-block au-howto">
      <p class="au-p">${lstr('Die Ausbildung dauert 3,5 Jahre: im Betrieb und in der Berufsschule. Was in der Berufsschule drankommt, legt der Rahmenlehrplan der KMK fest — 14 Lernfelder. LF 11–14 hier: Schwerpunkt Personenkraftwagentechnik.',
        'Обучение длится 3,5 года: в мастерской и в Berufsschule (1–2 дня в неделю или блоками). Что проходят в Berufsschule, задаёт официальный учебный план KMK — 14 Lernfelder: LF 1–4 — 1-й год, LF 5–8 — 2-й, LF 9–12 — 3-й, LF 13–14 — последние полгода. LF 11–14 здесь — по специализации Personenkraftwagentechnik (легковые машины).',
        'Навчання триває 3,5 роки. Програма Berufsschule — 14 Lernfelder.')}</p>
      <p class="au-p">${lstr('Gesellenprüfung in zwei Teilen: Teil 1 (Grundlage: LF 1–6) und Teil 2 am Ende. Probeprüfungen findest du nach LF 6 und LF 14.',
        'Экзамен (Gesellenprüfung) — в две части: Teil 1 во 2-м году (темы LF 1–6) и Teil 2 в конце обучения. Пробные экзамены — в конце LF 6 и LF 14.', 'Іспит — у дві частини: Teil 1 (LF 1–6) і Teil 2.')}</p>
      <div class="au-box au-tip">📕 ${lstr('Standardlehrbuch: „Fachkunde Kraftfahrzeugtechnik“ (Europa-Lehrmittel). Dazu „Tabellenbuch Kraftfahrzeugtechnik“ und zur Prüfungsvorbereitung „Prüfungsbuch Kraftfahrzeugtechnik“. In jeder Vorlesung steht, welche Kapitel du im Buch lesen kannst.',
        'Главный учебник в Berufsschulen — «Fachkunde Kraftfahrzeugtechnik» (издательство Europa-Lehrmittel, Europa-Nr. 20108). К нему — «Tabellenbuch Kraftfahrzeugtechnik» (формулы и таблицы для расчётов) и для подготовки к экзамену — «Prüfungsbuch Kraftfahrzeugtechnik» (Europa-Nr. 20442). В каждой лекции написано, какие разделы учебника открыть.',
        'Підручник: «Fachkunde Kraftfahrzeugtechnik» (Europa-Lehrmittel).')}</div>
      <ol><li>${lstr('Vorlesung lesen → „✓ Gelesen“.', 'Прочитай лекцию → «✓ Лекция прочитана».', 'Прочитай лекцію.')}</li>
        <li>${lstr('Karten der Vorlesung lernen (Wörter und Begriffe auf Deutsch).', 'Выучи карточки лекции — немецкие слова и термины.', 'Вивчи картки.')}</li>
        <li>${lstr('Aufgaben lösen, bis du sicher bist → „✓ Ich kann das“.', 'Решай задания (вопросы и расчёты), пока не почувствуешь уверенность → «✓ Я выучил».', 'Розв’язуй завдання → «✓ Я вивчив».')}</li></ol>
      <div class="au-pp"><span>${lstr('Fortschritt', 'Пройдено шагов', 'Пройдено')}: <b>${P.doneItems} / ${P.items}</b></span><span class="au-bar"><div style="width:${P.items ? P.doneItems / P.items * 100 : 0}%"></div></span></div>
      <div class="br-note">📖 ${lstr('Vorlesungen', 'Лекций прочитано', 'Лекцій')}: ${lr} / ${T0.length} · ✍️ ${lstr('Aufgaben', 'заданий выучено', 'завдань')}: ${dd} / ${dr.length}</div>
      ${nx ? `<div class="au-btnrow"><button class="btn-primary" id="au-continue">▶ ${lstr('Weiter', 'Продолжить', 'Продовжити')}: ${escapeHtml(auItemTitle(auItemInfo(nx, p)))}</button></div>` : `<div class="au-fb ok">🏆 ${lstr('Kurs abgeschlossen!', 'Курс пройден!', 'Курс пройдено!')}</div>`}</div>
    <div class="au-actions">
      <button class="au-act" id="au-kcards"><span class="au-act-i">🃏</span><span><b>${lstr('Alle Kfz-Begriffe pauken', 'Все карточки курса', 'Усі картки курсу')}</b><small>${lstr('gelernt', 'знаю', 'знаю')} ${knC} / ${allC}</small></span></button>
      ${kt(1)}${kt(2)}
    </div>
    <div class="au-lfs">${P.st.map(x => {
      const items = auStageItems(x.i, 'kfz'), cls = x.n && x.done === x.n ? 'done' : x.i === P.cur ? 'cur' : 'todo';
      return `<details class="au-lfsec ${cls}" data-i="${x.i}" ${AU.kopen.has(x.i) ? 'open' : ''}><summary>
        <span class="au-lfno">${cls === 'done' ? '✓' : 'LF ' + x.s.lf}</span><span class="au-lf-t"><b>${x.s.emoji} ${escapeHtml(lstr(x.s.de, x.s.ru, x.s.ru))}</b><small>LF ${x.s.lf} · ${escapeHtml(x.s.de)}</small></span>
        <span class="au-lf-m">${cls === 'cur' ? `<span class="au-here">▶ ${lstr('hier', 'ты здесь', 'тут')}</span>` : ''}${x.done} / ${x.n}</span></summary>
        <div class="au-st-goal">${x.s.year}. ${lstr('Ausbildungsjahr', 'год обучения', 'рік навчання')} · ${x.s.h} ${lstr('Unterrichtsstunden', 'учебных часов', 'годин')} · ${escapeHtml(x.s.goal)}</div>
        <div class="au-st-items">${items.map((it, k) => { const inf = auItemInfo(it, p); if (!inf) return ''; const ok = auItemDone(it, p), isNext = nx && JSON.stringify(nx) === JSON.stringify(it);
          return `<button class="au-si ${ok ? 'ok' : ''} ${isNext ? 'next' : ''} ${it.lesson ? 'au-si-lesson' : ''}" data-st="${x.i}" data-k="${k}"><span class="au-si-c">${ok ? '✓' : inf.no ? inf.no : '○'}</span><span class="au-si-e">${inf.e}</span>
            <span class="au-si-t"><b>${escapeHtml(inf.no ? inf.ru : lstr(inf.de, inf.ru, inf.ru))}</b><small>${escapeHtml(inf.de)}</small></span><span class="au-si-m">${escapeHtml(inf.meta)}</span></button>`; }).join('')}</div></details>`; }).join('')}</div>`;
  $('au-home').addEventListener('click', () => auGo('home'));
  $('au-continue')?.addEventListener('click', () => auOpenItem(nx));
  $('au-kcards').addEventListener('click', () => { AU.deck = null; auGo('cards', { scope: '@kfz' }); });
  b.querySelectorAll('[data-kt]').forEach(x => x.addEventListener('click', () => auStartRun('kt', +x.dataset.kt)));
  b.querySelectorAll('.au-lfsec').forEach(d => d.addEventListener('toggle', () => { const i = +d.dataset.i; if (d.open) AU.kopen.add(i); else AU.kopen.delete(i); }));
  b.querySelectorAll('.au-si').forEach(x => x.addEventListener('click', () => auOpenItem(auStageItems(+x.dataset.st, 'kfz')[+x.dataset.k])));
  const cur = b.querySelector('.au-si.next'); if (cur && P.doneItems > 0) setTimeout(() => cur.scrollIntoView({ block: 'center', behavior: 'smooth' }), 50);
}
