// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
// Indonesian is built on Malay, the trading language of the islands, and took in words from everyone who
// sailed in: Sanskrit with the first kingdoms, Arabic with Islam, Portuguese, Dutch, Chinese and English.
// It also builds its own words from a root with small pieces before and after: minum, drink; minuman, a drink.
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Indonesian, guide, meaning of the piece on its own]
//          (guide: null, from app/lang.js at the end of this file)
//   note:  optional; the story behind it, or other words built the same way
// The keys are the words as they appear in the course, in small letters.
// Every entry should be checked by a native speaker (docs/REVIEW.md).
window.ETYMOLOGY = {
  'matahari': { en: 'the sun', parts: [['mata', null, 'an eye'], ['hari', null, 'a day']], note: 'The eye of the day. English took the word in too: Mata Hari was the stage name of a Dutch dancer.' },
  'orang': { en: 'a person', parts: [['orang', null, 'a person']], note: 'Orang hutan, a person of the forest, is the orangutan: hutan is a forest.' },
  'terima': { en: 'receive', parts: [['terima', null, 'receive']], note: 'Terima kasih: receive love. The answer is sama-sama, the same to you.' },
  'kasih': { en: 'love, kindness; give', parts: [['kasih', null, 'love, kindness']], note: 'Everyday speech uses it for to give: kasih tahu, give to know, is to tell.' },
  'selamat': { en: 'safe and well; congratulations', parts: [['salama', 'SA-la-ma', 'Arabic: to be safe']], note: 'The same root as salam, peace, and Islam. Selamat pagi wishes you a safe morning.' },
  'kabar': { en: 'news', parts: [['khabar', 'KHA-bar', 'Arabic: news']], note: 'Apa kabar: what news?' },
  'maaf': { en: 'sorry; forgiveness', parts: [['ma‘af', 'ma-AF', 'Arabic: forgiven']] },
  'bahasa': { en: 'a language', parts: [['bhasha', 'BA-sha', 'Sanskrit: speech']], note: 'So bahasa alone is just language: call this one bahasa Indonesia, or Indonesian.' },
  'indonesia': { en: 'Indonesia', parts: [['Indos', 'EEN-dos', 'Greek: India'], ['nesos', 'NEH-sos', 'Greek: an island']], note: 'The islands of the Indies. The same ending as in Polynesia, many islands.' },
  'jakarta': { en: 'Jakarta', parts: [['jaya', null, 'victory (Sanskrit)'], ['karta', null, 'achieved (Sanskrit)']], note: 'Jayakarta, a complete victory, named after a battle won in 1527.' },
  'nama': { en: 'a name', parts: [['nama', 'NA-ma', 'Sanskrit: a name']], note: 'Sanskrit is a distant cousin of English, so nama and name really are the same word.' },
  'guru': { en: 'a teacher', parts: [['guru', 'GOO-roo', 'Sanskrit: a teacher']] },
  'warna': { en: 'a colour', parts: [['varna', 'VAR-na', 'Sanskrit: a colour']] },
  'kota': { en: 'a city', parts: [['kota', 'KO-ta', 'Sanskrit: a fort']] },
  'suami': { en: 'a husband', parts: [['svami', 'SVA-mee', 'Sanskrit: a lord, a master']] },
  'istri': { en: 'a wife', parts: [['stri', 'stree', 'Sanskrit: a woman']] },
  'keluarga': { en: 'a family', parts: [['kula', 'KOO-la', 'Sanskrit: a family'], ['varga', 'VAR-ga', 'Sanskrit: a group']] },
  'raja': { en: 'a king', parts: [['raja', 'RA-ja', 'Sanskrit: a king']] },
  'waktu': { en: 'time; when', parts: [['waqt', 'wakt', 'Arabic: time']] },
  'gereja': { en: 'a church', parts: [['igreja', 'ee-GREH-zha', 'Portuguese: a church']], note: 'Brought by Portuguese sailors and priests five hundred years ago, with Minggu, from domingo, Sunday.' },
  'alkitab': { en: 'the Bible', parts: [['al', 'al', 'Arabic: the'], ['kitab', 'kee-TAB', 'Arabic: a book']], note: 'The Bible has an Arabic name here, and kitab is an old or holy book of any faith.' },
  'jumat': { en: 'Friday', parts: [['jumu‘a', 'JOO-moo-a', 'Arabic: the gathering']], note: 'The day everyone gathers for prayers. Selasa, Rabu and Kamis are the Arabic third, fourth and fifth.' },
  'minggu': { en: 'Sunday; a week', parts: [['domingo', 'do-MEEN-go', 'Portuguese: Sunday']], note: 'From the Portuguese traders. With a small letter it is a whole week.' },
  'jendela': { en: 'a window', parts: [['janela', 'ja-NEH-la', 'Portuguese: a window']], note: 'Portuguese ships came for the spices and left words: meja, a table; sepatu, a shoe; gereja, a church.' },
  'sepatu': { en: 'a shoe', parts: [['sapato', 'sa-PA-too', 'Portuguese: a shoe']] },
  'bola': { en: 'a ball', parts: [['bola', 'BO-la', 'Portuguese: a ball']] },
  'gratis': { en: 'free of charge', parts: [['gratis', 'KHRA-tis', 'Dutch: free']], note: 'Dutch ruled here for centuries. It left the words of offices, machines and Europe’s kitchen: kantor, an office; handuk, a towel; rem, a brake.' },
  'kantor': { en: 'an office', parts: [['kantoor', 'kan-TOR', 'Dutch: an office']] },
  'handuk': { en: 'a towel', parts: [['handdoek', 'HAN-dook', 'Dutch: hand cloth']] },
  'halte': { en: 'a bus stop', parts: [['halte', 'HAL-tuh', 'Dutch: a stop']] },
  'apotek': { en: 'a pharmacy', parts: [['apotheek', 'a-po-TAKE', 'Dutch: a pharmacy']] },
  'bonnya': { en: 'the bill', parts: [['bon', 'bon', 'Dutch: a voucher, a receipt'], ['-nya', null, 'the']] },
  'teh': { en: 'tea', parts: [['te', 'teh', 'Hokkien Chinese: tea']], note: 'The same Hokkien word gave English its tea. Mi, noodles, and tahu, tofu, are Hokkien too.' },
  'mi': { en: 'noodles', parts: [['mi', 'mee', 'Hokkien Chinese: noodles']] },
  'kopi': { en: 'coffee', parts: [['koffie', 'KO-fee', 'Dutch: coffee']], note: 'And English calls a cup of it a java, after the island where it grew.' },
  'warung': { en: 'a food stall, a small shop', parts: [['warung', null, 'a stall (Javanese)']] },
  'batik': { en: 'batik', parts: [['batik', null, 'cloth drawn with wax (Javanese)']], note: 'One of the Indonesian words English borrowed, with orangutan, bamboo, gong and paddy, from padi.' },
  'sebelas': { en: 'eleven', parts: [['se-', null, 'one'], ['belas', null, 'teen']], note: 'One-teen. Then dua belas, two-teen, and on.' },
  'sepuluh': { en: 'ten', parts: [['se-', null, 'one'], ['puluh', null, 'a ten']] },
  'seratus': { en: 'a hundred', parts: [['se-', null, 'one'], ['ratus', null, 'a hundred']] },
  'seribu': { en: 'a thousand', parts: [['se-', null, 'one'], ['ribu', null, 'a thousand']] },
  'sembilan': { en: 'nine', parts: [['ambil', null, 'take']], note: 'One taken away from ten. Delapan, eight, hides two taken away.' },
  'makanan': { en: 'food', parts: [['makan', null, 'eat'], ['-an', null, 'the thing']], note: 'What you eat. Minuman, a drink; pakaian, clothes, from pakai, to wear.' },
  'kacamata': { en: 'glasses', parts: [['kaca', null, 'glass'], ['mata', null, 'an eye']], note: 'Eye glass. Mata air, the eye of the water, is a spring.' },
  'terdekat': { en: 'nearest', parts: [['ter-', null, 'the most'], ['dekat', null, 'near']] },
  'terbaik': { en: 'the best', parts: [['ter-', null, 'the most'], ['baik', null, 'good']] },
  'sebelum': { en: 'before', parts: [['se-', null, 'at the time of'], ['belum', null, 'not yet']] },
  'sesudah': { en: 'after', parts: [['se-', null, 'at the time of'], ['sudah', null, 'already']] },
  'menulis': { en: 'to write', parts: [['me-', null, 'doing it'], ['tulis', null, 'write']], note: 'The t melts into the n.' },
  'membaca': { en: 'to read', parts: [['me-', null, 'doing it'], ['baca', null, 'read']] },
  'menyapu': { en: 'to sweep', parts: [['me-', null, 'doing it'], ['sapu', null, 'a broom']], note: 'The s melts into ny. Before a vowel, me- becomes meng-, and in slang only the ng is left.' },
  'dicuri': { en: 'was stolen', parts: [['di-', null, 'it was done'], ['curi', null, 'steal']] },
  'perusahaan': { en: 'a company', parts: [['per-', null, 'the place or act of'], ['usaha', null, 'effort, business'], ['-an', null, 'the thing']] },
  'bantuan': { en: 'help', parts: [['bantu', null, 'to help'], ['-an', null, 'the thing']] },
  'liburan': { en: 'a holiday', parts: [['libur', null, 'to be off'], ['-an', null, 'the thing']] },
  'ketinggalan': { en: 'left behind', parts: [['ke-', null, 'it happened that'], ['tinggal', null, 'stay, be left'], ['-an', null, '(closes the pair)']] },
  'mahasiswa': { en: 'a university student', parts: [['maha', 'MA-ha', 'Sanskrit: great'], ['siswa', 'SEES-wa', 'a pupil']], note: 'A great pupil. The maha of maharaja, a great king.' },
  'alhamdulillah': { en: 'thank God', parts: [['al-hamdu', 'al-HAM-doo', 'Arabic: the praise'], ['lillah', 'leel-LAH', 'Arabic: is for God']] },
  'insyaallah': { en: 'God willing', parts: [['in sha', 'een SHA', 'Arabic: if He wills'], ['Allah', 'al-LAH', 'God']] },
};

