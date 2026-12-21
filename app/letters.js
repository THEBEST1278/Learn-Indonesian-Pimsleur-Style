// Indonesian sounds and spelling, for the Sounds tab. Indonesian uses the English alphabet, and almost every
// letter has one sound, always, so once you know a handful of them you can read anything aloud. The one
// letter with two sounds is e. Each card teaches a sound: hear it, say it, and know which letters spell it.
//
// Each item is one sound.
//   th      – how it is written (shown big)
//   name    – a key word with it, said by the Indonesian voice
//   rom     – the key word in the pronunciation guide (from app/lang.js)
//   kind    – 'vowel', 'cons', 'end' or 'spell'
//   sound   – the sound in the guide, short: shown big on the card
//   say     – what the English narrator says about it
//   example – a phrase with it {th, en}
//   spell   – the letters that spell it, to light them up in the example
// Every example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (key, kind, th, name, sound, say, example, spell) => ({ id: 'L:' + key, th, name, kind, sound, say, example, spell: spell || [window.LANG.lower(th)] });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: 'vowels', title: 'Sounds 1 · Vowels',
        items: [
          S('a', 'vowel', 'a', 'apa', 'a', 'A is a, as in father, short and clear, even at the end of a word. Never the lazy uh of English sofa', ex('Apa kabar?', 'How are you?')),
          S('i', 'vowel', 'i', 'ini', 'ee', 'I is ee, as in see, but short', ex('Ini istri saya.', 'This is my wife.')),
          S('u', 'vowel', 'u', 'buku', 'oo', 'U is oo, as in food, but short. Never the yoo of music', ex('Satu buku.', 'One book.')),
          S('o', 'vowel', 'o', 'kopi', 'o', 'O is o, with rounded lips, and it stays still: don’t let it glide to oh-oo', ex('Kopi atau roti?', 'Coffee or bread?')),
        ],
      },
      {
        key: 'two-e', title: 'Sounds 2 · The two e’s',
        items: [
          S('e-weak', 'vowel', 'e', 'besar', 'uh', 'Most of the time e is a quick, weak uh, like the a of about: besar, big. In fast speech it almost disappears. The stress never likes to sit on it, so it moves to the next syllable: buh-SAR', ex('Empat kelapa besar.', 'Four big coconuts.'), ['e']),
          S('e-clear', 'vowel', 'é', 'enak', 'eh', 'In some words e is a clear eh, as in bed: enak, tasty. The spelling doesn’t show it, so learn it with the word: the guide in this course always writes it eh. Dictionaries write it é, as on this card, but nobody else does', ex('Sate ini enak.', 'This satay is good.'), ['é', 'e']),
        ],
      },
      {
        key: 'pairs', title: 'Sounds 3 · Two vowels together',
        items: [
          S('ai', 'vowel', 'ai', 'pantai', 'ai', 'At the end of a word, a and i run together, as in Thai: pantai, the beach. In quick speech you will hear pantay', ex('Saya mau ke pantai.', 'I want to go to the beach.')),
          S('au', 'vowel', 'au', 'pulau', 'ow', 'At the end of a word, a and u run together as ow, as in now: pulau, an island', ex('Pulau atau pantai?', 'An island or the beach?')),
          S('two-vowels', 'vowel', 'a·i, a·u', 'air', 'a-ee', 'In short words, and before a last consonant, the two vowels are two syllables: air, water, is A-eer; laut, the sea, is LA-oot; baik, good, is BA-eek', ex('Air laut.', 'Sea water.'), ['ai', 'au']),
        ],
      },
      {
        key: 'letters', title: 'Sounds 4 · Letters that surprise',
        items: [
          S('c', 'cons', 'c', 'cinta', 'ch', 'C is always ch, as in church: cinta, love, is CHEEN-ta. Never k, never s', ex('Saya cinta Indonesia.', 'I love Indonesia.')),
          S('r', 'cons', 'r', 'rumah', 'r', 'R is rolled, or tapped once with the tip of the tongue, and it is always said: rumah, a house; kabar, news', ex('Rumah saya di Surabaya.', 'My house is in Surabaya.')),
          S('g', 'cons', 'g', 'gigi', 'g', 'G is always hard, as in go, even before e and i: gigi, a tooth', ex('Pagi, Pak!', 'Morning, sir!')),
          S('sy', 'cons', 'sy', 'syukur', 'sh', 'Sy is sh, in words from Arabic: syukur, thanks to God. Many people say a plain s', ex('Syukur, saya sudah sembuh.', 'Thank God, I’m better.')),
          S('kh', 'cons', 'kh', 'khawatir', 'kh', 'Kh is the ch of Scottish loch, in words from Arabic. Many people just say h or k', ex('Jangan khawatir.', 'Don’t worry.')),
          S('v', 'cons', 'v, f', 'visa', 'f', 'V is said f: visa, FEE-sa. And f itself often turns into p: you will hear November as Nopember', ex('Perlu visa?', 'Do I need a visa?'), ['v', 'f']),
        ],
      },
      {
        key: 'nasals', title: 'Sounds 5 · ng, ngg and ny',
        items: [
          S('ng', 'cons', 'ng', 'dengan', 'ng', 'Ng is the end of sing, never with a g after it: dengan, with, is duh-NGAN', ex('Dengan teman saya.', 'With my friend.')),
          S('ng-start', 'cons', 'ng-', 'nggak', 'ng', 'It can also start a word. Say sing-ak without the si: ngak. Nggak, no, is the most useful word that does', ex('Nggak apa-apa.', 'Never mind.'), ['ngg']),
          S('ngg', 'cons', 'ngg', 'tinggal', 'ng-g', 'With a second g, you hear one: ngg is the ng-g of finger. Tinggal, to live, is TEENG-gal', ex('Saya tinggal di Inggris.', 'I live in England.')),
          S('ny', 'cons', 'ny', 'nyamuk', 'ny', 'Ny is one sound, the ñ of Spanish señor: nyamuk, a mosquito; banyak, many', ex('Banyak nyamuk.', 'There are a lot of mosquitoes.')),
        ],
      },
      {
        key: 'ends', title: 'Sounds 6 · Ends of words',
        items: [
          S('final-k', 'end', '-k', 'bapak', 'k', 'K at the end of a word is swallowed: stop the air in your throat, as in uh-oh, and never let the k out. Bapak, father; tidak, no', ex('Tidak, Pak.', 'No, sir.'), ['k']),
          S('final-ptk', 'end', '-p, -t', 'empat', 't', 'P and t at the end of a word are only closed, not popped: empat, four; lengkap, complete', ex('Empat tiket.', 'Four tickets.'), ['t']),
          S('final-h', 'end', '-h', 'rumah', 'h', 'H at the end of a word is a little breath, and it counts: rumah, a house. Leave it out and the word sounds cut off', ex('Rumah murah.', 'A cheap house.'), ['h']),
          S('puff', 'end', 'p, t, k', 'pintu', 'p', 'At the start of a word, p, t and k have no puff of air, as in English spin, still, skin: pintu, a door', ex('Tutup pintunya.', 'Close the door.'), ['p', 't', 'k']),
        ],
      },
      {
        key: 'spelling', title: 'Sounds 7 · Reading it all',
        items: [
          S('stress', 'spell', 'se-LA-mat', 'selamat', 'suh-LA-mat', 'The stress is light, on the last syllable but one: suh-LA-mat, ma-KA-nan. If that syllable has the weak e, it goes to the last: puhr-GEE, buh-SAR. If you get it wrong, nobody minds', ex('Selamat makan!', 'Enjoy your meal!'), ['la', 'ma']),
          S('twice', 'spell', '×2', 'jalan-jalan', 'twice', 'A word written twice with a hyphen is said twice. It can mean many, anak-anak, children, or a gentler, longer doing: jalan, to walk; jalan-jalan, to stroll. In messages people write jalan2', ex('Anak-anak suka jalan-jalan.', 'The children like going out.'), ['-']),
          S('nya', 'spell', '-nya', 'namanya', 'nya', 'The little ending -nya is his, her, its, and often just the: namanya, his name, her name, the name', ex('Siapa namanya?', 'What’s his name?'), ['nya']),
          S('letters-abc', 'spell', 'ATM', 'ATM', 'a-te-em', 'Letters said one by one have their own names, as in Dutch: a, be, ce, de, e, ef, ge, ha. So HP, a mobile phone, is ha-pe, and AC, air conditioning, is a-se', ex('Di mana ada ATM?', 'Where’s a cash machine?'), ['atm']),
        ],
      },
    ],
  };

  // The pronunciation guide comes from app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = window.LANG.romanize(it.name);
    it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
