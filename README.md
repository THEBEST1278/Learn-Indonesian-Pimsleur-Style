# Learn Indonesian by Ear

*Belajar bahasa Indonesia lewat telinga*

A free, audio-first course in **Indonesian** (*bahasa Indonesia*, the everyday polite kind) for English
speakers. It works like Pimsleur and Anki combined: **you learn by listening and speaking, with no reading
required at the start**. Every phrase comes with a **pronunciation guide in English letters**: *selamat
pagi* is *suh-LA-mat PA-gee*, *cinta* is *CHEEN-ta*, and the stressed syllable is in capitals.

It is built from [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) by NewhopeLaw, by way of
Learn Hebrew by Ear, Learn Turkish by Ear and Learn Korean by Ear: the same method and engine, adapted
for Indonesian.

## How to use it

1. **Every day: Words.** Press Start. About 15 minutes.
2. **After each unit: Talk.** Its lesson puts the words in a conversation. Hands free, 20 to 30 minutes.
3. **From the second week: Sounds.** The letters that surprise, a few minutes a day.
4. **A few minutes, when you can: Listen › Tricky sounds.**

The **Today** card on the Words tab always says what's next. See [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## Pronunciation

- **The pronunciation guide** is made from the spelling by `app/lang.js`, so there is nothing to keep in
  step by hand. Indonesian is written almost exactly as it is said: *c* is ch, *ng* is the end of *sing*,
  *ngg* the middle of *finger*, *sy* is sh. The one thing the spelling hides is the *e*, which is a weak uh
  (*besar* *buh-SAR*) or a clear eh (*enak* *EH-nak*): the words with a clear one are listed in `CLEAR`.
  The stress is on the last syllable but one, or on the last when that one has the weak *e*. A short table
  (`SAID`) holds the words said otherwise.
- **Sounds** ([app/letters.js](app/letters.js)): 27 cards in 7 groups: the vowels, the two *e*'s, vowels
  together, letters that surprise, *ng*, *ngg* and *ny*, the ends of words, and reading it all. **Read**
  shows phrases you know by ear in Indonesian spelling.
- **Sounds › Word building** ([app/tones.js](app/tones.js)): 12 cards that show how small pieces make new
  words from a root (*tulis*, *menulis*, *penulis*, *tulisan*), and how *me-* changes to suit the word.
- **Listen › Tricky sounds:** 19 sets a sound apart: *c* or *j* (*cari* / *jari*), *t* or *d* (*tua* /
  *dua*), one vowel (*murah* / *merah* / *marah*), with or without *h* (*muda* / *mudah*), and words that
  sound alike (*kelapa* / *kepala*).

## The method

- **Words** is audio flashcards with spaced repetition. Every phrase has two cards: *What does this
  mean?* (Indonesian → English) and *How do you say…?* (English → Indonesian).
- **One register.** The course teaches *saya* and *tidak*, right with anyone, and *Pak*, *Bu*, *Mas* and
  *Mbak* in place of a word for you. The casual forms you will hear all day (*nggak*, *lagi*, *ngapain*)
  are taught next to them and marked. Indonesian doesn't change for a man or a woman, so both voices say the
  same words, apart from the learner's own name: Budi's or Sari's.
- **Talk** is a Pimsleur-style lesson for each unit, built around a conversation
  ([app/dialogues.js](app/dialogues.js)).
- **Word stories and families** (Words › Families): *ajar* in *belajar*, *pelajar* and *pelajaran*; *mata*,
  an eye, in *matahari*, the sun; and the words that sailed in from Sanskrit, Arabic, Portuguese and Dutch.
- **Songs:** a word-building chant, *Burung Kakatua*, *Rasa Sayange*, and the first verse of *Indonesia
  Raya*.

### The voices

Microsoft's Indonesian neural voices, Ardi (called Budi here) and Gadis (Sari), made with
[edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`). Recordings by native speakers
replace them phrase by phrase: record on [record.html](record.html), steps in
[docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Status

- **A1, Units 1 to 31** and **A2, Units 32 to 37**: 612 phrases, 37 conversations, 148 new sentences for
  listening, 4 songs, 27 sound cards, 12 word-building cards, 19 sound sets, 57 word stories and 16 word
  families.
- Every phrase should be checked by a native speaker: [docs/REVIEW.md](docs/REVIEW.md) lists the ones
  we are least sure of.

## Project layout

```
index.html              the app (the home page)
app/lang.js             everything about Indonesian the engine needs: voices, sound rules, pronunciation guide
app/course.js           course content: units and phrases  ← add material here
app/dialogues.js        a conversation for each unit's Talk lesson
app/lexicon.js          the meaning of each word, for the word card
app/letters.js          the sounds, for the Sounds tab
app/tones.js            the word-building cards and the sound sets for Tricky sounds
app/drills.js           sentences for Listen: New sentences, Build, Fill in the blank, Write what you hear
app/texts.js            short texts to read, with questions (Letters › Read)
app/etymology.js        word stories and word families
app/songs.js            the songs
app/app.js              player, scheduling, speech, sessions (from the Thai course)
audio/male, audio/female    computer voice recordings (tools/generate_audio.py)
audio/native            native speaker recordings (tools/add_native.py)
tools/id.py             the word rules the tools share with app/lang.js
worker/                 sync between devices (a Cloudflare Worker)
```

### Adding phrases

```js
I('want-tea', 'tea, please', 'Teh satu, ya.'),
I('my-name', 'my name is {Budi|Sari}', 'Nama saya {Budi|Sari}.'),   // the male voice's form | the female voice's form
```

Then:

```sh
pip install edge-tts
node tools/check_course.js          # catch mistakes: duplicates, word meanings
python tools/generate_audio.py      # computer voices for every new phrase
node tools/recording_list.js        # update the recording lists
sh tools/bump.sh                    # new version, so installed apps update themselves
```

## Anki deck

The whole course (not the songs) is also an Anki deck, with subdecks for the units, the sounds, the
conversations, the new sentences and the word families, and the same recordings (a native speaker's
where there is one). `.github/workflows/anki.yml` rebuilds it whenever the course or its audio changes
and attaches it to the [anki release](../../releases/tag/anki); the Words and Help tabs link to it. To
build it yourself: `pip install genanki && python tools/make_anki.py`.

## Publishing

Plain static files: nothing to build. **Settings › Pages**, branch `main`, folder `/ (root)`. Sync
between devices runs on a small Cloudflare Worker (`worker/`, `syncUrl` in `app/lang.js`); to redeploy:
`cd worker && npm install && npx wrangler deploy`.

## License

CC BY-SA 4.0, as the Thai course it is built from. See [LICENSE](LICENSE).
