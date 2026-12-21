# Contributing

Corrections and new phrases are welcome. Open an issue or a pull request.

## Conventions

- **Audience:** English-speaking beginners. Keep explanations short and concrete.
- **Everyday Indonesian:** what people say politely to someone they don't know well: *saya*, *tidak*,
  *Pak* and *Bu*. Casual words (*nggak*, *lagi*, *ngapain*) only where they are what everyone says, and say
  so. Avoid *Anda* outside forms and first meetings.
- **Spelling:** standard spelling (EYD). Write numbers as words.
- **The learner's name:** the only part that changes with the voice, `{Budi|Sari}`. In conversations, how
  you address the other person can change with theirs: `{>Mas|Mbak}`.
- **Pronunciation guide:** leave `rom` out; `app/lang.js` makes it from the spelling. A new word with a
  clear *e* (*énak*, *soré*) goes in its `CLEAR` list; a word said otherwise than the rules give goes in
  `SAID`.
- **Notes:** a note can have Indonesian in it, in [square brackets]; the Indonesian voice says that part.
- **Check your work:** `node tools/check_course.js` catches duplicates, mismatched forms and missing word
  meanings.
- **Accuracy:** if you're not a native speaker, say so in your pull request so a native speaker can review.
