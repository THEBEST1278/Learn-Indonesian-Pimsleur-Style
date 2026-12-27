// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Indonesian, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["buka", null, "Open"],
    ["hari ini tutup", null, "Closed today"],
    ["pintu keluar", null, "Exit"],
    ["toilet", null, "Toilet"],
    ["apotek", null, "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Sari introduces herself", kind: "An introduction", lines: [
    ["halo! nama saya Sari.", null, "Hello! My name is Sari."],
    ["saya tinggal di Jakarta.", null, "I live in Jakarta."],
    ["umur saya tiga puluh tahun, dan saya guru.", null, "I'm thirty, and I'm a teacher."],
    ["saya sudah menikah. anak saya dua.", null, "I'm married and I have two children."],
    ["saya suka musik.", null, "I like music."],
  ], questions: [
    ["How old is Sari?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["halo! maaf, saya terlambat.", null, "Hi! Sorry, I'm late."],
    ["hujan deras.", null, "It's raining a lot."],
    ["saya di bus.", null, "I'm on the bus."],
    ["sepuluh menit lagi saya sampai di kafe.", null, "I'll be at the café in ten minutes."],
    ["saya lapar sekali! sampai nanti!", null, "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["tolong pergi ke pasar.", null, "Please go to the market."],
    ["kita butuh roti, susu, dan telur.", null, "We need bread, milk and eggs."],
    ["dan tomat satu kilo.", null, "And a kilo of tomatoes."],
    ["jangan beli ikan: terlalu mahal.", null, "Don't buy fish: it's too expensive."],
    ["terima kasih! sampai nanti malam.", null, "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past", voice: "female", title: "A message from Bandung", kind: "A message", lines: [
    ["halo! sekarang saya di Bandung.", null, "Hi! I'm in Bandung now."],
    ["ini pertama kali saya ke sini, dan indah sekali.", null, "This is my first time here, and it's very beautiful."],
    ["kemarin saya pergi ke museum.", null, "Yesterday I went to the museum."],
    ["makanannya enak sekali, dan murah.", null, "The food is very good, and it's cheap."],
    ["besok hujan, jadi saya di hotel saja.", null, "Tomorrow it will rain, so I'm staying at the hotel."],
    ["aku kangen kamu!", null, "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["halo, sayang! apa kabar hari ini?", null, "Hello, my dear! How are you today?"],
    ["kata ibu, kamu demam.", null, "Your mum says you have a fever."],
    ["minum teh dan banyak tidur.", null, "Drink tea and sleep a lot."],
    ["besok jangan pergi ke kantor.", null, "Don't go to work tomorrow."],
    ["saya doakan kamu.", null, "I'm praying for you."],
    ["cepat sembuh, ya! Tuhan memberkati!", null, "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["suatu hari, Dewi pergi ke pasar.", null, "One day Dewi went to the market."],
    ["tiba-tiba dia bilang: \"dompet saya di mana?\"", null, "Suddenly she said: “Where is my wallet?”"],
    ["dia khawatir sekali.", null, "She was very worried."],
    ["seorang laki-laki bilang: \"ini dompet Anda?\"", null, "A man said: “Is this your wallet?”"],
    ["\"ya! terima kasih!\" kata Dewi.", null, "“Yes! Thank you!” said Dewi."],
    ["akhirnya dia senang. \"terima kasih, Tuhan!\"", null, "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Dewi go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
