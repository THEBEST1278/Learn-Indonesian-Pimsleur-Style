// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Indonesian, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
// node tools/check_course.js checks these too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S('greetings', ['Selamat malam, Pak.', 'Good evening, sir.'], ['Nama saya Dewi.', 'My name is Dewi.'], ['Selamat sore! Apa kabar?', 'Good afternoon! How are you?'], ['Terima kasih, Bu.', "Thank you, ma'am."]),
  S('getting-by', ['Maaf, tidak bisa.', "Sorry, I can't."], ['Saya mengerti sedikit.', 'I understand a little.'], ['Saya tidak tahu artinya.', "I don't know what it means."], ['Ini apa artinya?', 'What does this mean?']),
  S('numbers', ['Tiga ratus lima puluh.', 'Three hundred and fifty.'], ['Umur saya dua puluh lima tahun.', "I'm twenty-five."], ['Delapan belas.', 'Eighteen.'], ['Dua ribu.', 'Two thousand.']),
  S('money', ['Ini terlalu murah.', 'This is too cheap.'], ['Harganya dua juta.', 'The price is two million.'], ['Bisa bayar tunai?', 'Can I pay in cash?'], ['Lima belas ribu rupiah.', 'Fifteen thousand rupiah.']),
  S('want-have-can', ['Saya tidak punya pertanyaan.', "I don't have a question."], ['Saya perlu waktu.', 'I need time.'], ['Kamu punya air?', 'Do you have any water?'], ['Boleh saya bantu?', 'May I help?']),
  S('question-words', ['Kapan kamu bisa?', 'When can you?'], ['Siapa yang mau kopi?', 'Who wants coffee?'], ['Kenapa tidak?', 'Why not?'], ['Itu di mana?', 'Where is that?']),
  S('cafe', ['Es kopi susu satu.', 'One iced coffee with milk.'], ['Teh panas tanpa gula.', 'Hot tea without sugar.'], ['Mau makan di sini?', 'Do you want to eat here?'], ['Saya mau minum teh.', 'I want to drink tea.']),
  S('food', ['Ikan goreng ini enak.', 'This fried fish is good.'], ['Saya tidak lapar.', "I'm not hungry."], ['Ayamnya pedas sekali.', 'The chicken is very spicy.'], ['Nasinya sudah habis.', 'The rice is all gone.']),
  S('market', ['Yang hitam lebih bagus.', 'The black one is nicer.'], ['Pisang dua kilo, ya.', 'Two kilos of bananas, please.'], ['Tutup jam berapa?', 'What time do you close?'], ['Saya cari baju putih.', "I'm looking for a white shirt."]),
  S('directions', ['Hotelnya di depan pasar.', 'The hotel is in front of the market.'], ['Belok kanan di lampu merah.', 'Turn right at the traffic light.'], ['Pantainya jauh dari sini.', 'The beach is far from here.'], ['Museumnya di sebelah kiri.', 'The museum is on the left.']),
  S('transport', ['Busnya berangkat jam tujuh.', 'The bus leaves at seven.'], ['Saya mau naik kereta.', 'I want to take the train.'], ['Berhenti di depan hotel.', 'Stop in front of the hotel.'], ['Kapalnya sudah berangkat.', 'The boat has already left.']),
  S('airport', ['Koper saya yang hitam.', 'My suitcase is the black one.'], ['Pesawatnya jam sembilan.', 'The plane is at nine.'], ['Saya di sini tiga minggu.', "I'm here for three weeks."], ['Paspor saya hilang.', 'My passport is missing.']),
  S('hotel', ['Kamarnya di lantai dua.', 'The room is on the second floor.'], ['Tidak ada handuk.', 'There are no towels.'], ['Kipas anginnya rusak.', 'The fan is broken.'], ['Satu kamar untuk tiga malam.', 'One room for three nights.']),
  S('about-you', ['Dia guru bahasa Inggris.', "She's an English teacher."], ['Saya sudah lama di sini.', "I've been here a long time."], ['Kamu tinggal di Bali?', 'Do you live in Bali?'], ['Saya belajar di Jakarta.', 'I study in Jakarta.']),
  S('family', ['Kakak saya sudah menikah.', 'My older brother is married.'], ['Nenek saya tinggal di Bandung.', 'My grandmother lives in Bandung.'], ['Dia punya tiga anak.', 'He has three children.'], ['Suami saya orang Jawa.', 'My husband is Javanese.']),
  S('free-time', ['Saya sering menyanyi.', 'I often sing.'], ['Dia suka sepak bola.', 'He likes football.'], ['Ayo berenang!', "Let's swim!"], ['Saya belum pernah menyelam.', "I've never been diving."]),
  S('days', ['Besok hari Rabu.', 'Tomorrow is Wednesday.'], ['Kemarin hari Minggu.', 'Yesterday was Sunday.'], ['Sampai minggu depan!', 'See you next week!'], ['Bulan depan saya ke Bali.', "Next month I'm going to Bali."]),
  S('telling-time', ['Sekarang jam sembilan.', "It's nine o'clock now."], ['Saya makan jam setengah tujuh.', 'I eat at half past six.'], ['Sepuluh menit lagi.', 'Ten more minutes.'], ['Dua jam lagi.', 'In two hours.']),
  S('weather', ['Besok cerah.', 'Tomorrow will be sunny.'], ['Di sini tidak panas.', "It isn't hot here."], ['Kemarin hujan deras.', 'Yesterday it rained hard.'], ['Anginnya dingin.', 'The wind is cold.']),
  S('feelings', ['Dia malu sekali.', "He's very shy."], ['Jangan takut.', "Don't be scared."], ['Kami sangat senang.', "We're very happy."], ['Kenapa kamu marah?', 'Why are you angry?']),
  S('health', ['Anak saya demam.', 'My child has a fever.'], ['Gigi saya sakit sekali.', 'My tooth hurts a lot.'], ['Saya perlu obat batuk.', 'I need cough medicine.'], ['Dokternya belum datang.', "The doctor hasn't come yet."]),
  S('phone', ['Saya kirim fotonya nanti.', "I'll send the photo later."], ['Tidak ada sinyal di sini.', "There's no signal here."], ['Boleh pinjam HP kamu?', 'Can I borrow your phone?'], ['Telepon saya besok.', 'Call me tomorrow.']),
  S('city', ['Masjid itu indah.', 'That mosque is beautiful.'], ['Pasar malamnya ramai.', 'The night market is busy.'], ['Kantor posnya sudah tutup.', 'The post office is already closed.'], ['Candinya di belakang gunung.', 'The temple is behind the mountain.']),
  S('faith', ['Dia orang Kristen.', 'She is a Christian.'], ['Gereja itu tua sekali.', 'That church is very old.'], ['Saya berdoa setiap hari.', 'I pray every day.'], ['Kamu percaya kepada Tuhan?', 'Do you believe in God?']),
  S('manners', ['Tolong tunggu sebentar.', 'Please wait a moment.'], ['Silakan minum.', 'Please have a drink.'], ['Maaf, saya harus pulang.', 'Sorry, I have to go home.'], ['Tolong pakai sepatu.', 'Please put your shoes on.']),
  S('reactions', ['Betul, saya lupa.', "That's right, I forgot."], ['Mungkin besok.', 'Maybe tomorrow.'], ['Keren sekali!', 'Very cool!'], ['Sayang sekali, sudah tutup.', "What a pity, it's already closed."]),
  S('home', ['Kunci pintunya, ya.', 'Lock the door, please.'], ['Dapurnya kecil tapi bersih.', 'The kitchen is small but clean.'], ['Tolong buka jendelanya.', 'Please open the window.'], ['Dia sudah pulang.', "She's gone home already."]),
  S('problems', ['Mobil saya rusak.', 'My car is broken.'], ['Saya lupa nama kamu.', 'I forgot your name.'], ['Kunci saya hilang.', 'My key is missing.'], ['Motornya macet lagi.', 'The motorbike is stuck again.']),
  S('opinions', ['Saya tidak suka kopi.', "I don't like coffee."], ['Menurut saya terlalu mahal.', "I think it's too expensive."], ['Ini tidak penting.', "This isn't important."], ['Kami setuju.', 'We agree.']),
  S('work', ['Bos saya sedang rapat.', 'My boss is in a meeting.'], ['Dia bekerja di hotel.', 'He works at a hotel.'], ['Teman saya mencari kerja.', 'My friend is looking for work.'], ['Kantor saya jauh.', 'My office is far.']),
  S('describing', ['Rumah ini tua sekali.', 'This house is very old.'], ['Tas kamu berat!', 'Your bag is heavy!'], ['Mangga ini asam.', 'This mango is sour.'], ['Kamarnya kotor.', 'The room is dirty.']),
  S('past', ['Kemarin saya sakit.', 'Yesterday I was ill.'], ['Dia belum bangun.', "He hasn't got up yet."], ['Tadi pagi saya ke kantor.', 'This morning I went to the office.'], ['Tahun lalu kami menikah.', 'We got married last year.']),
  S('future', ['Saya akan belajar bahasa Jepang.', 'I will learn Japanese.'], ['Besok kita bertemu di kantor.', "Tomorrow we'll meet at the office."], ['Dia tidak akan datang.', "He won't come."], ['Kalau bisa, minggu depan.', 'If possible, next week.']),
  S('doing-now', ['Dia sedang mandi.', "He's having a shower."], ['Kami sedang makan.', "We're eating."], ['Saya sedang belajar menulis.', "I'm learning to write."], ['Bapak sedang bekerja.', 'Dad is working.']),
  S('comparing', ['Kereta lebih cepat dari bus.', 'The train is faster than the bus.'], ['Kopi ini kurang panas.', "This coffee isn't hot enough."], ['Rumah kami lebih kecil.', 'Our house is smaller.'], ['Ini yang paling enak.', 'This is the tastiest one.']),
  S('connectors', ['Saya capek tapi senang.', "I'm tired but happy."], ['Kalau panas, saya berenang.', "If it's hot, I swim."], ['Sesudah makan, kami pulang.', 'After eating, we went home.'], ['Saya tidak datang karena hujan.', "I didn't come because it was raining."]),
  S('story', ['Tiba-tiba hujan.', 'Suddenly it rained.'], ['Akhirnya kami sampai di pantai.', 'In the end we arrived at the beach.'], ['Raja itu punya dua anak.', 'The king had two children.'], ['Setelah itu saya pulang.', 'After that I went home.']),
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const set of window.SENTENCES) for (const it of set.items) if (!it[1]) it[1] = window.LANG.romanize(it[0]);
})();
