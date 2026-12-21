# Checking the Indonesian: a guide for native speakers

The course was written by a non-native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would people in Indonesia actually say it this way?** The course teaches polite everyday speech:
   *saya*, *tidak*, and *Pak*, *Bu*, *Mas* or *Mbak* rather than a word for you, with a few casual words
   (*nggak*, *lagi*, *ngapain*) marked as such. If people would say it differently, change it.
2. **The pronunciation guide** under each phrase (*terima kasih* → *tuh-REE-ma KA-seeh*). It is made by
   rules in [app/lang.js](../app/lang.js). The one thing the spelling hides is the *e*: words with a clear
   *é* are listed in `CLEAR` there (*énak*, *bésok*), and every other *e* is read as the weak one. Add or
   remove a word if it is in the wrong group.
3. **The English meaning** and the short notes the narrator reads.
4. **The computer voice.** Listen to the phrase in the app: if the voice says a word wrong, note it. A
   recording of yours (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `hello`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **The sounds** in [app/letters.js](../app/letters.js): the key words and how each sound is described
  for an English speaker.
- **Word building and the sound sets** in [app/tones.js](../app/tones.js).
- **New sentences** in [app/drills.js](../app/drills.js): short sentences built from known words.
- **Word stories and families** in [app/etymology.js](../app/etymology.js). Please flag any that are wrong.
- **Songs** in [app/songs.js](../app/songs.js).
- **Word meanings** in [app/lexicon.js](../app/lexicon.js).

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| `your-name`, `your-name-friend` | *Siapa nama Anda?* for strangers and *Siapa nama kamu?* for friends: or is *Namanya siapa?* what people say? |
| `nice-to-meet` | *Senang bertemu denganmu*: natural between people who have just met? |
| `what-job` | *Kerja di mana?* for "what do you do?" |
| `can-less` | *Bisa kurang?* to bargain: natural? |
| `left-side` | *Kiri, Pak!* to get out of an angkot: still heard outside West Java? |
| `cant-hear` | *Suaranya tidak kedengaran*: or *nggak kedengeran* in speech? |
| `is-dewi-there` | *Dewinya ada?* on the phone |
| `proud` | *Saya bangga sama kamu*: does *saya* with *kamu* sound right, or should it be *aku*? |
| `caught-cold` | *Saya masuk angin*: is the explanation fair? |
| `what-yesterday`, `what-tomorrow` | *ngapain* with a friend: right register for a beginner? |
| `slept-well` | *Tidurnya nyenyak?* |
| `good-luck` | *Semangat!* taught as "good luck, keep going" |
| the guide | The clear and the weak *e*: *hebat*, *kempis*, *pilek*, *pekan*, *kemerdekaan*, *halte* |
| `rasa` (song) | The words of *Rasa Sayange* and its pantun as most people sing them? |
| `raya` (song) | The first verse of the anthem, letter for letter? |
| `chant` (song) | *Tulis, menulis, penulis*: a chant written for this course. Natural? |
