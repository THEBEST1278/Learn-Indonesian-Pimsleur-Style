// Songs for the Song tab. Only words that are free to use: a word-building chant written for this app, two
// traditional songs from Maluku that everyone in Indonesia knows (Burung Kakatua and Rasa Sayange), and the
// first verse of the national anthem, Indonesia Raya, by Wage Rudolf Supratman (1928; he died in 1938).
// (A modern song needs its writer's permission; one without it can still be "words only", with
// sections: [], teaching its vocabulary while the lyrics are read at the source.)
//   sections: lines of th (Indonesian), en (meaning), gloss: [English, Indonesian] pairs in English order, so
//             the meaning lights up word by word. rom (pronunciation guide) comes from app/lang.js.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
window.SONGS = [
  {
    id: 'chant',
    title: 'Tulis, menulis, penulis',
    titleEn: 'The word-building chant',
    artist: 'A word-building chant · written for this app',
    source: '',
    video: '',
    about: 'Indonesian builds whole families of words from one short root: tulis, write; menulis, to write; penulis, a writer; tulisan, writing. Clap the root, then add the pieces around it.',
    sections: [
      { name: 'Chant', lines: [
        { th: 'Tulis, menulis, penulis, tulisan', en: 'write, to write, a writer, writing', gloss: [['write', 'Tulis'], ['to write', 'menulis'], ['a writer', 'penulis'], ['writing', 'tulisan']] },
        { th: 'Baca, membaca, pembaca, bacaan', en: 'read, to read, a reader, something to read', gloss: [['read', 'Baca'], ['to read', 'membaca'], ['a reader', 'pembaca'], ['something to read', 'bacaan']] },
        { th: 'Main, bermain, pemain, mainan', en: 'play, to play, a player, a toy', gloss: [['play', 'Main'], ['to play', 'bermain'], ['a player', 'pemain'], ['a toy', 'mainan']] },
        { th: 'Ajar, belajar, pelajar, pelajaran', en: 'teach, to learn, a pupil, a lesson', gloss: [['teach', 'Ajar'], ['to learn', 'belajar'], ['a pupil', 'pelajar'], ['a lesson', 'pelajaran']] },
        { th: 'Satu kata, banyak kata!', en: 'one word, many words!', gloss: [['one word', 'Satu kata'], ['many words', 'banyak kata']] },
      ] },
    ],
    words: [
      { id: 'song-writer', en: 'a writer', th: 'Penulis' },
      { id: 'song-reader', en: 'a reader', th: 'Pembaca' },
      { id: 'song-toy', en: 'a toy', th: 'Mainan' },
    ],
    more: [
      { id: 'song-lesson', en: 'a lesson', th: 'Pelajaran' },
      { id: 'song-word', en: 'a word', th: 'Kata' },
    ],
  },
  {
    id: 'kakatua',
    title: 'Burung Kakatua',
    titleEn: 'The Cockatoo',
    artist: 'A folk song from Maluku · traditional',
    source: '',
    video: '',
    about: 'The first song many Indonesian children learn, from the Maluku islands, the home of the cockatoo. The bird sits in the window, and Grandmother is so old that she has two teeth left. Letrum is just the sound of the drum.',
    sections: [
      { name: 'Verse', lines: [
        { th: 'Burung kakatua', en: 'the cockatoo', gloss: [['bird', 'Burung'], ['cockatoo', 'kakatua']] },
        { th: 'Hinggap di jendela', en: 'is perched at the window', gloss: [['is perched', 'Hinggap'], ['at', 'di'], ['the window', 'jendela']] },
        { th: 'Nenek sudah tua', en: 'Grandmother is already old', gloss: [['Grandmother', 'Nenek'], ['already', 'sudah'], ['old', 'tua']] },
        { th: 'Giginya tinggal dua', en: 'she has only two teeth left', gloss: [['her teeth', 'Giginya'], ['only left', 'tinggal'], ['two', 'dua']] },
      ] },
      { name: 'Chorus', lines: [
        { th: 'Letrum, letrum, letrum, o la la', en: 'letrum, letrum, letrum, oh la la', gloss: [['letrum', 'Letrum'], ['oh la la', 'o la la']] },
        { th: 'Letrum, letrum, letrum, o la la', en: 'letrum, letrum, letrum, oh la la', gloss: [['letrum', 'Letrum'], ['oh la la', 'o la la']] },
        { th: 'Letrum, letrum, letrum, o la la', en: 'letrum, letrum, letrum, oh la la', gloss: [['letrum', 'Letrum'], ['oh la la', 'o la la']] },
        { th: 'Burung kakatua', en: 'the cockatoo', gloss: [['bird', 'Burung'], ['cockatoo', 'kakatua']] },
      ] },
    ],
    words: [
      { id: 'song-bird', en: 'a bird', th: 'Burung' },
      { id: 'song-cockatoo', en: 'a cockatoo', th: 'Kakatua' },
      { id: 'song-perch', en: 'to perch, to land (a bird)', th: 'Hinggap' },
    ],
    more: [
      { id: 'song-her-teeth', en: 'her teeth', th: 'Giginya' },
    ],
  },
  {
    id: 'rasa',
    title: 'Rasa Sayange',
    titleEn: 'The Feeling of Love',
    artist: 'A folk song from Maluku · traditional',
    source: '',
    video: '',
    about: 'Everyone knows the chorus, and between the choruses anyone may add a pantun, an old four-line rhyme whose first two lines set the picture and whose last two say what is meant. This one is the best known: may we live long enough to meet again. Sayange is sayang, love, as it is sung in Maluku.',
    sections: [
      { name: 'Chorus', lines: [
        { th: 'Rasa sayange, rasa sayang sayange', en: 'the feeling of love, the feeling of love, love', gloss: [['the feeling', 'Rasa'], ['of love', 'sayange']] },
        { th: 'Lihat dari jauh, rasa sayang sayange', en: 'looking from afar, the feeling of love, love', gloss: [['looking', 'Lihat'], ['from', 'dari'], ['afar', 'jauh'], ['the feeling', 'rasa'], ['of love', 'sayang sayange']] },
      ] },
      { name: 'Pantun', lines: [
        { th: 'Kalau ada sumur di ladang', en: 'if there is a well in the field', gloss: [['if', 'Kalau'], ['there is', 'ada'], ['a well', 'sumur'], ['in the field', 'di ladang']] },
        { th: 'Boleh kita menumpang mandi', en: 'may we stop there to bathe', gloss: [['may', 'Boleh'], ['we', 'kita'], ['stop there', 'menumpang'], ['to bathe', 'mandi']] },
        { th: 'Kalau ada umurku panjang', en: 'if my life is long', gloss: [['if', 'Kalau'], ['my life', 'umurku'], ['is long', 'panjang']] },
        { th: 'Boleh kita berjumpa lagi', en: 'may we meet again', gloss: [['may', 'Boleh'], ['we', 'kita'], ['meet', 'berjumpa'], ['again', 'lagi']] },
      ] },
    ],
    words: [
      { id: 'song-feeling', en: 'a feeling; a taste', th: 'Rasa' },
      { id: 'song-well', en: 'a well', th: 'Sumur' },
      { id: 'song-field', en: 'a dry field', th: 'Ladang' },
    ],
    more: [
      { id: 'song-meet-again', en: 'to meet (warmly, or in a song)', th: 'Berjumpa' },
      { id: 'song-my-life', en: 'my age, my life', th: 'Umurku' },
    ],
  },
  {
    id: 'raya',
    title: 'Indonesia Raya',
    titleEn: 'Great Indonesia',
    artist: 'The national anthem of Indonesia · Wage Rudolf Supratman, 1928',
    source: '',
    video: '',
    about: 'First played in 1928 at a youth congress in Jakarta, on the violin and without its words, because the Dutch police were in the room. Indonesians call their country tanah air, land and water: a homeland of seventeen thousand islands.',
    sections: [
      { name: 'First verse', lines: [
        { th: 'Indonesia, tanah airku', en: 'Indonesia, my homeland', gloss: [['Indonesia', 'Indonesia'], ['my homeland', 'tanah airku']] },
        { th: 'Tanah tumpah darahku', en: 'the land where my blood was shed', gloss: [['the land', 'Tanah'], ['was shed', 'tumpah'], ['my blood', 'darahku']] },
        { th: 'Di sanalah aku berdiri', en: 'there is where I stand', gloss: [['there', 'Di sanalah'], ['I', 'aku'], ['stand', 'berdiri']] },
        { th: 'Jadi pandu ibuku', en: 'to be a guide for my motherland', gloss: [['to be', 'Jadi'], ['a guide', 'pandu'], ['my mother', 'ibuku']] },
        { th: 'Indonesia, kebangsaanku', en: 'Indonesia, my nationality', gloss: [['Indonesia', 'Indonesia'], ['my nationality', 'kebangsaanku']] },
        { th: 'Bangsa dan tanah airku', en: 'my nation and my homeland', gloss: [['nation', 'Bangsa'], ['and', 'dan'], ['my homeland', 'tanah airku']] },
        { th: 'Marilah kita berseru', en: 'let us call out together', gloss: [['let us', 'Marilah kita'], ['call out', 'berseru']] },
        { th: 'Indonesia bersatu', en: 'Indonesia is united', gloss: [['Indonesia', 'Indonesia'], ['is united', 'bersatu']] },
      ] },
    ],
    words: [
      { id: 'song-homeland', en: 'a homeland (land and water)', th: 'Tanah air' },
      { id: 'song-stand', en: 'to stand', th: 'Berdiri' },
      { id: 'song-nation', en: 'a nation, a people', th: 'Bangsa' },
    ],
    more: [
      { id: 'song-united', en: 'united', th: 'Bersatu' },
      { id: 'song-call-out', en: 'to call out', th: 'Berseru' },
    ],
  },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