// Families of words that share a root or a pattern: once you know it, you can guess the word.
window.ROOTS = [
  { root: 'ajar', en: 'teaching and learning', words: [['belajar', null, 'to learn'], ['mengajar', null, 'to teach'], ['pelajar', null, 'a pupil'], ['pelajaran', null, 'a lesson'], ['pengajar', null, 'a teacher, an instructor']] },
  { root: 'makan', en: 'eating', words: [['makan', null, 'to eat'], ['makanan', null, 'food'], ['pemakan', null, 'an eater'], ['rumah makan', null, 'a restaurant: an eating house']] },
  { root: 'minum', en: 'drinking', words: [['minum', null, 'to drink'], ['minuman', null, 'a drink'], ['peminum', null, 'a drinker'], ['air minum', null, 'drinking water']] },
  { root: 'jalan', en: 'a road; walking', words: [['jalan', null, 'a road; to walk'], ['jalan-jalan', null, 'to go for a stroll, to travel for fun'], ['berjalan', null, 'to walk'], ['perjalanan', null, 'a journey'], ['jalan kaki', null, 'to go on foot']] },
  { root: 'rumah', en: 'a house', words: [['rumah', null, 'a house'], ['rumah sakit', null, 'a hospital: a sick house'], ['rumah makan', null, 'a restaurant: an eating house'], ['perumahan', null, 'housing, a housing estate']] },
  { root: 'mata', en: 'an eye', words: [['mata', null, 'an eye'], ['matahari', null, 'the sun: the eye of the day'], ['kacamata', null, 'glasses: eye glass'], ['mata air', null, 'a spring: the eye of the water'], ['air mata', null, 'tears: water of the eyes']] },
  { root: 'air', en: 'water', words: [['air', null, 'water'], ['air panas', null, 'hot water'], ['air terjun', null, 'a waterfall: water that jumps down'], ['tanah air', null, 'a homeland: land and water']] },
  { root: 'hati', en: 'the liver, where Indonesians feel', words: [['hati', null, 'the liver; the heart'], ['hati-hati', null, 'careful'], ['sakit hati', null, 'hurt (in your feelings)'], ['baik hati', null, 'kind-hearted'], ['perhatian', null, 'attention']] },
  { root: 'orang', en: 'a person', words: [['orang', null, 'a person'], ['orang tua', null, 'parents; an old person'], ['orang asing', null, 'a foreigner'], ['orang Indonesia', null, 'an Indonesian'], ['seorang', null, 'one (person)']] },
  { root: 'kamar', en: 'a room', words: [['kamar tidur', null, 'a bedroom'], ['kamar mandi', null, 'a bathroom'], ['kamar kecil', null, 'the toilet: the small room'], ['kamar kosong', null, 'a free room']] },
  { root: 'main', en: 'playing', words: [['bermain', null, 'to play'], ['pemain', null, 'a player'], ['mainan', null, 'a toy'], ['permainan', null, 'a game']] },
  { root: 'baca, tulis', en: 'reading and writing', words: [['membaca', null, 'to read'], ['pembaca', null, 'a reader'], ['menulis', null, 'to write'], ['penulis', null, 'a writer'], ['tulisan', null, 'writing']] },
  { root: 'kerja', en: 'work', words: [['kerja', null, 'work'], ['bekerja', null, 'to work'], ['pekerja', null, 'a worker'], ['pekerjaan', null, 'a job']] },
  { root: 'jual, beli', en: 'selling and buying', words: [['menjual', null, 'to sell'], ['penjual', null, 'a seller'], ['membeli', null, 'to buy'], ['pembeli', null, 'a buyer'], ['jual beli', null, 'trade: sell-buy']] },
  { root: 'pulang, kembali', en: 'going back', words: [['pulang', null, 'to go home'], ['pulang pergi', null, 'there and back, a return ticket'], ['kembali', null, 'to come back'], ['kembalian', null, 'change (money)']] },
  { root: 'ke-…-an', en: 'the idea of it', words: [['kebersihan', null, 'cleanliness'], ['kesehatan', null, 'health'], ['kebaikan', null, 'goodness, kindness'], ['kemerdekaan', null, 'independence'], ['keindahan', null, 'beauty']] },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
