// Indonesian has no tones. The engine's tone tools (from the Thai course) stay switched off: check() never
// finds a tone. What is used here:
//   CHANGES – Sounds › Word building: how Indonesian makes new words from a root (tulis, write; menulis,
//             penulis, tulisan), one card for each pattern.
//   SOUNDS  – the pairs for Listen › Tricky sounds: words one sound apart; KINDS, their labels.
//   { key, title, note, words: [[Indonesian, pronunciation, meaning], ...] }   (pronunciation from the spelling)
// Every word should be checked by a native speaker (docs/REVIEW.md).
(function () {
  const R = th => (typeof window !== 'undefined' && window.LANG ? window.LANG.romanize(th) : require('./lang.js').romanize(th));
  const W = (th, en) => [th, R(th), en];
  const CHANGES = [
    { key: 'ber', title: 'ber-: to have, to do', note: 'Ber- makes a verb that needs no object: to be doing something, or to have it. In front of r, and in belajar, it changes a little.',
      words: [W('main', 'play'), W('bermain', 'to play'), W('nama', 'a name'), W('bernama', 'to be called'), W('ajar', 'teach'), W('belajar', 'to learn')] },
    { key: 'me', title: 'me-: doing something to it', note: 'Me- makes a verb that acts on something. Before l, m, n, r, w and y it is just me-.',
      words: [W('lihat', 'see'), W('melihat', 'to see'), W('masak', 'cook'), W('memasak', 'to cook'), W('rokok', 'a cigarette'), W('merokok', 'to smoke')] },
    { key: 'mem', title: 'mem-: b stays, p melts', note: 'Before b, me- becomes mem-. A p melts into the m: pakai, use; memakai.',
      words: [W('baca', 'read'), W('membaca', 'to read'), W('beli', 'buy'), W('membeli', 'to buy'), W('pakai', 'use, wear'), W('memakai', 'to use, to wear')] },
    { key: 'men', title: 'men-: c, d, j stay, t melts', note: 'Before c, d and j it is men-. A t melts into the n: tulis, write; menulis.',
      words: [W('cari', 'look for'), W('mencari', 'to look for'), W('dengar', 'hear'), W('mendengar', 'to hear'), W('tulis', 'write'), W('menulis', 'to write')] },
    { key: 'meng', title: 'meng-: vowels, g and h stay, k melts', note: 'Before a vowel, g and h it is meng-. A k melts into it: kirim, send; mengirim.',
      words: [W('ambil', 'take'), W('mengambil', 'to take'), W('ganti', 'change'), W('mengganti', 'to change'), W('kirim', 'send'), W('mengirim', 'to send')] },
    { key: 'meny', title: 'meny-: s melts', note: 'An s melts into ny: sapu, a broom; menyapu, to sweep. To look a verb up in a dictionary, take the ny off and put the s back.',
      words: [W('sapu', 'a broom'), W('menyapu', 'to sweep'), W('sewa', 'rent'), W('menyewa', 'to rent'), W('simpan', 'keep'), W('menyimpan', 'to keep')] },
    { key: 'di', title: 'di-: it is done', note: 'Di- turns the verb round: what was done, not who did it. Indonesians use it far more than English does. Joined to the word it is this di-; written apart, di is in or at: di rumah.',
      words: [W('curi', 'steal'), W('dicuri', 'to be stolen'), W('buat', 'make'), W('dibuat', 'to be made'), W('kirim', 'send'), W('dikirim', 'to be sent')] },
    { key: 'pe', title: 'pe-: the one who does it', note: 'Pe- is the person, or the tool, that does it. It melts letters the same way as me-.',
      words: [W('main', 'play'), W('pemain', 'a player'), W('tulis', 'write'), W('penulis', 'a writer'), W('jual', 'sell'), W('penjual', 'a seller')] },
    { key: 'an', title: '-an: the thing', note: '-an makes a thing out of a verb: what you eat, what you drink, what is written.',
      words: [W('makan', 'eat'), W('makanan', 'food'), W('minum', 'drink'), W('minuman', 'a drink'), W('tulis', 'write'), W('tulisan', 'writing')] },
    { key: 'ke-an', title: 'ke-…-an: the idea of it', note: 'Wrapped around a word, ke- and -an make an idea: beautiful, beauty; clean, cleanliness. With some verbs it is something that happened to you: ketinggalan, left behind.',
      words: [W('indah', 'beautiful'), W('keindahan', 'beauty'), W('bersih', 'clean'), W('kebersihan', 'cleanliness'), W('sehat', 'healthy'), W('kesehatan', 'health')] },
    { key: 'ter', title: 'ter-: the most', note: 'Ter- before a describing word is the most. Before a verb it is by accident: tertidur, to fall asleep without meaning to.',
      words: [W('besar', 'big'), W('terbesar', 'the biggest'), W('baik', 'good'), W('terbaik', 'the best'), W('tidur', 'sleep'), W('tertidur', 'to fall asleep')] },
    { key: 'twice', title: 'Said twice', note: 'Twice is many, or a gentle, unhurried doing.',
      words: [W('anak', 'a child'), W('anak-anak', 'children'), W('teman', 'a friend'), W('teman-teman', 'friends'), W('lihat', 'see'), W('lihat-lihat', 'to look around')] },
  ];

  // Words one sound apart, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'nasal-1', kind: 'nasal', title: 'm or ng', words: [W('malam', 'night'), W('malang', 'unlucky')] },
    { key: 'nasal-2', kind: 'nasal', title: 'm or ng', words: [W('dalam', 'in; deep'), W('dalang', 'a puppet master')] },
    { key: 'cj-1', kind: 'cj', title: 'c or j', words: [W('cari', 'look for'), W('jari', 'a finger')] },
    { key: 'voice-1', kind: 'voice', title: 'p or b', words: [W('pagi', 'morning'), W('bagi', 'divide; for')] },
    { key: 'voice-2', kind: 'voice', title: 'p or b', words: [W('paru', 'a lung'), W('baru', 'new')] },
    { key: 'voice-3', kind: 'voice', title: 't or d', words: [W('tua', 'old'), W('dua', 'two')] },
    { key: 'voice-4', kind: 'voice', title: 'k or g', words: [W('kali', 'a time, an occasion'), W('gali', 'dig')] },
    { key: 'end-1', kind: 'end', title: 'the last sound', words: [W('kapan', 'when'), W('kapal', 'a ship')] },
    { key: 'end-2', kind: 'end', title: 'the last sound', words: [W('empat', 'four'), W('tempat', 'a place')] },
    { key: 'end-3', kind: 'end', title: 'with or without h', words: [W('muda', 'young'), W('mudah', 'easy')] },
    { key: 'end-4', kind: 'end', title: 'with or without h', words: [W('dara', 'a maiden; a pigeon'), W('darah', 'blood')] },
    { key: 'end-5', kind: 'end', title: 'with or without k', words: [W('bapa', 'father (old, in church)'), W('bapak', 'father, sir')] },
    { key: 'vowel-1', kind: 'vowel', title: 'one vowel apart', words: [W('murah', 'cheap'), W('merah', 'red'), W('marah', 'angry')] },
    { key: 'vowel-2', kind: 'vowel', title: 'one vowel apart', words: [W('sini', 'here'), W('sana', 'there')] },
    { key: 'vowel-3', kind: 'vowel', title: 'one vowel apart', words: [W('bulan', 'the moon; a month'), W('bukan', 'is not (a thing)')] },
    { key: 'vowel-4', kind: 'vowel', title: 'weak or clear e', words: [W('besar', 'big'), W('besok', 'tomorrow')] },
    { key: 'alike-1', kind: 'alike', title: 'easy to mix up', words: [W('kelapa', 'a coconut'), W('kepala', 'a head')] },
    { key: 'alike-2', kind: 'alike', title: 'easy to mix up', words: [W('belum', 'not yet'), W('sebelum', 'before')] },
    { key: 'alike-3', kind: 'alike', title: 'easy to mix up', words: [W('teman', 'a friend'), W('taman', 'a park')] },
  ];
  const KINDS = { nasal: 'm or ng', cj: 'c or j', voice: 'p or b, t or d, k or g', end: 'the last sound', vowel: 'one vowel apart', alike: 'words that sound alike' };

  const api = {
    check: () => null,
    tagFor: () => '',
    CONTRASTS: [], CHANGES, SOUNDS, KINDS,
    CHART: { heads: [], cols: [], rows: {} },
    LIST: [], LABEL: {}, SHORT: {}, CONTOUR: {}, TONE_NAMES: {}, TONE_HOW: {}, TONE_SHORT: {}, BY_SYLLABLE: true,
    SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {},
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
