/* ══════════════════════════════════════════════════
   БАЗА ДАННЫХ ГРАММАТИКИ
   Каждое правило имеет поля _de и _ru для перевода.
   Примеры (examples) двуязычные всегда: de + ru.
══════════════════════════════════════════════════ */

window.GRAMMAR_DATA = [

  {
    id: "a1_gr_001", level: "A1",
    title_de: "Der bestimmte Artikel",
    title_ru: "Определённый артикль",
    explanation_de: "Im Deutschen hat jedes Substantiv einen festen Artikel: der (мужской род), die (женский род), das (средний род). Den Artikel musst du immer zusammen mit dem Wort lernen!",
    explanation_ru: `В немецком языке у каждого существительного (предмета, человека, животного, явления) есть свой постоянный артикль — маленькое слово перед ним. Это как «имя» для рода слова.

Есть три рода:
• <strong>der</strong> — мужской род (как «он» в русском)
• <strong>die</strong> — женский род (как «она»)
• <strong>das</strong> — средний род (как «оно»)

Во множественном числе у всех — <strong>die</strong>, независимо от рода.

Определённый артикль (der / die / das) используется когда мы говорим о конкретном, известном предмете — то же самое, что «тот самый» в русском. Например: «Дай мне <u>тот</u> хлеб» = «Gib mir <u>das</u> Brot».

⚠️ Важно: род слова в немецком часто <em>не совпадает</em> с русским! «Девочка» по-немецки — das Mädchen (средний род!), «солнце» — die Sonne (женский). Поэтому артикль нужно запоминать вместе со словом как одно целое — не «Tisch», а «<strong>der</strong> Tisch».`,
    examples: [
      { de: "der Mann – der Hund – der Tisch",  ru: "мужской род → der" },
      { de: "die Frau – die Katze – die Lampe", ru: "женский род → die" },
      { de: "das Kind – das Buch – das Haus",   ru: "средний род → das" },
    ],
    tip_de: "Lerne jedes Wort IMMER mit Artikel: nicht 'Tisch', sondern 'der Tisch'!",
    tip_ru: "Учи каждое слово ВСЕГДА с артиклем: не «Tisch», а «der Tisch». Артикль — часть слова, без него слово неполное.",
  },

  {
    id: "a1_gr_002", level: "A1",
    title_de: "Der unbestimmte Artikel",
    title_ru: "Неопределённый артикль",
    explanation_de: "Der unbestimmte Artikel zeigt, dass etwas zum ersten Mal erwähnt wird. Er lautet: ein (м.р.), eine (ж.р.), ein (ср.р.). Die Verneinung ist kein / keine / kein.",
    explanation_ru: `Неопределённый артикль — это как слово «какой-то», «один», «некий». Он говорит о том, что предмет упоминается впервые или собеседник о нём ещё не знает.

По-русски мы часто вообще не ставим никакого слова: «У меня есть кошка» — в немецком здесь обязательно нужен артикль: «Ich habe <strong>eine</strong> Katze».

Формы по родам:
• мужской (der) → <strong>ein</strong> Mann
• женский (die) → <strong>eine</strong> Frau
• средний (das) → <strong>ein</strong> Kind

Заметь: мужской и средний род одинаковы — оба <strong>ein</strong>. Только женский отличается — <strong>eine</strong>.

Отрицание (нет чего-то / это не то):
• <strong>kein</strong> Mann, <strong>kein</strong> Kind — для мужского и среднего
• <strong>keine</strong> Frau — для женского

Kein/keine — это буквально «не один», «ни одного». Используется там, где в русском стоит «нет» или «не» перед существительным с неопределённым артиклем.`,
    examples: [
      { de: "Das ist ein Mann.",    ru: "Это (какой-то) мужчина." },
      { de: "Ich habe eine Katze.", ru: "У меня есть кошка."     },
      { de: "Das ist ein Kind.",    ru: "Это ребёнок."           },
      { de: "Das ist kein Hund.",   ru: "Это не собака."         },
    ],
    tip_de: "ein/eine/ein = неопределённый | kein/keine/kein = отрицание",
    tip_ru: "ein/eine = у меня ЕСТЬ что-то | kein/keine = у меня НЕТ / это НЕ то. Женский род всегда с -e на конце: eine / keine.",
  },

  {
    id: "a1_gr_003", level: "A1",
    title_de: "Plural der Nomen",
    title_ru: "Множественное число существительных",
    explanation_de: "Im Plural gibt es keinen Artikel-Unterschied – es heißt immer 'die'. Die Pluralformen sind verschieden und müssen auswendig gelernt werden.",
    explanation_ru: `Во множественном числе немецкого языка происходят две вещи:

1. <strong>Артикль всегда становится «die»</strong> — независимо от того, какой был в единственном числе. Der Hund → <strong>die</strong> Hunde. Das Kind → <strong>die</strong> Kinder. Die Frau → <strong>die</strong> Frauen. Всегда die!

2. <strong>Само слово меняется по-разному</strong> — и это нужно запоминать. Правил много, исключений ещё больше. Лучшая стратегия: учить слово сразу в двух формах.

Самые частые способы образования множественного числа:
• Прибавляем <strong>-e</strong>: der Hund → die Hund<strong>e</strong>
• Прибавляем <strong>-en / -n</strong>: die Frau → die Frau<strong>en</strong>, die Katze → die Katz<strong>en</strong>
• Прибавляем <strong>-er</strong> (часто с умлаутом): das Kind → die Kind<strong>er</strong>
• Умлаут без окончания: der Apfel → die <strong>Ä</strong>pfel (а → ä)
• Без изменений: das Auto → die Auto<strong>s</strong> (заимствованные слова)

⚠️ Слова женского рода чаще всего образуют мн.ч. на <strong>-en</strong> — это самый надёжный ориентир.`,
    examples: [
      { de: "der Hund → die Hunde",  ru: "+e (прибавляем -e)"     },
      { de: "die Frau → die Frauen", ru: "+en (прибавляем -en)"   },
      { de: "das Kind → die Kinder", ru: "+er (прибавляем -er)"   },
      { de: "der Apfel → die Äpfel", ru: "Umlaut (умлаут, без -e)" },
    ],
    tip_de: "Im Plural = immer 'die'! Pluralform immer beim Wort mitlernen.",
    tip_ru: "Мн.ч. = всегда «die». Учи слово сразу в трёх формах: der Hund — die Hunde (артикль + слово + мн.ч.).",
  },

  {
    id: "a1_gr_004", level: "A1",
    title_de: "Verb: sein (Präsens)",
    title_ru: "Глагол sein — быть (настоящее время)",
    explanation_de: "Das Verb 'sein' ist eines der wichtigsten deutschen Verben. Es ist unregelmäßig und wird als Vollverb und als Hilfsverb verwendet.",
    explanation_ru: `Глагол <strong>sein</strong> (быть) — самый важный глагол в немецком. Без него не построить ни одного нормального предложения.

В русском мы часто опускаем «есть»: «Я — студент», «Он — врач». В немецком так нельзя — глагол <strong>обязателен</strong>: Ich <strong>bin</strong> Student.

Спряжение полностью нерегулярное (неправильное), поэтому его нужно выучить наизусть:

<table style="border-collapse:collapse;margin:8px 0">
<tr><td style="padding:3px 12px 3px 0"><strong>ich</strong></td><td><strong>bin</strong></td><td style="padding:3px 0 3px 16px;color:#aaa">я есть / я</td></tr>
<tr><td style="padding:3px 12px 3px 0"><strong>du</strong></td><td><strong>bist</strong></td><td style="padding:3px 0 3px 16px;color:#aaa">ты</td></tr>
<tr><td style="padding:3px 12px 3px 0"><strong>er/sie/es</strong></td><td><strong>ist</strong></td><td style="padding:3px 0 3px 16px;color:#aaa">он/она/оно</td></tr>
<tr><td style="padding:3px 12px 3px 0"><strong>wir</strong></td><td><strong>sind</strong></td><td style="padding:3px 0 3px 16px;color:#aaa">мы</td></tr>
<tr><td style="padding:3px 12px 3px 0"><strong>ihr</strong></td><td><strong>seid</strong></td><td style="padding:3px 0 3px 16px;color:#aaa">вы (неформальн.)</td></tr>
<tr><td style="padding:3px 12px 3px 0"><strong>sie/Sie</strong></td><td><strong>sind</strong></td><td style="padding:3px 0 3px 16px;color:#aaa">они / Вы</td></tr>
</table>

На этом уровне используй sein как самостоятельный глагол — чтобы сказать кто ты, где ты, какой ты.`,
    examples: [
      { de: "Ich bin Student.",   ru: "Я студент."   },
      { de: "Du bist nett.",      ru: "Ты милый."    },
      { de: "Er ist Arzt.",       ru: "Он врач."     },
      { de: "Wir sind Freunde.",  ru: "Мы друзья."   },
      { de: "Ihr seid müde.",     ru: "Вы устали."   },
      { de: "Sie sind zu Hause.", ru: "Они дома."    },
    ],
    tip_de: "ich bin | du bist | er/sie/es ist | wir sind | ihr seid | sie/Sie sind",
    tip_ru: "Запомни как стишок: bin – bist – ist – sind – seid – sind. Wir и sie/Sie совпадают — оба sind.",
  },

  {
    id: "a1_gr_005", level: "A1",
    title_de: "Verb: haben (Präsens)",
    title_ru: "Глагол haben — иметь (настоящее время)",
    explanation_de: "Das Verb 'haben' ist unregelmäßig. Es wird als Vollverb (у меня есть) und als Hilfsverb im Perfekt verwendet.",
    explanation_ru: `Глагол <strong>haben</strong> (иметь) — второй по важности после sein. Он нужен буквально каждый день: сказать «у меня есть», «у него нет», «я хочу» (через Perfekt).

В русском мы говорим «у меня <em>есть</em>» — в немецком это передаётся через haben: «ich <strong>habe</strong>» (дословно «я имею»).

Спряжение (почти правильное, но du/er теряют окончание):

<table style="border-collapse:collapse;margin:8px 0">
<tr><td style="padding:3px 12px 3px 0"><strong>ich</strong></td><td><strong>habe</strong></td><td style="padding:3px 0 3px 16px;color:#aaa">у меня есть</td></tr>
<tr><td style="padding:3px 12px 3px 0"><strong>du</strong></td><td><strong>hast</strong></td><td style="padding:3px 0 3px 16px;color:#aaa">у тебя есть</td></tr>
<tr><td style="padding:3px 12px 3px 0"><strong>er/sie/es</strong></td><td><strong>hat</strong></td><td style="padding:3px 0 3px 16px;color:#aaa">у него/неё есть</td></tr>
<tr><td style="padding:3px 12px 3px 0"><strong>wir</strong></td><td><strong>haben</strong></td><td style="padding:3px 0 3px 16px;color:#aaa">у нас есть</td></tr>
<tr><td style="padding:3px 12px 3px 0"><strong>ihr</strong></td><td><strong>habt</strong></td><td style="padding:3px 0 3px 16px;color:#aaa">у вас есть</td></tr>
<tr><td style="padding:3px 12px 3px 0"><strong>sie/Sie</strong></td><td><strong>haben</strong></td><td style="padding:3px 0 3px 16px;color:#aaa">у них/Вас есть</td></tr>
</table>

⚠️ Ловушка: du habe<s>n</s> → du ha<strong>st</strong> (не «habst»!). Er habe<s>n</s> → er ha<strong>t</strong>. Буква «b» выпадает — это нужно запомнить.

На этом уровне используй haben чтобы сказать что у тебя есть: деньги, машина, время, животное.`,
    examples: [
      { de: "Ich habe ein Auto.",    ru: "У меня есть машина."  },
      { de: "Du hast Zeit.",         ru: "У тебя есть время."   },
      { de: "Er hat Hunger.",        ru: "Он голоден."          },
      { de: "Wir haben eine Katze.", ru: "У нас есть кошка."    },
      { de: "Ihr habt Glück.",       ru: "Вам повезло."         },
      { de: "Sie haben Kinder.",     ru: "У них есть дети."     },
    ],
    tip_de: "ich habe | du hast | er/sie/es hat | wir haben | ihr habt | sie/Sie haben",
    tip_ru: "du hast / er hat — «b» выпадает! Не «habst/habt», а hast/hat. Wir и sie/Sie — снова совпадают: haben.",
  },

  {
    id: "a1_gr_006", level: "A1",
    title_de: "Satzstellung: Verb auf Position 2",
    title_ru: "Порядок слов: глагол на 2-м месте",
    explanation_de: "Im deutschen Hauptsatz steht das konjugierte Verb IMMER auf Position 2. Wenn etwas anderes vorne steht, tauschen Verb und Subjekt die Plätze (Inversion).",
    explanation_ru: `Это одно из самых важных правил немецкого синтаксиса, и оно работает без исключений в обычном предложении.

<strong>Правило:</strong> спрягаемый глагол (тот, что меняется по лицам) всегда стоит на <strong>2-й позиции</strong> в предложении. Не вторым словом — а вторым <em>членом предложения</em>.

Позиция 1 → Позиция 2 → Остальное

В русском порядок слов свободный: «Я сегодня учу немецкий» = «Сегодня я учу немецкий» — смысл не меняется. В немецком так тоже можно, но глагол <strong>обязан</strong> оставаться на 2-м месте.

Если предложение начинается с обстоятельства времени (сегодня, завтра, вчера), глагол всё равно идёт на 2-е место — а подлежащее (кто?) сдвигается на 3-е. Это называется <strong>инверсия</strong>:

• Ich lerne heute Deutsch. → Heute <strong>lerne</strong> ich Deutsch.
  (позиция 1 = Heute, позиция 2 = lerne, позиция 3 = ich)

⚠️ Ошибка новичков: «Heute ich lerne Deutsch» — так говорить НЕЛЬЗЯ. Глагол не может стоять на 3-м месте в главном предложении.`,
    examples: [
      { de: "Ich lerne Deutsch.",           ru: "Я учу немецкий. (норм. порядок)"  },
      { de: "Heute lerne ich Deutsch.",     ru: "Сегодня я учу немецкий. (инверсия)" },
      { de: "Morgen fahre ich nach Berlin.", ru: "Завтра я еду в Берлин. (инверсия)" },
    ],
    tip_de: "Verb = всегда 2-я позиция! Перед глаголом только ОДНО слово.",
    tip_ru: "Считай до двух: что бы ни стояло первым — глагол идёт сразу за ним, на 2-е место. Перед глаголом всегда только ОДИН член предложения.",
  },

  {
    id: "a1_gr_007", level: "A1",
    title_de: "Verneinung: nicht & kein",
    title_ru: "Отрицание: nicht и kein",
    explanation_de: "'Nicht' verneint Verben und Adjektive. 'Kein/keine/kein' verneint Substantive mit unbestimmtem Artikel oder ohne Artikel.",
    explanation_ru: `В немецком есть два слова для отрицания, и их нельзя путать — у каждого своя зона ответственности.

<strong>NICHT</strong> — отрицает всё, кроме существительных без определённого артикля:
• Глаголы: Ich trinke <strong>nicht</strong>. (Я не пью.)
• Прилагательные: Das ist <strong>nicht</strong> gut. (Это нехорошо.)
• Наречия: Er kommt <strong>nicht</strong> heute. (Он приедет не сегодня.)
• Существительные с определённым артиклем: Ich kaufe <strong>nicht</strong> <u>den</u> Apfel. (Я покупаю не тот яблоко.)

<strong>KEIN / KEINE / KEIN</strong> — отрицает существительные с неопределённым артиклем или без артикля:
• Ich habe <strong>kein</strong> Auto. (У меня нет машины. / «нет» + существительное)
• Das ist <strong>keine</strong> Katze. (Это не кошка.)
• Ich habe <strong>keine</strong> Zeit. (У меня нет времени.)

Простое правило: если в положительном предложении стоит «ein / eine / —», в отрицании ставь «kein / keine / kein». Если глагол или прилагательное — ставь «nicht».

Формы kein: мужской → kein, женский → keine, средний → kein, мн.ч. → keine.`,
    examples: [
      { de: "Ich trinke nicht.",    ru: "Я не пью. (глагол)"          },
      { de: "Das ist nicht gut.",   ru: "Это нехорошо. (прилагат.)"   },
      { de: "Ich habe kein Auto.",  ru: "У меня нет машины."          },
      { de: "Das ist keine Katze.", ru: "Это не кошка."               },
    ],
    tip_de: "nicht = отрицание глаголов/прилагательных | kein = отрицание существительных",
    tip_ru: "Nicht = НЕ (для глаголов, прилагат., наречий). Kein/keine = НЕТ (для существительных). Ein → kein, eine → keine.",
  },

  {
    id: "a1_gr_008", level: "A1",
    title_de: "Personalpronomen",
    title_ru: "Личные местоимения",
    explanation_de: "Die Personalpronomen ersetzen Substantive: ich, du, er/sie/es, wir, ihr, sie/Sie. 'Sie' mit großem S ist die höfliche Anrede (Вы).",
    explanation_ru: `Личные местоимения — это слова, которые заменяют существительные, чтобы не повторяться. «Анна пришла. <strong>Она</strong> устала» — «она» заменяет «Анна».

В немецком их набор похож на русский, но есть важные особенности:

<table style="border-collapse:collapse;margin:8px 0">
<tr><td style="padding:3px 12px 3px 0"><strong>ich</strong></td><td style="color:#aaa">я</td></tr>
<tr><td style="padding:3px 12px 3px 0"><strong>du</strong></td><td style="color:#aaa">ты (неформально, к другу/ребёнку)</td></tr>
<tr><td style="padding:3px 12px 3px 0"><strong>er</strong></td><td style="color:#aaa">он (и для слов мужского рода: der Hund → er)</td></tr>
<tr><td style="padding:3px 12px 3px 0"><strong>sie</strong></td><td style="color:#aaa">она (и для слов женского рода: die Katze → sie)</td></tr>
<tr><td style="padding:3px 12px 3px 0"><strong>es</strong></td><td style="color:#aaa">оно (для слов среднего рода: das Kind → es)</td></tr>
<tr><td style="padding:3px 12px 3px 0"><strong>wir</strong></td><td style="color:#aaa">мы</td></tr>
<tr><td style="padding:3px 12px 3px 0"><strong>ihr</strong></td><td style="color:#aaa">вы (неформально, к группе друзей)</td></tr>
<tr><td style="padding:3px 12px 3px 0"><strong>sie</strong></td><td style="color:#aaa">они</td></tr>
<tr><td style="padding:3px 12px 3px 0"><strong>Sie</strong></td><td style="color:#aaa">Вы — вежливое обращение к незнакомцу/старшему</td></tr>
</table>

⚠️ Главная ловушка: <strong>sie</strong> (строчная) = она / они — зависит от контекста. <strong>Sie</strong> (заглавная) = вежливое «Вы» — всегда с заглавной, даже в середине предложения!

В Германии к незнакомым взрослым обращаются на <strong>Sie</strong> (Вы). Перейти на «du» (ты) — это особый момент, его предлагают явно.`,
    examples: [
      { de: "Ich komme aus Russland.",    ru: "Я из России."            },
      { de: "Er trinkt Kaffee.",          ru: "Он пьёт кофе."           },
      { de: "Sie trinkt Tee.",            ru: "Она пьёт чай."           },
      { de: "Wir lernen Deutsch.",        ru: "Мы учим немецкий."       },
      { de: "Sie sind Studenten.",        ru: "Они студенты. (мн.ч.)"   },
      { de: "Sprechen Sie Deutsch?",      ru: "Вы говорите по-немецки? (вежл.)" },
    ],
    tip_de: "Sie (заглавная) = вежливое Вы | sie (строчная) = она / они",
    tip_ru: "Sie (заглавная) = вежливое Вы — всегда с заглавной! sie (строчная) = она ИЛИ они — смотри по контексту.",
  },

  {
    id: "a1_gr_009", level: "A1",
    title_de: "Reguläre Verben: Konjugation",
    title_ru: "Правильные глаголы: спряжение",
    explanation_de: "Reguläre Verben folgen einem festen Muster. Stamm + Endung. Die Endungen sind immer gleich: -e, -st, -t, -en, -t, -en.",
    explanation_ru: `Большинство немецких глаголов — <strong>правильные</strong>. Их спрягать очень просто по одной формуле:

<strong>Основа (Stamm) = инфинитив − «en»</strong>
• mach<strong>en</strong> → Stamm: <em>mach-</em>
• wohn<strong>en</strong> → Stamm: <em>wohn-</em>
• lern<strong>en</strong> → Stamm: <em>lern-</em>

Затем добавляем окончание по лицу:

<table style="border-collapse:collapse;margin:8px 0">
<tr><td style="padding:3px 12px 3px 0"><strong>ich</strong></td><td><strong>-e</strong></td><td style="color:#aaa;padding-left:12px">ich mach<strong>e</strong></td></tr>
<tr><td style="padding:3px 12px 3px 0"><strong>du</strong></td><td><strong>-st</strong></td><td style="color:#aaa;padding-left:12px">du mach<strong>st</strong></td></tr>
<tr><td style="padding:3px 12px 3px 0"><strong>er/sie/es</strong></td><td><strong>-t</strong></td><td style="color:#aaa;padding-left:12px">er mach<strong>t</strong></td></tr>
<tr><td style="padding:3px 12px 3px 0"><strong>wir</strong></td><td><strong>-en</strong></td><td style="color:#aaa;padding-left:12px">wir mach<strong>en</strong></td></tr>
<tr><td style="padding:3px 12px 3px 0"><strong>ihr</strong></td><td><strong>-t</strong></td><td style="color:#aaa;padding-left:12px">ihr mach<strong>t</strong></td></tr>
<tr><td style="padding:3px 12px 3px 0"><strong>sie/Sie</strong></td><td><strong>-en</strong></td><td style="color:#aaa;padding-left:12px">sie mach<strong>en</strong></td></tr>
</table>

⚠️ Если основа оканчивается на <strong>-t / -d</strong> (arbeit-, find-), перед окончанием добавляется «e» для удобства произношения: du arbeit<strong>e</strong>st, er arbeit<strong>e</strong>t.`,
    examples: [
      { de: "Ich lerne Deutsch.",       ru: "Я учу немецкий."        },
      { de: "Du wohnst in Berlin.",     ru: "Ты живёшь в Берлине."   },
      { de: "Er macht Hausaufgaben.",   ru: "Он делает домашнее задание." },
      { de: "Wir hören Musik.",         ru: "Мы слушаем музыку."     },
      { de: "Ihr lernt schnell.",       ru: "Вы учитесь быстро."     },
      { de: "Sie schreiben eine E-Mail.", ru: "Они пишут имейл."     },
    ],
    tip_de: "Stamm + Endung: -e | -st | -t | -en | -t | -en",
    tip_ru: "Формула: основа + окончание. ich→-e, du→-st, er→-t, wir→-en, ihr→-t, sie→-en. Wir и sie/Sie одинаковые — как инфинитив!",
  },

  {
    id: "a1_gr_010", level: "A1",
    title_de: "du oder Sie? Formell und informell",
    title_ru: "du или Sie? Как обращаться к людям",
    explanation_de: "Im Deutschen gibt es zwei Möglichkeiten: 'du' (informell) und 'Sie' (formell). Die Wahl hängt von der Situation und der Beziehung ab.",
    explanation_ru: `В немецком есть два способа обратиться к человеку — и выбрать неправильный может быть невежливо!

<strong>du</strong> — неформальное «ты»:
• к друзьям, однокурсникам, детям
• в семье
• между молодёжью
• когда человек сам предложил перейти на «du»

<strong>Sie</strong> (всегда с заглавной!) — вежливое «Вы»:
• к незнакомым взрослым
• к старшим
• в официальных ситуациях (врач, продавец, начальник)
• пока человек не предложил «du»

Разница в глаголах:
<table style="border-collapse:collapse;margin:8px 0">
<tr><td style="padding:3px 16px 3px 0"><strong>du</strong></td><td><strong>Sie</strong></td></tr>
<tr><td style="padding:3px 16px 3px 0">Wie heißt <em>du</em>?</td><td>Wie heißen <em>Sie</em>?</td></tr>
<tr><td style="padding:3px 16px 3px 0">Woher kommst <em>du</em>?</td><td>Woher kommen <em>Sie</em>?</td></tr>
<tr><td style="padding:3px 16px 3px 0">Wer bist <em>du</em>?</td><td>Wer sind <em>Sie</em>?</td></tr>
</table>

В Германии переход на «du» — это особый момент. Обычно предлагает тот, кто старше или выше по должности: «Wir können uns duzen» (Мы можем говорить на «ты»).`,
    examples: [
      { de: "Wie heißt du? – Ich heiße Anna.",       ru: "Как тебя зовут? (к другу)"         },
      { de: "Wie heißen Sie? – Ich heiße Herr Müller.", ru: "Как вас зовут? (к незнакомому)" },
      { de: "Woher kommst du?",                       ru: "Откуда ты? (неформально)"          },
      { de: "Woher kommen Sie?",                      ru: "Откуда вы? (формально)"            },
    ],
    tip_de: "du = друзья/семья | Sie (заглавная) = незнакомые/официально",
    tip_ru: "Не знаешь как обратиться — используй Sie, не ошибёшься. Перейти на du предложит сам собеседник, если захочет.",
  },

  {
    id: "a1_gr_011", level: "A1",
    title_de: "W-Fragen: Fragewörter",
    title_ru: "W-вопросы: вопросительные слова",
    explanation_de: "W-Fragen beginnen mit einem Fragewort (Wer, Was, Wo, Woher, Wie, Wann...). Das Verb steht auf Position 2, direkt nach dem Fragewort.",
    explanation_ru: `W-вопросы — открытые вопросы, на которые нельзя ответить просто «да» или «нет». Начинаются с вопросительного слова.

Главные вопросительные слова:
<table style="border-collapse:collapse;margin:8px 0">
<tr><td style="padding:3px 16px 3px 0"><strong>Wer?</strong></td><td style="color:#aaa">Кто?</td><td style="padding-left:12px;color:#aaa">Wer ist das?</td></tr>
<tr><td style="padding:3px 16px 3px 0"><strong>Was?</strong></td><td style="color:#aaa">Что?</td><td style="padding-left:12px;color:#aaa">Was ist das?</td></tr>
<tr><td style="padding:3px 16px 3px 0"><strong>Wo?</strong></td><td style="color:#aaa">Где?</td><td style="padding-left:12px;color:#aaa">Wo wohnst du?</td></tr>
<tr><td style="padding:3px 16px 3px 0"><strong>Woher?</strong></td><td style="color:#aaa">Откуда?</td><td style="padding-left:12px;color:#aaa">Woher kommen Sie?</td></tr>
<tr><td style="padding:3px 16px 3px 0"><strong>Wie?</strong></td><td style="color:#aaa">Как?</td><td style="padding-left:12px;color:#aaa">Wie heißen Sie?</td></tr>
<tr><td style="padding:3px 16px 3px 0"><strong>Wie alt?</strong></td><td style="color:#aaa">Сколько лет?</td><td style="padding-left:12px;color:#aaa">Wie alt bist du?</td></tr>
<tr><td style="padding:3px 16px 3px 0"><strong>Wann?</strong></td><td style="color:#aaa">Когда?</td><td style="padding-left:12px;color:#aaa">Wann kommst du?</td></tr>
<tr><td style="padding:3px 16px 3px 0"><strong>Welche?</strong></td><td style="color:#aaa">Какой / Который?</td><td style="padding-left:12px;color:#aaa">Welche Sprache?</td></tr>
</table>

Структура: <strong>Fragewort → Verb → Subjekt → Rest</strong>
• Woher <strong>kommst</strong> <em>du</em>?
• Wie <strong>heißen</strong> <em>Sie</em>?

Это та же позиция 2 для глагола — вопросительное слово занимает позицию 1.`,
    examples: [
      { de: "Wer sind Sie?",          ru: "Кто вы?"                  },
      { de: "Wie heißt du?",          ru: "Как тебя зовут?"          },
      { de: "Woher kommen Sie?",      ru: "Откуда вы?"               },
      { de: "Wo wohnst du?",          ru: "Где ты живёшь?"           },
      { de: "Wie alt bist du?",       ru: "Сколько тебе лет?"        },
      { de: "Welche Sprache sprechen Sie?", ru: "На каком языке вы говорите?" },
    ],
    tip_de: "Fragewort → Verb (Pos. 2) → Subjekt → Rest",
    tip_ru: "W-слово стоит первым, затем сразу глагол на 2-м месте. Wer/Was/Wo/Woher/Wie — главные пять, выучи их наизусть!",
  },

  {
    id: "a1_gr_012", level: "A1",
    title_de: "Possessivpronomen: mein / dein / sein / ihr",
    title_ru: "Притяжательные местоимения: мой / твой / его / её",
    explanation_de: "Possessivpronomen zeigen, wem etwas gehört. Sie richten sich im Genus nach dem Substantiv, das sie begleiten.",
    explanation_ru: `Притяжательные местоимения отвечают на вопрос «чей?»:

<table style="border-collapse:collapse;margin:8px 0">
<tr><th style="padding:3px 16px 3px 0;text-align:left">Местоимение</th><th style="padding:3px 16px 3px 0;text-align:left">Значение</th></tr>
<tr><td style="padding:3px 16px 3px 0"><strong>mein</strong></td><td style="color:#aaa">мой / моя / моё</td></tr>
<tr><td style="padding:3px 16px 3px 0"><strong>dein</strong></td><td style="color:#aaa">твой / твоя / твоё</td></tr>
<tr><td style="padding:3px 16px 3px 0"><strong>sein</strong></td><td style="color:#aaa">его (у него)</td></tr>
<tr><td style="padding:3px 16px 3px 0"><strong>ihr</strong></td><td style="color:#aaa">её (у неё)</td></tr>
<tr><td style="padding:3px 16px 3px 0"><strong>unser</strong></td><td style="color:#aaa">наш / наша</td></tr>
<tr><td style="padding:3px 16px 3px 0"><strong>Ihr</strong></td><td style="color:#aaa">Ваш / Ваша (вежливо)</td></tr>
</table>

Окончание зависит от <strong>рода существительного</strong> после:
• мужской/средний → <strong>mein</strong> Vater, <strong>mein</strong> Kind
• женский → <strong>mein<em>e</em></strong> Mutter, <strong>mein<em>e</em></strong> Schwester
• мн.ч. → <strong>mein<em>e</em></strong> Eltern, <strong>mein<em>e</em></strong> Kinder

Правило простое: если после него «die» или мн.ч. — добавь <strong>-e</strong> на конец. Если «der» или «das» — без изменений.`,
    examples: [
      { de: "Das ist mein Vater.",      ru: "Это мой отец."          },
      { de: "Das ist meine Mutter.",    ru: "Это моя мать."          },
      { de: "Das ist mein Kind.",       ru: "Это мой ребёнок."       },
      { de: "Wie heißt dein Bruder?",   ru: "Как зовут твоего брата?" },
      { de: "Das ist seine Frau Ana.",  ru: "Это его жена Ана."      },
      { de: "Meine Eltern kommen aus Polen.", ru: "Мои родители из Польши." },
    ],
    tip_de: "mein/dein → +e vor die-Wörtern und Pluralformen",
    tip_ru: "Перед «die»-словами и мн.ч. → добавь -е: mein<strong>e</strong> Mutter, dein<strong>e</strong> Schwester. Перед «der/das» → без -е: mein Vater, mein Kind.",
  },

  {
    id: "a1_gr_013", level: "A1",
    title_de: "Verben mit Vokalwechsel: e→i und e→ie",
    title_ru: "Глаголы с изменением гласной: e→i и e→ie",
    explanation_de: "Einige Verben ändern den Stammvokal bei du und er/sie/es: e→i (sprechen, essen) oder e→ie (lesen, sehen). Diese Verben müssen einzeln gelernt werden.",
    explanation_ru: `У некоторых глаголов в формах <strong>du</strong> и <strong>er/sie/es</strong> меняется гласная в основе. Это нужно запомнить для каждого глагола отдельно.

<strong>e → i</strong> (е становится и):
<table style="border-collapse:collapse;margin:8px 0">
<tr><td style="padding:3px 12px 3px 0"></td><td style="padding:3px 12px 3px 0"><strong>sprechen</strong></td><td><strong>essen</strong></td></tr>
<tr><td style="padding:3px 12px 3px 0">ich</td><td>spr<strong>e</strong>che</td><td><strong>e</strong>sse</td></tr>
<tr><td style="padding:3px 12px 3px 0"><strong>du</strong></td><td>spr<strong>i</strong>chst ⚡</td><td><strong>i</strong>sst ⚡</td></tr>
<tr><td style="padding:3px 12px 3px 0"><strong>er/sie</strong></td><td>spr<strong>i</strong>cht ⚡</td><td><strong>i</strong>sst ⚡</td></tr>
<tr><td style="padding:3px 12px 3px 0">wir</td><td>spr<strong>e</strong>chen</td><td><strong>e</strong>ssen</td></tr>
</table>

<strong>e → ie</strong> (е становится ие):
<table style="border-collapse:collapse;margin:8px 0">
<tr><td style="padding:3px 12px 3px 0"></td><td style="padding:3px 12px 3px 0"><strong>lesen</strong></td><td><strong>sehen</strong></td></tr>
<tr><td style="padding:3px 12px 3px 0">ich</td><td>l<strong>e</strong>se</td><td>s<strong>e</strong>he</td></tr>
<tr><td style="padding:3px 12px 3px 0"><strong>du</strong></td><td>l<strong>ie</strong>st ⚡</td><td>s<strong>ie</strong>hst ⚡</td></tr>
<tr><td style="padding:3px 12px 3px 0"><strong>er/sie</strong></td><td>l<strong>ie</strong>st ⚡</td><td>s<strong>ie</strong>ht ⚡</td></tr>
<tr><td style="padding:3px 12px 3px 0">wir</td><td>l<strong>e</strong>sen</td><td>s<strong>e</strong>hen</td></tr>
</table>

⚠️ Изменение происходит ТОЛЬКО в формах du и er/sie/es. Ich, wir, ihr, sie — как обычно!`,
    examples: [
      { de: "Ich spreche Deutsch.",      ru: "Я говорю по-немецки."      },
      { de: "Du sprichst Englisch.",     ru: "Ты говоришь по-английски." },
      { de: "Er spricht Arabisch.",      ru: "Он говорит по-арабски."    },
      { de: "Ich lese ein Buch.",        ru: "Я читаю книгу."            },
      { de: "Du liest eine E-Mail.",     ru: "Ты читаешь имейл."         },
      { de: "Was isst du gern?",         ru: "Что ты любишь есть?"       },
    ],
    tip_de: "e→i: sprechen, essen, helfen, nehmen | e→ie: lesen, sehen, empfehlen",
    tip_ru: "Изменяются только du и er/sie/es! Ich и wir — всегда с обычным 'e'. Главные глаголы: sprech→sprich, ess→iss, les→lies.",
  },

  // ════════════════════════════════════════
  //  A1 — SEIN & HABEN
  // ════════════════════════════════════════
  {
    id: "a1_gr_014", level: "A1",
    title_de: "sein & haben – Konjugation",
    title_ru: "sein (быть) и haben (иметь) – спряжение",
    explanation_de: "sein und haben sind die wichtigsten Verben. Sie werden unregelmäßig konjugiert und auswendig gelernt.",
    explanation_ru: `<strong>sein</strong> (быть) и <strong>haben</strong> (иметь) — самые важные глаголы немецкого языка. Они неправильные — их нужно просто запомнить.

<strong>sein:</strong>
• ich bin / du bist / er–sie–es ist
• wir sind / ihr seid / sie–Sie sind

<strong>haben:</strong>
• ich habe / du hast / er–sie–es hat
• wir haben / ihr habt / sie–Sie haben

💡 sein используется для описания состояний и свойств: <em>Ich bin müde.</em>
💡 haben используется для обозначения владения: <em>Ich habe einen Hund.</em>`,
    examples: [
      { de: "Ich bin Student. Du bist Lehrerin.",     ru: "Я студент. Ты учительница."    },
      { de: "Er ist krank. Sie ist glücklich.",       ru: "Он болен. Она счастлива."      },
      { de: "Ich habe ein Buch. Du hast einen Hund.", ru: "У меня есть книга. У тебя собака." },
      { de: "Wir haben Hunger. Ihr habt Durst.",      ru: "Мы голодны. Вы хотите пить."   },
    ],
    tip_de: "sein und haben musst du auswendig lernen – sie folgen keiner Regel!",
    tip_ru: "sein и haben надо просто выучить наизусть — они не подчиняются никаким правилам!",
  },

  // ════════════════════════════════════════
  //  A1 — FREQUENZADVERBIEN
  // ════════════════════════════════════════
  {
    id: "a1_gr_015", level: "A1",
    title_de: "Frequenzadverbien – Wie oft?",
    title_ru: "Наречия частоты – Как часто?",
    explanation_de: "Frequenzadverbien zeigen, wie oft etwas passiert. Sie stehen meist direkt nach dem Verb.",
    explanation_ru: `Наречия частоты отвечают на вопрос «Как часто?» и показывают, насколько регулярно что-то происходит.

По убыванию частоты:
• <strong>immer</strong> — всегда (100%)
• <strong>meistens</strong> — чаще всего (≈80%)
• <strong>oft</strong> — часто (≈60%)
• <strong>manchmal</strong> — иногда (≈40%)
• <strong>selten</strong> — редко (≈20%)
• <strong>nie</strong> — никогда (0%)

Позиция в предложении: обычно сразу после глагола.
<em>Ich gehe <u>oft</u> ins Kino.</em>`,
    examples: [
      { de: "Ich trinke immer Kaffee am Morgen.",  ru: "Я всегда пью кофе утром."       },
      { de: "Er geht oft ins Fitnessstudio.",       ru: "Он часто ходит в спортзал."     },
      { de: "Wir fahren manchmal in die Berge.",    ru: "Мы иногда едем в горы."         },
      { de: "Sie ist selten krank.",                ru: "Она редко болеет."              },
      { de: "Ich esse nie Fleisch.",                ru: "Я никогда не ем мясо."          },
    ],
    tip_de: "immer → meistens → oft → manchmal → selten → nie",
    tip_ru: "Запомни шкалу: всегда → чаще всего → часто → иногда → редко → никогда",
  },

  // ════════════════════════════════════════
  //  A1 — MODALVERBEN
  // ════════════════════════════════════════
  {
    id: "a1_gr_016", level: "A1",
    title_de: "Modalverben – können, müssen, dürfen, wollen, sollen, mögen",
    title_ru: "Модальные глаголы",
    explanation_de: "Modalverben verändern die Bedeutung des Hauptverbs. Das Hauptverb steht im Infinitiv am Satzende.",
    explanation_ru: `Модальные глаголы изменяют смысл основного глагола. Основной глагол стоит в инфинитиве в КОНЦЕ предложения.

<strong>Когда какой использовать (главное!):</strong>

🟢 <strong>können</strong> — «мочь / уметь» = <u>способность или возможность</u>.
<em>Ich <strong>kann</strong> schwimmen.</em> — Я умею плавать.

🔴 <strong>müssen</strong> — «должен / надо» = <u>необходимость</u>, без вариантов (так надо, иначе нельзя).
<em>Ich <strong>muss</strong> arbeiten.</em> — Я должен работать (обязан, иначе никак).

🟣 <strong>sollen</strong> — «следует / должен» = <u>чужое указание, поручение, совет</u> (кто-то так велел/советует).
<em>Der Arzt sagt, ich <strong>soll</strong> mehr schlafen.</em> — Врач говорит, мне следует больше спать.

🟡 <strong>dürfen</strong> — «можно» = <u>разрешение</u> (мне разрешили).
<em>Ich <strong>darf</strong> heute länger bleiben.</em> — Мне можно сегодня остаться дольше.

🔵 <strong>wollen</strong> — «хотеть» = <u>сильное намерение, воля</u>.
<em>Ich <strong>will</strong> Deutsch lernen.</em> — Я хочу (намерен) учить немецкий.

🩷 <strong>möchten</strong> — «хотел бы» = <u>вежливое желание</u> (мягче, чем wollen).
<em>Ich <strong>möchte</strong> einen Kaffee.</em> — Я хотел бы кофе.

❤️ <strong>mögen</strong> — «нравиться / любить».
<em>Ich <strong>mag</strong> Schokolade.</em> — Я люблю шоколад.

<strong>⚖️ müssen или sollen?</strong>
• <strong>müssen</strong> = надо по объективной необходимости (я сам понимаю, что надо).
• <strong>sollen</strong> = надо, потому что <u>кто-то другой</u> так сказал/велел/советует.
Пример: <em>Ich <strong>muss</strong> Medikamente nehmen</em> (мне необходимо). / <em>Ich <strong>soll</strong> Medikamente nehmen</em> (врач так велел).

⚠️ У всех модальных ich = er/sie/es (без -t): ich kann = er kann.`,
    examples: [
      { de: "Ich kann Deutsch sprechen.",                  ru: "Я умею говорить по-немецки. (способность → können)" },
      { de: "Ich muss zum Arzt gehen.",                    ru: "Мне надо к врачу. (необходимость → müssen)"          },
      { de: "Du sollst deine Hausaufgaben machen.",        ru: "Ты должен сделать домашку. (велят → sollen)"          },
      { de: "Darf ich hier rauchen? – Nein, du darfst nicht.", ru: "Можно здесь курить? — Нет, нельзя. (разрешение → dürfen)" },
      { de: "Ich möchte einen Tee, bitte.",                ru: "Я хотел бы чай, пожалуйста. (вежливо → möchten)"      },
    ],
    tip_de: "müssen = eigene Notwendigkeit. sollen = jemand anderes sagt es. dürfen = Erlaubnis.",
    tip_ru: "müssen = надо (сам понимаю). sollen = велели/советуют. dürfen = разрешено. wollen = хочу. möchten = хотел бы (вежливо).",
  },

  // ════════════════════════════════════════
  //  A1 — IMPERATIV
  // ════════════════════════════════════════
  {
    id: "a1_gr_017", level: "A1",
    title_de: "Imperativ – Befehle und Bitten",
    title_ru: "Повелительное наклонение – приказы и просьбы",
    explanation_de: "Der Imperativ wird benutzt, um Befehle oder Bitten auszudrücken. Es gibt drei Formen: du, ihr, Sie.",
    explanation_ru: `Повелительное наклонение используется для команд и просьб. В немецком три формы:

<strong>du-Form</strong> (ты): Verbstamm (без окончания) → <em>Geh!</em>
<strong>ihr-Form</strong> (вы, неформально): wie ihr → <em>Geht!</em>
<strong>Sie-Form</strong> (Вы, формально): Infinitiv + Sie → <em>Gehen Sie!</em>

Особые глаголы:
• sein: Sei! / Seid! / Seien Sie!
• haben: Hab! / Habt! / Haben Sie!

Глаголы с e→i меняются и в du-форме:
• sprechen → Sprich! | lesen → Lies! | essen → Iss!`,
    examples: [
      { de: "Geh nach Hause! / Geht nach Hause! / Gehen Sie nach Hause!", ru: "Иди домой! / Идите (мн.)! / Идите (вежл.)!" },
      { de: "Komm her! / Kommt her! / Kommen Sie her!",                   ru: "Иди сюда! / Идите сюда (мн.)! / Подойдите!" },
      { de: "Sei ruhig! / Seid ruhig! / Seien Sie ruhig!",                ru: "Будь тихим! / Будьте тихими! / Будьте тихим!" },
      { de: "Sprich lauter! (du-Form von sprechen)",                       ru: "Говори громче! (e→i у du-формы)"              },
    ],
    tip_de: "du-Form: nur Verbstamm, kein -e am Ende (außer bei -t/-d-Stämmen).",
    tip_ru: "du-форма: только основа глагола, без -e в конце (кроме глаголов на -t/-d).",
  },

  // ════════════════════════════════════════
  //  A1 — PRÄPOSITIONEN WO? (DATIV)
  // ════════════════════════════════════════
  {
    id: "a1_gr_018", level: "A1",
    title_de: "Präpositionen Wo? + Dativ",
    title_ru: "Предлоги места + Дативный падеж",
    explanation_de: "Wechselpräpositionen stehen mit Dativ bei der Frage 'Wo?' (Lage/Position).",
    explanation_ru: `Предлоги места отвечают на вопрос <strong>Wo?</strong> (Где?) и требуют <strong>Dativ</strong>. Представь предмет и коробку 📦:

<strong>📦 Простые (тут редко ошибаются):</strong>
• <strong>vor</strong> — <u>перед</u>: <em>vor dem Haus</em> (перед домом)
• <strong>hinter</strong> — <u>за / позади</u>: <em>hinter dem Haus</em> (за домом)
• <strong>neben</strong> — <u>рядом, сбоку</u>: <em>neben dem Bett</em> (рядом с кроватью)
• <strong>über</strong> — <u>над</u> (не касаясь): <em>über dem Tisch</em> (лампа над столом)
• <strong>unter</strong> — <u>под</u>: <em>unter dem Stuhl</em> (под стулом)
• <strong>zwischen</strong> — <u>между</u> (двумя): <em>zwischen dem Bett und dem Schrank</em>

<strong>⚠️ Сложная тройка an / auf / in — главное запомнить:</strong>

🟢 <strong>auf</strong> = «на» <u>горизонтальной</u> поверхности, СВЕРХУ (предмет лежит/стоит на чём-то):
<em>Das Buch liegt <strong>auf</strong> dem Tisch.</em> — Книга на столе.
<em>Der Teller steht <strong>auf</strong> dem Tisch.</em>

🔵 <strong>an</strong> = «на/у» <u>вертикальной</u> поверхности или ВПЛОТНУЮ, касаясь сбоку/края:
<em>Das Bild hängt <strong>an</strong> der Wand.</em> — Картина на стене.
<em>Ich sitze <strong>am</strong> Tisch.</em> — Я сижу за столом (вплотную).
<em>Ich stehe <strong>an</strong> der Tür.</em> — Я у двери.

🟡 <strong>in</strong> = «в / внутри» (предмет ВНУТРИ чего-то):
<em>Die Milch ist <strong>im</strong> Kühlschrank.</em> — Молоко в холодильнике.
<em>Ich bin <strong>im</strong> Supermarkt.</em> — Я в супермаркете.

<strong>Подсказка на пальцах:</strong>
• лежит сверху → <strong>auf</strong> (на столе)
• висит/прислонено/вплотную сбоку → <strong>an</strong> (на стене, у двери)
• внутри → <strong>in</strong> (в коробке, в комнате)

<strong>Сокращения в Dativ:</strong> in+dem = <strong>im</strong> · an+dem = <strong>am</strong>
Артикли в Dativ: der → dem · die → der · das → dem · мн.ч. → den`,
    examples: [
      { de: "Das Buch liegt auf dem Tisch.",     ru: "Книга на столе. (сверху → auf)"             },
      { de: "Das Bild hängt an der Wand.",       ru: "Картина на стене. (вертикально → an)"       },
      { de: "Die Milch ist im Kühlschrank.",     ru: "Молоко в холодильнике. (внутри → in)"       },
      { de: "Die Katze sitzt unter dem Stuhl.",  ru: "Кошка под стулом."                          },
      { de: "Der Ball ist zwischen den Autos.",  ru: "Мяч между машинами."                        },
    ],
    tip_de: "auf = horizontal/oben. an = vertikal/Kante. in = innen. Wo? → immer Dativ!",
    tip_ru: "auf = сверху на горизонтали. an = на вертикали / вплотную. in = внутри. Wo? → всегда Dativ!",
  },

  // ════════════════════════════════════════
  //  A1 — WOHIN? (куда) vs WO? (где) — Akkusativ или Dativ
  // ════════════════════════════════════════
  {
    id: "a1_gr_037", level: "A1",
    title_de: "Wohin? (куда) oder Wo? (где) – Akkusativ oder Dativ",
    title_ru: "Куда? или Где? — как выбрать Akkusativ или Dativ",
    explanation_de: "Wechselpräpositionen (an, auf, in, über, unter, vor, hinter, neben, zwischen): Wohin? (Bewegung) → Akkusativ. Wo? (Position) → Dativ.",
    explanation_ru: `Одни и те же предлоги (<b>an, auf, in, über, unter, vor, hinter, neben, zwischen</b>) могут быть с <span style="color:#ff6b8a">Akkusativ</span> ИЛИ с <span class="art-der">Dativ</span>. Выбор зависит от <strong>вопроса</strong>:

<table style="border-collapse:collapse;width:100%;text-align:center;font-size:15px;margin:6px 0">
<tr>
  <td style="padding:6px;border:1px solid #2a2f4a;color:#ff6b8a;font-weight:800">Wohin? — КУДА?<br>(движение, перемещение)</td>
  <td style="padding:6px;border:1px solid #2a2f4a;color:#4a9eff;font-weight:800">Wo? — ГДЕ? / НА ЧЁМ?<br>(предмет на месте, покой)</td>
</tr>
<tr>
  <td style="padding:6px;border:1px solid #2a2f4a;color:#ff6b8a;font-weight:800">→ AKKUSATIV</td>
  <td style="padding:6px;border:1px solid #2a2f4a;color:#4a9eff;font-weight:800">→ DATIV</td>
</tr>
</table>

<strong>🔑 Простой тест — какой вопрос подходит?</strong>
• Можешь спросить <b>«КУДА?»</b> (есть движение из А в Б) → <span style="color:#ff6b8a">Akkusativ</span>.
• Можешь спросить <b>«ГДЕ? / НА ЧЁМ?»</b> (ничего не двигается, вещь просто находится) → <span class="art-der">Dativ</span>.

<strong>━━━ Пары глаголов (это главное!) ━━━</strong>
<table style="border-collapse:collapse;width:100%;text-align:left;font-size:15px;margin:6px 0">
<tr>
  <td style="padding:6px;border:1px solid #2a2f4a;color:#ff6b8a;font-weight:800">КУДА? движение → Akkusativ</td>
  <td style="padding:6px;border:1px solid #2a2f4a;color:#4a9eff;font-weight:800">ГДЕ? покой → Dativ</td>
</tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a"><b>stellen</b> — ставить (поставил куда?)</td><td style="padding:6px;border:1px solid #2a2f4a"><b>stehen</b> — стоять (стоит где?)</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a"><b>legen</b> — класть (положил куда?)</td><td style="padding:6px;border:1px solid #2a2f4a"><b>liegen</b> — лежать (лежит где?)</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a"><b>setzen</b> — сажать (посадил куда?)</td><td style="padding:6px;border:1px solid #2a2f4a"><b>sitzen</b> — сидеть (сидит где?)</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a"><b>hängen</b> — вешать (повесил куда?)</td><td style="padding:6px;border:1px solid #2a2f4a"><b>hängen</b> — висеть (висит где?)</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a"><b>gehen / fahren</b> — идти / ехать (поехал куда?)</td><td style="padding:6px;border:1px solid #2a2f4a"><b>sein / bleiben</b> — быть / оставаться (где?)</td></tr>
</table>

<strong>━━━ Сравни на одном предмете 👇 ━━━</strong>
🔴 <b>Куда поставил?</b> <em>Ich stelle die Flasche <b>auf den</b> Tisch.</em> — движение → Akkusativ (der→<b>den</b>).
🔵 <b>На чём стоит?</b> <em>Die Flasche steht <b>auf dem</b> Tisch.</em> — покой → Dativ (der→<b>dem</b>).

🔴 <b>Куда поехал?</b> <em>Ich fahre <b>in die</b> Stadt.</em> — движение → Akkusativ.
🔵 <b>Где ты?</b> <em>Ich bin <b>in der</b> Stadt.</em> — на месте → Dativ.

🔴 <b>Куда повесил?</b> <em>Ich hänge das Bild <b>an die</b> Wand.</em> — Akkusativ.
🔵 <b>Где висит?</b> <em>Das Bild hängt <b>an der</b> Wand.</em> — Dativ.

<strong>Сокращения:</strong> Akkusativ: in+das=<b>ins</b>, an+das=<b>ans</b> · Dativ: in+dem=<b>im</b>, an+dem=<b>am</b>.`,
    examples: [
      { de: "Ich stelle das Glas auf den Tisch.",  ru: "Куда? движение → Akkusativ (den)." },
      { de: "Das Glas steht auf dem Tisch.",       ru: "Где/на чём? покой → Dativ (dem)." },
      { de: "Ich gehe in die Schule.",             ru: "Куда? → Akkusativ (die)." },
      { de: "Ich bin in der Schule.",              ru: "Где? → Dativ (der)." },
      { de: "Ich lege das Buch auf den Tisch.",    ru: "legen (куда?) → Akkusativ." },
      { de: "Das Buch liegt auf dem Tisch.",       ru: "liegen (где?) → Dativ." },
    ],
    tip_de: "Wohin? (Bewegung) → Akkusativ (stellen/legen/gehen). Wo? (Position) → Dativ (stehen/liegen/sein).",
    tip_ru: "Куда? (движение: поставил, поехал, повесил) → Akkusativ. Где?/на чём? (стоит, лежит, висит, находится) → Dativ. Глаголы-пары: stellen↔stehen, legen↔liegen, setzen↔sitzen.",
  },

  // ════════════════════════════════════════
  //  A1 — AKKUSATIV
  // ════════════════════════════════════════
  {
    id: "a1_gr_019", level: "A1",
    title_de: "Der Akkusativ – Veränderungen",
    title_ru: "Винительный падеж (Akkusativ)",
    explanation_de: "Der Akkusativ zeigt das direkte Objekt. Nur der männliche Artikel ändert sich: der → den.",
    explanation_ru: `Аккузатив — это падеж прямого дополнения (кого? что?). В немецком меняется только <strong>мужской</strong> артикль!

Nominativ → Akkusativ:
• <strong>der</strong> (м.р.) → <strong>den</strong>
• <strong>die</strong> (ж.р.) → <strong>die</strong> (без изменений!)
• <strong>das</strong> (ср.р.) → <strong>das</strong> (без изменений!)
• Plural <strong>die</strong> → <strong>die</strong> (без изменений!)

Неопределённый артикль:
• ein → <strong>einen</strong> (м.р.) | eine → <strong>eine</strong> | ein → <strong>ein</strong>
• kein → <strong>keinen</strong> | keine → <strong>keine</strong> | kein → <strong>kein</strong>`,
    examples: [
      { de: "Ich sehe den Mann. (der → den)",    ru: "Я вижу мужчину. (мужской → изменяется)"  },
      { de: "Ich sehe die Frau. (die → die)",    ru: "Я вижу женщину. (женский → не меняется)" },
      { de: "Ich trinke einen Kaffee.",           ru: "Я пью кофе. (einen = AKK мужской)"       },
      { de: "Ich habe keinen Hunger.",            ru: "Я не голоден. (keinen = AKK мужской)"    },
    ],
    tip_de: "Nur der → den! Die und das bleiben gleich. Das ist die gute Nachricht!",
    tip_ru: "Только der → den! Женский и средний не меняются. Это хорошая новость!",
  },

  // ════════════════════════════════════════
  //  A1 — VERBEN MIT A→Ä
  // ════════════════════════════════════════
  {
    id: "a1_gr_020", level: "A1",
    title_de: "Starke Verben mit a → ä",
    title_ru: "Глаголы с изменением корня a → ä",
    explanation_de: "Einige starke Verben ändern den Vokal a → ä bei du und er/sie/es.",
    explanation_ru: `Некоторые глаголы меняют гласную <strong>a → ä</strong> в формах <em>du</em> и <em>er/sie/es</em>:

• <strong>fahren</strong> (ехать): ich fahre / du <strong>fäh</strong>rst / er <strong>fäh</strong>rt
• <strong>schlafen</strong> (спать): ich schlafe / du <strong>schläf</strong>st / er <strong>schläf</strong>t
• <strong>waschen</strong> (стирать/мыть): ich wasche / du <strong>wäsch</strong>st / er <strong>wäsch</strong>t
• <strong>gefallen</strong> (нравиться): ich gefalle / du <strong>gefäll</strong>st / er <strong>gefäll</strong>t
• <strong>laufen</strong> (бегать): ich laufe / du <strong>läuf</strong>st / er <strong>läuf</strong>t
• <strong>tragen</strong> (носить): ich trage / du <strong>träg</strong>st / er <strong>träg</strong>t

⚠️ Только du и er/sie/es! Ich, wir, ihr, sie — без изменений.`,
    examples: [
      { de: "Ich fahre, du fährst, er fährt.",         ru: "Я еду, ты едешь, он едет."           },
      { de: "Ich schlafe, du schläfst, er schläft.",   ru: "Я сплю, ты спишь, он спит."          },
      { de: "Das Kleid gefällt mir sehr gut.",         ru: "Мне очень нравится это платье."       },
      { de: "Sie wäscht die Wäsche jeden Montag.",     ru: "Она стирает бельё каждый понедельник."},
    ],
    tip_de: "a → ä nur bei du und er/sie/es. Ich bleibt immer normal!",
    tip_ru: "a → ä только у du и er/sie/es. Форма ich всегда остаётся без изменений!",
  },

  // ════════════════════════════════════════
  //  A1 — WEGBESCHREIBUNG
  // ════════════════════════════════════════
  {
    id: "a1_gr_021", level: "A1",
    title_de: "Wegbeschreibung – nach dem Weg fragen",
    title_ru: "Как объяснить дорогу",
    explanation_de: "Mit diesen Phrasen kannst du den Weg erklären und nach dem Weg fragen.",
    explanation_ru: `Основные фразы для объяснения пути:

<strong>Направления:</strong>
• nach rechts abbiegen — повернуть направо
• nach links abbiegen — повернуть налево
• geradeaus gehen — идти прямо
• die erste/zweite Straße links/rechts — первая/вторая улица налево/направо

<strong>Предлоги движения (+ Akkusativ):</strong>
• durch den Park gehen — идти через парк
• über die Brücke gehen — перейти мост
• an der Kirche vorbeigehen — пройти мимо церкви
• die Straße entlang gehen — идти вдоль улицы

<strong>Ориентиры:</strong>
• am Bahnhof — у вокзала
• an der Ampel — у светофора`,
    examples: [
      { de: "Gehen Sie geradeaus!",                        ru: "Идите прямо!"                          },
      { de: "Biegen Sie links ab! / Bieg links ab!",       ru: "Поверните налево! / Повернись налево!" },
      { de: "Nehmen Sie die erste Straße rechts.",         ru: "Возьмите первую улицу направо."         },
      { de: "Gehen Sie durch den Park.",                   ru: "Идите через парк."                     },
      { de: "Gehen Sie die Straße entlang.",               ru: "Идите вдоль улицы."                    },
      { de: "Gehen Sie über die Kreuzung.",                ru: "Пройдите через перекрёсток."            },
    ],
    tip_de: "durch/über/entlang stehen mit Akkusativ. an/bei stehen mit Dativ (vorbei).",
    tip_ru: "durch/über/entlang — с Akkusativ. an/bei (vorbei) — с Dativ.",
  },

  // ════════════════════════════════════════
  //  A1 — GEFÜHLE AUSDRÜCKEN
  // ════════════════════════════════════════
  {
    id: "a1_gr_022", level: "A1",
    title_de: "Gefühle ausdrücken – Wie geht es dir?",
    title_ru: "Выражение эмоций – Как дела?",
    explanation_de: "So fragst du nach dem Befinden und beschreibst Gefühle.",
    explanation_ru: `<strong>Как спросить о самочувствии:</strong>
• Wie geht es dir? — Как ты? (неформально, «ты»)
• Wie geht es Ihnen? — Как Вы? (формально, «Вы»)
• Wie geht's? — Как дела? (разговорно)
• Und dir? / Und Ihnen? — А у тебя? / А у Вас?

<strong>Ответы:</strong>
• Sehr gut! — Очень хорошо!
• Gut, danke! — Хорошо, спасибо!
• Es geht. — Неплохо / Так себе.
• Nicht so gut. — Не очень.
• Schlecht. — Плохо.

<strong>Эмоции с «Ich bin»:</strong>
Ich bin + прилагательное → Ich bin glücklich / müde / krank.`,
    examples: [
      { de: "Wie geht es dir? – Gut, danke!",              ru: "Как ты? — Хорошо, спасибо!"         },
      { de: "Wie geht es Ihnen? – Nicht so gut.",          ru: "Как Вы? — Не очень."                },
      { de: "Ich bin müde und hungrig.",                   ru: "Я устал и голоден."                 },
      { de: "Er ist sehr glücklich heute.",                ru: "Он очень счастлив сегодня."         },
    ],
    tip_de: "Ich bin + Adjektiv für Gefühle. Ich habe Hunger / Durst / Angst — Ausnahmen!",
    tip_ru: "Ich bin + прилагательное для чувств. Но: Ich habe Hunger / Durst / Angst — исключения!",
  },

  // ════════════════════════════════════════
  //  A1 — BESONDERE VERBFORMEN (-t/-d Stämme, -eln, heißen)
  // ════════════════════════════════════════
  {
    id: "a1_gr_023", level: "A1",
    title_de: "Besondere Verbformen – Stämme auf -t, -d, -eln",
    title_ru: "Особые формы глаголов – основы на -t, -d, -eln",
    explanation_de: "Verben mit Stämmen auf -t oder -d bekommen ein Extra-e. Verben auf -eln verlieren das -e bei ich.",
    explanation_ru: `<strong>Глаголы с основой на -t или -d</strong> добавляют дополнительное -e- для произносимости:

• <strong>arbeiten</strong> (работать): du arbeit<strong>e</strong>st / er arbeit<strong>e</strong>t
• <strong>finden</strong> (находить): du find<strong>e</strong>st / er find<strong>e</strong>t
• <strong>atmen</strong> (дышать): du atm<strong>e</strong>st / er atm<strong>e</strong>t

<strong>Глаголы на -eln</strong> — ich теряет -e:
• <strong>klingeln</strong> (звонить): ich kling<strong>le</strong> / du klingelst / er klingelt
• <strong>sammeln</strong> (собирать): ich samm<strong>le</strong> / du sammelst / er sammelt

<strong>Глаголы с -β / -ß / -z</strong> — du-форма не добавляет второй -s:
• <strong>heißen</strong>: du heiß<strong>t</strong> (не heißst!)
• <strong>benutzen</strong>: du benutz<strong>t</strong>
• <strong>tanzen</strong>: du tanz<strong>t</strong>`,
    examples: [
      { de: "Ich arbeite, du arbeitest, er arbeitet.",   ru: "Я работаю, ты работаешь, он работает."   },
      { de: "Ich finde, du findest, er findet.",         ru: "Я нахожу, ты находишь, он находит."      },
      { de: "Ich klingle, du klingelst, er klingelt.",   ru: "Я звоню, ты звонишь, он звонит."         },
      { de: "Ich heiße Anna. Wie heißt du?",            ru: "Меня зовут Анна. Как тебя зовут?"        },
    ],
    tip_de: "Nach -t/-d: immer extra -e- einfügen! Bei -eln: ich verliert das -e (ich sammle, nicht sammele).",
    tip_ru: "После -t/-d всегда вставляй дополнительное -e-! У -eln: ich теряет -e (ich sammle, не sammele).",
  },

  // ════════════════════════════════════════
  //  A1 — DATIV ПАДЕЖ
  // ════════════════════════════════════════
  {
    id: "a1_gr_024", level: "A1",
    title_de: "Der Dativ – wem? mit wem?",
    title_ru: "Дательный падеж (Dativ)",
    explanation_de: "Der Dativ bezeichnet das indirekte Objekt. Alle Artikel ändern sich!",
    explanation_ru: `Dativ — это падеж косвенного дополнения (кому? с кем? чем?). В отличие от Akkusativ, в Dativ меняются ВСЕ артикли:

Определённый артикль (Dativ):
• der (м.р.) → <strong>dem</strong>
• die (ж.р.) → <strong>der</strong>
• das (ср.р.) → <strong>dem</strong>
• die (мн.ч.) → <strong>den</strong> (+n к существительному!)

Сокращения:
• in + dem = <strong>im</strong>
• an + dem = <strong>am</strong>
• von + dem = <strong>vom</strong>
• zu + dem = <strong>zum</strong> | zu + der = <strong>zur</strong>

Предлоги всегда с Dativ: mit, von, zu, aus, bei, seit, nach, gegenüber`,
    examples: [
      { de: "Ich fahre mit dem Bus. (der Bus → dem Bus)",    ru: "Я еду на автобусе. (der→dem)"      },
      { de: "Ich gehe zur Schule. (zu+der)",                 ru: "Я иду в школу. (zu+der=zur)"       },
      { de: "Er kommt aus der Türkei. (die Türkei → der)",   ru: "Он из Турции. (die→der в Dativ)"   },
      { de: "Ich helfe dem Mann. (der Mann → dem Mann)",     ru: "Я помогаю мужчине."                },
    ],
    tip_de: "Merke: mit, von, zu, aus, bei, seit, nach → immer Dativ!",
    tip_ru: "Запомни: mit, von, zu, aus, bei, seit, nach → всегда Dativ!",
  },

  // ════════════════════════════════════════
  //  A1 — DIE UHRZEIT (Время)
  // ════════════════════════════════════════
  {
    id: "a1_gr_025", level: "A1",
    title_de: "Die Uhrzeit – Wie viel Uhr ist es?",
    title_ru: "Время – Который час?",
    explanation_de: "So fragst du nach der Uhrzeit und sagst sie auf zwei Arten.",
    explanation_ru: `<strong>Как спросить:</strong>
• Wie viel Uhr ist es? — Который час?
• Wie spät ist es? — Сколько времени?

<strong>Официальный способ</strong> (24 часа):
• 8:00 = acht Uhr
• 8:20 = acht Uhr zwanzig
• 15:49 = fünfzehn Uhr neunundvierzig

<strong>Разговорный способ</strong> (12 часов):
• halb... = «половина следующего» → halb neun = 8:30!
• Viertel nach... = «четверть прошла» → Viertel nach acht = 8:15
• Viertel vor... = «без четверти» → Viertel vor neun = 8:45
• zehn nach acht = 8:10
• zehn vor neun = 8:50

⚠️ <strong>halb neun = 8:30</strong>, НЕ 9:30! Halb bedeutet: halb[er Weg] zu neun.`,
    examples: [
      { de: "Wie viel Uhr ist es? – Es ist sieben Uhr.",         ru: "Который час? — Семь часов."             },
      { de: "Es ist halb neun. (= 8:30)",                        ru: "Половина девятого (= 8:30)."            },
      { de: "Es ist Viertel nach acht. (= 8:15)",                ru: "Четверть девятого (= 8:15)."            },
      { de: "Es ist Viertel vor zehn. (= 9:45)",                 ru: "Без четверти десять (= 9:45)."          },
      { de: "Der Zug fährt um 14:07 Uhr ab.",                    ru: "Поезд отправляется в 14:07."            },
    ],
    tip_de: "halb neun = 8:30, NICHT 9:30! Der Zeiger ist halb auf dem Weg zur 9.",
    tip_ru: "halb neun = 8:30, НЕ 9:30! Стрелка находится на полпути к девятке.",
  },

  // ════════════════════════════════════════
  //  A1 — LÄNDER MIT/OHNE ARTIKEL
  // ════════════════════════════════════════
  {
    id: "a1_gr_026", level: "A1",
    title_de: "Länder – mit oder ohne Artikel?",
    title_ru: "Страны – с артиклем или без?",
    explanation_de: "Die meisten Länder haben keinen Artikel. Einige wenige Länder haben einen festen Artikel.",
    explanation_ru: `<strong>Большинство стран</strong> — без артикля:
Deutschland, Russland, Italien, Spanien, Frankreich, Polen, Afghanistan, Uganda, Japan...

<em>Ich komme aus Deutschland. / Ich wohne in Deutschland.</em>

<strong>Некоторые страны</strong> — с артиклем (запомни!):
• <strong>die</strong> Türkei, die Ukraine, die Schweiz, die Slowakei, die Niederlande, die USA
• <strong>der</strong> Iran, der Sudan, der Irak

⚠️ С артиклем меняется в Dativ:
• aus der Türkei / in der Schweiz
• aus dem Iran / in den USA

Структура: Ich komme aus + [Dativ]
• Ich komme aus <u>Deutschland</u>. (без артикля)
• Ich komme aus <u>der Türkei</u>. (die → der в Dativ)
• Ich komme aus <u>dem Iran</u>. (der → dem в Dativ)`,
    examples: [
      { de: "Ich komme aus Deutschland.",        ru: "Я из Германии. (без артикля)"       },
      { de: "Er kommt aus der Türkei.",          ru: "Он из Турции. (die → der Dativ)"    },
      { de: "Sie wohnt in der Ukraine.",         ru: "Она живёт в Украине."               },
      { de: "Wir kommen aus den USA.",           ru: "Мы из США. (die → den Dativ)"       },
    ],
    tip_de: "Merke die Ausnahmen: die Türkei, die Schweiz, die Ukraine, der Iran, die USA.",
    tip_ru: "Запомни исключения: die Türkei, die Schweiz, die Ukraine, der Iran, die USA.",
  },

  // ════════════════════════════════════════
  //  A1 — SEIN VS HABEN BEI GEFÜHLEN
  // ════════════════════════════════════════
  {
    id: "a1_gr_027", level: "A1",
    title_de: "sein vs. haben bei Gefühlen",
    title_ru: "sein или haben при описании чувств?",
    explanation_de: "Manche Gefühle und Zustände werden mit 'sein', andere mit 'haben' ausgedrückt.",
    explanation_ru: `В немецком одни чувства выражаются через <strong>sein</strong> (быть), другие через <strong>haben</strong> (иметь):

<strong>Ich bin + Adjektiv:</strong>
• Ich bin müde (усталый) / traurig (грустный)
• Ich bin krank (больной) / wütend (злой)
• Ich bin glücklich (счастливый) / verliebt (влюблённый)
• Ich bin groß / klein / jung / alt / schön / stark

<strong>Ich habe + Nomen:</strong>
• Ich habe Hunger (голод) — я голоден
• Ich habe Durst (жажда) — я хочу пить
• Ich habe Angst (страх) — мне страшно
• Ich habe Schmerzen (боль) — у меня боль

⚠️ <strong>«Hunger/Durst/Angst haben»</strong> — это существительные, поэтому haben!`,
    examples: [
      { de: "Ich bin müde und traurig.",      ru: "Я устал и грустен. (sein + adj)"         },
      { de: "Ich habe Hunger und Durst.",     ru: "Я голоден и хочу пить. (haben + Nomen)"  },
      { de: "Er ist glücklich.",              ru: "Он счастлив. (sein)"                      },
      { de: "Sie hat Angst.",                 ru: "Ей страшно. (haben)"                      },
    ],
    tip_de: "Hunger/Durst/Angst/Schmerzen → haben! Adjektive → sein!",
    tip_ru: "Hunger/Durst/Angst/Schmerzen → haben! Прилагательные → sein!",
  },

  // ════════════════════════════════════════
  //  A1 — PLURAL DER NOMEN
  // ════════════════════════════════════════
  {
    id: "a1_gr_028", level: "A1",
    title_de: "Plural der Nomen – Mehrzahl bilden",
    title_ru: "Множественное число существительных",
    explanation_de: "Im Deutschen gibt es verschiedene Pluralendungen. Der Artikel ist immer 'die' im Plural.",
    explanation_ru: `Во множественном числе артикль всегда <strong>die</strong> — независимо от рода слова!

Основные типы множественного числа:
• <strong>-e</strong>: der Bahnhof → die Bahnhöf<strong>e</strong> | der Park → die Park<strong>s</strong>
• <strong>-en</strong>: die Schule → die Schul<strong>en</strong> | die Kirche → die Kirch<strong>en</strong>
• <strong>-er</strong>: das Krankenhaus → die Krankenhäus<strong>er</strong>
• <strong>-s</strong>: das Hotel → die Hotel<strong>s</strong> | das Restaurant → die Restaurant<strong>s</strong>
• <strong>без изменений</strong>: der Supermarkt → die Supermärkte (Umlaut!)
• <strong>только мн. ч.</strong>: die Eltern, die Geschwister, die Leute (не имеют ед. ч.)

⚠️ Умлаут (ä/ö/ü) часто появляется во мн. ч.!
• der Markt → die Märkt<strong>e</strong>
• die Apotheke → die Apothek<strong>en</strong>`,
    examples: [
      { de: "der Supermarkt → die Supermärkte",   ru: "супермаркет → супермаркеты"        },
      { de: "die Schule → die Schulen",            ru: "школа → школы"                    },
      { de: "das Hotel → die Hotels",              ru: "отель → отели"                    },
      { de: "das Krankenhaus → die Krankenhäuser", ru: "больница → больницы"              },
      { de: "die Post → (nur Singular)",           ru: "почта → только единственное число" },
    ],
    tip_de: "Im Plural ist der Artikel immer DIE! Plural lernst du am besten zusammen mit dem Wort.",
    tip_ru: "Во множественном числе артикль всегда DIE! Лучше учи множественное число вместе со словом.",
  },

  // ════════════════════════════════════════
  //  A1 — POSSESSIVPRONOMEN (полная таблица)
  // ════════════════════════════════════════
  {
    id: "a1_gr_029", level: "A1",
    title_de: "Possessivpronomen – mein, dein, sein, ihr...",
    title_ru: "Притяжательные местоимения",
    explanation_de: "Possessivpronomen zeigen, wem etwas gehört. Sie richten sich nach dem Artikel des Substantivs.",
    explanation_ru: `Притяжательные местоимения показывают принадлежность и согласуются с родом существительного:

<table style="border-collapse:collapse">
<tr><td><strong>ich →</strong></td><td>mein/meine</td><td>мой/моя/моё</td></tr>
<tr><td><strong>du →</strong></td><td>dein/deine</td><td>твой/твоя/твоё</td></tr>
<tr><td><strong>er →</strong></td><td>sein/seine</td><td>его</td></tr>
<tr><td><strong>sie →</strong></td><td>ihr/ihre</td><td>её</td></tr>
<tr><td><strong>wir →</strong></td><td>unser/unsere</td><td>наш/наша</td></tr>
<tr><td><strong>ihr →</strong></td><td>euer/eure</td><td>ваш/ваша</td></tr>
<tr><td><strong>sie/Sie →</strong></td><td>ihr/ihre / Ihr/Ihre</td><td>их/Ваш</td></tr>
</table>

Окончания:
• der-слова → <strong>mein</strong> Vater (без окончания)
• die-слова → <strong>meine</strong> Mutter (-e)
• das-слова → <strong>mein</strong> Kind (без окончания)`,
    examples: [
      { de: "Das ist mein Vater. / meine Mutter. / mein Kind.", ru: "Это мой отец / моя мать / моё дитя." },
      { de: "Wie heißt dein Bruder?",                           ru: "Как зовут твоего брата?"              },
      { de: "Er hat seine Tasche vergessen.",                   ru: "Он забыл свою сумку."                 },
      { de: "Das ist ihr Mann. (ihre Frau)",                    ru: "Это её муж. (её жена)"                },
    ],
    tip_de: "mein = kein: gleiche Endungen! Lern: 'mein' für der/das, 'meine' für die.",
    tip_ru: "mein = kein: одинаковые окончания! mein для der/das, meine для die.",
  },

  // ════════════════════════════════════════
  //  A1 — KÖRPERTEILE PLURAL
  // ════════════════════════════════════════
  {
    id: "a1_gr_030", level: "A1",
    title_de: "Körperteile – Plural",
    title_ru: "Части тела — множественное число",
    explanation_de: "Körperteile haben verschiedene Pluralformen. Im Plural ist der Artikel immer 'die'.",
    explanation_ru: `Части тела во множественном числе — у каждого своя форма. Артикль всегда <strong>die</strong>.

<strong>Голова (Der Kopf):</strong>
• das Gesicht → die Gesicht<strong>er</strong>
• der Hals → die Häls<strong>e</strong> (Umlaut!)
• der Zahn → die Zähn<strong>e</strong> (Umlaut!)
• der Mund → die Münder (Umlaut!)
• die Nase → die Nas<strong>en</strong>
• das Ohr → die Ohr<strong>en</strong>
• das Auge → die Aug<strong>en</strong>
• die Augenbraue → die Augenbrau<strong>en</strong>
• das Haar → die Haar<strong>e</strong>
• das Kinn → die Kinn<strong>e</strong>
• die Wange → die Wang<strong>en</strong>
• die Stirn → (nur Singular)

<strong>Тело (Der Körper):</strong>
• der Arm → die Arm<strong>e</strong>
• die Hand → die Händ<strong>e</strong> (Umlaut!)
• der Finger → die Finger (без изменений!)
• die Brust → die Brüst<strong>e</strong> (Umlaut!)
• der Rücken → die Rücken (без изменений!)
• die Schulter → die Schulter<strong>n</strong>
• der Bauch → die Bäuch<strong>e</strong> (Umlaut!)
• das Knie → die Knie (без изменений!)
• das Bein → die Bein<strong>e</strong>
• der Fuß → die Füß<strong>e</strong> (Umlaut!)
• der Zeh → die Zeh<strong>en</strong>
• der Ellbogen → die Ellbogen (без изменений!)`,
    examples: [
      { de: "Ich habe zwei Augen, zwei Ohren und eine Nase.",   ru: "У меня два глаза, два уха и один нос."       },
      { de: "Der Zahn → die Zähne (Umlaut + -e)",              ru: "Зуб → зубы (умлаут + -e)"                   },
      { de: "der Finger → die Finger (kein Plural-s!)",        ru: "Палец → пальцы (без окончания!)"            },
      { de: "die Hand → die Hände (Umlaut!)",                  ru: "Рука → руки (умлаут ä!)"                    },
      { de: "Mein Kopf tut weh! / Meine Ohren tun weh!",       ru: "У меня болит голова! / У меня болят уши!"   },
    ],
    tip_de: "Viele Körperteile bilden den Plural mit Umlaut (ä, ö, ü). Lerne Singular + Plural zusammen!",
    tip_ru: "Многие части тела во мн. числе получают умлаут (ä, ö, ü). Учи ед. и мн. число вместе!",
  },

  // ════════════════════════════════════════
  //  A1 — sein / seine / ihr / ihre
  // ════════════════════════════════════════
  {
    id: "a1_gr_031", level: "A1",
    title_de: "sein / seine / ihr / ihre",
    title_ru: "sein / seine / ihr / ihre — его и её",
    explanation_de: "sein = von ihm (er). ihr = von ihr (sie). Die Endung -e richtet sich nach dem Wort.",
    explanation_ru: `Это притяжательные местоимения <strong>3-го лица</strong>: «его» и «её».

<strong>1. Чьё это? — выбираем основу:</strong>
• Он (er, Leo) → <strong>sein</strong> (его)
• Она (sie, Lea) → <strong>ihr</strong> (её)

<strong>2. Какое слово стоит после? — выбираем окончание:</strong>
• der / das слово → БЕЗ окончания → <strong>sein</strong> / <strong>ihr</strong>
• die слово или МНОЖЕСТВЕННОЕ число → окончание <strong>-e</strong> → <strong>seine</strong> / <strong>ihre</strong>

<strong>Таблица:</strong>
<table style="border-collapse:collapse">
<tr><td></td><td><strong>Он (Leo)</strong></td><td><strong>Она (Lea)</strong></td></tr>
<tr><td>der Arm</td><td>sein Arm</td><td>ihr Arm</td></tr>
<tr><td>das Bein</td><td>sein Bein</td><td>ihr Bein</td></tr>
<tr><td>die Hand</td><td>seine Hand</td><td>ihre Hand</td></tr>
<tr><td>die Arme (мн.)</td><td>seine Arme</td><td>ihre Arme</td></tr>
</table>

💡 Множественное число всегда ведёт себя как die-слово → всегда <strong>-e</strong> (seine / ihre).`,
    examples: [
      { de: "Leo: sein Arm, sein Bein (der/das → sein)",     ru: "Лео: его рука, его нога (der/das → sein)"    },
      { de: "Leo: seine Hand, seine Arme (die/мн. → seine)", ru: "Лео: его кисть, его руки (die/мн. → seine)"  },
      { de: "Lea: ihr Arm, ihr Bein (der/das → ihr)",        ru: "Леа: её рука, её нога (der/das → ihr)"        },
      { de: "Lea: ihre Hand, ihre Arme (die/мн. → ihre)",    ru: "Леа: её кисть, её руки (die/мн. → ihre)"      },
    ],
    tip_de: "er → sein/seine | sie → ihr/ihre. Plural immer mit -e!",
    tip_ru: "Он → sein/seine | Она → ihr/ihre. Множественное число — всегда с -e (seine/ihre)!",
  },

  // ════════════════════════════════════════
  //  A1 — БОЛЬ: tut weh / Ich habe ...schmerzen
  // ════════════════════════════════════════
  {
    id: "a1_gr_032", level: "A1",
    title_de: "Schmerzen ausdrücken – tut weh / Ich habe ...",
    title_ru: "Как сказать что болит",
    explanation_de: "Es gibt zwei Wege, Schmerzen auszudrücken: mit 'tut weh' oder mit 'Ich habe ...schmerzen'.",
    explanation_ru: `Есть <strong>два способа</strong> сказать что у тебя болит:

<strong>Способ 1: ... tut weh (болит)</strong>
Подходит для одной части тела. Используем притяжательное местоимение (mein/dein...):
• <strong>Mein Kopf tut weh.</strong> — У меня болит голова.
• <strong>Mein Bauch tut weh.</strong> — У меня болит живот.

Если болят НЕСКОЛЬКО частей → <strong>tun weh</strong> (мн. число):
• <strong>Meine Ohren tun weh.</strong> — У меня болят уши.
• <strong>Meine Hände tun weh.</strong> — У меня болят руки.

<strong>Способ 2: Ich habe + ...schmerzen</strong>
Слова боли уже содержат «-schmerzen» и всегда во мн. числе (die):
• <strong>Ich habe Kopfschmerzen.</strong> — У меня головная боль.
• <strong>Ich habe Bauchschmerzen.</strong> — У меня болит живот.
• <strong>Ich habe Halsschmerzen.</strong> — У меня болит горло.

💡 mein → меняется по роду: mein Kopf (der/das), meine Hand (die), meine Ohren (мн.).`,
    examples: [
      { de: "Mein Kopf tut weh.",          ru: "У меня болит голова. (одна часть → tut weh)"   },
      { de: "Meine Ohren tun weh.",        ru: "У меня болят уши. (несколько → tun weh)"        },
      { de: "Ich habe Zahnschmerzen.",     ru: "У меня болит зуб. (Ich habe + schmerzen)"       },
      { de: "Ich habe Fieber und Husten.", ru: "У меня температура и кашель."                   },
      { de: "Was tut dir weh?",            ru: "Что у тебя болит?"                              },
    ],
    tip_de: "Einer → tut weh. Mehrere → tun weh. Oder einfach: Ich habe ...schmerzen.",
    tip_ru: "Одна часть → tut weh. Несколько → tun weh. Или проще: Ich habe ...schmerzen.",
  },

  // ════════════════════════════════════════
  //  A1 — NOMINATIV / AKKUSATIV / DATIV
  // ════════════════════════════════════════
  {
    id: "a1_gr_033", level: "A1",
    title_de: "Nominativ, Akkusativ, Dativ – welcher Fall?",
    title_ru: "Падежи: Nominativ / Akkusativ / Dativ — когда какой",
    explanation_de: "Drei Fälle: Nominativ (Subjekt), Akkusativ (direktes Objekt), Dativ (indirektes Objekt).",
    explanation_ru: `Три падежа = три <strong>роли</strong> слова в предложении. Цвета родов: <span class="art-der">der</span> муж., <span class="art-die">die</span> жен., <span class="art-das">das</span> сред.

<strong>🟢 NOMINATIV — подлежащее (кто делает?)</strong>
Вопрос: <strong>Wer? Was?</strong> (Кто? Что?)
Тот, кто выполняет действие. Артикль в словарной форме.
<em><span class="art-der">Der</span> Mann trinkt Kaffee.</em> — Мужчина пьёт кофе.

<strong>🔴 AKKUSATIV — прямое дополнение (кого? что?)</strong>
Вопрос: <strong>Wen? Was?</strong>
На кого направлено действие. После глаголов: haben, sehen, kaufen, brauchen, essen, trinken, nehmen, suchen, lieben.
<em>Ich sehe <span class="art-der">den</span> Mann.</em> — Я вижу мужчину. (der → <span class="art-der">den</span>!)

<strong>🔵 DATIV — косвенное дополнение (кому?)</strong>
Вопрос: <strong>Wem?</strong>
Кому адресовано действие. После: helfen, danken, geben, gehören, gefallen + предлоги mit, zu, aus, bei, von, nach, seit.
<em>Ich helfe <span class="art-der">dem</span> Mann.</em> · <em>Ich fahre mit <span class="art-der">dem</span> Bus.</em>

<strong>📋 ТАБЛИЦА (учи её!) — роды по цветам:</strong>
<table style="border-collapse:collapse;width:100%;text-align:center;font-size:15px;margin:6px 0">
<tr>
  <td style="padding:5px;border:1px solid #2a2f4a"></td>
  <td style="padding:5px;border:1px solid #2a2f4a;color:#4a9eff;font-weight:800">der<br>муж.</td>
  <td style="padding:5px;border:1px solid #2a2f4a;color:#ff6b8a;font-weight:800">die<br>жен.</td>
  <td style="padding:5px;border:1px solid #2a2f4a;color:#4ecb71;font-weight:800">das<br>сред.</td>
  <td style="padding:5px;border:1px solid #2a2f4a;font-weight:800">мн.ч.</td>
</tr>
<tr>
  <td style="padding:5px;border:1px solid #2a2f4a;font-weight:700">Nom.<br><small>кто?</small></td>
  <td style="padding:5px;border:1px solid #2a2f4a;color:#4a9eff">der</td>
  <td style="padding:5px;border:1px solid #2a2f4a;color:#ff6b8a">die</td>
  <td style="padding:5px;border:1px solid #2a2f4a;color:#4ecb71">das</td>
  <td style="padding:5px;border:1px solid #2a2f4a">die</td>
</tr>
<tr>
  <td style="padding:5px;border:1px solid #2a2f4a;font-weight:700">Akk.<br><small>кого?</small></td>
  <td style="padding:5px;border:1px solid #2a2f4a;color:#4a9eff;font-weight:800;background:rgba(74,158,255,.18)">den</td>
  <td style="padding:5px;border:1px solid #2a2f4a;color:#ff6b8a">die</td>
  <td style="padding:5px;border:1px solid #2a2f4a;color:#4ecb71">das</td>
  <td style="padding:5px;border:1px solid #2a2f4a">die</td>
</tr>
<tr>
  <td style="padding:5px;border:1px solid #2a2f4a;font-weight:700">Dat.<br><small>кому?</small></td>
  <td style="padding:5px;border:1px solid #2a2f4a;color:#4a9eff;font-weight:800">dem</td>
  <td style="padding:5px;border:1px solid #2a2f4a;color:#ff6b8a;font-weight:800">der</td>
  <td style="padding:5px;border:1px solid #2a2f4a;color:#4ecb71;font-weight:800">dem</td>
  <td style="padding:5px;border:1px solid #2a2f4a;font-weight:800">den&nbsp;+n</td>
</tr>
</table>

<strong>💡 Запомни 3 вещи:</strong>
• Сильнее всего меняется <span class="art-der">der</span>: <span class="art-der">der → den → dem</span>.
• <span class="art-die">die</span> и <span class="art-das">das</span> в Akkusativ <u>НЕ меняются</u>.
• В Dativ муж. и сред. одинаковы → <span class="art-der">dem</span> / <span class="art-das">dem</span>; жен. → <span class="art-die">der</span>.`,
    examples: [
      { de: "Der Hund sieht die Katze.",                 ru: "Собака (Nom.) видит кошку (Akk.)." },
      { de: "Ich gebe dem Kind einen Ball.",             ru: "Я даю ребёнку (Dat.) мяч (Akk.)." },
      { de: "Der Mann → den Mann → dem Mann.",           ru: "der → den (Akk) → dem (Dat)." },
      { de: "Ich fahre mit dem Auto.",                   ru: "Я еду на машине. (mit → Dativ)" },
    ],
    tip_de: "Wer? → Nominativ. Wen? → Akkusativ. Wem? → Dativ. Nur der ändert sich stark!",
    tip_ru: "Кто? → Nominativ. Кого? → Akkusativ. Кому? → Dativ. Сильнее всего меняется der (der→den→dem)!",
  },

  // ════════════════════════════════════════
  //  A1 — ПАДЕЖИ: ШПАРГАЛКА ПО СЛОВАМ-МАРКЕРАМ
  // ════════════════════════════════════════
  {
    id: "a1_gr_034", level: "A1",
    title_de: "Fälle erkennen – Signalwörter (Präpositionen & Verben)",
    title_ru: "Как определить падеж по словам-маркерам (предлоги и глаголы)",
    explanation_de: "Bestimmte Präpositionen und Verben zeigen dir sofort den Fall.",
    explanation_ru: `Самый простой способ — <strong>смотреть на слово-маркер</strong> (предлог или глагол). Оно подсказывает падеж. Разбираем по шагам.

<strong>━━━ ШАГ 1. Есть предлог? Смотри какой ━━━</strong>

<strong>🔵 Эти предлоги → ВСЕГДА Dativ</strong> (заучи их как стих!):
<strong>aus, bei, mit, nach, seit, von, zu</strong> (+ gegenüber)
• <em>Ich fahre <strong>mit</strong> dem Bus.</em> — mit → Dativ → der Bus стал <strong>dem</strong> Bus.
• <em>Ich komme <strong>aus</strong> der Türkei.</em>
• <em>Ich gehe <strong>zu</strong> dem (=zum) Arzt.</em>
• <em>Nach <strong>dem</strong> Essen.</em>
👉 Увидел mit / aus / bei / von / zu / nach / seit — ставь Dativ, не думай.

<strong>🔴 Эти предлоги → ВСЕГДА Akkusativ:</strong>
<strong>durch, für, gegen, ohne, um</strong> (+ bis)
• <em>Ich kaufe ein Geschenk <strong>für</strong> den Mann.</em> — für → Akk → <strong>den</strong> Mann.
• <em>Ich gehe <strong>durch</strong> den Park.</em>
• <em>Ich habe nichts <strong>gegen</strong> dich.</em>
👉 Увидел für / durch / gegen / ohne / um — ставь Akkusativ.

<strong>🟡 «Хитрые» предлоги (an, auf, in, über, unter, vor, hinter, neben, zwischen):</strong>
Зависит от вопроса:
• <strong>Wo?</strong> (Где? — предмет на месте) → <strong>Dativ</strong>: <em>Das Buch ist <strong>auf dem</strong> Tisch.</em>
• <strong>Wohin?</strong> (Куда? — движение) → <strong>Akkusativ</strong>: <em>Ich lege das Buch <strong>auf den</strong> Tisch.</em>

<strong>━━━ ШАГ 2. Предлога нет? Смотри на глагол ━━━</strong>

<strong>🔵 Эти глаголы требуют Dativ</strong> (кому?):
<strong>helfen, danken, gefallen, gehören, antworten, glauben, passen</strong>
• <em>Ich helfe <strong>dem</strong> Mann.</em> (помогаю кому?)
• <em>Das Auto gehört <strong>dem</strong> Vater.</em>

<strong>🔴 Большинство остальных глаголов → Akkusativ</strong> (кого/что?):
<strong>haben, sehen, kaufen, brauchen, essen, trinken, nehmen, suchen, lieben, fragen</strong>
• <em>Ich habe <strong>einen</strong> Hund.</em>
• <em>Ich sehe <strong>den</strong> Mann.</em>

<strong>📋 Таблица (главное — мужской род der!):</strong>
<table style="border-collapse:collapse">
<tr><td></td><td><b>der</b> (м)</td><td><b>die</b> (ж)</td><td><b>das</b> (ср)</td><td><b>мн.</b></td></tr>
<tr><td><b>Nom.</b> (кто?)</td><td>der / ein</td><td>die / eine</td><td>das / ein</td><td>die</td></tr>
<tr><td><b>Akk.</b> (кого?)</td><td style="color:#ff6b8a"><b>den / einen</b></td><td>die / eine</td><td>das / ein</td><td>die</td></tr>
<tr><td><b>Dat.</b> (кому?)</td><td><b>dem / einem</b></td><td><b>der / einer</b></td><td><b>dem / einem</b></td><td><b>den</b>+n</td></tr>
</table>

<strong>🧠 Запомни короткое правило:</strong>
1. Есть mit/aus/bei/von/zu/nach/seit? → <strong>Dativ</strong>
2. Есть für/durch/gegen/ohne/um? → <strong>Akkusativ</strong>
3. Есть helfen/danken/gehören? → <strong>Dativ</strong>
4. Ничего такого, просто «кого/что»? → <strong>Akkusativ</strong>
5. Кто делает действие? → <strong>Nominativ</strong> (он не меняется).`,
    examples: [
      { de: "Ich fahre mit dem Bus.",            ru: "mit → Dativ: der Bus → dem Bus." },
      { de: "Ein Geschenk für den Mann.",        ru: "für → Akkusativ: der Mann → den Mann." },
      { de: "Ich helfe dem Kind.",               ru: "helfen → Dativ: das Kind → dem Kind." },
      { de: "Ich kaufe den Apfel.",              ru: "kaufen (нет предлога) → Akkusativ: der → den." },
      { de: "Ich komme aus der Schweiz.",        ru: "aus → Dativ: die Schweiz → der Schweiz." },
    ],
    tip_de: "DATIV: aus,bei,mit,nach,seit,von,zu | AKKUSATIV: durch,für,gegen,ohne,um. Verben: helfen→Dativ, sonst meist Akkusativ.",
    tip_ru: "DATIV-предлоги: aus,bei,mit,nach,seit,von,zu. AKKUSATIV-предлоги: durch,für,gegen,ohne,um. helfen/danken/gehören → Dativ, остальное чаще Akkusativ.",
  },

  // ════════════════════════════════════════
  //  A1 — ПАДЕЖИ: ВОПРОСЫ + АЛГОРИТМ «КАК ПОНЯТЬ»
  // ════════════════════════════════════════
  {
    id: "a1_gr_036", level: "A1",
    title_de: "Welche Fragen? Fall Schritt für Schritt bestimmen",
    title_ru: "На какие вопросы отвечают падежи + как понять какой ставить",
    explanation_de: "Jeder Fall antwortet auf bestimmte Fragen. Stelle die Frage vom Verb aus, dann kennst du den Fall.",
    explanation_ru: `Каждый падеж — это <strong>ответ на свой вопрос</strong>. Если знаешь вопрос — знаешь падеж. Разберём по-простому. 👇

<strong>📌 ПОЛНЫЙ СПИСОК ВОПРОСОВ (все падежи)</strong>
<table style="border-collapse:collapse;width:100%;text-align:left;font-size:15px;margin:6px 0">
<tr>
  <td style="padding:6px;border:1px solid #2a2f4a;font-weight:800">Падеж</td>
  <td style="padding:6px;border:1px solid #2a2f4a;font-weight:800">Вопрос о человеке</td>
  <td style="padding:6px;border:1px solid #2a2f4a;font-weight:800">Вопрос о предмете</td>
  <td style="padding:6px;border:1px solid #2a2f4a;font-weight:800">Роль</td>
</tr>
<tr>
  <td style="padding:6px;border:1px solid #2a2f4a;color:#4ecb71;font-weight:800">NOMINATIV</td>
  <td style="padding:6px;border:1px solid #2a2f4a"><b>Wer?</b><br>кто?</td>
  <td style="padding:6px;border:1px solid #2a2f4a"><b>Was?</b><br>что?</td>
  <td style="padding:6px;border:1px solid #2a2f4a">кто/что <u>делает</u> = подлежащее</td>
</tr>
<tr>
  <td style="padding:6px;border:1px solid #2a2f4a;color:#ffcf5a;font-weight:800">GENITIV</td>
  <td style="padding:6px;border:1px solid #2a2f4a" colspan="2"><b>Wessen?</b><br>чей? чья? чьё? чьи?</td>
  <td style="padding:6px;border:1px solid #2a2f4a">чья это вещь = принадлежность</td>
</tr>
<tr>
  <td style="padding:6px;border:1px solid #2a2f4a;color:#4a9eff;font-weight:800">DATIV</td>
  <td style="padding:6px;border:1px solid #2a2f4a"><b>Wem?</b><br>кому?</td>
  <td style="padding:6px;border:1px solid #2a2f4a"><b>Wem?</b><br>чему?</td>
  <td style="padding:6px;border:1px solid #2a2f4a">кому <u>адресовано</u> = получатель</td>
</tr>
<tr>
  <td style="padding:6px;border:1px solid #2a2f4a;color:#ff6b8a;font-weight:800">AKKUSATIV</td>
  <td style="padding:6px;border:1px solid #2a2f4a"><b>Wen?</b><br>кого?</td>
  <td style="padding:6px;border:1px solid #2a2f4a"><b>Was?</b><br>что?</td>
  <td style="padding:6px;border:1px solid #2a2f4a">на кого/что <u>направлено</u> = прямой объект</td>
</tr>
</table>

<strong>📍 Вопросы места и времени (тоже подсказывают падеж):</strong>
• <b>Wo?</b> (где?) → чаще <span class="art-der">Dativ</span>: <em>Ich bin <b>in der</b> Schule.</em>
• <b>Wohin?</b> (куда?) → <span style="color:#ff6b8a">Akkusativ</span>: <em>Ich gehe <b>in die</b> Schule.</em>
• <b>Woher?</b> (откуда?) → <span class="art-der">Dativ</span>: <em>Ich komme <b>aus der</b> Schule.</em>
• <b>Wann?</b> (когда?) с предлогами an/in/vor/nach → <span class="art-der">Dativ</span>: <em><b>am</b> Montag, <b>im</b> Juli.</em>
• <b>Womit?</b> (чем? с чем?) → <span class="art-der">Dativ</span>: <em>Ich schreibe <b>mit dem</b> Stift.</em>

⚠️ <b>Was?</b> (что?) подходит и к Nominativ, и к Akkusativ. Различай так: <b>Wer/Was делает?</b> → Nominativ; <b>Wen/Was берёт/видит?</b> → Akkusativ.

<small>ℹ️ Genitiv (Wessen?) на уровне A1 встречается редко — сначала уверенно освой Nominativ, Akkusativ, Dativ.</small>

<strong>━━━ 🧭 АЛГОРИТМ: 3 шага для любого предложения ━━━</strong>

<strong>ШАГ 1. Найди глагол</strong> — он главный, от него задаём все вопросы.
<em>«Der Mann gibt dem Kind einen Ball.»</em> → глагол <b>gibt</b> (даёт).

<strong>ШАГ 2. Спроси «Wer?» (кто делает?)</strong> → это <span class="art-der">NOMINATIV</span>.
Кто даёт? — <b><span class="art-der">Der</span> Mann</b>. → Nominativ (словарная форма).

<strong>ШАГ 3. Спроси от глагола дальше:</strong>
• <b>«Кого/что даёт?»</b> (Wen/Was?) → <span class="art-die" style="color:#ff6b8a">AKKUSATIV</span>: <b>einen Ball</b>.
• <b>«Кому даёт?»</b> (Wem?) → <span class="art-der">DATIV</span>: <b>dem Kind</b>.

Готово: <em>Der Mann (Nom.) gibt dem Kind (Dat.) einen Ball (Akk.).</em>

<strong>━━━ 🔑 НА ЧТО ОПИРАТЬСЯ (по важности) ━━━</strong>
1️⃣ <strong>Есть предлог?</strong> — он главнее всего. <span class="art-der">mit/aus/bei/von/zu/nach/seit</span> → <b>Dativ</b>. <span style="color:#ff6b8a">für/durch/gegen/ohne/um</span> → <b>Akkusativ</b>. <em>(подробно — в правиле «Слова-маркеры»)</em>
2️⃣ <strong>Нет предлога?</strong> — смотри на глагол. helfen/danken/gehören → <b>Dativ</b>; haben/sehen/kaufen/essen… → <b>Akkusativ</b>.
3️⃣ <strong>Кто выполняет действие?</strong> — всегда <b>Nominativ</b> (не меняется).

<strong>💡 Быстрый тест:</strong> подставь вопрос вслух. Если отвечаешь «кому?» — Dativ. «кого/что (взять, видеть)?» — Akkusativ. «кто (делает)?» — Nominativ.`,
    examples: [
      { de: "Wer trinkt Kaffee? – Der Mann.",       ru: "Wer? → Nominativ (кто делает)." },
      { de: "Wen siehst du? – Den Mann.",           ru: "Wen? → Akkusativ (der → den)." },
      { de: "Wem hilfst du? – Dem Mann.",           ru: "Wem? → Dativ (der → dem)." },
      { de: "Der Mann gibt dem Kind einen Ball.",   ru: "Nom. (кто?) + Dat. (кому?) + Akk. (что?)." },
      { de: "Was kaufst du? – Einen Apfel.",        ru: "Was? от глагола kaufen → Akkusativ." },
    ],
    tip_de: "Wer? → Nominativ. Wen?/Was? → Akkusativ. Wem? → Dativ. Frage immer vom Verb aus!",
    tip_ru: "Вопросы: Wer?→Nominativ, Wen?/Was?→Akkusativ, Wem?→Dativ. Алгоритм: 1) найди глагол, 2) «кто делает?»=Nom, 3) «кого/что?»=Akk, «кому?»=Dat. Предлог всегда главнее глагола!",
  },

  // ════════════════════════════════════════
  //  A1 — TRENNBARE VERBEN (Отделяемые глаголы)
  // ════════════════════════════════════════
  {
    id: "a1_gr_035", level: "A1",
    title_de: "Trennbare Verben",
    title_ru: "Отделяемые глаголы",
    explanation_de: "Trennbare Verben haben eine betonte Vorsilbe (auf-, ein-, an-, aus-, um-, ab-, mit-, vor-, nach-, fern-). Im Hauptsatz trennt sich die Vorsilbe ab und geht ans Satzende.",
    explanation_ru: `Многие немецкие глаголы состоят из <strong>приставки</strong> + <strong>основного глагола</strong>: <b>auf</b>stehen, <b>ein</b>kaufen, <b>an</b>rufen.

<strong>Главное правило:</strong> в обычном предложении приставка <u>отрывается</u> и уезжает в самый <strong>конец</strong>. Глагол ставим на 2-е место, приставку — в конец. 👇

<table style="border-collapse:collapse;margin:8px 0">
<tr><td style="padding:3px 10px 3px 0"></td><td style="padding:3px 10px 3px 0"><strong>aufstehen</strong> (вставать)</td><td><strong>einkaufen</strong> (покупать)</td></tr>
<tr><td style="padding:3px 10px 3px 0">ich</td><td>stehe … <strong>auf</strong></td><td>kaufe … <strong>ein</strong></td></tr>
<tr><td style="padding:3px 10px 3px 0"><strong>du</strong></td><td>stehst … <strong>auf</strong></td><td>kaufst … <strong>ein</strong></td></tr>
<tr><td style="padding:3px 10px 3px 0"><strong>er/sie</strong></td><td>steht … <strong>auf</strong></td><td>kauft … <strong>ein</strong></td></tr>
<tr><td style="padding:3px 10px 3px 0">wir</td><td>stehen … <strong>auf</strong></td><td>kaufen … <strong>ein</strong></td></tr>
</table>

<strong>Как в предложении:</strong>
• <span style="color:#4a9eff">Ich</span> <b>stehe</b> um 7 Uhr <b>auf</b>. (Я встаю в 7.)
• <span style="color:#4a9eff">Er</span> <b>kauft</b> im Supermarkt <b>ein</b>. (Он делает покупки в супермаркете.)
• <span style="color:#4a9eff">Ich</span> <b>rufe</b> meine Freundin <b>an</b>. (Я звоню подруге.)

<strong>Вопрос:</strong> глагол — на 1-е место, приставка — в конец:
• <b>Füllst</b> du das Formular <b>aus</b>? (Ты заполняешь бланк?)
• <b>Räumst</b> du heute <b>auf</b>? (Ты убираешься сегодня?)

⚠️ С модальным глаголом приставка НЕ отрывается — глагол стоит целиком в конце в инфинитиве:
• Ich muss früh <b>aufstehen</b>. (Я должен рано вставать.)`,
    examples: [
      { de: "Ich stehe um 6 Uhr auf.",        ru: "aufstehen → stehe … auf. Я встаю в 6." },
      { de: "Wir kaufen im Markt ein.",       ru: "einkaufen → kaufen … ein. Мы покупаем на рынке." },
      { de: "Er ruft den Arzt an.",           ru: "anrufen → ruft … an. Он звонит врачу." },
      { de: "Füllst du das Formular aus?",    ru: "Вопрос: глагол вперёд, приставка в конец." },
      { de: "Der Zug fährt ab.",              ru: "abfahren → fährt ab. Поезд отправляется." },
      { de: "Ich muss aufräumen.",            ru: "С модальным: приставка НЕ отрывается." },
    ],
    tip_de: "auf-, ein-, an-, aus-, um-, ab-, mit-, vor-, nach-, fern- → Vorsilbe ans Satzende!",
    tip_ru: "Приставки auf/ein/an/aus/um/ab/mit/vor/nach/fern отрываются и едут в конец. Но после модального глагола (muss, kann…) — остаются вместе: 'Ich muss aufstehen'.",
  },

  {
    id: "a1_gr_038", level: "A1",
    title_de: "Perfekt — die Vergangenheit im Gespräch",
    title_ru: "Perfekt — разговорное прошедшее время",
    explanation_de: "Perfekt = haben/sein (в настоящем времени, спрягается) + Partizip II (в конце предложения). Partizip II большинства глаголов: ge + основа + t/et. У некоторых — ge + основа + en (неправильные глаголы).",
    explanation_ru: `<strong>Perfekt</strong> — самое частое прошедшее время в разговорной немецкой речи (в отличие от Präteritum, которое чаще используется в книгах).

Формула: <strong>haben / sein</strong> (спрягается по лицу, стоит на 2-м месте) + <strong>Partizip II</strong> (не меняется, уходит в конец предложения).

Как образуется Partizip II:
• Правильные глаголы: <strong>ge</strong> + основа + <strong>t</strong> (machen → ge<u>mach</u>t, kaufen → ge<u>kauf</u>t)
• Основа на -t/-d: <strong>ge</strong> + основа + <strong>et</strong> (arbeiten → gearbeit<u>et</u>)
• Глаголы на -ieren и глаголы с приставками be-/ver-/er-/ent-/ge- (неотделяемые): <strong>без ge-</strong>, просто основа + t (telefonieren → telefoniert, besuchen → besucht)
• Неправильные глаголы: <strong>ge</strong> + основа (часто с изменением) + <strong>en</strong> — их нужно запоминать (finden → gefunden, geben → gegeben)

Какой вспомогательный глагол выбрать?
• <strong>sein</strong> — если глагол показывает <em>движение</em> (fahren, gehen, kommen) или <em>изменение состояния</em> (aufstehen, einschlafen)
• <strong>haben</strong> — почти все остальные глаголы`,
    examples: [
      { de: "Ich habe gestern gearbeitet.", ru: "Я вчера работал." },
      { de: "Ich habe im Supermarkt eingekauft.", ru: "Я делал покупки в супермаркете." },
      { de: "Ich bin nach Hause gefahren.", ru: "Я поехал домой." },
      { de: "Ich bin um 7 Uhr aufgestanden.", ru: "Я встал в 7 часов." },
      { de: "Ich habe meine Freundin angerufen.", ru: "Я позвонил подруге." },
    ],
    tip_de: "sein-Verben: Bewegung oder neuer Zustand. Alle anderen: haben.",
    tip_ru: "Глаголы с sein — это движение (fahren, gehen, kommen) или новое состояние (aufstehen). Все остальные — с haben.",
  },

  {
    id: "a1_gr_039", level: "A1",
    title_de: "Präteritum von haben und sein",
    title_ru: "Прошедшее время haben и sein (Präteritum)",
    explanation_de: "haben und sein benutzt man im Präteritum, nicht im Perfekt — auch beim Sprechen!",
    explanation_ru: `У глаголов <strong>haben</strong> и <strong>sein</strong> есть особенность: в разговорной речи их почти всегда используют в форме <strong>Präteritum</strong> (простого прошедшего), а не в Perfekt (как остальные глаголы).

То есть вместо «ich habe gehabt» говорят просто <strong>ich hatte</strong>, а вместо «ich bin gewesen» — <strong>ich war</strong>.`,
    examples: [
      { de: "Ich hatte gestern keine Zeit.", ru: "У меня вчера не было времени." },
      { de: "Ich war letzte Woche krank.", ru: "Я был болен на прошлой неделе." },
      { de: "Wir waren im Kino.", ru: "Мы были в кино." },
      { de: "Er hatte einen Termin beim Arzt.", ru: "У него была запись к врачу." },
    ],
    tip_de: "haben → hatte, hattest, hatte, hatten, hattet, hatten. sein → war, warst, war, waren, wart, waren.",
    tip_ru: "Запомни как готовые формы: hatte (у меня было) и war (я был) — это не Perfekt, это Präteritum, но используется постоянно в разговоре.",
  },

  {
    id: "a1_gr_040", level: "A1",
    title_de: "Das Verb werden",
    title_ru: "Глагол werden — становиться (для профессий и будущего)",
    explanation_de: "werden: ich werde, du wirst, er/sie/es wird, wir werden, ihr werdet, sie/Sie werden. Benutzt für Berufswünsche und für Futur.",
    explanation_ru: `Глагол <strong>werden</strong> означает «становиться». Чаще всего в начале обучения его используют, чтобы сказать, кем хочешь <em>стать</em> (профессия) или что произойдёт в <em>будущем</em>.

Спряжение: ich <strong>werde</strong>, du <strong>wirst</strong>, er/sie/es <strong>wird</strong>, wir <strong>werden</strong>, ihr <strong>werdet</strong>, sie/Sie <strong>werden</strong>.

С желанием стать кем-то часто используют <strong>möchte ... werden</strong> — «хотел бы стать».`,
    examples: [
      { de: "Ich möchte Ärztin werden.", ru: "Я хотела бы стать врачом." },
      { de: "Du willst Schauspieler werden.", ru: "Ты хочешь стать актёром." },
      { de: "Er wird Musiker.", ru: "Он становится музыкантом." },
      { de: "Was möchtest du werden?", ru: "Кем ты хотел бы стать?" },
    ],
    tip_de: "werden ≠ wollen! werden = становиться (результат), wollen = хотеть (желание).",
    tip_ru: "Не путай werden (становиться) с wollen (хотеть) — это разные глаголы с разным значением.",
  },

  {
    id: "a1_gr_041", level: "A1",
    title_de: "Demonstrativartikel: dieser, diese, dieses",
    title_ru: "Указательные артикли: dieser / diese / dieses (этот, эта, это)",
    explanation_de: "dieser/diese/dieses = 'этот/эта/это'. Endungen wie der bestimmte Artikel.",
    explanation_ru: `<strong>dieser, diese, dieses</strong> означают «этот, эта, это» — используются, когда мы показываем на конкретный предмет (как «вот этот» в русском).

Склоняются похоже на определённый артикль der/die/das:
• Nominativ: <strong>dieser</strong> Tisch, <strong>diese</strong> Lampe, <strong>dieses</strong> Bett, <strong>diese</strong> Stühle (мн. ч.)
• Akkusativ: <strong>diesen</strong> Tisch, <strong>diese</strong> Lampe, <strong>dieses</strong> Bett, <strong>diese</strong> Stühle
• Dativ: <strong>diesem</strong> Tisch, <strong>dieser</strong> Lampe, <strong>diesem</strong> Bett, <strong>diesen</strong> Stühlen`,
    examples: [
      { de: "Dieser Tisch ist neu.", ru: "Этот стол новый." },
      { de: "Ich kaufe diese Lampe.", ru: "Я покупаю эту лампу." },
      { de: "Ich sitze auf diesem Stuhl.", ru: "Я сижу на этом стуле." },
      { de: "Diese Wohnung gefällt mir.", ru: "Эта квартира мне нравится." },
    ],
    tip_de: "dieser/diese/dieses hat fast die gleichen Endungen wie der/die/das.",
    tip_ru: "Окончания dieser/diese/dieses почти такие же, как у der/die/das — учи их вместе с падежами.",
  },

  {
    id: "a1_gr_042", level: "A1",
    title_de: "Personalpronomen im Akkusativ und Dativ",
    title_ru: "Личные местоимения в Akkusativ и Dativ (mich, mir и т.д.)",
    explanation_de: "ich→mich/mir, du→dich/dir, er→ihn/ihm, sie→sie/ihr, es→es/ihm, wir→uns/uns, ihr→euch/euch, sie/Sie→sie,Sie/ihnen,Ihnen.",
    explanation_ru: `Личные местоимения (я, ты, он...) меняют форму в зависимости от падежа — так же, как в русском «я → меня → мне».

<strong>Nominativ → Akkusativ → Dativ:</strong>
• ich → <strong>mich</strong> → <strong>mir</strong>
• du → <strong>dich</strong> → <strong>dir</strong>
• er → <strong>ihn</strong> → <strong>ihm</strong>
• sie (она) → <strong>sie</strong> → <strong>ihr</strong>
• es → <strong>es</strong> → <strong>ihm</strong>
• wir → <strong>uns</strong> → <strong>uns</strong>
• ihr → <strong>euch</strong> → <strong>euch</strong>
• sie (они) / Sie → <strong>sie / Sie</strong> → <strong>ihnen / Ihnen</strong>`,
    examples: [
      { de: "Kannst du mir helfen?", ru: "Ты можешь мне помочь?" },
      { de: "Ich sehe dich.", ru: "Я вижу тебя." },
      { de: "Wir danken ihnen.", ru: "Мы благодарим их." },
      { de: "Er fragt mich.", ru: "Он спрашивает меня." },
    ],
    tip_de: "Verben mit Dativ (helfen, danken, antworten) brauchen mir/dir/ihm, nicht mich/dich/ihn!",
    tip_ru: "Глаголы helfen, danken, antworten требуют Dativ (mir/dir/ihm), а не Akkusativ (mich/dich/ihn) — частая ошибка!",
  },

  {
    id: "a1_gr_043", level: "A1",
    title_de: "Verben mit Akkusativ und Dativ",
    title_ru: "Глаголы с двумя дополнениями (Akkusativ + Dativ)",
    explanation_de: "Manche Verben brauchen zwei Objekte: Dativ (Person) + Akkusativ (Sache). Andere Verben brauchen nur Dativ.",
    explanation_ru: `Некоторые глаголы требуют сразу <strong>два дополнения</strong>: кому? (<strong>Dativ</strong>, обычно человек) и что? (<strong>Akkusativ</strong>, обычно вещь).

Такие глаголы: <strong>schenken, geben, bringen, erklären, sagen, schreiben, verkaufen, zeigen</strong>.

Есть и глаголы, которые требуют <strong>только Dativ</strong> (без Akkusativ): <strong>antworten, helfen, danken, gratulieren</strong>.`,
    examples: [
      { de: "Ich schenke meiner Mutter (Dativ) ein Buch (Akkusativ).", ru: "Я дарю моей маме книгу." },
      { de: "Er zeigt mir (Dativ) das Foto (Akkusativ).", ru: "Он показывает мне фото." },
      { de: "Ich helfe meinem Vater (nur Dativ).", ru: "Я помогаю моему отцу." },
      { de: "Wir danken der Lehrerin (nur Dativ).", ru: "Мы благодарим учительницу." },
    ],
    tip_de: "Reihenfolge im Satz meist: Verb + Dativ (Person) + Akkusativ (Sache).",
    tip_ru: "Обычный порядок в предложении: глагол → Dativ (кому, человек) → Akkusativ (что, вещь).",
  },

  {
    id: "a1_gr_044", level: "A1",
    title_de: "Komparation: Komparativ und Superlativ",
    title_ru: "Степени сравнения прилагательных (Komparativ, Superlativ)",
    explanation_de: "Komparativ: Adjektiv + er. Superlativ: am + Adjektiv + sten. Bei kurzen Wörtern: Umlaut (a→ä, o→ö, u→ü).",
    explanation_ru: `Чтобы сравнить предметы («больше», «самый большой»), прилагательное меняет форму:

• <strong>Positiv</strong> (обычная форма): schön, alt, groß
• <strong>Komparativ</strong> (сравнительная, «более»): прилагательное + <strong>-er</strong> → schön<strong>er</strong>, ält<strong>er</strong> (a→ä!), größ<strong>er</strong> (o→ö!)
• <strong>Superlativ</strong> (превосходная, «самый»): <strong>am</strong> + прилагательное + <strong>-sten</strong> → am schön<strong>sten</strong>, am ält<strong>esten</strong>, am größ<strong>ten</strong>

У коротких (односложных) слов часто добавляется умлаут: a→ä, o→ö, u→ü (alt→älter, jung→jünger).

Особые (неправильные) формы:
• gut → <strong>besser</strong> → am <strong>besten</strong>
• gern → <strong>lieber</strong> → am <strong>liebsten</strong>
• viel → <strong>mehr</strong> → am <strong>meisten</strong>
• hoch → <strong>höher</strong> → am <strong>höchsten</strong>

Сравнение: <strong>als</strong> для разных предметов («чем»), <strong>so ... wie</strong> для одинаковых («такой же ... как»).`,
    examples: [
      { de: "Paul ist größer als Stefan.", ru: "Пауль выше, чем Штефан." },
      { de: "Stefan ist so groß wie Marianne.", ru: "Штефан такого же роста, как Марианна." },
      { de: "Ich esse lieber Pizza als Nudeln.", ru: "Я предпочитаю пиццу, а не пасту." },
      { de: "Das ist das beste Restaurant in der Stadt.", ru: "Это лучший ресторан в городе." },
    ],
    tip_de: "gut, gern, viel, hoch haben unregelmäßige Formen — auswendig lernen!",
    tip_ru: "gut/gern/viel/hoch — неправильные формы, их нужно просто запомнить наизусть.",
  },

  // ════════════════════════════════════════
  //  A1 — JA/NEIN-FRAGEN
  // ════════════════════════════════════════
  {
    id: "a1_gr_045", level: "A1",
    title_de: "Ja/Nein-Fragen: Verb auf Position 1",
    title_ru: "Вопросы да/нет — глагол на первом месте",
    explanation_de: "Bei Ja/Nein-Fragen (ohne Fragewort) steht das konjugierte Verb ganz am Anfang, auf Position 1. Das Subjekt folgt direkt danach, auf Position 2.",
    explanation_ru: `Есть вопросы, на которые можно ответить только «да» (Ja) или «нет» (Nein) — без вопросительного слова. Строятся они совсем иначе, чем W-вопросы.

<strong>Правило:</strong> глагол переезжает на самое первое место в предложении — туда, где обычно стоит подлежащее.

<table style="border-collapse:collapse;width:100%;text-align:left;font-size:15px;margin:6px 0">
<tr><th style="padding:6px;border:1px solid #2a2f4a">Утверждение</th><th style="padding:6px;border:1px solid #2a2f4a">Ja/Nein-вопрос</th></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a">Du kommst aus Polen.</td><td style="padding:6px;border:1px solid #2a2f4a"><strong>Kommst</strong> du aus Polen?</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a">Sie sprechen Deutsch.</td><td style="padding:6px;border:1px solid #2a2f4a"><strong>Sprechen</strong> Sie Deutsch?</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a">Du hast Zeit.</td><td style="padding:6px;border:1px solid #2a2f4a"><strong>Hast</strong> du Zeit?</td></tr>
</table>

Отвечать можно коротко:
• <strong>Ja</strong>, ich komme aus Polen. — Да, я из Польши.
• <strong>Nein</strong>, ich komme nicht aus Polen. — Нет, я не из Польши.

⚠️ Не путай с W-вопросами: там на позиции 1 стоит вопросительное слово (Wer? Was? Wo?), а глагол — на позиции 2. В Ja/Nein-вопросе вопросительного слова нет вообще — глагол сразу первый.`,
    examples: [
      { de: "Kommst du aus der Ukraine?",     ru: "Ты из Украины? (глагол первый)" },
      { de: "Sprechen Sie Englisch?",         ru: "Вы говорите по-английски?"       },
      { de: "Ist das dein Bruder?",           ru: "Это твой брат?"                  },
      { de: "Hast du morgen Zeit?",           ru: "У тебя завтра есть время?"       },
      { de: "Ja, ich habe Zeit. / Nein, ich habe keine Zeit.", ru: "Да, у меня есть время. / Нет, у меня нет времени." },
    ],
    tip_de: "Kein Fragewort? → Verb ganz nach vorne, auf Position 1!",
    tip_ru: "Если в вопросе нет W-слова (Wer/Was/Wo...) — глагол сразу первый, подлежащее сразу после него.",
  },

  // ════════════════════════════════════════
  //  A1 — MAN
  // ════════════════════════════════════════
  {
    id: "a1_gr_046", level: "A1",
    title_de: "Das unpersönliche Pronomen 'man'",
    title_ru: "Безличное местоимение man",
    explanation_de: "'Man' bedeutet 'люди в общем / кто угодно / ты'. Es wird wie er/sie/es konjugiert und wird oft für Regeln und allgemeine Aussagen benutzt.",
    explanation_ru: `<strong>man</strong> — очень частое слово в объявлениях, правилах и инструкциях. Оно означает «люди (в общем)», «все», «каждый», иногда переводится как обобщённое «ты» или безличная форма («здесь не курят», «нужно...»).

Спрягается <strong>man</strong> точно как <em>er/sie/es</em> — окончание -t у обычных глаголов, особые формы у модальных:
• man <strong>macht</strong>, man <strong>geht</strong>, man <strong>spricht</strong>
• man <strong>kann</strong>, man <strong>muss</strong>, man <strong>darf</strong>, man <strong>soll</strong>

Особенно часто man встречается с модальными глаголами в правилах — это ровно то, что написано на табличках и в инструкциях:
• <strong>Man darf</strong> hier nicht rauchen. — Здесь нельзя курить.
• <strong>Man muss</strong> eine Fahrkarte kaufen. — Нужно купить билет.
• <strong>Man soll</strong> leise sprechen. — Следует говорить тихо.

⚠️ У man нет своей формы притяжательного местоимения или винительного падежа — вместо них используют <strong>sein/seine</strong> и <strong>einen</strong>: <em>Man soll seine Sachen mitnehmen.</em> (Нужно забрать свои вещи.)`,
    examples: [
      { de: "Man darf hier nicht rauchen.",       ru: "Здесь нельзя курить." },
      { de: "Man muss eine Fahrkarte kaufen.",    ru: "Нужно купить билет." },
      { de: "In Deutschland spricht man Deutsch.",ru: "В Германии говорят по-немецки." },
      { de: "Wie schreibt man das?",              ru: "Как это пишется?" },
      { de: "Man soll die Regeln beachten.",      ru: "Следует соблюдать правила." },
    ],
    tip_de: "man = er/sie/es-Form. Sehr häufig bei Regeln: man darf/muss/soll/kann.",
    tip_ru: "man спрягается как er/sie/es. Ищи его на табличках и в правилах: man darf (можно), man muss (нужно), man soll (следует).",
  },

  // ════════════════════════════════════════
  //  A1 — ES GIBT
  // ════════════════════════════════════════
  {
    id: "a1_gr_047", level: "A1",
    title_de: "Es gibt + Akkusativ",
    title_ru: "Es gibt — конструкция «есть / имеется»",
    explanation_de: "'Es gibt' bedeutet 'существует / имеется'. Das folgende Substantiv steht immer im Akkusativ. 'Es gibt' ändert sich nicht — 'es' bleibt immer gleich, egal was folgt.",
    explanation_ru: `<strong>Es gibt</strong> — это способ сказать «есть», «имеется», «существует», когда речь идёт не о том, что есть у конкретного человека (это было бы haben), а о том, что что-то вообще есть в наличии — в городе, в магазине, в мире.

Главное правило: после <strong>es gibt</strong> всегда идёт <strong>Akkusativ</strong>, и «es» никогда не меняется:
• <strong>Es gibt</strong> ein<strong>en</strong> Supermarkt hier. — Здесь есть супермаркет. (der → einen)
• <strong>Es gibt</strong> ein<strong>e</strong> Apotheke. — Есть аптека. (die → eine, без изменений)
• <strong>Es gibt</strong> ein Problem. — Есть проблема. (das → ein, без изменений)

Отрицание — через <strong>kein/keine</strong>:
• <strong>Es gibt keine</strong> Milch mehr. — Молока больше нет.

Вопрос — <strong>Gibt es...?</strong> (глагол выходит вперёд, как в обычном Ja/Nein-вопросе):
• <strong>Gibt es</strong> hier eine Toilette? — Здесь есть туалет?

<strong>haben или es gibt?</strong>
• haben — у конкретного лица/вещи есть что-то: <em>Ich habe einen Hund.</em>
• es gibt — что-то существует в целом, без владельца: <em>Es gibt viele Hunde in der Stadt.</em>`,
    examples: [
      { de: "Es gibt hier einen Supermarkt.",   ru: "Здесь есть супермаркет." },
      { de: "Gibt es hier eine Toilette?",       ru: "Здесь есть туалет?"      },
      { de: "Es gibt keine Milch mehr.",         ru: "Молока больше нет."      },
      { de: "In der Stadt gibt es viele Parks.", ru: "В городе много парков."  },
    ],
    tip_de: "es gibt + Akkusativ. 'es' ändert sich nie. Frage: Gibt es...?",
    tip_ru: "После es gibt всегда Akkusativ (der→einen). «Es» не меняется никогда. Вопрос: Gibt es...?",
  },

  // ════════════════════════════════════════
  //  A1 — DATUM: DER WIEVIELTE?
  // ════════════════════════════════════════
  {
    id: "a1_gr_048", level: "A1",
    title_de: "Datum: Der Wievielte ist heute?",
    title_ru: "Дата: какое сегодня число?",
    explanation_de: "Für das Datum benutzt man Ordnungszahlen (der erste, der zweite...). Bei 'heute ist' steht der Nominativ mit 'der', bei 'am' steht der Dativ mit der Endung -en.",
    explanation_ru: `Чтобы назвать дату, используются порядковые числительные (erste, zweite, dritte... — та же тема, что мы уже учили в разделе «Ordnungszahlen»).

<strong>Вопрос:</strong> Der Wievielte ist heute? — Какое сегодня число?
<strong>Ответ (Nominativ, с «der»):</strong> Heute ist <strong>der</strong> erst<strong>e</strong> Mai. — Сегодня первое мая.

Если дата стоит с предлогом <strong>am</strong> (когда? в какой день?), окончание меняется на <strong>-en</strong> (Dativ):
• Mein Geburtstag ist <strong>am</strong> erst<strong>en</strong> Juni. — Мой день рождения первого июня.
• Wir kommen <strong>am</strong> zwanzigst<strong>en</strong> Juli an. — Мы приезжаем 20 июля.

На письме дату часто сокращают точкой после числа: <strong>1.</strong> = der erste, <strong>20.</strong> = der zwanzigste, <strong>am 3.</strong> = am dritten.

Месяц (Januar, Februar...) при этом никогда не изменяется — меняется только число перед ним.`,
    examples: [
      { de: "Der Wievielte ist heute? – Heute ist der Dritte Mai.", ru: "Какое сегодня число? — Сегодня третье мая." },
      { de: "Mein Geburtstag ist am ersten Juni.",  ru: "Мой день рождения первого июня. (am + -en)" },
      { de: "Wir haben heute den 20. Juli.",         ru: "Сегодня у нас 20 июля." },
      { de: "Das Kind ist am siebten März geboren.", ru: "Ребёнок родился седьмого марта." },
    ],
    tip_de: "heute ist der... (Nominativ, -e) | am... (Dativ, -en). Der Monat ändert sich nie.",
    tip_ru: "«heute ist der» → окончание -e. «am» → окончание -en. Месяц всегда без изменений — меняется только число.",
  },

  // ════════════════════════════════════════
  //  A1 — NOMINATIV & DATIV: ВОПРОСЫ И СЛИЯНИЯ
  // ════════════════════════════════════════
  {
    id: "a1_gr_049", level: "A1",
    title_de: "Nominativ, Akkusativ & Dativ: Fragen und Verschmelzungen (zum, zur, ins...)",
    title_ru: "Nominativ, Akkusativ и Dativ: на какие вопросы отвечают + слияния (zum, zur, ins...)",
    explanation_de: "Nominativ antwortet auf Wer?/Was? (Artikel bleibt gleich). Akkusativ antwortet auf Wen?/Was? (nur der→den ändert sich). Dativ antwortet auf Wem? (ALLE Artikel ändern sich). Manche Präposition+Artikel verschmelzen zu einem kurzen Wort: zu+dem=zum, in+das=ins.",
    explanation_ru: `<strong>NOMINATIV</strong>, <strong>AKKUSATIV</strong> и <strong>DATIV</strong> — три падежа, которые часто путают, но у каждого свой чёткий вопрос и своя логика изменения артикля.

<strong>━━━ 1. НА КАКОЙ ВОПРОС ОТВЕЧАЕТ КАЖДЫЙ ━━━</strong>
<table style="border-collapse:collapse;width:100%;text-align:left;font-size:15px;margin:6px 0">
<tr>
  <td style="padding:6px;border:1px solid #2a2f4a;font-weight:800">Падеж</td>
  <td style="padding:6px;border:1px solid #2a2f4a;font-weight:800">Вопрос</td>
  <td style="padding:6px;border:1px solid #2a2f4a;font-weight:800">Что значит</td>
</tr>
<tr>
  <td style="padding:6px;border:1px solid #2a2f4a;color:#4ecb71;font-weight:800">NOMINATIV</td>
  <td style="padding:6px;border:1px solid #2a2f4a"><b>Wer?</b> (кто?) / <b>Was?</b> (что?)</td>
  <td style="padding:6px;border:1px solid #2a2f4a">кто/что делает действие — подлежащее</td>
</tr>
<tr>
  <td style="padding:6px;border:1px solid #2a2f4a;color:#ff6b8a;font-weight:800">AKKUSATIV</td>
  <td style="padding:6px;border:1px solid #2a2f4a"><b>Wen?</b> (кого?) / <b>Was?</b> (что?)</td>
  <td style="padding:6px;border:1px solid #2a2f4a">на кого/что направлено действие — прямой объект</td>
</tr>
<tr>
  <td style="padding:6px;border:1px solid #2a2f4a;color:#4a9eff;font-weight:800">DATIV</td>
  <td style="padding:6px;border:1px solid #2a2f4a"><b>Wem?</b> (кому? чему?)</td>
  <td style="padding:6px;border:1px solid #2a2f4a">кому адресовано действие — «получатель»</td>
</tr>
</table>

<strong>━━━ 2. КАК МЕНЯЕТСЯ АРТИКЛЬ ━━━</strong>
<table style="border-collapse:collapse;width:100%;text-align:center;font-size:15px;margin:6px 0">
<tr><td></td><td><b>der</b> (м)</td><td><b>die</b> (ж)</td><td><b>das</b> (ср)</td><td><b>die</b> (мн.)</td></tr>
<tr><td style="color:#4ecb71;font-weight:800">Nominativ</td><td>der</td><td>die</td><td>das</td><td>die</td></tr>
<tr><td style="color:#ff6b8a;font-weight:800">Akkusativ</td><td><b>den</b></td><td>die</td><td>das</td><td>die</td></tr>
<tr><td style="color:#4a9eff;font-weight:800">Dativ</td><td><b>dem</b></td><td><b>der</b></td><td><b>dem</b></td><td><b>den</b> (+n)</td></tr>
</table>

В Nominativ артикль <strong>такой же, как в словаре</strong> — ничего учить не надо. В Akkusativ меняется <strong>только мужской род</strong>: der → den (остальные как в словаре). А вот в Dativ меняются <strong>все без исключения</strong>: der/das → dem, die → der, а во множественном числе ещё и на конец существительного добавляется <strong>-n</strong> (den Kindern, den Häusern).

<strong>━━━ 3. СЛИЯНИЯ: ПРЕДЛОГ + АРТИКЛЬ = КОРОТКОЕ СЛОВО ━━━</strong>
Когда после предлога идёт <strong>dem</strong>, <strong>der</strong> или <strong>das</strong>, они часто «склеиваются» в одно короткое слово. Это не отдельное правило — просто сокращение того же самого артикля:

<strong>Dativ-слияния (с dem/der):</strong>
<table style="border-collapse:collapse;width:100%;text-align:left;font-size:15px;margin:6px 0">
<tr><td style="padding:6px;border:1px solid #2a2f4a"><b>zu + dem</b></td><td style="padding:6px;border:1px solid #2a2f4a">→ <b>zum</b></td><td style="padding:6px;border:1px solid #2a2f4a"><em>zum Arzt</em> (к врачу)</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a"><b>zu + der</b></td><td style="padding:6px;border:1px solid #2a2f4a">→ <b>zur</b></td><td style="padding:6px;border:1px solid #2a2f4a"><em>zur Schule</em> (в школу)</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a"><b>an + dem</b></td><td style="padding:6px;border:1px solid #2a2f4a">→ <b>am</b></td><td style="padding:6px;border:1px solid #2a2f4a"><em>am Montag</em> (в понедельник)</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a"><b>in + dem</b></td><td style="padding:6px;border:1px solid #2a2f4a">→ <b>im</b></td><td style="padding:6px;border:1px solid #2a2f4a"><em>im Haus</em> (в доме)</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a"><b>von + dem</b></td><td style="padding:6px;border:1px solid #2a2f4a">→ <b>vom</b></td><td style="padding:6px;border:1px solid #2a2f4a"><em>vom Bahnhof</em> (от вокзала)</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a"><b>bei + dem</b></td><td style="padding:6px;border:1px solid #2a2f4a">→ <b>beim</b></td><td style="padding:6px;border:1px solid #2a2f4a"><em>beim Arzt</em> (у врача)</td></tr>
</table>

<strong>Akkusativ-слияния (с das):</strong>
<table style="border-collapse:collapse;width:100%;text-align:left;font-size:15px;margin:6px 0">
<tr><td style="padding:6px;border:1px solid #2a2f4a"><b>in + das</b></td><td style="padding:6px;border:1px solid #2a2f4a">→ <b>ins</b></td><td style="padding:6px;border:1px solid #2a2f4a"><em>ins Kino</em> (в кино)</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a"><b>an + das</b></td><td style="padding:6px;border:1px solid #2a2f4a">→ <b>ans</b></td><td style="padding:6px;border:1px solid #2a2f4a"><em>ans Fenster</em> (к окну)</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a"><b>auf + das</b></td><td style="padding:6px;border:1px solid #2a2f4a">→ <b>aufs</b></td><td style="padding:6px;border:1px solid #2a2f4a"><em>aufs Sofa</em> (на диван)</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a"><b>für + das</b></td><td style="padding:6px;border:1px solid #2a2f4a">→ <b>fürs</b></td><td style="padding:6px;border:1px solid #2a2f4a"><em>fürs Kind</em> (для ребёнка)</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a"><b>durch + das</b></td><td style="padding:6px;border:1px solid #2a2f4a">→ <b>durchs</b></td><td style="padding:6px;border:1px solid #2a2f4a"><em>durchs Fenster</em> (через окно)</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a"><b>um + das</b></td><td style="padding:6px;border:1px solid #2a2f4a">→ <b>ums</b></td><td style="padding:6px;border:1px solid #2a2f4a"><em>ums Haus</em> (вокруг дома)</td></tr>
</table>

⚠️ Слияния бывают только с <strong>dem/der/das</strong> — то есть только в единственном числе. Во множественном числе (den) слияний не бывает, и с «der» женского рода у an/in/von/bei/auf слияния тоже нет — говорят полностью: <em>an der Ampel</em>, <em>in der Schule</em>, <em>von der Arbeit</em>, <em>auf der Bank</em>.

<strong>🧠 Короткая память:</strong> Nominativ — «кто/что» — артикль как в словаре. Akkusativ — «кого/что» — меняется только der→den. Dativ — «кому» — der/das→dem, die→der. Если после предлога стоит dem/der/das — скорее всего они сольются в короткое слово (zum, zur, am, im, vom, beim / ins, ans, aufs, fürs, durchs, ums).`,
    examples: [
      { de: "Wer kommt? – Der Lehrer.",             ru: "Wer? → Nominativ, артикль не меняется." },
      { de: "Wen siehst du? – Den Lehrer.",         ru: "Wen? → Akkusativ: der → den." },
      { de: "Wem gibst du das Buch? – Dem Lehrer.", ru: "Wem? → Dativ: der → dem." },
      { de: "Ich gehe zum Arzt. (zu + dem)",         ru: "к врачу (zu+dem=zum, Dativ)." },
      { de: "Ich gehe ins Kino. (in + das)",          ru: "в кино (in+das=ins, Akkusativ)." },
      { de: "Er kommt vom Training. (von + dem)",    ru: "он приходит с тренировки (von+dem=vom)." },
    ],
    tip_de: "Nominativ: Wer?/Was?, Artikel bleibt. Akkusativ: Wen?/Was?, nur der→den. Dativ: Wem?, der/das→dem, die→der. Verschmelzung: zum,zur,am,im,vom,beim (Dativ) / ins,ans,aufs,fürs,durchs,ums (Akkusativ).",
    tip_ru: "Nominativ = Wer?/Was?, артикль как в словаре. Akkusativ = Wen?/Was?, только der→den. Dativ = Wem?, der/das→dem, die→der. Слияния: zum/zur/am/im/vom/beim (Dativ) и ins/ans/aufs/fürs/durchs/ums (Akkusativ).",
  },

  // ════════════════════════════════════════
  //  A1 — POSSESSIVPRONOMEN ПО ПАДЕЖАМ (mein/meinem/meinen...)
  // ════════════════════════════════════════
  {
    id: "a1_gr_050", level: "A1",
    title_de: "Possessivpronomen in Nominativ, Dativ und Akkusativ",
    title_ru: "Притяжательные местоимения по падежам (mein → meinem → meinen)",
    explanation_de: "Possessivpronomen (mein, dein, sein...) dekliniert man genau wie den unbestimmten Artikel (ein, eine, ein). In Dativ ändern sich alle Endungen, in Akkusativ nur die männliche Form.",
    explanation_ru: `Мы уже знаем правило «Притяжательные местоимения» — <strong>mein/meine/mein</strong> в Nominativ. Но, как и артикль, притяжательное местоимение меняет окончание в зависимости от падежа — <strong>склоняется точно так же, как ein/eine/ein</strong>.

<strong>━━━ NOMINATIV (Wer?/Was?) ━━━</strong>
<table style="border-collapse:collapse;width:100%;text-align:center;font-size:15px;margin:6px 0">
<tr><td></td><td><b>der</b></td><td><b>die</b></td><td><b>das</b></td><td><b>die</b> (мн.)</td></tr>
<tr><td style="text-align:left">ich</td><td>mein</td><td>meine</td><td>mein</td><td>meine</td></tr>
<tr><td style="text-align:left">du</td><td>dein</td><td>deine</td><td>dein</td><td>deine</td></tr>
<tr><td style="text-align:left">er/es</td><td>sein</td><td>seine</td><td>sein</td><td>seine</td></tr>
<tr><td style="text-align:left">sie</td><td>ihr</td><td>ihre</td><td>ihr</td><td>ihre</td></tr>
<tr><td style="text-align:left">wir</td><td>unser</td><td>unsere</td><td>unser</td><td>unsere</td></tr>
<tr><td style="text-align:left">ihr</td><td>euer</td><td>eure</td><td>euer</td><td>eure</td></tr>
<tr><td style="text-align:left">sie/Sie</td><td>ihr/Ihr</td><td>ihre/Ihre</td><td>ihr/Ihr</td><td>ihre/Ihre</td></tr>
</table>

<strong>━━━ AKKUSATIV (Wen?/Was?) — меняется только мужской род ━━━</strong>
<table style="border-collapse:collapse;width:100%;text-align:center;font-size:15px;margin:6px 0">
<tr><td></td><td><b>den</b></td><td><b>die</b></td><td><b>das</b></td><td><b>die</b> (мн.)</td></tr>
<tr><td style="text-align:left">ich</td><td><b>meinen</b></td><td>meine</td><td>mein</td><td>meine</td></tr>
<tr><td style="text-align:left">du</td><td><b>deinen</b></td><td>deine</td><td>dein</td><td>deine</td></tr>
<tr><td style="text-align:left">er/es</td><td><b>seinen</b></td><td>seine</td><td>sein</td><td>seine</td></tr>
<tr><td style="text-align:left">sie</td><td><b>ihren</b></td><td>ihre</td><td>ihr</td><td>ihre</td></tr>
<tr><td style="text-align:left">wir</td><td><b>unseren</b></td><td>unsere</td><td>unser</td><td>unsere</td></tr>
<tr><td style="text-align:left">ihr</td><td><b>euren</b></td><td>eure</td><td>euer</td><td>eure</td></tr>
<tr><td style="text-align:left">sie/Sie</td><td><b>ihren</b>/Ihren</td><td>ihre/Ihre</td><td>ihr/Ihr</td><td>ihre/Ihre</td></tr>
</table>

<strong>━━━ DATIV (Wem?) — меняются ВСЕ окончания ━━━</strong>
<table style="border-collapse:collapse;width:100%;text-align:center;font-size:15px;margin:6px 0">
<tr><td></td><td><b>dem</b></td><td><b>der</b></td><td><b>dem</b></td><td><b>den</b> (мн., +n)</td></tr>
<tr><td style="text-align:left">ich</td><td>meinem</td><td>meiner</td><td>meinem</td><td>meinen</td></tr>
<tr><td style="text-align:left">du</td><td>deinem</td><td>deiner</td><td>deinem</td><td>deinen</td></tr>
<tr><td style="text-align:left">er/es</td><td>seinem</td><td>seiner</td><td>seinem</td><td>seinen</td></tr>
<tr><td style="text-align:left">sie</td><td>ihrem</td><td>ihrer</td><td>ihrem</td><td>ihren</td></tr>
<tr><td style="text-align:left">wir</td><td>unserem</td><td>unserer</td><td>unserem</td><td>unseren</td></tr>
<tr><td style="text-align:left">ihr</td><td>eurem</td><td>eurer</td><td>eurem</td><td>euren</td></tr>
<tr><td style="text-align:left">sie/Sie</td><td>ihrem/Ihrem</td><td>ihrer/Ihrer</td><td>ihrem/Ihrem</td><td>ihren/Ihren</td></tr>
</table>

<strong>🧠 Короткая память:</strong> Possessivpronomen ведёт себя как <strong>ein/eine/ein</strong>. В Nominativ и Akkusativ окончание для das и der (муж.) «пустое» (mein, dein...), кроме Akkusativ мужского рода — там всегда <strong>-en</strong> (meinen, deinen...). В Dativ окончание есть у всех: <strong>-em</strong> (der/das), <strong>-er</strong> (die), <strong>-en</strong> (мн.ч.).`,
    examples: [
      { de: "Das ist mein Bruder. (Nominativ)",              ru: "Это мой брат. — артикль «пустой», как der." },
      { de: "Ich sehe meinen Bruder. (Akkusativ)",           ru: "Я вижу моего брата. — der→den, значит mein→meinen." },
      { de: "Ich helfe meinem Bruder. (Dativ)",              ru: "Я помогаю моему брату. — der→dem, значит mein→meinem." },
      { de: "Ich schreibe meiner Schwester. (Dativ, die)",   ru: "Я пишу моей сестре. — die→der, значит meine→meiner." },
      { de: "Wir lieben unsere Kinder. (Akkusativ, Plural)", ru: "Мы любим наших детей. — во мн.ч. окончание -e, не -en." },
    ],
    tip_de: "Possessivpronomen dekliniert wie ein/eine/ein: Nominativ/Akkusativ meist ohne Endung (außer maskulin Akkusativ: -en), Dativ immer mit Endung (-em/-er/-en).",
    tip_ru: "mein/dein/sein... склоняются как ein/eine/ein. В Nominativ и Akkusativ обычно без окончания, кроме мужского рода в Akkusativ (всегда -en). В Dativ окончание есть всегда: -em (der/das), -er (die), -en (мн.ч.).",
  },

  // ════════════════════════════════════════
  //  A2 — ГРАММАТИКА В КАРТОЧКАХ (к ним привязаны карточки «Грамматика в карточках»)
  //  Akkusativ — зелёный, Dativ — жёлтый: как mich/mir и «кого? / кому?» на карточках
  // ════════════════════════════════════════
  {
    id: "a2_gr_001", level: "A2",
    title_de: "Reflexive Verben: mich oder mir?",
    title_ru: "Возвратные глаголы: mich или mir?",
    title_uk: "Зворотні дієслова: mich чи mir?",
    explanation_de: `Reflexive Verben haben ein Reflexivpronomen: <em>Ich wasche <b>mich</b>.</em> Es gibt zwei Formen — Akkusativ (mich, dich) und Dativ (mir, dir). Nur bei <b>ich</b> und <b>du</b> sieht man den Unterschied.
<strong>Gibt es im Satz noch ein Akkusativobjekt</strong> (Körperteil, Kleidung, eine Sache, <em>das</em>)?
• Nein → <span style="color:#4ade80"><b>mich / dich</b></span>: <em>Ich wasche mich. Ich ziehe mich an.</em>
• Ja → <span style="color:#fbbf24"><b>mir / dir</b></span>: <em>Ich wasche mir <u>die Hände</u>. Ich ziehe mir <u>eine Jacke</u> an.</em>
Immer reflexiv: sich beeilen, sich freuen, sich erholen, sich erkälten, sich bedanken … Immer mit Dativ: sich etwas vorstellen, merken, wünschen, leisten, sich Sorgen machen …
Perfekt immer mit <b>haben</b>: <em>Ich habe mich gefreut.</em> Position: nach dem konjugierten Verb (<em>Ich freue mich.</em>), bei Pronomen-Subjekt nach dem Subjekt (<em>Morgen treffe ich mich mit Anna.</em>).`,
    explanation_ru: `<b>sich</b> — это немецкое «-ся / себя»: действие возвращается к тому, кто его делает. <em>Ich wasche <b>mich</b>.</em> — я мою <u>себя</u> = умываюсь.

<strong>━━━ Две формы: Akkusativ и Dativ ━━━</strong>
<table style="border-collapse:collapse;width:100%;text-align:center;font-size:15px;margin:6px 0">
<tr><td style="padding:6px;border:1px solid #2a2f4a"></td><td style="padding:6px;border:1px solid #2a2f4a;color:#4ade80;font-weight:800">Akkusativ — «себя»</td><td style="padding:6px;border:1px solid #2a2f4a;color:#fbbf24;font-weight:800">Dativ — «себе»</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a">ich</td><td style="padding:6px;border:1px solid #2a2f4a;color:#4ade80;font-weight:800">mich</td><td style="padding:6px;border:1px solid #2a2f4a;color:#fbbf24;font-weight:800">mir</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a">du</td><td style="padding:6px;border:1px solid #2a2f4a;color:#4ade80;font-weight:800">dich</td><td style="padding:6px;border:1px solid #2a2f4a;color:#fbbf24;font-weight:800">dir</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a">er / sie / es</td><td style="padding:6px;border:1px solid #2a2f4a">sich</td><td style="padding:6px;border:1px solid #2a2f4a">sich</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a">wir</td><td style="padding:6px;border:1px solid #2a2f4a">uns</td><td style="padding:6px;border:1px solid #2a2f4a">uns</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a">ihr</td><td style="padding:6px;border:1px solid #2a2f4a">euch</td><td style="padding:6px;border:1px solid #2a2f4a">euch</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a">sie / Sie</td><td style="padding:6px;border:1px solid #2a2f4a">sich</td><td style="padding:6px;border:1px solid #2a2f4a">sich</td></tr>
</table>
👉 Разница видна только у <b>ich</b> и <b>du</b>: mich / mir, dich / dir. У остальных — одно и то же слово.

<strong>━━━ Как выбрать: один вопрос ━━━</strong>
Есть ли в предложении <b>ещё одно «что?»</b> (Akkusativ: часть тела, одежда, вещь, <em>das</em>)?
• <b>Нет</b> → <span style="color:#4ade80"><b>mich / dich</b></span>: <em>Ich wasche <b>mich</b>.</em> · <em>Ich ziehe <b>mich</b> an.</em>
• <b>Да</b> → <span style="color:#fbbf24"><b>mir / dir</b></span>: <em>Ich wasche <b>mir</b> <u>die Hände</u>.</em> · <em>Ich ziehe <b>mir</b> <u>eine Jacke</u> an.</em>
Логика как в русском: «что?» уже занято (руки, куртка), поэтому «мою <u>себя</u>» превращается в «мою <u>себе</u> руки».

<strong>━━━ Три группы глаголов ━━━</strong>
<b>1. Всегда с sich</b> — без него не бывает: sich beeilen, sich freuen, sich erholen, sich erkälten, sich bedanken, sich verabschieden, sich schämen, sich verlieben, sich beschweren, sich kümmern.
<b>2. С sich и без</b> — действие на себя или на другого: <em>Ich wasche <u>das Auto</u>. → Ich wasche <b>mich</b>.</em> · <em>Du ärgerst <u>mich</u>. → Ich ärgere <b>mich</b>.</em> · Так же anziehen, setzen, legen, treffen, vorstellen.
<b>3. Всегда mir / dir</b> — рядом всегда есть «что?»: sich etwas vorstellen, sich etwas merken, sich etwas wünschen, sich etwas kaufen, sich etwas leisten, sich Sorgen machen, sich Mühe geben, sich Zeit nehmen.
⚠️ Один глагол — два смысла: <em>Ich stelle <b>mich</b> vor.</em> — я представляюсь. <em>Ich stelle <b>mir</b> das vor.</em> — я представляю себе это.

<strong>━━━ Где стоит sich ━━━</strong>
• Обычно сразу после спрягаемого глагола: <em>Ich freue <b>mich</b>.</em>
• Если подлежащее — местоимение, sich идёт после него: <em>Morgen treffe ich <b>mich</b> mit Anna.</em> · <em>Wie fühlst du <b>dich</b>?</em>
• Если подлежащее — существительное, можно и перед ним: <em>Heute freut <b>sich</b> Max.</em> = <em>Heute freut Max <b>sich</b>.</em>
• В придаточном — после подлежащего: <em>…, weil ich <b>mich</b> erkältet habe.</em>
• Perfekt — всегда с <b>haben</b>: <em>Ich <b>habe</b> mich gefreut.</em>
• Imperativ: <em>Beeil <b>dich</b>! · Beeilt <b>euch</b>! · Beeilen Sie <b>sich</b>!</em>

<strong>━━━ Предлог учим вместе с глаголом ━━━</strong>
sich freuen <b>auf</b> (предстоящее) / <b>über</b> (то, что уже есть) · sich ärgern <b>über</b> · sich interessieren <b>für</b> · sich erinnern <b>an</b> · sich gewöhnen <b>an</b> · sich kümmern <b>um</b> · sich fürchten <b>vor</b> + Dat. · sich bedanken <b>bei</b> + Dat. <b>für</b> + Akk. · sich verabreden <b>mit</b> + Dat.

<strong>━━━ Ловушки для русскоязычных ━━━</strong>
• Не всё, что с «-ся», возвратное по-немецки: учиться — <b>lernen</b>, смеяться — <b>lachen</b>, нравиться — <b>gefallen</b>, начинаться — <b>beginnen</b>, надеяться — <b>hoffen</b>.
• И наоборот: вспоминать — <b>sich erinnern</b>, отдыхать — <b>sich erholen</b>, решать — <b>sich entscheiden</b>, торопиться — <b>sich beeilen</b>.
• ❌ Ich freue <s>sich</s>. → ✅ Ich freue <b>mich</b>.
• ❌ Ich wasche <s>mich</s> die Hände. → ✅ Ich wasche <b>mir</b> die Hände.
• ❌ Ich <s>bin</s> mich erkältet. → ✅ Ich <b>habe</b> mich erkältet.`,
    explanation_uk: `<b>sich</b> — це німецьке «-ся / себе»: дія повертається до того, хто її виконує. <em>Ich wasche <b>mich</b>.</em> — я мию <u>себе</u> = умиваюся.

<strong>━━━ Дві форми: Akkusativ і Dativ ━━━</strong>
<table style="border-collapse:collapse;width:100%;text-align:center;font-size:15px;margin:6px 0">
<tr><td style="padding:6px;border:1px solid #2a2f4a"></td><td style="padding:6px;border:1px solid #2a2f4a;color:#4ade80;font-weight:800">Akkusativ — «себе»</td><td style="padding:6px;border:1px solid #2a2f4a;color:#fbbf24;font-weight:800">Dativ — «собі»</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a">ich</td><td style="padding:6px;border:1px solid #2a2f4a;color:#4ade80;font-weight:800">mich</td><td style="padding:6px;border:1px solid #2a2f4a;color:#fbbf24;font-weight:800">mir</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a">du</td><td style="padding:6px;border:1px solid #2a2f4a;color:#4ade80;font-weight:800">dich</td><td style="padding:6px;border:1px solid #2a2f4a;color:#fbbf24;font-weight:800">dir</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a">er / sie / es</td><td style="padding:6px;border:1px solid #2a2f4a">sich</td><td style="padding:6px;border:1px solid #2a2f4a">sich</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a">wir</td><td style="padding:6px;border:1px solid #2a2f4a">uns</td><td style="padding:6px;border:1px solid #2a2f4a">uns</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a">ihr</td><td style="padding:6px;border:1px solid #2a2f4a">euch</td><td style="padding:6px;border:1px solid #2a2f4a">euch</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a">sie / Sie</td><td style="padding:6px;border:1px solid #2a2f4a">sich</td><td style="padding:6px;border:1px solid #2a2f4a">sich</td></tr>
</table>
👉 Різницю видно лише в <b>ich</b> і <b>du</b>: mich / mir, dich / dir. В інших — те саме слово.

<strong>━━━ Як обрати: одне питання ━━━</strong>
Чи є в реченні <b>ще одне «що?»</b> (Akkusativ: частина тіла, одяг, річ, <em>das</em>)?
• <b>Ні</b> → <span style="color:#4ade80"><b>mich / dich</b></span>: <em>Ich wasche <b>mich</b>.</em> · <em>Ich ziehe <b>mich</b> an.</em>
• <b>Так</b> → <span style="color:#fbbf24"><b>mir / dir</b></span>: <em>Ich wasche <b>mir</b> <u>die Hände</u>.</em> · <em>Ich ziehe <b>mir</b> <u>eine Jacke</u> an.</em>
Логіка як в українській: «що?» вже зайняте (руки, куртка), тож «мию <u>себе</u>» стає «мию <u>собі</u> руки».

<strong>━━━ Три групи дієслів ━━━</strong>
<b>1. Завжди з sich</b> — без нього не буває: sich beeilen, sich freuen, sich erholen, sich erkälten, sich bedanken, sich verabschieden, sich schämen, sich verlieben, sich beschweren, sich kümmern.
<b>2. З sich і без</b> — дія на себе або на іншого: <em>Ich wasche <u>das Auto</u>. → Ich wasche <b>mich</b>.</em> · <em>Du ärgerst <u>mich</u>. → Ich ärgere <b>mich</b>.</em> · Так само anziehen, setzen, legen, treffen, vorstellen.
<b>3. Завжди mir / dir</b> — поруч завжди є «що?»: sich etwas vorstellen, sich etwas merken, sich etwas wünschen, sich etwas kaufen, sich etwas leisten, sich Sorgen machen, sich Mühe geben, sich Zeit nehmen.
⚠️ Одне дієслово — два значення: <em>Ich stelle <b>mich</b> vor.</em> — я представляюся. <em>Ich stelle <b>mir</b> das vor.</em> — я уявляю собі це.

<strong>━━━ Де стоїть sich ━━━</strong>
• Зазвичай одразу після відмінюваного дієслова: <em>Ich freue <b>mich</b>.</em>
• Якщо підмет — займенник, sich іде після нього: <em>Morgen treffe ich <b>mich</b> mit Anna.</em> · <em>Wie fühlst du <b>dich</b>?</em>
• Якщо підмет — іменник, можна і перед ним: <em>Heute freut <b>sich</b> Max.</em> = <em>Heute freut Max <b>sich</b>.</em>
• У підрядному — після підмета: <em>…, weil ich <b>mich</b> erkältet habe.</em>
• Perfekt — завжди з <b>haben</b>: <em>Ich <b>habe</b> mich gefreut.</em>
• Imperativ: <em>Beeil <b>dich</b>! · Beeilt <b>euch</b>! · Beeilen Sie <b>sich</b>!</em>

<strong>━━━ Прийменник учимо разом із дієсловом ━━━</strong>
sich freuen <b>auf</b> (майбутнє) / <b>über</b> (те, що вже є) · sich ärgern <b>über</b> · sich interessieren <b>für</b> · sich erinnern <b>an</b> · sich gewöhnen <b>an</b> · sich kümmern <b>um</b> · sich fürchten <b>vor</b> + Dat. · sich bedanken <b>bei</b> + Dat. <b>für</b> + Akk. · sich verabreden <b>mit</b> + Dat.

<strong>━━━ Пастки ━━━</strong>
• Не все, що з «-ся», зворотне німецькою: вчитися — <b>lernen</b>, сміятися — <b>lachen</b>, подобатися — <b>gefallen</b>, починатися — <b>beginnen</b>, сподіватися — <b>hoffen</b>.
• І навпаки: згадувати — <b>sich erinnern</b>, вирішувати — <b>sich entscheiden</b>, поспішати — <b>sich beeilen</b>.
• ❌ Ich freue <s>sich</s>. → ✅ Ich freue <b>mich</b>.
• ❌ Ich wasche <s>mich</s> die Hände. → ✅ Ich wasche <b>mir</b> die Hände.
• ❌ Ich <s>bin</s> mich erkältet. → ✅ Ich <b>habe</b> mich erkältet.`,
    examples: [
      { de: "Ich wasche mich.",               ru: "Akkusativ: другого «что?» нет — умываюсь." },
      { de: "Ich wasche mir die Hände.",      ru: "Dativ: «что?» = die Hände — мою (себе) руки." },
      { de: "Ich ziehe mich an.",             ru: "Akkusativ — одеваюсь." },
      { de: "Ich ziehe mir eine Jacke an.",   ru: "Dativ: «что?» = eine Jacke — надеваю куртку." },
      { de: "Ich stelle mich vor.",           ru: "Akkusativ — представляюсь." },
      { de: "Ich stelle mir das vor.",        ru: "Dativ: «что?» = das — представляю себе это." },
      { de: "Ich habe mich erkältet.",        ru: "Perfekt всегда с haben." },
    ],
    tip_de: "Suche im Satz ein zweites Akkusativobjekt. Keins → mich/dich. Eins (die Hände, eine Jacke, das) → mir/dir. Bei er/sie/es/wir/ihr/Sie gibt es keinen Unterschied.",
    tip_ru: "Ищи в предложении второе «что?». Нет его — mich/dich. Есть (руки, куртка, das) — mir/dir. У er, sie, es, wir, ihr, Sie разницы нет. Карточки: «Грамматика в карточках» → «Глаголы с sich».",
    tip_uk: "Шукай у реченні друге «що?». Немає — mich/dich. Є (руки, куртка, das) — mir/dir. В er, sie, es, wir, ihr, Sie різниці немає. Картки: «Граматика в картках» → «Дієслова з sich».",
  },
  {
    id: "a2_gr_002", level: "A2",
    title_de: "liegen oder legen? stehen oder stellen? – Position oder Aktion",
    title_ru: "liegen или legen? stehen или stellen? — где лежит и куда кладу",
    title_uk: "liegen чи legen? stehen чи stellen? — де лежить і куди кладу",
    explanation_de: `Es gibt Verbpaare: <b>Aktion</b> (jemand bewegt etwas) und <b>Position</b> (etwas ist an einem Ort).
• Aktion — Frage <b>Wohin?</b> → Wechselpräposition + <span style="color:#4ade80"><b>Akkusativ</b></span>: legen, stellen, setzen, hängen (hängte, hat gehängt), stecken.
• Position — Frage <b>Wo?</b> → Wechselpräposition + <span style="color:#fbbf24"><b>Dativ</b></span>: liegen, stehen, sitzen, hängen (hing, hat gehangen), stecken.
<em>Ich lege das Handy auf den Tisch. → Das Handy liegt auf dem Tisch.</em>
Aktionsverben sind regelmäßig (hat gelegt, hat gestellt, hat gesetzt), Positionsverben unregelmäßig (hat gelegen, hat gestanden, hat gesessen).
liegen/legen — flach; stehen/stellen — aufrecht; sitzen/setzen — Personen, Tiere. Reflexiv: sich legen, sich setzen, sich stellen + Akkusativ.`,
    explanation_ru: `Одна из самых частых ошибок — и при этом в русском <b>точно такие же пары</b>: класть — лежать, ставить — стоять, сажать — сидеть, вешать — висеть.

<strong>━━━ Два вида глаголов ━━━</strong>
<table style="border-collapse:collapse;width:100%;text-align:center;font-size:15px;margin:6px 0">
<tr><td style="padding:6px;border:1px solid #2a2f4a;color:#4ade80;font-weight:800">🟢 ДЕЙСТВИЕ: кто-то перемещает предмет<br>Wohin? (куда?) → Akkusativ</td><td style="padding:6px;border:1px solid #2a2f4a;color:#fbbf24;font-weight:800">🟡 ПОЛОЖЕНИЕ: предмет просто находится<br>Wo? (где?) → Dativ</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a"><b>legen</b> — класть</td><td style="padding:6px;border:1px solid #2a2f4a"><b>liegen</b> — лежать</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a"><b>stellen</b> — ставить</td><td style="padding:6px;border:1px solid #2a2f4a"><b>stehen</b> — стоять</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a"><b>setzen</b> — сажать</td><td style="padding:6px;border:1px solid #2a2f4a"><b>sitzen</b> — сидеть</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a"><b>hängen</b> — вешать</td><td style="padding:6px;border:1px solid #2a2f4a"><b>hängen</b> — висеть</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a"><b>stecken</b> — засовывать</td><td style="padding:6px;border:1px solid #2a2f4a"><b>stecken</b> — торчать, быть внутри</td></tr>
</table>

<strong>━━━ Как выбрать — 3 шага ━━━</strong>
<b>1.</b> Кто-то <u>двигает</u> предмет? У глагола есть «что?» (<em>Ich lege <u>das Buch</u>…</em>) → действие: <b>legen / stellen / setzen</b>.
<b>2.</b> Предмет просто <u>находится</u> на месте? (<em>Das Buch liegt…</em>) → положение: <b>liegen / stehen / sitzen</b>.
<b>3.</b> После предлога: действие → <span style="color:#4ade80"><b>Akkusativ</b></span> (auf <b>den</b> Tisch), положение → <span style="color:#fbbf24"><b>Dativ</b></span> (auf <b>dem</b> Tisch).

🟢 <em>Ich <b>lege</b> das Handy auf <b>den</b> Tisch.</em> — куда кладу? → Akk.
🟡 <em>Das Handy <b>liegt</b> auf <b>dem</b> Tisch.</em> — где лежит? → Dat.
🟢 <em>Ich <b>stelle</b> die Flasche in <b>den</b> Kühlschrank.</em> 🟡 <em>Die Flasche <b>steht</b> i<b>m</b> Kühlschrank.</em>
🟢 <em>Ich <b>setze</b> das Baby auf <b>den</b> Stuhl.</em> 🟡 <em>Das Baby <b>sitzt</b> auf <b>dem</b> Stuhl.</em>
🟢 <em>Ich <b>hänge</b> das Bild an <b>die</b> Wand.</em> 🟡 <em>Das Bild <b>hängt</b> an <b>der</b> Wand.</em>

<strong>━━━ legen, stellen или setzen? ━━━</strong>
• <b>legen / liegen</b> — плашмя, горизонтально: книга, телефон, ключи, человек в кровати. И города: <em>Köln <b>liegt</b> am Rhein.</em>
• <b>stellen / stehen</b> — стоймя, на основании: бутылка, ваза, стакан, мебель, машина: <em>Das Auto <b>steht</b> vor dem Haus.</em>
• <b>setzen / sitzen</b> — сидя: люди, животные. И очки: <em>Ich setze die Brille auf.</em>
• <b>hängen</b> — висит: картина, куртка, лампа. <b>stecken</b> — внутри чего-то: ключ в замке, деньги в кармане.

<strong>━━━ Формы: действие — правильные, положение — неправильные ━━━</strong>
<table style="border-collapse:collapse;width:100%;text-align:center;font-size:15px;margin:6px 0">
<tr><td style="padding:6px;border:1px solid #2a2f4a;color:#4ade80;font-weight:800">Действие</td><td style="padding:6px;border:1px solid #2a2f4a;color:#4ade80;font-weight:800">Perfekt</td><td style="padding:6px;border:1px solid #2a2f4a;color:#fbbf24;font-weight:800">Положение</td><td style="padding:6px;border:1px solid #2a2f4a;color:#fbbf24;font-weight:800">Perfekt</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a">legen</td><td style="padding:6px;border:1px solid #2a2f4a">hat geleg<b>t</b></td><td style="padding:6px;border:1px solid #2a2f4a">liegen</td><td style="padding:6px;border:1px solid #2a2f4a">hat geleg<b>en</b></td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a">stellen</td><td style="padding:6px;border:1px solid #2a2f4a">hat gestell<b>t</b></td><td style="padding:6px;border:1px solid #2a2f4a">stehen</td><td style="padding:6px;border:1px solid #2a2f4a">hat gestand<b>en</b></td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a">setzen</td><td style="padding:6px;border:1px solid #2a2f4a">hat gesetz<b>t</b></td><td style="padding:6px;border:1px solid #2a2f4a">sitzen</td><td style="padding:6px;border:1px solid #2a2f4a">hat gesess<b>en</b></td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a">hängen</td><td style="padding:6px;border:1px solid #2a2f4a">hat gehäng<b>t</b></td><td style="padding:6px;border:1px solid #2a2f4a">hängen</td><td style="padding:6px;border:1px solid #2a2f4a">hat gehang<b>en</b></td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a">stecken</td><td style="padding:6px;border:1px solid #2a2f4a">hat gesteckt</td><td style="padding:6px;border:1px solid #2a2f4a">stecken</td><td style="padding:6px;border:1px solid #2a2f4a">hat gesteckt</td></tr>
</table>
Präteritum: legte — lag, stellte — stand, setzte — saß, hängte — hing.
💡 На юге Германии, в Австрии и Швейцарии говорят <em>ist gelegen / ist gestanden / ist gesessen</em> — в учебнике и на экзамене бери <b>hat</b>.

<strong>━━━ Перемещаешь себя: sich legen, sich setzen, sich stellen ━━━</strong>
Глагол действия + sich + Akkusativ, а потом — глагол положения + Dativ:
<em>Ich <b>lege mich</b> ins Bett.</em> → <em>Ich <b>liege</b> im Bett.</em>
<em>Ich <b>setze mich</b> aufs Sofa.</em> → <em>Ich <b>sitze</b> auf dem Sofa.</em>
<em>Ich <b>stelle mich</b> an die Kasse.</em> → <em>Ich <b>stehe</b> an der Kasse.</em>

<strong>━━━ Частые ошибки ━━━</strong>
❌ Ich <s>liege</s> das Buch auf den Tisch. → ✅ Ich <b>lege</b> das Buch auf den Tisch.
❌ Das Buch <s>legt</s> auf dem Tisch. → ✅ Das Buch <b>liegt</b> auf dem Tisch.
❌ Ich habe das Buch auf den Tisch <s>gelegen</s>. → ✅ … <b>gelegt</b>.
❌ Die Vase <s>liegt</s> auf dem Tisch (если она стоит). → ✅ Die Vase <b>steht</b> auf dem Tisch.

<strong>Сокращения:</strong> in + das = <b>ins</b>, an + das = <b>ans</b>, auf + das = <b>aufs</b> (куда?) · in + dem = <b>im</b>, an + dem = <b>am</b> (где?).`,
    explanation_uk: `Одна з найчастіших помилок — і при цьому в українській <b>точно такі самі пари</b>: класти — лежати, ставити — стояти, садовити — сидіти, вішати — висіти.

<strong>━━━ Два види дієслів ━━━</strong>
<table style="border-collapse:collapse;width:100%;text-align:center;font-size:15px;margin:6px 0">
<tr><td style="padding:6px;border:1px solid #2a2f4a;color:#4ade80;font-weight:800">🟢 ДІЯ: хтось переміщує предмет<br>Wohin? (куди?) → Akkusativ</td><td style="padding:6px;border:1px solid #2a2f4a;color:#fbbf24;font-weight:800">🟡 ПОЛОЖЕННЯ: предмет просто є<br>Wo? (де?) → Dativ</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a"><b>legen</b> — класти</td><td style="padding:6px;border:1px solid #2a2f4a"><b>liegen</b> — лежати</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a"><b>stellen</b> — ставити</td><td style="padding:6px;border:1px solid #2a2f4a"><b>stehen</b> — стояти</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a"><b>setzen</b> — садовити</td><td style="padding:6px;border:1px solid #2a2f4a"><b>sitzen</b> — сидіти</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a"><b>hängen</b> — вішати</td><td style="padding:6px;border:1px solid #2a2f4a"><b>hängen</b> — висіти</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a"><b>stecken</b> — засовувати</td><td style="padding:6px;border:1px solid #2a2f4a"><b>stecken</b> — стирчати, бути всередині</td></tr>
</table>

<strong>━━━ Як обрати — 3 кроки ━━━</strong>
<b>1.</b> Хтось <u>рухає</u> предмет? У дієслова є «що?» (<em>Ich lege <u>das Buch</u>…</em>) → дія: <b>legen / stellen / setzen</b>.
<b>2.</b> Предмет просто <u>перебуває</u> на місці? (<em>Das Buch liegt…</em>) → положення: <b>liegen / stehen / sitzen</b>.
<b>3.</b> Після прийменника: дія → <span style="color:#4ade80"><b>Akkusativ</b></span> (auf <b>den</b> Tisch), положення → <span style="color:#fbbf24"><b>Dativ</b></span> (auf <b>dem</b> Tisch).

🟢 <em>Ich <b>lege</b> das Handy auf <b>den</b> Tisch.</em> — куди кладу? → Akk.
🟡 <em>Das Handy <b>liegt</b> auf <b>dem</b> Tisch.</em> — де лежить? → Dat.
🟢 <em>Ich <b>stelle</b> die Flasche in <b>den</b> Kühlschrank.</em> 🟡 <em>Die Flasche <b>steht</b> i<b>m</b> Kühlschrank.</em>
🟢 <em>Ich <b>hänge</b> das Bild an <b>die</b> Wand.</em> 🟡 <em>Das Bild <b>hängt</b> an <b>der</b> Wand.</em>

<strong>━━━ legen, stellen чи setzen? ━━━</strong>
• <b>legen / liegen</b> — пласко, горизонтально: книжка, телефон, ключі, людина в ліжку. І міста: <em>Köln <b>liegt</b> am Rhein.</em>
• <b>stellen / stehen</b> — вертикально, на основі: пляшка, ваза, склянка, меблі, машина: <em>Das Auto <b>steht</b> vor dem Haus.</em>
• <b>setzen / sitzen</b> — сидячи: люди, тварини. І окуляри: <em>Ich setze die Brille auf.</em>
• <b>hängen</b> — висить: картина, куртка, лампа. <b>stecken</b> — всередині чогось: ключ у замку, гроші в кишені.

<strong>━━━ Форми: дія — правильні, положення — неправильні ━━━</strong>
legen — hat geleg<b>t</b> · liegen — hat geleg<b>en</b>
stellen — hat gestell<b>t</b> · stehen — hat gestand<b>en</b>
setzen — hat gesetz<b>t</b> · sitzen — hat gesess<b>en</b>
hängen — hat gehäng<b>t</b> · hängen — hat gehang<b>en</b>
Präteritum: legte — lag, stellte — stand, setzte — saß, hängte — hing.

<strong>━━━ Переміщуєш себе: sich legen, sich setzen, sich stellen ━━━</strong>
<em>Ich <b>lege mich</b> ins Bett.</em> → <em>Ich <b>liege</b> im Bett.</em>
<em>Ich <b>setze mich</b> aufs Sofa.</em> → <em>Ich <b>sitze</b> auf dem Sofa.</em>

<strong>━━━ Часті помилки ━━━</strong>
❌ Ich <s>liege</s> das Buch auf den Tisch. → ✅ Ich <b>lege</b> das Buch auf den Tisch.
❌ Das Buch <s>legt</s> auf dem Tisch. → ✅ Das Buch <b>liegt</b> auf dem Tisch.
❌ Ich habe das Buch auf den Tisch <s>gelegen</s>. → ✅ … <b>gelegt</b>.

<strong>Скорочення:</strong> in + das = <b>ins</b>, an + das = <b>ans</b>, auf + das = <b>aufs</b> (куди?) · in + dem = <b>im</b>, an + dem = <b>am</b> (де?).`,
    examples: [
      { de: "Ich lege das Handy auf den Tisch.",        ru: "legen — куда? → Akkusativ (den)." },
      { de: "Das Handy liegt auf dem Tisch.",           ru: "liegen — где? → Dativ (dem)." },
      { de: "Ich stelle die Vase ans Fenster.",         ru: "stellen — куда? → Akkusativ (ans = an das)." },
      { de: "Die Vase steht am Fenster.",               ru: "stehen — где? → Dativ (am = an dem)." },
      { de: "Ich habe die Jacke an den Haken gehängt.", ru: "вешать: hat gehängt." },
      { de: "Die Jacke hat am Haken gehangen.",         ru: "висеть: hat gehangen." },
    ],
    tip_de: "Bewegst du etwas → legen/stellen/setzen/hängen + Wohin? + Akkusativ, Perfekt auf -t (gelegt). Ist etwas einfach da → liegen/stehen/sitzen/hängen + Wo? + Dativ, Perfekt auf -en (gelegen).",
    tip_ru: "Двигаешь предмет → legen / stellen / setzen / hängen + Wohin? + Akkusativ, Perfekt на -t (gelegt). Предмет просто на месте → liegen / stehen / sitzen / hängen + Wo? + Dativ, Perfekt на -en (gelegen). Как класть/лежать, ставить/стоять.",
    tip_uk: "Рухаєш предмет → legen / stellen / setzen / hängen + Wohin? + Akkusativ, Perfekt на -t (gelegt). Предмет просто на місці → liegen / stehen / sitzen / hängen + Wo? + Dativ, Perfekt на -en (gelegen). Як класти/лежати, ставити/стояти.",
  },
  {
    id: "a2_gr_003", level: "A2",
    title_de: "Verben mit Präpositionen (warten auf, denken an …)",
    title_ru: "Глаголы с предлогами: warten auf, denken an…",
    title_uk: "Дієслова з прийменниками: warten auf, denken an…",
    explanation_de: `Viele Verben haben eine feste Präposition mit festem Kasus — man lernt sie zusammen: <b>warten auf</b> + Akk., <b>denken an</b> + Akk., <b>träumen von</b> + Dat., <b>Angst haben vor</b> + Dat.
• mit, von, zu, bei, nach, aus → immer <span style="color:#fbbf24"><b>Dativ</b></span>; für, um, gegen → immer <span style="color:#4ade80"><b>Akkusativ</b></span>; an, auf, über, vor, in → Kasus mit dem Verb lernen (auf/über meist Akk., vor meist Dat.).
• Frage nach einer Sache: <b>wo(r) + Präposition</b> (Worauf wartest du?), nach einer Person: <b>Präposition + wen/wem</b> (Auf wen wartest du?).
• Antwort ohne Wiederholung: <b>da(r) + Präposition</b> (Ich warte darauf.), bei Personen: Präposition + Pronomen (Ich warte auf sie.).`,
    explanation_ru: `Многие глаголы требуют <b>свой предлог</b> — и часто не такой, как в русском: ждать <u>чего-то</u> — <b>warten auf</b>, думать <u>о</u> — <b>denken an</b>, бояться <u>чего-то</u> — <b>Angst haben vor</b>. Поэтому глагол учим сразу с предлогом и падежом — как одно слово.

<strong>━━━ Какой падеж после предлога ━━━</strong>
• <b>mit, von, zu, bei, nach, aus</b> — всегда <span style="color:#fbbf24"><b>Dativ</b></span>: rechnen mit, träumen von, gratulieren zu, helfen bei, fragen nach.
• <b>für, um, gegen</b> — всегда <span style="color:#4ade80"><b>Akkusativ</b></span>: danken für, bitten um, protestieren gegen.
• <b>an, auf, über, vor, in</b> — бывает и так и так, падеж учим вместе с глаголом. Подсказка: <b>auf</b> и <b>über</b> почти всегда с <span style="color:#4ade80"><b>Akkusativ</b></span> (warten auf, sprechen über), <b>vor</b> — с <span style="color:#fbbf24"><b>Dativ</b></span> (Angst haben vor), <b>an</b> — по-разному: denken <b>an + Akk.</b>, но teilnehmen <b>an + Dat.</b>

<strong>━━━ Вопрос: о вещи или о человеке? ━━━</strong>
<table style="border-collapse:collapse;width:100%;text-align:left;font-size:15px;margin:6px 0">
<tr><td style="padding:6px;border:1px solid #2a2f4a;font-weight:800">о вещи: wo(r) + предлог</td><td style="padding:6px;border:1px solid #2a2f4a;font-weight:800">о человеке: предлог + wen / wem</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a"><b>Worauf</b> wartest du? – Auf den Bus.</td><td style="padding:6px;border:1px solid #2a2f4a"><b>Auf wen</b> wartest du? – Auf Anna.</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a"><b>Woran</b> denkst du? – An den Urlaub.</td><td style="padding:6px;border:1px solid #2a2f4a"><b>An wen</b> denkst du? – An meine Mutter.</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a"><b>Wovon</b> träumst du? – Von einem Haus.</td><td style="padding:6px;border:1px solid #2a2f4a"><b>Von wem</b> träumst du? – Von dir.</td></tr>
</table>
<b>r</b> вставляем, если предлог начинается с гласной: wo<b>r</b>auf, wo<b>r</b>an, wo<b>r</b>über — но wofür, womit, wovon.

<strong>━━━ Ответ без повтора: da(r) + предлог ━━━</strong>
<em>Wartest du auf den Bus? – Ja, ich warte <b>darauf</b>.</em> · <em>Denkst du an die Prüfung? – Ja, ich denke oft <b>daran</b>.</em>
О человеке — предлог + местоимение: <em>Wartest du auf Anna? – Ja, ich warte <b>auf sie</b>.</em>

<strong>━━━ Возвратные глаголы тоже с предлогами ━━━</strong>
sich freuen auf / über · sich interessieren für · sich erinnern an · sich kümmern um · sich gewöhnen an · sich bedanken bei … für — они в карточке «Глаголы с sich: mich, dich».

<strong>━━━ Ловушки для русскоязычных ━━━</strong>
• ждать <u>автобус</u> → warten <b>auf</b> den Bus (без предлога нельзя)
• думать <u>о</u> тебе → denken <b>an</b> dich (не «über»)
• спрашивать <u>дорогу</u> → fragen <b>nach</b> dem Weg
• поздравлять <u>с</u> днём рождения → gratulieren <b>zum</b> Geburtstag
• участвовать <u>в</u> курсе → <b>an</b> einem Kurs teilnehmen
• бояться <u>собак</u> → Angst <b>vor</b> Hunden haben`,
    explanation_uk: `Багато дієслів вимагають <b>свій прийменник</b> — і часто не такий, як в українській: чекати <u>на</u> щось — <b>warten auf</b>, думати <u>про</u> — <b>denken an</b>, боятися <u>чогось</u> — <b>Angst haben vor</b>. Тому дієслово вчимо одразу з прийменником і відмінком — як одне слово.

<strong>━━━ Який відмінок після прийменника ━━━</strong>
• <b>mit, von, zu, bei, nach, aus</b> — завжди <span style="color:#fbbf24"><b>Dativ</b></span>: rechnen mit, träumen von, gratulieren zu, helfen bei, fragen nach.
• <b>für, um, gegen</b> — завжди <span style="color:#4ade80"><b>Akkusativ</b></span>: danken für, bitten um, protestieren gegen.
• <b>an, auf, über, vor, in</b> — буває по-різному, відмінок учимо разом із дієсловом. Підказка: <b>auf</b> і <b>über</b> майже завжди з <span style="color:#4ade80"><b>Akkusativ</b></span>, <b>vor</b> — з <span style="color:#fbbf24"><b>Dativ</b></span>, <b>an</b> — по-різному: denken <b>an + Akk.</b>, але teilnehmen <b>an + Dat.</b>

<strong>━━━ Питання: про річ чи про людину? ━━━</strong>
<table style="border-collapse:collapse;width:100%;text-align:left;font-size:15px;margin:6px 0">
<tr><td style="padding:6px;border:1px solid #2a2f4a;font-weight:800">про річ: wo(r) + прийменник</td><td style="padding:6px;border:1px solid #2a2f4a;font-weight:800">про людину: прийменник + wen / wem</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a"><b>Worauf</b> wartest du? – Auf den Bus.</td><td style="padding:6px;border:1px solid #2a2f4a"><b>Auf wen</b> wartest du? – Auf Anna.</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a"><b>Woran</b> denkst du? – An den Urlaub.</td><td style="padding:6px;border:1px solid #2a2f4a"><b>An wen</b> denkst du? – An meine Mutter.</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a"><b>Wovon</b> träumst du? – Von einem Haus.</td><td style="padding:6px;border:1px solid #2a2f4a"><b>Von wem</b> träumst du? – Von dir.</td></tr>
</table>
<b>r</b> вставляємо, якщо прийменник починається з голосної: wo<b>r</b>auf, wo<b>r</b>an, wo<b>r</b>über — але wofür, womit, wovon.

<strong>━━━ Відповідь без повтору: da(r) + прийменник ━━━</strong>
<em>Wartest du auf den Bus? – Ja, ich warte <b>darauf</b>.</em> · <em>Denkst du an die Prüfung? – Ja, ich denke oft <b>daran</b>.</em>
Про людину — прийменник + займенник: <em>Wartest du auf Anna? – Ja, ich warte <b>auf sie</b>.</em>

<strong>━━━ Пастки ━━━</strong>
• чекати <u>на</u> автобус → warten <b>auf</b> den Bus
• думати <u>про</u> тебе → denken <b>an</b> dich (не «über»)
• питати <u>дорогу</u> → fragen <b>nach</b> dem Weg
• вітати <u>з</u> днем народження → gratulieren <b>zum</b> Geburtstag
• брати участь <u>у</u> курсі → <b>an</b> einem Kurs teilnehmen
• боятися <u>собак</u> → Angst <b>vor</b> Hunden haben`,
    examples: [
      { de: "Ich warte auf den Bus.",                     ru: "warten auf + Akkusativ." },
      { de: "Worauf wartest du? – Ich warte darauf.",     ru: "о вещи: worauf? — darauf." },
      { de: "Auf wen wartest du? – Auf meine Freundin.",  ru: "о человеке: auf wen?" },
      { de: "Ich denke oft an meine Familie.",            ru: "denken an + Akkusativ." },
      { de: "Ich nehme an einem Deutschkurs teil.",       ru: "teilnehmen an + Dativ." },
      { de: "Ich habe Angst vor Hunden.",                 ru: "Angst haben vor + Dativ." },
    ],
    tip_de: "Lerne das Verb immer mit Präposition und Kasus: warten auf + Akk., träumen von + Dat. Sache → wo(r)+Präposition (Worauf?), Person → Präposition + wen/wem (Auf wen?).",
    tip_ru: "Учи глагол сразу с предлогом и падежом: warten auf + Akk., träumen von + Dat. Спрашиваешь о вещи — wo(r) + предлог (worauf?), о человеке — предлог + wen/wem (auf wen?).",
    tip_uk: "Учи дієслово одразу з прийменником і відмінком: warten auf + Akk., träumen von + Dat. Питаєш про річ — wo(r) + прийменник (worauf?), про людину — прийменник + wen/wem (auf wen?).",
  },

  {
    id: "a2_gr_004", level: "A2",
    title_de: "Konjunktionen: Hauptsatz oder Nebensatz? (weil, dass, obwohl …)",
    title_ru: "Союзы: куда идёт глагол? (weil, dass, obwohl…)",
    title_uk: "Сполучники: куди йде дієслово? (weil, dass, obwohl…)",
    explanation_de: `Konjunktionen verbinden zwei Sätze. Wichtig ist, <b>wo das konjugierte Verb steht</b>.
• <b>und, oder, aber, denn, sondern</b> verbinden zwei Hauptsätze. Sie stehen auf Position 0 und zählen nicht: das Verb bleibt auf <span style="color:#4ade80"><b>Position 2</b></span>. <em>Ich bleibe zu Hause, denn es <b>ist</b> kalt.</em>
• <b>weil, dass, wenn, ob, als, obwohl, damit, bevor, nachdem, während, sobald, seit, falls</b> leiten einen Nebensatz ein: das konjugierte Verb steht <span style="color:#fbbf24"><b>am Ende</b></span>. <em>Ich bleibe zu Hause, weil es kalt <b>ist</b>.</em>
• Steht der Nebensatz vorn, beginnt der Hauptsatz mit dem Verb (Verb, Verb): <em>Weil es kalt <b>ist</b>, <b>bleibe</b> ich zu Hause.</em>
• Vor dem Nebensatz steht immer ein Komma.`,
    explanation_ru: `Союз соединяет два предложения. Главное в немецком — <b>куда при этом уходит спрягаемый глагол</b>. Союзы бывают двух видов.

<strong>━━━ 1. und, oder, aber, denn, sondern — глагол на 2-м месте ━━━</strong>
Эти пять союзов стоят «на нулевом месте» — <b>не считаются</b>. После них обычное предложение, глагол на <span style="color:#4ade80"><b>2-м месте</b></span>:
<em>Ich bleibe zu Hause, <b>denn</b> es <b>ist</b> so kalt.</em>
<em>Ich möchte kommen, <b>aber</b> ich <b>habe</b> keine Zeit.</em>
Запомнить: <b>ADUSO</b> — <b>a</b>ber, <b>d</b>enn, <b>u</b>nd, <b>s</b>ondern, <b>o</b>der.

<strong>━━━ 2. weil, dass, wenn, ob… — глагол в конце ━━━</strong>
Остальные союзы начинают <b>придаточное предложение</b> (Nebensatz). Спрягаемый глагол уходит <span style="color:#fbbf24"><b>в самый конец</b></span>:
<table style="border-collapse:collapse;width:100%;text-align:left;font-size:15px;margin:6px 0">
<tr><td style="padding:6px;border:1px solid #2a2f4a;font-weight:800">главное предложение</td><td style="padding:6px;border:1px solid #2a2f4a;font-weight:800">союз … <b style="color:#fbbf24">глагол</b></td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a">Ich bleibe zu Hause,</td><td style="padding:6px;border:1px solid #2a2f4a"><b>weil</b> ich müde <b style="color:#fbbf24">bin</b>.</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a">Ich lerne Deutsch,</td><td style="padding:6px;border:1px solid #2a2f4a"><b>damit</b> ich arbeiten <b style="color:#fbbf24">kann</b>.</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a">Ich mache Hausaufgaben,</td><td style="padding:6px;border:1px solid #2a2f4a"><b>nachdem</b> ich gegessen <b style="color:#fbbf24">habe</b>.</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a">Ich rufe dich an,</td><td style="padding:6px;border:1px solid #2a2f4a"><b>wenn</b> ich nach Hause <b style="color:#fbbf24">komme</b>.</td></tr>
</table>
• С модальным глаголом и в Perfekt в конце стоит именно спрягаемая часть: …, weil ich arbeiten <b>muss</b> · …, weil ich krank gewesen <b>bin</b>.
• Отделяемая приставка в придаточном <b>не отделяется</b>: …, weil er früh <b>aufsteht</b>.
• Перед придаточным <b>всегда запятая</b>.

<strong>━━━ Придаточное впереди: «глагол, глагол» ━━━</strong>
Если предложение начинается с придаточного, оно занимает 1-е место. Главное предложение тогда начинается <b>сразу с глагола</b>:
<em>Weil ich müde <b>bin</b>, <b>bleibe</b> ich zu Hause.</em>
<em>Falls du Hilfe <b>brauchst</b>, <b>ruf</b> mich an.</em>

<strong>━━━ Похожие пары ━━━</strong>
• <b>weil</b> и <b>denn</b> — оба «потому что», но после weil глагол в конце, после denn — на 2-м месте.
• <b>als</b> — «когда» <u>один раз в прошлом</u> (Als ich ein Kind war…), <b>wenn</b> — «когда» <u>каждый раз</u> или в будущем, а ещё «если».
• <b>wenn</b> — «если» вообще, <b>falls</b> — «если вдруг, на случай если».
• <b>dass</b> — «что» (Ich hoffe, dass…), <b>ob</b> — «ли» (Ich weiß nicht, ob…).
• <b>sondern</b> — «а» только после отрицания (nicht / kein): Ich trinke keinen Tee, sondern Kaffee. В остальных случаях «а, но» — <b>aber</b>.
• <b>seit</b> — «с тех пор как» (союз), <b>seitdem</b> — «с тех пор» (наречие, глагол сразу после него: Seitdem <b>sind</b> wir Freunde).
• <b>deshalb, trotzdem, dann</b> — не союзы, а наречия: они сами занимают 1-е место, глагол сразу за ними: Es regnet, deshalb <b>bleibe</b> ich zu Hause.`,
    explanation_uk: `Сполучник з'єднує два речення. Головне в німецькій — <b>куди при цьому йде відмінюване дієслово</b>. Сполучники бувають двох видів.

<strong>━━━ 1. und, oder, aber, denn, sondern — дієслово на 2-му місці ━━━</strong>
Ці п'ять сполучників стоять «на нульовому місці» — <b>не рахуються</b>. Після них звичайне речення, дієслово на <span style="color:#4ade80"><b>2-му місці</b></span>:
<em>Ich bleibe zu Hause, <b>denn</b> es <b>ist</b> so kalt.</em>
<em>Ich möchte kommen, <b>aber</b> ich <b>habe</b> keine Zeit.</em>
Запам'ятати: <b>ADUSO</b> — <b>a</b>ber, <b>d</b>enn, <b>u</b>nd, <b>s</b>ondern, <b>o</b>der.

<strong>━━━ 2. weil, dass, wenn, ob… — дієслово в кінці ━━━</strong>
Решта сполучників починають <b>підрядне речення</b> (Nebensatz). Відмінюване дієслово йде <span style="color:#fbbf24"><b>в самий кінець</b></span>:
<table style="border-collapse:collapse;width:100%;text-align:left;font-size:15px;margin:6px 0">
<tr><td style="padding:6px;border:1px solid #2a2f4a;font-weight:800">головне речення</td><td style="padding:6px;border:1px solid #2a2f4a;font-weight:800">сполучник … <b style="color:#fbbf24">дієслово</b></td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a">Ich bleibe zu Hause,</td><td style="padding:6px;border:1px solid #2a2f4a"><b>weil</b> ich müde <b style="color:#fbbf24">bin</b>.</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a">Ich lerne Deutsch,</td><td style="padding:6px;border:1px solid #2a2f4a"><b>damit</b> ich arbeiten <b style="color:#fbbf24">kann</b>.</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a">Ich mache Hausaufgaben,</td><td style="padding:6px;border:1px solid #2a2f4a"><b>nachdem</b> ich gegessen <b style="color:#fbbf24">habe</b>.</td></tr>
<tr><td style="padding:6px;border:1px solid #2a2f4a">Ich rufe dich an,</td><td style="padding:6px;border:1px solid #2a2f4a"><b>wenn</b> ich nach Hause <b style="color:#fbbf24">komme</b>.</td></tr>
</table>
• З модальним дієсловом і в Perfekt у кінці стоїть саме відмінювана частина: …, weil ich arbeiten <b>muss</b> · …, weil ich krank gewesen <b>bin</b>.
• Відокремлюваний префікс у підрядному <b>не відокремлюється</b>: …, weil er früh <b>aufsteht</b>.
• Перед підрядним <b>завжди кома</b>.

<strong>━━━ Підрядне спереду: «дієслово, дієслово» ━━━</strong>
Якщо речення починається з підрядного, воно займає 1-ше місце. Головне речення тоді починається <b>одразу з дієслова</b>:
<em>Weil ich müde <b>bin</b>, <b>bleibe</b> ich zu Hause.</em>
<em>Falls du Hilfe <b>brauchst</b>, <b>ruf</b> mich an.</em>

<strong>━━━ Схожі пари ━━━</strong>
• <b>weil</b> і <b>denn</b> — обидва «бо, тому що», але після weil дієслово в кінці, після denn — на 2-му місці.
• <b>als</b> — «коли» <u>один раз у минулому</u> (Als ich ein Kind war…), <b>wenn</b> — «коли» <u>щоразу</u> або в майбутньому, а ще «якщо».
• <b>wenn</b> — «якщо» взагалі, <b>falls</b> — «якщо раптом, на випадок якщо».
• <b>dass</b> — «що» (Ich hoffe, dass…), <b>ob</b> — «чи» (Ich weiß nicht, ob…).
• <b>sondern</b> — «а» тільки після заперечення (nicht / kein): Ich trinke keinen Tee, sondern Kaffee. В інших випадках «а, але» — <b>aber</b>.
• <b>seit</b> — «відтоді як» (сполучник), <b>seitdem</b> — «відтоді» (прислівник, дієслово одразу після нього: Seitdem <b>sind</b> wir Freunde).
• <b>deshalb, trotzdem, dann</b> — не сполучники, а прислівники: вони самі займають 1-ше місце, дієслово одразу за ними: Es regnet, deshalb <b>bleibe</b> ich zu Hause.`,
    examples: [
      { de: "Ich bleibe zu Hause, weil ich müde bin.",          ru: "weil → глагол в конце." },
      { de: "Ich bleibe zu Hause, denn ich bin müde.",          ru: "denn → глагол на 2-м месте." },
      { de: "Weil ich müde bin, bleibe ich zu Hause.",          ru: "придаточное впереди → «глагол, глагол»." },
      { de: "Ich weiß nicht, ob er Zeit hat.",                  ru: "ob = «ли»." },
      { de: "Als ich ein Kind war, spielte ich viel draußen.",  ru: "als — один раз в прошлом." },
      { de: "Ich trinke keinen Tee, sondern Kaffee.",           ru: "sondern — после отрицания." },
    ],
    tip_de: "aber, denn, und, sondern, oder (ADUSO) → Verb auf Position 2. Alle anderen (weil, dass, wenn, ob, obwohl …) → Verb am Ende. Nebensatz vorn → Verb, Verb.",
    tip_ru: "aber, denn, und, sondern, oder (ADUSO) — глагол на 2-м месте. Все остальные (weil, dass, wenn, ob, obwohl…) — глагол в конце. Придаточное впереди — «глагол, глагол».",
    tip_uk: "aber, denn, und, sondern, oder (ADUSO) — дієслово на 2-му місці. Усі інші (weil, dass, wenn, ob, obwohl…) — дієслово в кінці. Підрядне спереду — «дієслово, дієслово».",
  },

  // ════════════════════════════════════════
  //  СЮДА ДОБАВЛЯЙ СВОИ ПРАВИЛА:
  // ════════════════════════════════════════

];
