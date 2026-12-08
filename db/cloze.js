/* ══════════════════════════════════════════════════════════════
   ТЕКСТЫ С ПРОПУСКАМИ (Lückentexte)
   Текст содержит {{n}} — на месте каждого встаёт поле ввода.
   В поле показывается словарная форма слова (base) как подсказка,
   а ответ (answer) — это форма, которую нужно туда вписать.
   Привязка к правилу — через ruleId (из db/grammar.js).
   Новую запись добавлять в конец со своим уникальным id.
══════════════════════════════════════════════════════════════ */
window.CLOZE_DATA = [
  {
    id: "cl_akk_01", level: "A1", ruleId: "a1_gr_019",
    title_de: "Im Restaurant", title_ru: "В ресторане",
    text: "Ich {{1}} heute Hunger. Ich bestelle {{2}} und {{3}}. Der Kellner sieht {{4}} und lächelt. Ich {{5}} {{6}} sehr.",
    translation_ru: "У меня сегодня голод (= я сегодня голоден). Я заказываю салат и рыбу. Официант видит меня и улыбается. Мне очень нравится вино.",
    blanks: [
      { n: 1, base: "haben",      answer: "habe" },
      { n: 2, base: "ein Salat",  answer: "einen Salat" },
      { n: 3, base: "der Fisch",  answer: "den Fisch" },
      { n: 4, base: "ich",        answer: "mich" },
      { n: 5, base: "mögen",      answer: "mag" },
      { n: 6, base: "der Wein",   answer: "den Wein" },
    ],
  },
  {
    id: "cl_akk_02", level: "A1", ruleId: "a1_gr_019",
    title_de: "Im Supermarkt", title_ru: "В супермаркете",
    text: "Ich {{1}} {{2}} für den Kuchen. Ich {{3}} aber {{4}} zu Hause. Ich {{5}} {{6}} im Supermarkt.",
    translation_ru: "Мне нужно яблоко для торта. Но у меня нет сахара дома. Я куплю сахар в супермаркете.",
    blanks: [
      { n: 1, base: "brauchen",    answer: "brauche" },
      { n: 2, base: "ein Apfel",   answer: "einen Apfel" },
      { n: 3, base: "haben",       answer: "habe" },
      { n: 4, base: "kein Zucker", answer: "keinen Zucker" },
      { n: 5, base: "kaufen",      answer: "kaufe" },
      { n: 6, base: "der Zucker",  answer: "den Zucker" },
    ],
  },
  {
    id: "cl_akk_03", level: "A1", ruleId: "a1_gr_019",
    title_de: "Präpositionen mit Akkusativ", title_ru: "Предлоги с Akkusativ (für, durch, ohne, um, gegen)",
    text: "Dieses Geschenk ist für {{1}}. Ich gehe durch {{2}} nach Hause. Ich trinke Kaffee ohne {{3}}. Wir laufen um {{4}}. Er kämpft gegen {{5}}.",
    translation_ru: "Этот подарок для моего брата. Я иду через парк домой. Я пью кофе без сахара. Мы бежим вокруг озера. Он борется против своего начальника.",
    blanks: [
      { n: 1, base: "mein Bruder", answer: "meinen Bruder" },
      { n: 2, base: "der Park",    answer: "den Park" },
      { n: 3, base: "der Zucker",  answer: "den Zucker" },
      { n: 4, base: "der See",     answer: "den See" },
      { n: 5, base: "sein Chef",   answer: "seinen Chef" },
    ],
  },
  {
    id: "cl_akk_04", level: "A1", ruleId: "a1_gr_019",
    title_de: "Pronomen im Akkusativ", title_ru: "Местоимения в Akkusativ",
    text: "Ich sehe {{1}} jeden Tag in der Schule. Mama ruft {{2}}, aber ich höre nichts. Der Lehrer fragt {{3}} etwas Schwieriges. Eure Eltern besuchen {{4}} am Wochenende.",
    translation_ru: "Я вижу его каждый день в школе. Мама зовёт меня, но я ничего не слышу. Учитель спрашивает нас что-то сложное. Ваши родители навещают вас на выходных.",
    blanks: [
      { n: 1, base: "er",  answer: "ihn" },
      { n: 2, base: "ich", answer: "mich" },
      { n: 3, base: "wir", answer: "uns" },
      { n: 4, base: "ihr", answer: "euch" },
    ],
  },
  {
    id: "cl_akk_05", level: "A1", ruleId: "a1_gr_019",
    title_de: "Gemischte Übung", title_ru: "Смешанное упражнение",
    text: "Ich {{1}} morgen Geburtstag. Ich {{2}} {{3}} auf der Party. Er {{4}} {{5}} für {{6}}.",
    translation_ru: "Завтра у меня день рождения. Я встречу своего друга на вечеринке. У него для меня подарок.",
    blanks: [
      { n: 1, base: "haben",      answer: "habe" },
      { n: 2, base: "treffen",    answer: "treffe" },
      { n: 3, base: "mein Freund",answer: "meinen Freund" },
      { n: 4, base: "haben",      answer: "hat" },
      { n: 5, base: "ein Geschenk", answer: "ein Geschenk" },
      { n: 6, base: "ich",        answer: "mich" },
    ],
  },

  // ── A2: возвратные глаголы — mich или mir? (правило a2_gr_001) ──
  {
    id: "cl_refl_01", level: "A2", ruleId: "a2_gr_001",
    title_de: "Mein Morgen", title_ru: "Моё утро (mich или mir?)",
    text: "Jeden Morgen stehe ich um sieben Uhr auf. Zuerst dusche ich {{1}}, dann putze ich {{2}} die Zähne. Ich ziehe {{3}} schnell an und kämme {{4}} die Haare. Meine Schwester schminkt {{5}} im Bad. Wir beeilen {{6}}, denn der Bus kommt um halb acht.",
    translation_ru: "Каждое утро я встаю в семь. Сначала я принимаю душ (mich — другого «что?» нет), потом чищу зубы (mir — «что?» = die Zähne). Я быстро одеваюсь (mich) и расчёсываю волосы (mir — die Haare). Моя сестра красится в ванной (sich). Мы торопимся (uns), потому что автобус приходит в половине восьмого.",
    blanks: [
      { n: 1, base: "sich (ich)", answer: "mich" },
      { n: 2, base: "sich (ich)", answer: "mir" },
      { n: 3, base: "sich (ich)", answer: "mich" },
      { n: 4, base: "sich (ich)", answer: "mir" },
      { n: 5, base: "sich (sie)", answer: "sich" },
      { n: 6, base: "sich (wir)", answer: "uns" },
    ],
  },
  {
    id: "cl_refl_02", level: "A2", ruleId: "a2_gr_001",
    title_de: "Nach dem Wochenende", title_ru: "После выходных",
    text: "Hast du {{1}} am Wochenende gut erholt? – Ja, ich habe {{2}} viel ausgeruht. Am Samstag habe ich {{3}} mit Anna getroffen. Wir haben {{4}} einen Film angesehen. Danach habe ich {{5}} eine neue Jacke gekauft. Und du? Hast du {{6}} erkältet? – Ja, leider. Ich fühle {{7}} gar nicht gut.",
    translation_ru: "Ты хорошо отдохнул на выходных? — Да, я много отдыхал. В субботу я встретился с Анной. Мы посмотрели фильм (uns). Потом я купил себе новую куртку (mir — «что?» = eine Jacke). А ты? Ты простудился? — Да, к сожалению. Я совсем плохо себя чувствую.",
    blanks: [
      { n: 1, base: "sich (du)",  answer: "dich" },
      { n: 2, base: "sich (ich)", answer: "mich" },
      { n: 3, base: "sich (ich)", answer: "mich" },
      { n: 4, base: "sich (wir)", answer: "uns" },
      { n: 5, base: "sich (ich)", answer: "mir" },
      { n: 6, base: "sich (du)",  answer: "dich" },
      { n: 7, base: "sich (ich)", answer: "mich" },
    ],
  },
  {
    id: "cl_refl_03", level: "A2", ruleId: "a2_gr_001",
    title_de: "Der Geburtstag", title_ru: "День рождения (mir / dir)",
    text: "Was wünschst du {{1}} zum Geburtstag? – Ich wünsche {{2}} ein Fahrrad, aber ein neues kann ich {{3}} nicht leisten. – Stell {{4}} vor: Das habe ich {{5}} schon gedacht! Merk {{6}} das Datum: Samstag, 18 Uhr. Ich freue {{7}} schon auf die Party!",
    translation_ru: "Что ты хочешь на день рождения? — Я хочу велосипед, но новый я не могу себе позволить. — Представь себе: я так и думал! Запомни дату: суббота, 18 часов. Я уже жду вечеринку! (последнее — mich: другого «что?» нет)",
    blanks: [
      { n: 1, base: "sich (du)",  answer: "dir" },
      { n: 2, base: "sich (ich)", answer: "mir" },
      { n: 3, base: "sich (ich)", answer: "mir" },
      { n: 4, base: "sich (du)",  answer: "dir" },
      { n: 5, base: "sich (ich)", answer: "mir" },
      { n: 6, base: "sich (du)",  answer: "dir" },
      { n: 7, base: "sich (ich)", answer: "mich" },
    ],
  },
  // ── A2: liegen oder legen? (правило a2_gr_002) ──
  {
    id: "cl_lage_01", level: "A2", ruleId: "a2_gr_002",
    title_de: "Die neue Wohnung", title_ru: "Новая квартира (stellen или stehen?)",
    text: "Wir sind umgezogen! Ich {{1}} die Bücher ins Regal. Die Lampe {{2}} wir über den Tisch. Jetzt {{3}} sie schön über dem Tisch. Der Teppich {{4}} schon im Wohnzimmer. Mein Sohn {{5}} sich aufs Sofa und {{6}} dort den ganzen Abend.",
    translation_ru: "Мы переехали! Я ставлю книги на полку (куда? — stellen). Лампу мы вешаем над столом (куда?). Теперь она красиво висит над столом (где?). Ковёр уже лежит в гостиной (где?). Мой сын садится на диван (куда?) и сидит там весь вечер (где?).",
    blanks: [
      { n: 1, base: "stellen / stehen", answer: "stelle" },
      { n: 2, base: "hängen (вешать)",  answer: "hängen" },
      { n: 3, base: "hängen (висеть)",  answer: "hängt" },
      { n: 4, base: "legen / liegen",   answer: "liegt" },
      { n: 5, base: "setzen / sitzen",  answer: "setzt" },
      { n: 6, base: "setzen / sitzen",  answer: "sitzt" },
    ],
  },
  {
    id: "cl_lage_02", level: "A2", ruleId: "a2_gr_002",
    title_de: "Wo ist mein Schlüssel?", title_ru: "Где мой ключ? (Wo? или Wohin?)",
    text: "Wo ist mein Schlüssel? Gestern habe ich ihn auf {{1}} Tisch gelegt. – Auf {{2}} Tisch liegt nur deine Brille. – Vielleicht steckt er noch in {{3}} Tür? – Nein. Ach, hier! Er steckt in {{4}} Jackentasche. Und die Jacke hängt an {{5}} Garderobe. Ab jetzt hänge ich ihn immer an {{6}} Haken.",
    translation_ru: "Где мой ключ? Вчера я положил его на стол (куда? — den). — На столе (где? — dem) лежат только твои очки. — Может, он ещё торчит в двери (где? — der)? — Нет. А, вот! Он в кармане моей куртки (где? — meiner). А куртка висит на вешалке (где? — der). Теперь я всегда вешаю его на крючок (куда? — den).",
    blanks: [
      { n: 1, base: "der Tisch",        answer: "den" },
      { n: 2, base: "der Tisch",        answer: "dem" },
      { n: 3, base: "die Tür",          answer: "der" },
      { n: 4, base: "meine Jackentasche", answer: "meiner" },
      { n: 5, base: "die Garderobe",    answer: "der" },
      { n: 6, base: "der Haken",        answer: "den" },
    ],
  },
  {
    id: "cl_lage_03", level: "A2", ruleId: "a2_gr_002",
    title_de: "Was ist passiert? (Perfekt)", title_ru: "Что случилось? (Perfekt: gelegt или gelegen?)",
    text: "Gestern hat die Vase noch auf dem Tisch {{1}}. Wer hat sie auf den Boden {{2}}? Das Bild hat lange an der Wand {{3}}, jetzt {{4}} es auf dem Boden. Die Katze hat auf dem Sofa {{5}} und hat sich dann ins Körbchen {{6}}.",
    translation_ru: "Вчера ваза ещё стояла на столе (stehen → gestanden). Кто поставил её на пол (stellen → gestellt)? Картина долго висела на стене (hängen → gehangen), теперь она лежит на полу (liegen). Кошка сидела на диване (sitzen → gesessen), а потом улеглась в корзинку (sich legen → gelegt).",
    blanks: [
      { n: 1, base: "stehen / stellen", answer: "gestanden" },
      { n: 2, base: "stellen / stehen", answer: "gestellt" },
      { n: 3, base: "hängen (висеть)",  answer: "gehangen" },
      { n: 4, base: "liegen / legen",   answer: "liegt" },
      { n: 5, base: "sitzen / setzen",  answer: "gesessen" },
      { n: 6, base: "legen / liegen",   answer: "gelegt" },
    ],
  },
  // ── A2: глаголы с предлогами (правило a2_gr_003) ──
  {
    id: "cl_praep_01", level: "A2", ruleId: "a2_gr_003",
    title_de: "Im Deutschkurs", title_ru: "На курсе немецкого (какой предлог?)",
    text: "Ich nehme {{1}} einem Deutschkurs teil. Heute sprechen wir {{2}} das Thema Arbeit. Ich denke oft {{3}} meine Prüfung im Mai. Meine Lehrerin hilft mir {{4}} den Hausaufgaben. Ich bedanke mich {{5}} ihr {{6}} die Hilfe. Und ich warte schon {{7}} die Ferien!",
    translation_ru: "Я участвую в курсе немецкого (teilnehmen an + Dat.). Сегодня мы говорим о теме работы (sprechen über). Я часто думаю о своём экзамене в мае (denken an). Учительница помогает мне с домашними заданиями (helfen bei). Я благодарю её за помощь (sich bedanken bei … für). И я уже жду каникул (warten auf)!",
    blanks: [
      { n: 1, base: "Präposition", answer: "an" },
      { n: 2, base: "Präposition", answer: "über" },
      { n: 3, base: "Präposition", answer: "an" },
      { n: 4, base: "Präposition", answer: "bei" },
      { n: 5, base: "Präposition", answer: "bei" },
      { n: 6, base: "Präposition", answer: "für" },
      { n: 7, base: "Präposition", answer: "auf" },
    ],
  },
  {
    id: "cl_praep_02", level: "A2", ruleId: "a2_gr_003",
    title_de: "Worauf? Auf wen? Darauf!", title_ru: "Worauf? Auf wen? Darauf!",
    text: "{{1}} wartest du? – Auf den Bus. – Und {{2}} wartest du hier? – Auf meine Freundin. – Träumst du vom Urlaub? – Ja, ich träume oft {{3}}. – {{4}} hast du Angst? – Vor großen Hunden. – Denkst du an deine Familie? – Ja, ich denke jeden Tag {{5}}.",
    translation_ru: "Чего ты ждёшь? (о вещи — worauf) — Автобуса. — А кого ты здесь ждёшь? (о человеке — auf wen) — Свою подругу. — Ты мечтаешь об отпуске? — Да, часто мечтаю об этом (davon). — Чего ты боишься? (wovor) — Больших собак. — Ты думаешь о семье? — Да, думаю о них каждый день (an sie — о людях).",
    blanks: [
      { n: 1, base: "Frage (Sache)",  answer: "Worauf" },
      { n: 2, base: "Frage (Person)", answer: "auf wen" },
      { n: 3, base: "da(r) + von",    answer: "davon" },
      { n: 4, base: "Frage (Sache)",  answer: "Wovor" },
      { n: 5, base: "an + sie",       answer: "an sie" },
    ],
  },

  // СЮДА ДОБАВЛЯЙ НОВЫЕ ТЕКСТЫ (для Dativ, Nominativ и т.д. — просто укажи другой ruleId):
];
