# Учебник «Schritte international Neu 4» (A2.2) → db/textbook_a2b.js

Так же, как `tools/schritte3` (Schritte 3), только для уроков 8–14.

1. `s4_words.txt` — слова по темам (по смыслу): `@тема|эмодзи|DE|RU|UK`, затем `pos|артикль|слово|пример из учебника`.
2. `node s4_build.js --new` — какие слова новые (нет на сайте, в учебниках A1/A2.1, в неправильных глаголах и «Моих записях»).
3. `s4_tr.txt` — для новых: `ключ|RU|UK|перевод примера`; `@alias ключ=id` — привязать к существующему;
   `@new ключ` — отдельное слово, если такое написание уже есть, но смысл другой (das Eis «лёд» ≠ «мороженое»).
4. `node s4_build.js --ex` → `ex_s4.json`; разметка членов предложения:
   `python -X utf8 ../roles.py ex_s4.json roles_s4.json` (spaCy + de_core_news_lg). Ручные правки — `overrides_s4.txt`.
5. `node s4_build.js` — собирает `db/textbook_a2b.js`.

На сайте textbook_a2b.js грузится после textbook_a2.js и ДО notizen.js. Общие с «Моими записями» слова кладутся
в файл целиком (тот же id nz_…), поэтому после правок записей пересобрать: `../notizen/nz_build.js`, потом `s4_build.js`.
id новых слов — в `s4_ids.json` (tb4_NNN), их НЕ менять.
