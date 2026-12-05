"use strict";
/* ===================== DATA ===================== */
const TINGKAT=[
 ["Pondasi: mengenal kata","Isim, fi'il, harf dan ciri-cirinya"],
 ["Jumlah ismiyyah dan i'rab","Mubtada', khabar, jar, idhafah, sifat"],
 ["Fi'il dan jumlah fi'liyyah","Madhi, mudhari', amr, fa'il, maf'ul"],
 ["Amil pengubah","Kana, inna, nashab dan jazm"],
 ["Sharaf","Wazan dan perubahan bentuk kata"],
 ["Membaca kitab","Langkah membaca, makna gandul, istilah kitab"],
 ["Pelengkap kalimat","Maf'ul muthlaq, zharaf, hal, tamyiz, istitsna, munada"],
 ["Pengikut dan isim khusus","Athaf, taukid, badal, isim dengan i'rab istimewa"],
 ["Sharaf lanjutan","Fi'il berhuruf illat dan perubahannya"]
];
// [tingkat, judul, istilah Arab, [paragraf], [[contoh, arti]], [[soal,[benar,salah,salah],penjelasan]]]
const L=[
[0,"Kata Arab hanya tiga jenis","الْكَلِمَةُ",
 ["Semua kata Arab masuk salah satu dari tiga jenis: isim (kata benda dan sifat), fi'il (kata kerja), dan harf (kata tugas).",
  "Isim punya makna tanpa terikat waktu. Fi'il menunjukkan pekerjaan yang terikat waktu: lampau, sekarang, atau perintah. Harf baru bermakna jika bersambung dengan kata lain.",
  "Inilah langkah pertama membaca kitab gundul: tebak dulu jenis tiap kata, karena harakat akhirnya bergantung pada jenisnya."],
 [["كِتَابٌ","buku (isim)"],["كَتَبَ","telah menulis (fi'il)"],["فِي","di dalam (harf)"]],
 [["Kata ذَهَبَ (telah pergi) termasuk…",["fi'il","isim","harf"],"Ia menunjukkan pekerjaan di waktu lampau."],
  ["Kata مِنْ (dari) termasuk…",["harf","isim","fi'il"],"مِنْ baru bermakna bila disambung kata lain."],
  ["Kata مَسْجِدٌ termasuk…",["isim","fi'il","harf"],"Nama tempat, tidak terikat waktu."]]],
[0,"Tanda-tanda isim","عَلَامَاتُ الِاسْمِ",
 ["Isim dikenali dari empat tanda: bisa diawali ال, bisa bertanwin, bisa didahului huruf jar, dan bisa berharakat kasrah di akhir.",
  "Dalam teks gundul tanwin tidak tertulis. Jadi penolong utama Anda adalah ال di depan kata dan huruf jar sebelum kata.",
  "Satu pengecualian yang menguntungkan: tanwin fathah tetap terlihat karena ada alif tambahan di akhir, seperti كتابا."],
 [["الْبَيْتُ","rumah itu (ada ال)"],["فِي بَيْتٍ","di sebuah rumah (didahului huruf jar)"],["رَجُلٌ","seorang lelaki (bertanwin)"]],
 [["Mana yang pasti isim?",["الْقَلَمُ","يَكْتُبُ","لَمْ"],"ال hanya masuk pada isim."],
  ["Kata yang terletak setelah huruf jar selalu…",["isim","fi'il","harf"],"Huruf jar tidak pernah masuk pada fi'il."],
  ["Di teks gundul tertulis كتابا dengan alif di akhir. Itu tanda…",["tanwin fathah (nashab)","tanwin dhammah (rafa')","fi'il madhi"],"Alif tambahan adalah bekas tanwin fathah."]]],
[0,"Mudzakkar dan muannats","الْمُذَكَّرُ وَالْمُؤَنَّثُ",
 ["Setiap isim berjenis mudzakkar (laki-laki) atau muannats (perempuan). Tanda muannats yang paling umum adalah ta' marbuthah ة di akhir kata.",
  "Ada juga muannats tanpa tanda yang harus dihafal, misalnya شَمْسٌ (matahari), أَرْضٌ (bumi), نَارٌ (api), dan anggota badan berpasangan seperti يَدٌ (tangan).",
  "Jenis ini penting karena sifat, khabar, dan fi'il harus menyesuaikan dengan isimnya."],
 [["طَالِبٌ ، طَالِبَةٌ","siswa, siswi"],["مُسْلِمٌ ، مُسْلِمَةٌ","muslim, muslimah"],["الشَّمْسُ طَالِعَةٌ","matahari itu terbit"]],
 [["Kata مَدْرَسَةٌ adalah…",["muannats","mudzakkar","harf"],"Diakhiri ta' marbuthah."],
  ["Mana yang muannats walaupun tanpa ة?",["أَرْضٌ","قَلَمٌ","بَابٌ"],"أَرْضٌ termasuk muannats sama'i (dihafal)."],
  ["Bentuk muannats dari كَبِيرٌ adalah…",["كَبِيرَةٌ","كَبِيرُونَ","كَبِيرَانِ"],"Cukup tambah ة."]]],
[0,"Mufrad, mutsanna, jamak","الْمُفْرَدُ وَالْمُثَنَّى وَالْجَمْعُ",
 ["Mufrad berarti satu. Mutsanna berarti dua, dengan tambahan انِ saat rafa' dan يْنِ saat nashab atau jar.",
  "Jamak mudzakkar salim berakhiran ونَ (rafa') atau ينَ (nashab dan jar). Jamak muannats salim berakhiran ات. Jamak taksir berubah bentuknya dan harus dihafal, seperti كِتَابٌ menjadi كُتُبٌ.",
  "Kabar baik bagi pembaca gundul: akhiran ون dan ين tertulis dengan huruf, jadi i'rabnya langsung terlihat tanpa menebak."],
 [["مُسْلِمَانِ","dua orang muslim"],["مُسْلِمُونَ","orang-orang muslim (rafa')"],["مُسْلِمَاتٌ","para muslimah"],["كُتُبٌ","buku-buku"]],
 [["Kata مُسْلِمِينَ menunjukkan keadaan…",["nashab atau jar","rafa'","jazm"],"Ya' adalah tanda nashab dan jar pada jamak mudzakkar salim."],
  ["Jamak dari كِتَابٌ adalah…",["كُتُبٌ","كِتَابُونَ","كِتَابَانِ"],"Jamak taksir, dihafal."],
  ["طَالِبَانِ berarti…",["dua siswa","banyak siswa","seorang siswa"],"Akhiran انِ adalah tanda mutsanna."]]],
[0,"Ma'rifah dan nakirah","الْمَعْرِفَةُ وَالنَّكِرَةُ",
 ["Nakirah adalah isim yang umum, seperti رَجُلٌ (seorang lelaki). Ma'rifah adalah isim yang sudah tertentu.",
  "Yang termasuk ma'rifah: isim ber-ال, nama orang atau tempat, dhamir (kata ganti), isim isyarah seperti هٰذَا, isim maushul seperti الَّذِي, dan isim yang disandarkan kepada ma'rifah.",
  "Aturan yang selalu berlaku: isim ber-ال tidak pernah bertanwin."],
 [["كِتَابٌ","sebuah buku (nakirah)"],["الْكِتَابُ","buku itu (ma'rifah)"],["كِتَابُ زَيْدٍ","buku Zaid (ma'rifah karena disandarkan)"]],
 [["Mengapa الْبَيْتُ tidak boleh dibaca dengan tanwin?",["ال dan tanwin tidak pernah berkumpul","karena ia fi'il","karena ia muannats"],""],
  ["Mana yang nakirah?",["قَلَمٌ","هٰذَا","مُحَمَّدٌ"],"هٰذَا isim isyarah dan مُحَمَّدٌ nama, keduanya ma'rifah."],
  ["كِتَابُ الْأُسْتَاذِ ma'rifah karena…",["disandarkan kepada isim ma'rifah","bertanwin","diawali huruf jar"],""]]],
[1,"I'rab: empat keadaan akhir kata","الْإِعْرَابُ",
 ["I'rab adalah perubahan akhir kata karena kedudukannya dalam kalimat. Ada empat: rafa' (tanda asalnya dhammah), nashab (fathah), jar (kasrah), dan jazm (sukun).",
  "Jar hanya masuk pada isim. Jazm hanya masuk pada fi'il. Rafa' dan nashab masuk pada keduanya.",
  "Kata yang akhirnya tidak pernah berubah disebut mabni, misalnya semua harf, dhamir, dan fi'il madhi.",
  "Membaca gundul pada intinya adalah menentukan kedudukan tiap kata, lalu memberi harakat akhir yang sesuai."],
 [["جَاءَ زَيْدٌ","Zaid datang (rafa')"],["رَأَيْتُ زَيْدًا","saya melihat Zaid (nashab)"],["مَرَرْتُ بِزَيْدٍ","saya melewati Zaid (jar)"]],
 [["Tanda asal rafa' adalah…",["dhammah","fathah","kasrah"],""],
  ["Jar hanya masuk pada…",["isim","fi'il","harf"],""],
  ["Kata yang akhirnya tidak pernah berubah disebut…",["mabni","mu'rab","majrur"],""]]],
[1,"Mubtada' dan khabar","الْمُبْتَدَأُ وَالْخَبَرُ",
 ["Jumlah ismiyyah adalah kalimat yang diawali isim. Unsurnya dua: mubtada' (yang diterangkan) dan khabar (yang menerangkan). Keduanya rafa'.",
  "Mubtada' biasanya ma'rifah dan khabar biasanya nakirah. Khabar mengikuti mubtada' dalam jenis dan jumlah.",
  "Ciri di teks gundul: isim ber-ال di awal kalimat lalu diikuti isim tanpa ال. Baca keduanya dengan dhammah."],
 [["الْعِلْمُ نُورٌ","ilmu itu cahaya"],["الْمَسْجِدُ كَبِيرٌ","masjid itu besar"],["الطَّالِبَةُ مُجْتَهِدَةٌ","siswi itu rajin"]],
 [["Harakat akhir mubtada' dan khabar adalah…",["keduanya dhammah","dhammah lalu fathah","fathah lalu dhammah"],"Keduanya marfu'."],
  ["Lengkapi: الْبَيْتُ … (rumah itu besar)",["كَبِيرٌ","كَبِيرًا","كَبِيرٍ"],"Khabar marfu'."],
  ["Dalam الْمُعَلِّمَةُ حَاضِرَةٌ, khabarnya muannats karena…",["mengikuti mubtada'","didahului huruf jar","ia fi'il"],""]]],
[1,"Huruf jar","حُرُوفُ الْجَرِّ",
 ["Huruf jar membuat isim sesudahnya majrur, yaitu berharakat kasrah. Yang paling sering: مِنْ (dari), إِلَى (ke), عَنْ (dari, tentang), عَلَى (atas), فِي (di), بِ (dengan), لِ (untuk, milik), كَ (seperti).",
  "Huruf بِ, لِ dan كَ ditulis menempel pada kata sesudahnya.",
  "Begitu melihat huruf jar di teks gundul, kata sesudahnya langsung kasrah. Ini aturan termudah dan yang paling sering Anda pakai.",
  "Gabungan huruf jar dan isimnya bisa menempati posisi khabar, seperti الْكِتَابُ عَلَى الْمَكْتَبِ (buku itu di atas meja)."],
 [["فِي الْمَسْجِدِ","di masjid"],["إِلَى الْمَدْرَسَةِ","ke sekolah"],["بِالْقَلَمِ","dengan pena"],["الْحَمْدُ لِلّٰهِ","segala puji milik Allah"]],
 [["Bacaan yang benar setelah مِنَ adalah…",["الْبَيْتِ","الْبَيْتُ","الْبَيْتَ"],"Isim setelah huruf jar majrur."],
  ["Mana yang huruf jar?",["عَلَى","هُوَ","قَدْ"],""],
  ["لِلطَّالِبِ artinya…",["untuk atau milik siswa itu","dari siswa itu","siswa itu pergi"],""]]],
[1,"Idhafah","الْإِضَافَةُ",
 ["Idhafah adalah gabungan dua isim yang bermakna kepunyaan: mudhaf (yang disandarkan) dan mudhaf ilaih (tempat bersandar).",
  "Mudhaf tidak boleh ber-ال dan tidak boleh bertanwin. Harakatnya mengikuti kedudukannya dalam kalimat. Mudhaf ilaih selalu jar.",
  "Ciri di teks gundul: isim tanpa ال langsung diikuti isim ber-ال. Kemungkinan besar itu idhafah.",
  "Nun pada mutsanna dan jamak dibuang ketika menjadi mudhaf, seperti مُعَلِّمُو الْمَدْرَسَةِ (para guru sekolah itu)."],
 [["كِتَابُ الطَّالِبِ","buku siswa itu"],["بَابُ الْمَسْجِدِ","pintu masjid"],["رَسُولُ اللهِ","utusan Allah"],["طَلَبُ الْعِلْمِ","menuntut ilmu"]],
 [["Mudhaf ilaih selalu…",["majrur","marfu'","manshub"],""],
  ["Bacaan yang benar adalah…",["بَابُ الْبَيْتِ","بَابٌ الْبَيْتِ","الْبَابُ الْبَيْتِ"],"Mudhaf tanpa ال dan tanpa tanwin."],
  ["Dalam فِي بَيْتِ اللهِ, kata بَيْتِ kasrah karena…",["didahului huruf jar","ia mudhaf ilaih","ia khabar"],"بَيْتِ majrur oleh فِي sekaligus menjadi mudhaf bagi lafaz Allah."]]],
[1,"Na'at: sifat","النَّعْتُ",
 ["Na'at (sifat) terletak setelah isim yang disifati dan mengikutinya dalam empat hal: i'rab, jenis, jumlah, serta ma'rifah atau nakirahnya.",
  "Bedakan dengan khabar. الْبَيْتُ الْكَبِيرُ berarti rumah yang besar itu dan belum menjadi kalimat. الْبَيْتُ كَبِيرٌ berarti rumah itu besar dan sudah menjadi kalimat.",
  "Di teks gundul: dua isim berurutan yang sama-sama ber-ال atau sama-sama tanpa ال biasanya adalah isim dan sifatnya. Beri harakat akhir yang sama."],
 [["رَجُلٌ صَالِحٌ","seorang lelaki yang saleh"],["الْمَدْرَسَةُ الْكَبِيرَةُ","sekolah yang besar itu"],["فِي الْمَسْجِدِ الْجَامِعِ","di masjid jami'"]],
 [["الْكِتَابُ الْجَدِيدُ artinya…",["buku yang baru itu","buku itu baru","bukunya orang baru"],"Sama-sama ber-ال, jadi sifat, bukan khabar."],
  ["Lengkapi: قَرَأْتُ كِتَابًا …",["مُفِيدًا","مُفِيدٌ","الْمُفِيدَ"],"Sifat mengikuti: nashab dan nakirah."],
  ["Na'at mengikuti isimnya dalam berapa hal?",["empat","dua","satu"],""]]],
[1,"Dhamir: kata ganti","الضَّمِيرُ",
 ["Dhamir yang berdiri sendiri: هُوَ (dia lk), هِيَ (dia pr), هُمْ (mereka), أَنْتَ (kamu lk), أَنْتِ (kamu pr), أَنَا (saya), نَحْنُ (kami).",
  "Dhamir yang menempel: ـهُ, ـهَا, ـهُمْ, ـكَ, ـكِ, ـي, ـنَا. Menempel pada isim berarti kepunyaan, pada fi'il berarti objek, dan pada harf mengikuti makna harfnya.",
  "Semua dhamir mabni, jadi harakatnya tidak berubah.",
  "Dalam kitab, dhamir selalu kembali kepada kata yang sudah disebut. Menemukan ke mana dhamir kembali adalah kunci memahami kalimat panjang."],
 [["هُوَ طَالِبٌ","dia seorang siswa"],["كِتَابُهَا","bukunya (pr)"],["أَقْسَامُهُ","bagian-bagiannya"],["لَهُمْ","bagi mereka"]],
 [["كِتَابُكَ artinya…",["bukumu (lk)","bukunya","buku kami"],""],
  ["Dhamir ـهَا kembali kepada…",["satu muannats","satu mudzakkar","banyak orang"],""],
  ["Dhamir pada رَبُّنَا bermakna…",["kami","mereka","kamu"],""]]],
[2,"Fi'il madhi","الْفِعْلُ الْمَاضِي",
 ["Fi'il madhi menunjukkan pekerjaan yang sudah terjadi. Asalnya mabni fathah, seperti كَتَبَ.",
  "Akhirannya berubah sesuai pelaku: كَتَبَ (dia lk), كَتَبَتْ (dia pr), كَتَبُوا (mereka), كَتَبْتَ (kamu lk), كَتَبْتُ (saya), كَتَبْنَا (kami).",
  "Di teks gundul, kata tiga huruf di awal kalimat sering kali fi'il madhi. Baca dulu dengan tiga fathah, lalu periksa kamus karena huruf tengahnya bisa kasrah seperti عَلِمَ atau dhammah seperti كَرُمَ."],
 [["ذَهَبَ","dia telah pergi"],["عَلِمَ","dia telah mengetahui"],["قَالَتْ","dia (pr) telah berkata"],["خَلَقْنَا","Kami telah menciptakan"]],
 [["كَتَبْتُ artinya…",["saya telah menulis","dia telah menulis","kamu telah menulis"],"Ta' berdhammah menunjukkan pelaku saya."],
  ["Harakat akhir fi'il madhi pada asalnya…",["fathah","dhammah","sukun"],""],
  ["Akhiran تْ pada جَلَسَتْ menunjukkan…",["pelakunya seorang perempuan","pelakunya banyak","kalimat perintah"],""]]],
[2,"Fi'il mudhari'","الْفِعْلُ الْمُضَارِعُ",
 ["Fi'il mudhari' menunjukkan pekerjaan yang sedang atau akan terjadi. Ia selalu diawali salah satu dari empat huruf: أ, ن, ي, ت.",
  "أَكْتُبُ (saya menulis), نَكْتُبُ (kami menulis), يَكْتُبُ (dia lk menulis), تَكْتُبُ (kamu atau dia pr menulis). Untuk mereka: يَكْتُبُونَ.",
  "Mudhari' asalnya rafa' dengan dhammah, selama tidak didahului amil nashab atau amil jazm."],
 [["يَذْهَبُ","dia pergi"],["تَقْرَأُ","kamu membaca"],["نَعْبُدُ","kami menyembah"],["يَعْلَمُونَ","mereka mengetahui"]],
 [["Huruf awal fi'il mudhari' adalah…",["أ ن ي ت","ب ك ل","ف ع ل"],""],
  ["نَذْهَبُ artinya…",["kami pergi","dia pergi","saya pergi"],"Nun menunjukkan pelaku kami."],
  ["Mudhari' tanpa amil dibaca dengan…",["dhammah","fathah","sukun"],""]]],
[2,"Fi'il amr dan larangan","فِعْلُ الْأَمْرِ",
 ["Fi'il amr adalah kata perintah. Ia dibentuk dari mudhari': buang huruf awalnya, lalu sukunkan akhirnya. Jika huruf pertama jadi sukun, tambahkan alif di depan.",
  "يَكْتُبُ menjadi اُكْتُبْ, يَجْلِسُ menjadi اِجْلِسْ, يَقْرَأُ menjadi اِقْرَأْ.",
  "Larangan dibuat dengan لَا ditambah mudhari' yang dijazmkan: لَا تَكْتُبْ (jangan menulis)."],
 [["اِقْرَأْ","bacalah"],["اُكْتُبْ","tulislah"],["قُلْ","katakanlah"],["لَا تَحْزَنْ","jangan bersedih"]],
 [["اِجْلِسْ artinya…",["duduklah","dia duduk","jangan duduk"],""],
  ["Akhir fi'il amr untuk satu orang laki-laki adalah…",["sukun","dhammah","fathah"],""],
  ["لَا تَذْهَبْ artinya…",["jangan pergi","dia tidak pergi","pergilah"],""]]],
[2,"Fa'il: pelaku","الْفَاعِلُ",
 ["Jumlah fi'liyyah adalah kalimat yang diawali fi'il. Fa'il adalah pelakunya, terletak setelah fi'il, dan selalu rafa'.",
  "Fi'il tetap berbentuk tunggal walaupun fa'ilnya jamak: جَاءَ الطُّلَّابُ. Jika fa'ilnya muannats, fi'il diberi ta': جَاءَتْ فَاطِمَةُ.",
  "Di teks gundul: isim pertama setelah fi'il biasanya fa'il. Beri dhammah."],
 [["جَاءَ زَيْدٌ","Zaid telah datang"],["قَالَ الشَّيْخُ","syekh itu berkata"],["ذَهَبَتِ الطَّالِبَةُ","siswi itu pergi"],["يَجُوزُ التَّيَمُّمُ","tayamum itu boleh"]],
 [["Bacaan yang benar: قَامَ …",["الرَّجُلُ","الرَّجُلَ","الرَّجُلِ"],"Fa'il marfu'."],
  ["Fa'il selalu…",["marfu'","manshub","majrur"],""],
  ["Lengkapi: … فَاطِمَةُ (Fatimah telah datang)",["جَاءَتْ","جَاءَ","جَاءُوا"],"Fa'il muannats, fi'il diberi ta'."]]],
[2,"Maf'ul bih: objek","الْمَفْعُولُ بِهِ",
 ["Maf'ul bih adalah objek yang dikenai pekerjaan. Ia selalu nashab. Urutan umumnya: fi'il, fa'il, lalu maf'ul bih.",
  "Jika objeknya dhamir, ia menempel pada fi'il: نَصَرَهُ اللهُ (Allah menolongnya).",
  "Di teks gundul: alif tambahan di akhir isim hampir selalu tanda nashab.",
  "Hati-hati dengan jamak muannats salim. Ketika nashab ia berharakat kasrah, bukan fathah: خَلَقَ اللهُ السَّمَاوَاتِ."],
 [["قَرَأَ زَيْدٌ الْكِتَابَ","Zaid membaca kitab itu"],["كَتَبَ الطَّالِبُ دَرْسًا","siswa itu menulis sebuah pelajaran"],["يُحِبُّ اللهُ الْمُحْسِنِينَ","Allah mencintai orang-orang yang berbuat baik"]],
 [["Bacaan yang benar: أَكَلَ الْوَلَدُ …",["الْخُبْزَ","الْخُبْزُ","الْخُبْزِ"],"Maf'ul bih manshub."],
  ["Jamak muannats salim ketika nashab berharakat…",["kasrah","fathah","dhammah"],""],
  ["Dalam نَصَرَهُ اللهُ, maf'ul bihnya adalah…",["dhamir ـهُ","lafaz Allah","kata نَصَرَ"],"Lafaz Allah di sini fa'il."]]],
[2,"Fi'il majhul: kalimat pasif","الْفِعْلُ الْمَجْهُولُ",
 ["Dalam kalimat pasif pelakunya dibuang dan objek naik menggantikannya. Pengganti itu disebut naib fa'il dan ia rafa'.",
  "Madhi pasif: huruf awal dhammah dan huruf sebelum akhir kasrah, كُتِبَ. Mudhari' pasif: huruf awal dhammah dan huruf sebelum akhir fathah, يُكْتَبُ.",
  "Di teks gundul bentuk aktif dan pasif tertulis sama. Petunjuknya: jika setelah fi'il tidak ada pelaku yang masuk akal, coba baca pasif.",
  "Bentuk ini sangat sering muncul di kitab fikih: يُسَنُّ (disunahkan), يُكْرَهُ (dimakruhkan), قِيلَ (dikatakan)."],
 [["كُتِبَ الدَّرْسُ","pelajaran itu telah ditulis"],["خُلِقَ الْإِنْسَانُ ضَعِيفًا","manusia diciptakan dalam keadaan lemah"],["قِيلَ","dikatakan"]],
 [["فُتِحَ الْبَابُ artinya…",["pintu itu dibuka","dia membuka pintu","bukalah pintu"],""],
  ["Naib fa'il selalu…",["marfu'","manshub","majrur"],""],
  ["Bentuk pasif dari يَكْتُبُ adalah…",["يُكْتَبُ","يَكْتُبْ","كَتَبَ"],""]]],
[3,"Kana dan saudaranya","كَانَ وَأَخَوَاتُهَا",
 ["Kana masuk pada mubtada' dan khabar. Mubtada' menjadi isim kana dan tetap rafa'. Khabar menjadi khabar kana dan berubah nashab.",
  "Saudara-saudaranya antara lain: صَارَ (menjadi), لَيْسَ (bukan), أَصْبَحَ (menjadi di pagi hari), ظَلَّ (tetap), مَا زَالَ (senantiasa).",
  "Di teks gundul, alif tambahan pada khabarnya ikut memberi tanda: كان الله غفورا."],
 [["كَانَ اللهُ غَفُورًا","Allah Maha Pengampun"],["لَيْسَ الْبَيْتُ كَبِيرًا","rumah itu tidak besar"],["صَارَ الطِّينُ حَجَرًا","tanah liat itu menjadi batu"]],
 [["Lengkapi: كَانَ الطَّالِبُ …",["مُجْتَهِدًا","مُجْتَهِدٌ","مُجْتَهِدٍ"],"Khabar kana manshub."],
  ["لَيْسَ artinya…",["bukan atau tidak","menjadi","senantiasa"],""],
  ["Isim kana dibaca…",["rafa'","nashab","jar"],""]]],
[3,"Inna dan saudaranya","إِنَّ وَأَخَوَاتُهَا",
 ["Inna adalah kebalikan kana. Isimnya nashab dan khabarnya rafa'.",
  "Saudara-saudaranya: أَنَّ (bahwa), كَأَنَّ (seakan-akan), لٰكِنَّ (tetapi), لَيْتَ (andai saja), لَعَلَّ (semoga).",
  "Di teks gundul, tulisan ان bisa dibaca empat cara. Jika sesudahnya isim, baca إِنَّ atau أَنَّ. Jika sesudahnya fi'il, baca إِنْ (jika) atau أَنْ (bahwa, untuk)."],
 [["إِنَّ اللهَ غَفُورٌ","sungguh Allah Maha Pengampun"],["أَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللهِ","aku bersaksi bahwa Muhammad utusan Allah"],["لَيْتَ الشَّبَابَ يَعُودُ","andai masa muda kembali"]],
 [["Bacaan yang benar: إِنَّ … نُورٌ",["الْعِلْمَ","الْعِلْمُ","الْعِلْمِ"],"Isim inna manshub."],
  ["Khabar inna dibaca…",["rafa'","nashab","jar"],""],
  ["Tulisan ان yang diikuti fi'il mudhari' dibaca…",["أَنْ atau إِنْ","إِنَّ","أَنَّ"],"Inna dan anna hanya masuk pada isim."]]],
[3,"Nashab dan jazm fi'il mudhari'","نَصْبُ الْمُضَارِعِ وَجَزْمُهُ",
 ["Mudhari' menjadi nashab (fathah) bila didahului: أَنْ (bahwa, untuk), لَنْ (tidak akan), كَيْ (agar), حَتَّى (hingga), dan لِ (agar).",
  "Mudhari' menjadi jazm (sukun) bila didahului: لَمْ (tidak, dengan makna lampau), لَا larangan, لِ perintah, dan إِنْ (jika) yang menjazmkan dua fi'il sekaligus.",
  "Pada bentuk يَفْعَلُونَ, tanda nashab dan jazmnya adalah membuang nun: لَنْ يَذْهَبُوا. Ini terlihat jelas di teks gundul."],
 [["أُرِيدُ أَنْ أَتَعَلَّمَ","saya ingin belajar"],["لَنْ يَنْجَحَ الْكَسْلَانُ","pemalas tidak akan berhasil"],["لَمْ يَلِدْ وَلَمْ يُولَدْ","Dia tidak beranak dan tidak diperanakkan"],["إِنْ تَجْتَهِدْ تَنْجَحْ","jika kamu bersungguh-sungguh, kamu berhasil"]],
 [["Bacaan yang benar: لَمْ …",["يَكْتُبْ","يَكْتُبُ","يَكْتُبَ"],"لَمْ menjazmkan."],
  ["لَنْ artinya…",["tidak akan","tidak pernah (lampau)","jangan"],""],
  ["Bacaan yang benar: أَنْ …",["يَذْهَبَ","يَذْهَبُ","يَذْهَبْ"],"أَنْ menashabkan."]]],
[4,"Wazan: timbangan kata","الْوَزْنُ",
 ["Hampir semua kata Arab berasal dari tiga huruf akar. Akar itu ditimbang dengan huruf ف, ع, ل. Maka كَتَبَ berwazan فَعَلَ, كَاتِبٌ berwazan فَاعِلٌ, dan مَكْتُوبٌ berwazan مَفْعُولٌ.",
  "Mengenal wazan membuat Anda bisa menebak harakat di tengah kata, bukan hanya di akhirnya.",
  "Fi'il tiga huruf punya enam pola madhi dan mudhari': نَصَرَ يَنْصُرُ, ضَرَبَ يَضْرِبُ, فَتَحَ يَفْتَحُ, عَلِمَ يَعْلَمُ, حَسُنَ يَحْسُنُ, حَسِبَ يَحْسِبُ. Pola tiap fi'il diketahui dari kamus."],
 [["كَتَبَ","menulis, wazan فَعَلَ"],["كَاتِبٌ","penulis, wazan فَاعِلٌ"],["مَكْتُوبٌ","yang ditulis, wazan مَفْعُولٌ"],["مَكْتَبَةٌ","perpustakaan, wazan مَفْعَلَةٌ"]],
 [["Wazan dari عَالِمٌ adalah…",["فَاعِلٌ","مَفْعُولٌ","فَعَلَ"],""],
  ["Huruf akar dari مَدْرَسَةٌ adalah…",["د ر س","م د ر","ر س ة"],"Mim dan ta' marbuthah adalah tambahan."],
  ["Mudhari' dari نَصَرَ adalah…",["يَنْصُرُ","يَنْصِرُ","يَنْصَرُ"],""]]],
[4,"Isim fa'il, isim maf'ul, mashdar","اسْمُ الْفَاعِلِ وَالْمَفْعُولِ وَالْمَصْدَرُ",
 ["Dari satu fi'il lahir beberapa isim. Isim fa'il menunjukkan pelaku, berwazan فَاعِلٌ. Isim maf'ul menunjukkan yang dikenai, berwazan مَفْعُولٌ. Mashdar adalah kata benda dari pekerjaan itu.",
  "Mashdar fi'il tiga huruf tidak beraturan dan dihafal: عِلْمٌ, نَصْرٌ, دُخُولٌ, كِتَابَةٌ.",
  "Dari fi'il yang lebih dari tiga huruf, isim fa'il diawali مُ dengan kasrah sebelum akhir: مُعَلِّمٌ (pengajar). Isim maf'ulnya dengan fathah sebelum akhir: مُعَلَّمٌ (yang diajari). Di teks gundul keduanya tertulis sama, jadi makna kalimat yang menentukan."],
 [["عَالِمٌ ، مَعْلُومٌ ، عِلْمٌ","yang mengetahui, yang diketahui, pengetahuan"],["مُسْلِمٌ","orang yang berserah diri (isim fa'il)"],["مُرَكَّبٌ","yang tersusun (isim maf'ul)"]],
 [["مَكْتُوبٌ artinya…",["yang ditulis","penulis","tulisan tangan"],""],
  ["مُعَلِّمٌ dengan kasrah pada lam adalah…",["isim fa'il: pengajar","isim maf'ul: yang diajari","mashdar: pengajaran"],""],
  ["Mashdar dari عَلِمَ adalah…",["عِلْمٌ","عَالِمٌ","مَعْلُومٌ"],""]]],
[4,"Fi'il mazid: wazan bertambahan","الْفِعْلُ الْمَزِيدُ",
 ["Fi'il tiga huruf bisa diberi huruf tambahan dan maknanya ikut bergeser. Yang paling sering di kitab:",
  "أَفْعَلَ membuat jadi: أَخْرَجَ (mengeluarkan). فَعَّلَ membuat atau menguatkan: عَلَّمَ (mengajar). فَاعَلَ saling: قَاتَلَ (memerangi). تَفَعَّلَ: تَعَلَّمَ (belajar).",
  "اِنْفَعَلَ: اِنْكَسَرَ (pecah). اِفْتَعَلَ: اِجْتَمَعَ (berkumpul). اِسْتَفْعَلَ meminta: اِسْتَغْفَرَ (memohon ampun).",
  "Mudhari' dari fi'il empat huruf diawali dhammah: يُعَلِّمُ, يُخْرِجُ. Ini membedakannya dari fi'il tiga huruf di teks gundul."],
 [["عَلِمَ ، عَلَّمَ ، تَعَلَّمَ","mengetahui, mengajar, belajar"],["خَرَجَ ، أَخْرَجَ","keluar, mengeluarkan"],["غَفَرَ ، اِسْتَغْفَرَ","mengampuni, memohon ampun"]],
 [["Wazan اِسْتَفْعَلَ umumnya bermakna…",["meminta","saling","menjadi"],""],
  ["Mudhari' dari عَلَّمَ adalah…",["يُعَلِّمُ","يَعْلَمُ","يَتَعَلَّمُ"],"Fi'il empat huruf: awal mudhari' dhammah."],
  ["تَعَلَّمَ artinya…",["belajar","mengajar","mengetahui"],""]]],
[5,"Lima langkah membaca gundul","قِرَاءَةُ الْكُتُبِ",
 ["Satu: potong teks menjadi kalimat. Cari fi'il atau harf pembuka seperti وَ, فَ, ثُمَّ.",
  "Dua: tentukan jenis tiap kata, isim, fi'il, atau harf. Tiga: cari amil di depannya, yaitu huruf jar, inna, kana, amil nashab, amil jazm.",
  "Empat: tentukan kedudukan tiap kata, mubtada', khabar, fa'il, maf'ul bih, mudhaf ilaih, atau na'at. Lima: beri harakat akhir, lalu harakat tengah dengan wazan atau kamus.",
  "Terakhir, uji dengan makna. Bacaan yang sesuai kaidah tetapi maknanya janggal berarti ada kemungkinan lain yang harus dicoba."],
 [["طَلَبُ الْعِلْمِ فَرِيضَةٌ","mubtada' yang juga mudhaf, lalu mudhaf ilaih, lalu khabar"]],
 [["Setelah memotong kalimat, langkah berikutnya adalah…",["menentukan jenis tiap kata","langsung memberi harakat","menerjemahkan"],""],
  ["Isim tanpa ال yang diikuti isim ber-ال biasanya…",["idhafah","mubtada' dan khabar","fi'il dan fa'il"],""],
  ["Bacaan sudah sesuai kaidah tetapi maknanya janggal. Sebaiknya…",["coba kemungkinan bacaan lain","biarkan saja","hapus kata itu"],""]]],
[5,"Makna gandul dan simbol pesantren","الْمَعْنَى وَالرُّمُوزُ",
 ["Di pesantren, santri menulis arti kecil dan miring di bawah tiap kata. Karena menggantung di bawah baris, ia disebut makna gandul.",
  "Kedudukan kata ditandai dengan simbol kecil di atasnya: م untuk mubtada' (dibaca utawi), خ untuk khabar (iku), فا untuk fa'il yang berakal (sopo), ف untuk fa'il yang tidak berakal (opo), مف untuk maf'ul bih (ing), ص untuk sifat (kang).",
  "Aplikasi ini memakai simbol yang sama pada tombol Makna gandul di bagian Kitab. Simbol di tiap pesantren bisa sedikit berbeda, jadi ikuti kebiasaan guru Anda."],
 [["م","mubtada' (utawi)"],["خ","khabar (iku)"],["مف","maf'ul bih (ing)"]],
 [["Simbol م di atas kata berarti…",["mubtada'","maf'ul bih","mudhaf ilaih"],""],
  ["Simbol مف (ing) menandai…",["maf'ul bih","fa'il","khabar"],""],
  ["Simbol خ (iku) menandai…",["khabar","hal","huruf jar"],""]]],
[5,"Istilah yang sering muncul di kitab","مُصْطَلَحَاتُ الْكُتُبِ",
 ["Kitab kuning punya kata-kata penanda yang berulang. Mengenalnya membuat Anda tahu di mana sebuah pembahasan mulai dan berakhir.",
  "بَابٌ (bab), فَصْلٌ (pasal), فَرْعٌ (cabang masalah), تَنْبِيهٌ (peringatan), اِعْلَمْ (ketahuilah).",
  "قَالَ الْمُصَنِّفُ (penulis berkata), قَوْلُهُ (perkataannya, pembuka syarah), أَيْ (yakni), يَعْنِي (maksudnya).",
  "اهـ singkatan dari اِنْتَهَى (selesai kutipan), الخ singkatan dari إِلَى آخِرِهِ (dan seterusnya), وَاللهُ أَعْلَمُ (Allah lebih mengetahui)."],
 [["قَالَ الْمُصَنِّفُ رَحِمَهُ اللهُ","penulis, semoga Allah merahmatinya, berkata"],["أَيْ","yakni"],["وَاللهُ أَعْلَمُ","dan Allah lebih mengetahui"]],
 [["أَيْ artinya…",["yakni","atau","jika"],""],
  ["Singkatan اهـ berarti…",["selesai kutipan","dan seterusnya","lihat halaman berikut"],""],
  ["فَصْلٌ artinya…",["pasal","peringatan","cabang masalah"],""]]],
[6,"Maf'ul muthlaq","الْمَفْعُولُ الْمُطْلَقُ",
 ["Maf'ul muthlaq adalah mashdar yang disebut setelah fi'ilnya sendiri. Ia selalu nashab.",
  "Gunanya tiga: menguatkan makna, menjelaskan jenis pekerjaan, atau menjelaskan bilangannya.",
  "Di teks gundul: mashdar berakhiran alif yang seakar dengan fi'il di kalimat yang sama hampir pasti maf'ul muthlaq.",
  "Beberapa kata yang sangat sering muncul di kitab juga di-i'rab begini, seperti أَيْضًا (juga) dan شُكْرًا (terima kasih)."],
 [["وَكَلَّمَ اللهُ مُوسَى تَكْلِيمًا","Allah berbicara kepada Musa dengan sebenar-benarnya (menguatkan)"],["جَلَسْتُ جُلُوسَ الْعُلَمَاءِ","aku duduk seperti duduknya para ulama (jenis)"],["ضَرَبْتُهُ ضَرْبَتَيْنِ","aku memukulnya dua kali (bilangan)"]],
 [["Maf'ul muthlaq berupa…",["mashdar dari fi'ilnya sendiri","isim fa'il","huruf jar dan isimnya"],""],
  ["Lengkapi: حَفِظْتُ الدَّرْسَ …",["حِفْظًا","حِفْظٌ","حِفْظٍ"],"Maf'ul muthlaq manshub."],
  ["Kata ضَرْبَتَيْنِ pada contoh menjelaskan…",["bilangan","waktu","tempat"],""]]],
[6,"Maf'ul li ajlih","الْمَفْعُولُ لِأَجْلِهِ",
 ["Maf'ul li ajlih adalah mashdar yang menjelaskan sebab atau tujuan suatu pekerjaan. Ia menjawab pertanyaan mengapa, dan ia nashab.",
  "Dalam makna gandul ia dibaca kerono (karena).",
  "Maknanya sama dengan memakai huruf jar لِ. Maka ضَرَبَهُ تَأْدِيبًا sama artinya dengan ضَرَبَهُ لِلتَّأْدِيبِ."],
 [["قُمْتُ إِجْلَالًا لِلْأُسْتَاذِ","aku berdiri karena memuliakan guru"],["جِئْتُ طَلَبًا لِلْعِلْمِ","aku datang karena menuntut ilmu"],["ضَرَبَ الْأَبُ ابْنَهُ تَأْدِيبًا","ayah itu memukul anaknya untuk mendidik"]],
 [["Maf'ul li ajlih menjawab pertanyaan…",["mengapa","kapan","di mana"],""],
  ["Dalam جِئْتُ طَلَبًا لِلْعِلْمِ, kata طَلَبًا adalah…",["maf'ul li ajlih","maf'ul bih","khabar"],"Ia menjelaskan alasan datang."],
  ["Maf'ul li ajlih dibaca…",["nashab","rafa'","jar"],""]]],
[6,"Zharaf: keterangan waktu dan tempat","ظَرْفُ الزَّمَانِ وَالْمَكَانِ",
 ["Zharaf adalah isim yang menunjukkan waktu atau tempat terjadinya pekerjaan. Ia nashab dan mengandung makna di atau pada.",
  "Zharaf waktu: الْيَوْمَ (hari ini), غَدًا (besok), لَيْلًا (malam hari), صَبَاحًا (pagi hari), أَبَدًا (selamanya).",
  "Zharaf tempat: أَمَامَ (depan), خَلْفَ (belakang), فَوْقَ (atas), تَحْتَ (bawah), عِنْدَ (di sisi), بَيْنَ (di antara).",
  "Zharaf tempat, juga قَبْلَ dan بَعْدَ, biasanya menjadi mudhaf. Maka kata sesudahnya jar."],
 [["صُمْتُ يَوْمَ الْخَمِيسِ","aku berpuasa pada hari Kamis"],["جَلَسْتُ أَمَامَ الْأُسْتَاذِ","aku duduk di depan guru"],["سَافَرْتُ لَيْلًا","aku bepergian pada malam hari"]],
 [["Kata setelah عِنْدَ dibaca…",["jar, karena mudhaf ilaih","rafa'","nashab"],""],
  ["Bacaan yang benar: صُمْتُ …",["الْيَوْمَ","الْيَوْمُ","الْيَوْمِ"],"Zharaf waktu manshub."],
  ["فَوْقَ الْمَكْتَبِ artinya…",["di atas meja","di bawah meja","di depan meja"],""]]],
[6,"Hal: keterangan keadaan","الْحَالُ",
 ["Hal adalah isim yang menjelaskan keadaan pelaku atau objek ketika pekerjaan terjadi. Ia menjawab pertanyaan bagaimana.",
  "Hal selalu nashab dan nakirah, sedangkan pemilik keadaannya ma'rifah. Dalam makna gandul ia dibaca hale.",
  "Cara membedakannya dari na'at: na'at mengikuti isimnya dalam ma'rifah dan nakirah. Jika isimnya ma'rifah lalu diikuti isim nakirah yang manshub, itu hal.",
  "Hal juga bisa berupa kalimat yang diawali وَ, seperti جَاءَ زَيْدٌ وَهُوَ يَضْحَكُ (Zaid datang sambil tertawa)."],
 [["جَاءَ زَيْدٌ رَاكِبًا","Zaid datang dengan berkendara"],["صَلَّى الرَّجُلُ قَائِمًا","lelaki itu salat dengan berdiri"],["جَاءَ الطَّالِبُ وَهُوَ يَبْتَسِمُ","siswa itu datang sambil tersenyum"]],
 [["Lengkapi: جَاءَ الْوَلَدُ … (sambil menangis)",["بَاكِيًا","الْبَاكِي","بَاكٍ"],"Hal manshub dan nakirah."],
  ["Hal selalu…",["nashab dan nakirah","rafa' dan ma'rifah","jar dan nakirah"],""],
  ["Dalam رَأَيْتُ الرَّجُلَ الرَّاكِبَ, kata الرَّاكِبَ adalah…",["na'at, karena sama-sama ma'rifah","hal","khabar"],""]]],
[6,"Tamyiz: penjelas yang samar","التَّمْيِيزُ",
 ["Tamyiz adalah isim nakirah yang manshub, gunanya menjelaskan sesuatu yang masih samar. Ia menjawab pertanyaan berupa apa atau dari segi apa.",
  "Tempat yang paling sering: setelah bilangan 11 sampai 99, setelah takaran atau timbangan, dan setelah kata perbandingan.",
  "Dalam makna gandul ia dibaca apane."],
 [["عِشْرُونَ كِتَابًا","dua puluh kitab"],["أَنَا أَكْثَرُ مِنْكَ مَالًا","aku lebih banyak darimu dari segi harta"],["طَابَ زَيْدٌ نَفْسًا","Zaid baik jiwanya"]],
 [["Lengkapi: عِنْدِي ثَلَاثُونَ …",["قَلَمًا","قَلَمٌ","الْأَقْلَامِ"],"Setelah bilangan 11 sampai 99, yang dihitung mufrad dan manshub."],
  ["Tamyiz menjawab pertanyaan…",["dari segi apa","mengapa","kapan"],""],
  ["Tamyiz selalu…",["nakirah dan nashab","ma'rifah dan rafa'","nakirah dan jar"],""]]],
[6,"Istitsna: pengecualian","الِاسْتِثْنَاءُ",
 ["Pengecualian yang paling umum memakai إِلَّا. Harakat kata sesudahnya bergantung pada tiga keadaan.",
  "Satu: kalimat positif dan yang dikecualikan-darinya disebut. Wajib nashab: قَامَ الْقَوْمُ إِلَّا زَيْدًا.",
  "Dua: kalimat negatif dan yang dikecualikan-darinya disebut. Boleh nashab, boleh mengikuti kata sebelumnya: مَا قَامَ الْقَوْمُ إِلَّا زَيْدٌ.",
  "Tiga: kalimat negatif dan yang dikecualikan-darinya tidak disebut. Anggap إِلَّا tidak ada, lalu beri harakat sesuai kedudukan: مَا قَامَ إِلَّا زَيْدٌ.",
  "Kata setelah غَيْر dan سِوَى selalu jar karena menjadi mudhaf ilaih."],
 [["قَامَ الْقَوْمُ إِلَّا زَيْدًا","kaum itu berdiri kecuali Zaid"],["مَا قَامَ إِلَّا زَيْدٌ","tidak ada yang berdiri kecuali Zaid"],["لَا إِلٰهَ إِلَّا اللهُ","tidak ada tuhan selain Allah"]],
 [["Lengkapi: حَضَرَ الطُّلَّابُ إِلَّا …",["خَالِدًا","خَالِدٌ","خَالِدٍ"],"Kalimat positif dan lengkap: wajib nashab."],
  ["Lengkapi: مَا جَاءَ إِلَّا …",["زَيْدٌ","زَيْدًا","زَيْدٍ"],"Tanpa إِلَّا ia fa'il, maka rafa'."],
  ["Kata setelah غَيْر dibaca…",["jar","nashab","rafa'"],""]]],
[6,"Munada: yang dipanggil","الْمُنَادَى",
 ["Munada adalah isim yang dipanggil dengan يَا.",
  "Jika berupa nama tunggal atau orang tertentu, ia dibaca dhammah tanpa tanwin: يَا زَيْدُ, يَا رَجُلُ.",
  "Jika berupa mudhaf, ia nashab: يَا عَبْدَ اللهِ, يَا رَسُولَ اللهِ.",
  "Jika ber-ال, ia disela dengan أَيُّهَا: يَا أَيُّهَا النَّاسُ. Huruf يَا juga sering dibuang, seperti pada رَبَّنَا (wahai Tuhan kami)."],
 [["يَا زَيْدُ","wahai Zaid"],["يَا رَسُولَ اللهِ","wahai utusan Allah"],["يَا أَيُّهَا الَّذِينَ آمَنُوا","wahai orang-orang yang beriman"]],
 [["Lengkapi: يَا … اللهِ",["عَبْدَ","عَبْدُ","عَبْدِ"],"Munada yang mudhaf dibaca nashab."],
  ["Bacaan yang benar: يَا …",["مُحَمَّدُ","مُحَمَّدًا","مُحَمَّدٌ"],"Nama tunggal: dhammah tanpa tanwin."],
  ["Kata رَبَّنَا dalam doa dibaca fathah karena…",["munada yang mudhaf, dengan يَا dibuang","ia maf'ul bih","ia khabar كَانَ"],""]]],
[7,"Athaf: kata sambung","الْعَطْفُ",
 ["Athaf menyambung satu kata kepada kata sebelumnya dengan huruf athaf. Kata yang disambung mengikuti i'rab kata sebelumnya.",
  "Huruf athaf: وَ (dan), فَ (lalu, langsung), ثُمَّ (kemudian, berjeda), أَوْ (atau), أَمْ (ataukah), بَلْ (bahkan), لَا (bukan), لٰكِنْ (tetapi), حَتَّى (sampai).",
  "Di teks gundul: setiap bertemu وَ, tanyakan dulu kata ini disambung ke kata yang mana, lalu samakan harakat akhirnya."],
 [["جَاءَ زَيْدٌ وَعَمْرٌو","Zaid dan Amr datang"],["قَرَأْتُ النَّحْوَ ثُمَّ الصَّرْفَ","aku membaca nahwu kemudian sharaf"],["مَرَرْتُ بِزَيْدٍ وَخَالِدٍ","aku melewati Zaid dan Khalid"]],
 [["Lengkapi: رَأَيْتُ زَيْدًا وَ…",["خَالِدًا","خَالِدٌ","خَالِدٍ"],"Mengikuti زَيْدًا yang manshub."],
  ["ثُمَّ bermakna…",["kemudian, dengan jeda","atau","tetapi"],""],
  ["Kata yang disambung mengikuti kata sebelumnya dalam…",["i'rab","jumlah huruf","wazan"],""]]],
[7,"Taukid: penguat","التَّوْكِيدُ",
 ["Taukid menguatkan kata sebelumnya dan mengikuti i'rabnya.",
  "Taukid lafzhi dibuat dengan mengulang kata yang sama.",
  "Taukid ma'nawi memakai kata tertentu: نَفْسُ dan عَيْنُ (sendiri), كُلُّ dan جَمِيعُ (semua), كِلَا dan كِلْتَا (keduanya). Kata ini harus bersambung dengan dhamir yang kembali kepada kata yang dikuatkan."],
 [["جَاءَ الْأُسْتَاذُ نَفْسُهُ","guru itu sendiri yang datang"],["قَرَأْتُ الْكِتَابَ كُلَّهُ","aku membaca kitab itu seluruhnya"],["فَسَجَدَ الْمَلَائِكَةُ كُلُّهُمْ أَجْمَعُونَ","maka bersujudlah para malaikat itu semuanya"]],
 [["Lengkapi: حَضَرَ الطُّلَّابُ …",["كُلُّهُمْ","كُلَّهُمْ","كُلِّهِمْ"],"Mengikuti الطُّلَّابُ yang marfu'."],
  ["نَفْسُهُ sebagai taukid bermakna…",["dia sendiri","jiwanya sakit","semuanya"],""],
  ["Taukid ma'nawi harus bersambung dengan…",["dhamir","huruf jar","tanwin"],""]]],
[7,"Badal: pengganti","الْبَدَلُ",
 ["Badal adalah kata yang menggantikan kata sebelumnya, dan dialah yang sebenarnya dimaksud. Ia mengikuti i'rab kata yang digantikan.",
  "Badal bisa sama persis dengan yang digantikan, bisa sebagiannya, bisa pula sesuatu yang terkandung padanya.",
  "Dua tempat yang sering di kitab: rincian setelah bilangan, dan isim ber-ال setelah isim isyarah seperti هٰذَا الْكِتَابُ."],
 [["جَاءَ أَخُوكَ زَيْدٌ","saudaramu, Zaid, telah datang"],["أَكَلْتُ الرَّغِيفَ ثُلُثَهُ","aku makan roti itu, sepertiganya"],["نَفَعَنِي زَيْدٌ عِلْمُهُ","Zaid memberiku manfaat, yaitu ilmunya"]],
 [["Badal mengikuti kata yang digantikan dalam…",["i'rab","jenis hurufnya","wazan"],""],
  ["Lengkapi: قَرَأْتُ الْكِتَابَ … (separuhnya)",["نِصْفَهُ","نِصْفُهُ","نِصْفِهِ"],"Mengikuti الْكِتَابَ yang manshub."],
  ["Dalam هٰذَا الْكِتَابُ مُفِيدٌ, kata الْكِتَابُ adalah…",["badal dari هٰذَا","khabar","fa'il"],"Khabarnya adalah مُفِيدٌ."]]],
[7,"Isim isyarah dan isim maushul","اسْمُ الْإِشَارَةِ وَالِاسْمُ الْمَوْصُولُ",
 ["Isim isyarah (kata tunjuk): هٰذَا (ini, lk), هٰذِهِ (ini, pr), ذٰلِكَ (itu, lk), تِلْكَ (itu, pr), هٰؤُلَاءِ (mereka ini), أُولٰئِكَ (mereka itu).",
  "Isim maushul (kata sambung yang): الَّذِي (lk), الَّتِي (pr), الَّذِينَ (jamak lk), اللَّاتِي (jamak pr), مَنْ (orang yang), مَا (apa yang). Semuanya mabni.",
  "Isim maushul selalu diikuti kalimat penjelas yang disebut shilah. Di dalam shilah ada dhamir yang kembali kepada isim maushul itu.",
  "Jamak benda tak berakal diperlakukan seperti satu muannats: هٰذِهِ الْكُتُبُ dan الْمِيَاهُ الَّتِي."],
 [["ذٰلِكَ الْكِتَابُ لَا رَيْبَ فِيهِ","kitab itu, tidak ada keraguan padanya"],["الَّذِي خَلَقَنِي","yang telah menciptakanku"],["الْكُتُبُ الَّتِي قَرَأْتُهَا","kitab-kitab yang telah kubaca"]],
 [["Lengkapi: … الْكُتُبُ جَدِيدَةٌ",["هٰذِهِ","هٰذَا","هٰؤُلَاءِ"],"Jamak tak berakal diperlakukan seperti satu muannats."],
  ["الَّذِينَ dipakai untuk…",["jamak laki-laki","satu perempuan","dua orang"],""],
  ["Kalimat penjelas setelah isim maushul disebut…",["shilah","khabar","hal"],""]]],
[7,"Asma'ul khamsah","الْأَسْمَاءُ الْخَمْسَةُ",
 ["Ada lima isim yang tanda i'rabnya berupa huruf: أَبٌ (ayah), أَخٌ (saudara), حَمٌ (ipar), فُو (mulut), ذُو (pemilik).",
  "Ketika menjadi mudhaf, rafa'nya dengan wawu, nashabnya dengan alif, dan jarnya dengan ya': أَبُوكَ, أَبَاكَ, أَبِيكَ.",
  "Karena tandanya huruf, i'rabnya terlihat jelas di teks gundul. Ini sangat menolong pada sanad hadis, seperti عَنْ أَبِي هُرَيْرَةَ."],
 [["جَاءَ أَبُوكَ","ayahmu datang"],["رَأَيْتُ أَبَاكَ","aku melihat ayahmu"],["عَنْ أَبِي هُرَيْرَةَ","dari Abu Hurairah"],["ذُو عِلْمٍ","pemilik ilmu"]],
 [["Lengkapi: عَنْ … هُرَيْرَةَ",["أَبِي","أَبُو","أَبَا"],"Setelah huruf jar: jar dengan ya'."],
  ["Tanda rafa' asma'ul khamsah adalah…",["wawu","alif","ya'"],""],
  ["ذُو مَالٍ artinya…",["pemilik harta","dari harta","harta itu"],""]]],
[7,"Isim yang tidak menerima tanwin","الْمَمْنُوعُ مِنَ الصَّرْفِ",
 ["Sebagian isim tidak menerima tanwin, dan ketika jar ia berharakat fathah, bukan kasrah. Isim ini disebut ghairu munsharif.",
  "Yang termasuk: nama perempuan (فَاطِمَةُ, مَرْيَمُ), nama asing (إِبْرَاهِيمُ), nama berakhiran ان (عُثْمَانُ, رَمَضَانُ), nama berwazan fi'il (أَحْمَدُ), sifat berwazan أَفْعَلُ (أَكْبَرُ), jamak berwazan مَفَاعِلُ dan مَفَاعِيلُ (مَسَاجِدُ, مَصَابِيحُ), dan yang berakhiran alif ta'nits (عُلَمَاءُ, صَحْرَاءُ).",
  "Jika isim ini diberi ال atau menjadi mudhaf, jarnya kembali dengan kasrah: فِي الْمَسَاجِدِ."],
 [["مَرَرْتُ بِأَحْمَدَ","aku melewati Ahmad"],["صَلَّيْتُ فِي مَسَاجِدَ كَثِيرَةٍ","aku salat di banyak masjid"],["عَنْ عَائِشَةَ","dari Aisyah"],["فِي الْمَسَاجِدِ","di masjid-masjid itu"]],
 [["Bacaan yang benar: عَنْ …",["عَائِشَةَ","عَائِشَةٍ","عَائِشَةِ"],"Nama perempuan: jar dengan fathah, tanpa tanwin."],
  ["Bacaan yang benar: فِي …",["الْمَدَارِسِ","الْمَدَارِسَ","الْمَدَارِسُ"],"Karena ber-ال, kembali kasrah."],
  ["Mana yang tidak menerima tanwin?",["إِبْرَاهِيمُ","زَيْدٌ","كِتَابٌ"],""]]],
[8,"Fi'il shahih dan mu'tal","الصَّحِيحُ وَالْمُعْتَلُّ",
 ["Huruf illat ada tiga: ا, و, ي. Fi'il yang akarnya bebas dari huruf illat disebut shahih. Yang mengandung huruf illat disebut mu'tal.",
  "Mu'tal ada tiga macam menurut letak illatnya: mitsal di awal (وَعَدَ), ajwaf di tengah (قَالَ), dan naqish di akhir (دَعَا, رَمَى).",
  "Pada mitsal berhuruf wawu, wawu itu hilang di mudhari' dan amr: وَعَدَ, يَعِدُ, عِدْ.",
  "Di teks gundul: jika bertemu mudhari' yang akarnya tampak hanya dua huruf, seperti يصل, يجد, يقف, coba tambahkan و di depan untuk menemukan akarnya di kamus."],
 [["وَجَدَ ، يَجِدُ","menemukan"],["وَقَفَ ، يَقِفُ","berhenti, berdiri"],["وَضَعَ ، يَضَعُ","meletakkan"]],
 [["قَالَ termasuk fi'il…",["ajwaf","mitsal","naqish"],"Huruf illatnya di tengah."],
  ["Akar dari يَصِلُ adalah…",["و ص ل","ص ل ل","ي ص ل"],""],
  ["Mudhari' dari وَعَدَ adalah…",["يَعِدُ","يَوْعَدُ","يَعُودُ"],""]]],
[8,"Fi'il ajwaf","الْأَجْوَفُ",
 ["Fi'il ajwaf berhuruf illat di tengah. قَالَ asalnya berakar ق و ل, dan بَاعَ berakar ب ي ع.",
  "Mudhari'nya menampakkan huruf asal: يَقُولُ, يَبِيعُ. Ada pula yang tetap alif: يَخَافُ.",
  "Bila huruf akhir disukun, huruf illatnya dibuang: قُلْتُ, بِعْتُ, لَمْ يَقُلْ, قُلْ.",
  "Isim fa'ilnya memakai hamzah: قَائِلٌ, بَائِعٌ. Bentuk pasifnya: قِيلَ, بِيعَ.",
  "Di teks gundul: fi'il dua huruf yang bersambung ta', seperti قلت dan كنت, hampir pasti ajwaf."],
 [["قَالَ ، يَقُولُ ، قُلْ","berkata"],["كَانَ ، يَكُونُ ، كُنْ","adalah"],["بَاعَ ، يَبِيعُ ، بِعْ","menjual"],["لَمْ يَكُنْ","tidaklah ia"]],
 [["Bentuk saya telah berkata adalah…",["قُلْتُ","قَالْتُ","قَوَلْتُ"],""],
  ["Isim fa'il dari قَالَ adalah…",["قَائِلٌ","قَاوِلٌ","مَقُولٌ"],""],
  ["Pada لَمْ يَقُلْ wawu hilang karena…",["huruf akhir disukun sehingga dua sukun bertemu","ia fi'il madhi","ia isim"],""]]],
[8,"Fi'il naqish","النَّاقِصُ",
 ["Fi'il naqish berhuruf illat di akhir: دَعَا يَدْعُو (menyeru), رَمَى يَرْمِي (melempar), رَضِيَ يَرْضَى (rida).",
  "Rafa'nya tidak tampak: يَدْعُو. Nashabnya tampak pada wawu dan ya': لَنْ يَدْعُوَ, لَنْ يَرْمِيَ.",
  "Jazmnya dengan membuang huruf illat: لَمْ يَدْعُ, لَمْ يَرْمِ, لَمْ يَخْشَ. Fi'il amr mengikuti cara yang sama: اُدْعُ, اِرْمِ.",
  "Di teks gundul: fi'il yang tampak terpotong setelah لَمْ adalah naqish yang dijazmkan.",
  "Isim fa'ilnya kehilangan ya' ketika nakirah: قَاضٍ. Ya' itu kembali bila ber-ال: الْقَاضِي."],
 [["دَعَا ، يَدْعُو","menyeru, berdoa"],["لَمْ يَرْمِ","ia tidak melempar"],["اِهْدِنَا","tunjukilah kami"],["قَاضٍ","seorang hakim"]],
 [["Tanda jazm fi'il naqish adalah…",["membuang huruf illat","sukun","membuang nun"],""],
  ["Bacaan yang benar: لَمْ …",["يَدْعُ","يَدْعُو","يَدْعُوَ"],""],
  ["Akar dari قَاضٍ adalah…",["ق ض ي","ق ا ض","ق ض ض"],""]]],
[8,"Mudha'af dan af'alul khamsah","الْمُضَاعَفُ وَالْأَفْعَالُ الْخَمْسَةُ",
 ["Fi'il mudha'af punya huruf kedua dan ketiga yang sama, lalu dilebur dengan tasydid: مَدَّ يَمُدُّ, رَدَّ يَرُدُّ, ظَنَّ يَظُنُّ.",
  "Leburan itu diurai bila bersambung dhamir pelaku yang berharakat: مَدَدْتُ, رَدَدْنَا. Di teks gundul tasydid tidak tertulis, jadi fi'il dua huruf seperti مد, رد, ظن perlu Anda curigai sebagai mudha'af.",
  "Af'alul khamsah adalah mudhari' yang bersambung alif dua orang, wawu jamak, atau ya' perempuan: يَفْعَلَانِ, تَفْعَلَانِ, يَفْعَلُونَ, تَفْعَلُونَ, تَفْعَلِينَ.",
  "Rafa'nya dengan tetapnya nun. Nashab dan jazmnya dengan membuang nun: لَنْ يَفْعَلُوا, لَمْ يَفْعَلُوا."],
 [["مَدَّ ، يَمُدُّ","memanjangkan"],["ظَنَنْتُ","aku menyangka"],["يَكْتُبُونَ","mereka menulis"],["لَمْ يَكْتُبُوا","mereka tidak menulis"]],
 [["Bentuk saya telah menolak dari رَدَّ adalah…",["رَدَدْتُ","رَدَّتُ","رَدْتُ"],""],
  ["Tanda rafa' af'alul khamsah adalah…",["tetapnya nun","dhammah","wawu"],""],
  ["Lengkapi: لَنْ … (mereka pergi)",["يَذْهَبُوا","يَذْهَبُونَ","يَذْهَبُ"],"Nashab dengan membuang nun."]]]
];
// Simbol kedudukan
const SYM={"م":"Mubtada'","خ":"Khabar","فا":"Fa'il","ف":"Fa'il (tidak berakal)","مف":"Maf'ul bih","ص":"Na'at (sifat)","مض":"Mudhaf ilaih","مج":"Majrur","فعل":"Fi'il","حرف":"Harf","بدل":"Badal","ض":"Dhamir","اسم":"Isim","ظ":"Zharaf"};
const GANDUL=new Set(["م","خ","فا","ف","مف","ص"]);
// [judul, sumber, tingkat disarankan, terjemah, [[kata, arti, simbol, keterangan]]]
const K=[
["Dua kalimat ismiyyah","Kalimat latihan",2,"Ilmu itu cahaya dan kebodohan itu kegelapan.",
 [["الْعِلْمُ","ilmu itu","م","Isim ber-ال di awal kalimat: mubtada', rafa' dengan dhammah."],
  ["نُورٌ","cahaya","خ","Isim tanpa ال setelah mubtada': khabar, rafa' dengan dhammah tanwin."],
  ["وَالْجَهْلُ","dan kebodohan itu","م","وَ huruf athaf. الْجَهْلُ mubtada' kalimat kedua, rafa'."],
  ["ظَلَامٌ","kegelapan","خ","Khabar, rafa'."]]],
["Fi'il, fa'il, maf'ul","Kalimat latihan",3,"Siswa itu membaca kitab di masjid.",
 [["قَرَأَ","telah membaca","فعل","Fi'il madhi, mabni fathah."],
  ["الطَّالِبُ","siswa itu","فا","Isim pertama setelah fi'il: fa'il, rafa'."],
  ["الْكِتَابَ","kitab itu","مف","Yang dibaca: maf'ul bih, nashab dengan fathah."],
  ["فِي","di","حرف","Huruf jar."],
  ["الْمَسْجِدِ","masjid","مج","Majrur oleh فِي, tandanya kasrah."]]],
["Kewajiban menuntut ilmu","Hadis, riwayat Ibnu Majah",2,"Menuntut ilmu itu wajib atas setiap muslim.",
 [["طَلَبُ","menuntut","م","Mubtada', rafa'. Ia mudhaf, maka tanpa ال dan tanpa tanwin."],
  ["الْعِلْمِ","ilmu","مض","Mudhaf ilaih, selalu jar."],
  ["فَرِيضَةٌ","kewajiban","خ","Khabar, rafa'."],
  ["عَلَى","atas","حرف","Huruf jar."],
  ["كُلِّ","setiap","مج","Majrur oleh عَلَى, sekaligus mudhaf."],
  ["مُسْلِمٍ","muslim","مض","Mudhaf ilaih, jar dengan kasrah tanwin."]]],
["Sebaik-baik kalian","Hadis, riwayat al-Bukhari",5,"Sebaik-baik kalian adalah orang yang mempelajari Al-Qur'an dan mengajarkannya.",
 [["خَيْرُكُمْ","sebaik-baik kalian","م","خَيْرُ mubtada', rafa', mudhaf. كُمْ dhamir sebagai mudhaf ilaih."],
  ["مَنْ","orang yang","خ","Isim maushul, mabni, menempati posisi khabar."],
  ["تَعَلَّمَ","mempelajari","فعل","Fi'il madhi wazan تَفَعَّلَ. Fa'ilnya dhamir tersembunyi yang kembali ke مَنْ."],
  ["الْقُرْآنَ","Al-Qur'an","مف","Maf'ul bih, nashab."],
  ["وَعَلَّمَهُ","dan mengajarkannya","فعل","وَ athaf. عَلَّمَ wazan فَعَّلَ. Dhamir هُ maf'ul bih, kembali ke Al-Qur'an."]]],
["Amal bergantung pada niat","Hadis pertama al-Arba'in an-Nawawiyyah",4,"Sesungguhnya amal-amal itu hanyalah dengan niat, dan setiap orang hanya memperoleh apa yang ia niatkan.",
 [["إِنَّمَا","hanyalah","حرف","إِنَّ yang disambung مَا. Karena مَا ini, إِنَّ tidak lagi menashabkan."],
  ["الْأَعْمَالُ","amal-amal itu","م","Mubtada', rafa'. Jamak taksir dari عَمَلٌ."],
  ["بِالنِّيَّاتِ","dengan niat-niat","خ","بِ huruf jar, النِّيَّاتِ majrur. Gabungannya menempati posisi khabar."],
  ["وَإِنَّمَا","dan hanyalah","حرف","وَ athaf, lalu إِنَّمَا seperti sebelumnya."],
  ["لِكُلِّ","bagi setiap","خ","لِ huruf jar, كُلِّ majrur. Khabar yang didahulukan."],
  ["امْرِئٍ","orang","مض","Mudhaf ilaih, jar."],
  ["مَا","apa yang","م","Isim maushul, mubtada' yang diakhirkan."],
  ["نَوَى","ia niatkan","فعل","Fi'il madhi. Fathahnya tidak tampak karena berakhir alif."]]],
["Pengertian kalam","Matan al-Ajurrumiyyah",5,"Kalam adalah lafaz yang tersusun, yang berfaedah, dengan wadha' (disengaja dan berbahasa Arab).",
 [["الْكَلَامُ","kalam","م","Mubtada', rafa'."],
  ["هُوَ","adalah","ض","Dhamir pemisah antara mubtada' dan khabar. Mabni."],
  ["اللَّفْظُ","lafaz","خ","Khabar, rafa'."],
  ["الْمُرَكَّبُ","yang tersusun","ص","Na'at bagi اللَّفْظُ, ikut rafa'. Isim maf'ul wazan مُفَعَّلٌ."],
  ["الْمُفِيدُ","yang berfaedah","ص","Na'at kedua, rafa'. Isim fa'il dari أَفَادَ."],
  ["بِالْوَضْعِ","dengan wadha'","مج","بِ huruf jar, الْوَضْعِ majrur."]]],
["Rukun Islam","Safinatun Najah",4,"Rukun Islam ada lima: bersaksi bahwa tidak ada tuhan selain Allah dan bahwa Muhammad utusan Allah, …",
 [["أَرْكَانُ","rukun-rukun","م","Mubtada', rafa', mudhaf. Jamak taksir dari رُكْنٌ."],
  ["الْإِسْلَامِ","Islam","مض","Mudhaf ilaih, jar."],
  ["خَمْسَةٌ","lima","خ","Khabar, rafa'."],
  ["شَهَادَةُ","persaksian","بدل","Badal (pengganti rincian) dari خَمْسَةٌ, ikut rafa'. Mudhaf."],
  ["أَنْ","bahwa","حرف","أَنْ ringan, asalnya أَنَّ."],
  ["لَا","tidak ada","حرف","لَا yang meniadakan seluruh jenis."],
  ["إِلٰهَ","tuhan","اسم","Isim لَا, mabni fathah tanpa tanwin."],
  ["إِلَّا","selain","حرف","Huruf pengecualian."],
  ["اللهُ","Allah","بدل","Rafa', badal dari khabar لَا yang dibuang."],
  ["وَأَنَّ","dan bahwa","حرف","Saudara إِنَّ: menashabkan isimnya."],
  ["مُحَمَّدًا","Muhammad","اسم","Isim أَنَّ, nashab. Alifnya terlihat di teks gundul."],
  ["رَسُولُ","utusan","خ","Khabar أَنَّ, rafa'. Mudhaf."],
  ["اللهِ","Allah","مض","Mudhaf ilaih, jar."]]],
["Macam-macam air","Matan at-Taqrib (Abu Syuja')",5,"Air yang boleh dipakai bersuci ada tujuh macam air.",
 [["الْمِيَاهُ","air-air","م","Mubtada', rafa'. Jamak taksir dari مَاءٌ."],
  ["الَّتِي","yang","ص","Isim maushul untuk muannats, na'at bagi الْمِيَاهُ."],
  ["يَجُوزُ","boleh","فعل","Fi'il mudhari', rafa' karena tanpa amil."],
  ["بِهَا","dengannya","مج","بِ huruf jar. هَا kembali ke الْمِيَاهُ."],
  ["التَّطْهِيرُ","bersuci","ف","Fa'il dari يَجُوزُ, rafa'. Mashdar wazan تَفْعِيلٌ."],
  ["سَبْعُ","tujuh","خ","Khabar, rafa'. Mudhaf."],
  ["مِيَاهٍ","air","مض","Mudhaf ilaih, jar."]]],
["Fardu wudu","Safinatun Najah",8,"Fardu wudu ada enam: yang pertama niat, yang kedua membasuh wajah, yang ketiga membasuh dua tangan beserta dua siku, …",
 [["فُرُوضُ","fardu-fardu","م","Mubtada', rafa'. Mudhaf. Jamak taksir dari فَرْضٌ."],
  ["الْوُضُوءِ","wudu","مض","Mudhaf ilaih, jar."],
  ["سِتَّةٌ","enam","خ","Khabar, rafa'."],
  ["الْأَوَّلُ","yang pertama","م","Mubtada' kalimat baru, rafa'."],
  ["النِّيَّةُ","niat","خ","Khabar, rafa'."],
  ["الثَّانِي","yang kedua","م","Mubtada'. Dhammahnya tidak tampak karena berakhir ya'."],
  ["غَسْلُ","membasuh","خ","Khabar, rafa'. Mashdar dari غَسَلَ, mudhaf."],
  ["الْوَجْهِ","wajah","مض","Mudhaf ilaih, jar."],
  ["الثَّالِثُ","yang ketiga","م","Mubtada', rafa'."],
  ["غَسْلُ","membasuh","خ","Khabar, rafa'. Mudhaf."],
  ["الْيَدَيْنِ","dua tangan","مض","Mudhaf ilaih. Jar dengan ya' karena mutsanna."],
  ["مَعَ","beserta","ظ","Zharaf, nashab. Mudhaf."],
  ["الْمِرْفَقَيْنِ","dua siku","مض","Mudhaf ilaih. Jar dengan ya' karena mutsanna."]]],
["Pengertian i'rab","Matan al-Ajurrumiyyah",8,"I'rab adalah berubahnya akhir kata karena berbedanya amil-amil yang masuk padanya, secara lafaz atau secara perkiraan.",
 [["الْإِعْرَابُ","i'rab","م","Mubtada', rafa'."],
  ["هُوَ","adalah","ض","Dhamir pemisah, mabni."],
  ["تَغْيِيرُ","perubahan","خ","Khabar, rafa'. Mashdar wazan تَفْعِيلٌ. Mudhaf."],
  ["أَوَاخِرِ","akhir-akhir","مض","Mudhaf ilaih, jar. Ia juga mudhaf, maka jarnya dengan kasrah."],
  ["الْكَلِمِ","kata-kata","مض","Mudhaf ilaih, jar."],
  ["لِاخْتِلَافِ","karena berbedanya","مج","لِ huruf jar. اخْتِلَافِ majrur, mashdar wazan اِفْتِعَالٌ, mudhaf."],
  ["الْعَوَامِلِ","amil-amil","مض","Mudhaf ilaih. Kasrah karena ber-ال."],
  ["الدَّاخِلَةِ","yang masuk","ص","Na'at bagi الْعَوَامِلِ, ikut jar. Muannats karena jamak tak berakal."],
  ["عَلَيْهَا","padanya","مج","عَلَى huruf jar. هَا kembali ke الْكَلِمِ."],
  ["لَفْظًا","secara lafaz","اسم","Nashab. Para pensyarah meng-i'rabnya sebagai hal; ada juga yang menyebutnya tamyiz."],
  ["أَوْ","atau","حرف","Huruf athaf."],
  ["تَقْدِيرًا","secara perkiraan","اسم","Disambung kepada لَفْظًا, ikut nashab."]]],
["Tanda kebaikan dari Allah","Hadis, riwayat al-Bukhari dan Muslim",9,"Barang siapa yang Allah kehendaki kebaikan padanya, Dia memahamkannya dalam agama.",
 [["مَنْ","barang siapa","م","Isim syarat, mabni. Menjazmkan dua fi'il sesudahnya."],
  ["يُرِدِ","menghendaki","فعل","Fi'il syarat, jazm. Asalnya يُرِيدُ, ya' dibuang karena ajwaf. Diberi kasrah karena bertemu sukun."],
  ["اللهُ","Allah","فا","Fa'il, rafa'."],
  ["بِهِ","padanya","مج","بِ huruf jar. هِ kembali ke مَنْ."],
  ["خَيْرًا","kebaikan","مف","Maf'ul bih, nashab."],
  ["يُفَقِّهْهُ","Dia memahamkannya","فعل","Jawab syarat, jazm dengan sukun. Wazan فَعَّلَ. Dhamir هُ maf'ul bih."],
  ["فِي","dalam","حرف","Huruf jar."],
  ["الدِّينِ","agama","مج","Majrur oleh فِي."]]],
["Mencintai saudara","Hadis ke-13 al-Arba'in an-Nawawiyyah",9,"Tidak sempurna iman salah seorang dari kalian hingga ia mencintai untuk saudaranya apa yang ia cintai untuk dirinya.",
 [["لَا","tidak","حرف","Huruf nafi, tidak mengubah i'rab."],
  ["يُؤْمِنُ","beriman","فعل","Fi'il mudhari', rafa'. Wazan أَفْعَلَ."],
  ["أَحَدُكُمْ","salah seorang kalian","فا","أَحَدُ fa'il, rafa', mudhaf. كُمْ mudhaf ilaih."],
  ["حَتَّى","hingga","حرف","Menashabkan fi'il mudhari' sesudahnya."],
  ["يُحِبَّ","ia mencintai","فعل","Mudhari' manshub oleh حَتَّى, tandanya fathah. Fi'il mudha'af."],
  ["لِأَخِيهِ","untuk saudaranya","مج","لِ huruf jar. أَخِي jar dengan ya' karena asma'ul khamsah. هِ mudhaf ilaih."],
  ["مَا","apa yang","مف","Isim maushul, menempati posisi maf'ul bih."],
  ["يُحِبُّ","ia cintai","فعل","Mudhari', rafa'. Shilah bagi مَا."],
  ["لِنَفْسِهِ","untuk dirinya","مج","لِ huruf jar. نَفْسِ majrur. هِ mudhaf ilaih."]]]
];
const VG=["Kitab dan belajar","Orang","Kata kerja umum","Kata kerja fikih","Kata tugas","Sifat","Istilah fikih","Waktu, tempat, bilangan","Kata penghubung kitab","Kata kerja kitab"];
const V=[
[["كِتَابٌ","buku, kitab"],["قَلَمٌ","pena"],["بَابٌ","pintu, bab"],["بَيْتٌ","rumah"],["مَسْجِدٌ","masjid"],["مَدْرَسَةٌ","sekolah"],["عِلْمٌ","ilmu"],["دَرْسٌ","pelajaran"],["طَالِبٌ","pelajar"],["أُسْتَاذٌ","guru"],["شَيْخٌ","syekh, guru besar"],["مَعْنًى","makna"]],
[["رَجُلٌ","lelaki"],["اِمْرَأَةٌ","perempuan"],["وَلَدٌ","anak"],["أَبٌ","ayah"],["أُمٌّ","ibu"],["أَخٌ","saudara laki-laki"],["أُخْتٌ","saudara perempuan"],["صَدِيقٌ","teman"],["نَاسٌ","manusia"],["أَهْلٌ","keluarga, ahli"],["عَبْدٌ","hamba"],["إِمَامٌ","imam, pemimpin"]],
[["قَالَ","berkata"],["كَانَ","adalah, dahulu"],["ذَهَبَ","pergi"],["جَاءَ","datang"],["كَتَبَ","menulis"],["قَرَأَ","membaca"],["عَلِمَ","mengetahui"],["سَمِعَ","mendengar"],["جَلَسَ","duduk"],["قَامَ","berdiri"],["أَخَذَ","mengambil"],["جَعَلَ","menjadikan"]],
[["وَجَبَ","wajib"],["جَازَ","boleh"],["صَحَّ","sah"],["بَطَلَ","batal"],["حَرُمَ","haram"],["طَهُرَ","suci"],["صَلَّى","salat"],["صَامَ","berpuasa"],["تَوَضَّأَ","berwudu"],["غَسَلَ","membasuh"],["مَسَحَ","mengusap"],["نَوَى","berniat"]],
[["مِنْ","dari"],["إِلَى","ke"],["عَلَى","di atas, atas"],["فِي","di dalam"],["عَنْ","dari, tentang"],["مَعَ","bersama"],["ثُمَّ","kemudian"],["أَوْ","atau"],["بَلْ","bahkan, melainkan"],["إِذَا","apabila"],["لِأَنَّ","karena"],["قَدْ","sungguh telah, kadang-kadang"]],
[["كَبِيرٌ","besar"],["صَغِيرٌ","kecil"],["كَثِيرٌ","banyak"],["قَلِيلٌ","sedikit"],["جَدِيدٌ","baru"],["قَدِيمٌ","lama"],["طَوِيلٌ","panjang"],["قَصِيرٌ","pendek"],["حَسَنٌ","baik"],["صَحِيحٌ","benar, sah"],["وَاجِبٌ","wajib"],["طَاهِرٌ","suci"]],
[["مَاءٌ","air"],["صَلَاةٌ","salat"],["صَوْمٌ","puasa"],["زَكَاةٌ","zakat"],["حَجٌّ","haji"],["وُضُوءٌ","wudu"],["نِيَّةٌ","niat"],["فَرْضٌ","fardu"],["سُنَّةٌ","sunah"],["شَرْطٌ","syarat"],["رُكْنٌ","rukun"],["حُكْمٌ","hukum"]],
[["يَوْمٌ","hari"],["لَيْلَةٌ","malam"],["وَقْتٌ","waktu"],["قَبْلَ","sebelum"],["بَعْدَ","sesudah"],["فَوْقَ","di atas"],["تَحْتَ","di bawah"],["أَمَامَ","di depan"],["وَاحِدٌ","satu"],["اِثْنَانِ","dua"],["ثَلَاثَةٌ","tiga"],["خَمْسَةٌ","lima"]],
[["هٰذَا","ini"],["ذٰلِكَ","itu"],["الَّذِي","yang (lk)"],["الَّتِي","yang (pr)"],["كُلٌّ","semua, setiap"],["بَعْضٌ","sebagian"],["غَيْرُ","selain"],["مِثْلُ","seperti"],["أَيْضًا","juga"],["فَقَطْ","saja"],["حَيْثُ","sekiranya, di mana"],["لٰكِنْ","tetapi"]],
[["يَجِبُ","wajib"],["يَجُوزُ","boleh"],["يُسَنُّ","disunahkan"],["يُكْرَهُ","dimakruhkan"],["يَحْرُمُ","haram"],["يَصِحُّ","sah"],["يَبْطُلُ","batal"],["اِعْلَمْ","ketahuilah"],["ذَكَرَ","menyebutkan"],["أَرَادَ","menghendaki"],["وَجَدَ","menemukan"],["دَخَلَ","masuk"]]
];
const W=V.flat();
const D=[
["Berkenalan",[["اَلسَّلَامُ عَلَيْكُمْ","Semoga keselamatan atas kalian."],["وَعَلَيْكُمُ السَّلَامُ","Dan atas kalian juga keselamatan."],["مَا اسْمُكَ؟","Siapa namamu?"],["اِسْمِي أَحْمَدُ. وَأَنْتَ؟","Namaku Ahmad. Dan kamu?"],["اِسْمِي يُوسُفُ. مِنْ أَيْنَ أَنْتَ؟","Namaku Yusuf. Kamu dari mana?"],["أَنَا مِنْ إِنْدُونِيسِيَا.","Saya dari Indonesia."],["أَهْلًا وَسَهْلًا.","Selamat datang."]]],
["Di kelas",[["مَاذَا تَدْرُسُ الْآنَ؟","Apa yang kamu pelajari sekarang?"],["أَدْرُسُ النَّحْوَ وَالصَّرْفَ.","Saya belajar nahwu dan sharaf."],["هَلِ الدَّرْسُ صَعْبٌ؟","Apakah pelajarannya sulit?"],["لَا، هُوَ سَهْلٌ إِنْ شَاءَ اللهُ.","Tidak, mudah, insya Allah."],["مَنْ أُسْتَاذُكَ؟","Siapa gurumu?"],["أُسْتَاذِي الشَّيْخُ عَلِيٌّ.","Guruku Syekh Ali."]]],
["Kegiatan harian",[["مَتَى تَسْتَيْقِظُ مِنَ النَّوْمِ؟","Kapan kamu bangun tidur?"],["أَسْتَيْقِظُ قَبْلَ الْفَجْرِ.","Saya bangun sebelum subuh."],["وَمَاذَا تَفْعَلُ بَعْدَ الصَّلَاةِ؟","Lalu apa yang kamu lakukan setelah salat?"],["أَقْرَأُ الْقُرْآنَ ثُمَّ أَذْهَبُ إِلَى الْمَدْرَسَةِ.","Saya membaca Al-Qur'an lalu pergi ke sekolah."],["مَا شَاءَ اللهُ!","Masya Allah!"]]],
["Di toko kitab",[["هَلْ عِنْدَكَ كِتَابُ الْآجُرُّومِيَّةِ؟","Apakah Anda punya kitab al-Ajurrumiyyah?"],["نَعَمْ، هٰذَا هُوَ.","Ya, ini dia."],["بِكَمْ هٰذَا الْكِتَابُ؟","Berapa harga kitab ini?"],["بِعَشَرَةِ آلَافِ رُوبِيَّةٍ.","Sepuluh ribu rupiah."],["تَفَضَّلْ. شُكْرًا جَزِيلًا.","Silakan. Terima kasih banyak."],["عَفْوًا. مَعَ السَّلَامَةِ.","Sama-sama. Selamat jalan."]]]
];
const INS=[
["Saya seorang pelajar.","أَنَا طَالِبٌ"],
["Kitab itu baru.","الْكِتَابُ جَدِيدٌ"],
["Guru itu ada di masjid.","الْأُسْتَاذُ فِي الْمَسْجِدِ"],
["Pintu masjid itu besar.","بَابُ الْمَسْجِدِ كَبِيرٌ"],
["Saya pergi ke sekolah.","أَذْهَبُ إِلَى الْمَدْرَسَةِ"],
["Sungguh ilmu itu cahaya.","إِنَّ الْعِلْمَ نُورٌ"],
["Siswa itu membaca kitab yang bermanfaat.","يَقْرَأُ الطَّالِبُ كِتَابًا مُفِيدًا"],
["Saya ingin belajar bahasa Arab.","أُرِيدُ أَنْ أَتَعَلَّمَ اللُّغَةَ الْعَرَبِيَّةَ"]
];

/* ===================== ALAT ===================== */
const $=s=>document.querySelector(s);
const app=$("#app");
const strip=s=>s.replace(/[ً-ْٰـ]/g,"");
const arw=s=>s.replace(/[؀-ۿ]+(?:[ ؀-ۿ]*[؀-ۿ])?/g,m=>'<bdi class="ar" lang="ar" dir="rtl">'+m+'</bdi>');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const today=()=>{const d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*6e4)/864e5)};
const sayBtn=t=>'<button class="say" data-a="say" data-t="'+esc(t)+'" aria-label="Dengarkan">♪</button>';

/* ===================== SIMPAN ===================== */
const LS="miftah-v1";
let S={v:1,ts:0,done:{},srs:{},read:{},ins:{},dlg:{},days:[],td:{d:0,a:[0,0,0]}};
let cloud="local",ref=null,saving=false,dirty=false,timer=null,tts=null,sample=null;
function adopt(j){if(j&&j.v===1){S=Object.assign(S,JSON.parse(JSON.stringify(j)))}}
try{adopt(JSON.parse(localStorage.getItem(LS)))}catch(e){}
function save(){S.ts=Date.now();try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}dirty=true;clearTimeout(timer);timer=setTimeout(flush,1500)}
async function flush(){if(!ref||saving||!dirty)return;saving=true;dirty=false;
  try{await ref.set(JSON.parse(JSON.stringify(S)));cloud="ok"}catch(e){cloud="fail"}
  saving=false;if(dirty)timer=setTimeout(flush,1500)}
async function initCloud(){
  if(!window.claude||!window.claude.use)return;
  claude.use("tts").then(t=>{if(t){tts=t;document.body.classList.add("has-tts")}}).catch(()=>{});
  claude.use("sample").then(s=>{sample=s||null}).catch(()=>{});
  try{
    const [db,user]=await Promise.all([claude.use("db"),claude.use("user")]);
    if(!db||!user)return;const uid=await user.id();if(!uid)return;
    ref=db.doc("data/users/"+uid+"/progress");
    const snap=await ref.get();const r=snap.exists?snap.data():null;
    if(r&&r.ts>S.ts){adopt(r);try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}cloud="ok";if(!sub)render()}
    else{cloud="ok";if(S.ts&&(!r||S.ts>r.ts)){dirty=true;flush()}if(view==="hari-ini"&&!sub)render()}
  }catch(e){}
}

/* Suara gratis dari perangkat (Web Speech API) bila tersedia suara Arab */
function localTTS(){
  if(!("speechSynthesis" in window)||typeof SpeechSynthesisUtterance!=="function")return;
  const pick=()=>speechSynthesis.getVoices().find(v=>/^ar\b/i.test(v.lang));
  const enable=()=>{
    if(tts||!pick())return;
    tts={speak(t,o){
      speechSynthesis.cancel();const v=pick();
      const list=Array.isArray(t)?t:[Object.assign({text:t},o||{})];
      list.forEach(x=>{const u=new SpeechSynthesisUtterance(x.text);u.lang=(v&&v.lang)||"ar-SA";if(v)u.voice=v;u.rate=x.rate||.85;speechSynthesis.speak(u)});
      return Promise.resolve();
    }};
    document.body.classList.add("has-tts");
  };
  enable();
  if(speechSynthesis.addEventListener)speechSynthesis.addEventListener("voiceschanged",enable);
}
function mark(i){const t=today();if(S.td.d!==t)S.td={d:t,a:[0,0,0]};if(i!=null)S.td.a[i]=1;if(!S.days.includes(t)){S.days.push(t);if(S.days.length>400)S.days.shift()}save()}
function streak(){const s=new Set(S.days);let t=today(),n=0;if(!s.has(t))t--;while(s.has(t)){n++;t--}return n}

/* ===================== NAVIGASI ===================== */
const VIEWS=["hari-ini","pelajaran","kitab","latihan"];
let view="hari-ini",sub=null;
function go(v,s){view=v;sub=s||null;if(location.hash.slice(1)!==v){try{location.hash=v}catch(e){}}render();window.scrollTo(0,0)}
addEventListener("hashchange",()=>{const h=location.hash.slice(1);if(VIEWS.includes(h)&&h!==view){view=h;sub=null;render()}});
function render(){
  VIEWS.forEach(v=>{const b=$("#nav-"+v);if(v===view)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")});
  ({"hari-ini":vHome,"pelajaran":vLessons,"kitab":vKitab,"latihan":vLatihan,"ustadz":vUstadz})[view]();
}
const nextLesson=()=>{const i=L.findIndex((_,i)=>!S.done["l"+i]);return i<0?0:i};
const nDone=()=>L.filter((_,i)=>S.done["l"+i]).length;
const nWords=()=>W.filter((_,i)=>S.srs["w"+i]&&S.srs["w"+i][0]>=3).length;
const nRead=()=>K.filter((_,i)=>S.read["k"+i]).length;

/* ===================== HARI INI ===================== */
function vHome(){
  const t=today(),td=S.td.d===t?S.td.a:[0,0,0],nl=nextLesson(),st=streak();
  const third=[["Baca teks gundul","Satu teks, ketuk kata untuk memeriksa","kitab"],["Muhadatsah","Satu percakapan pendek","dlg"],["Insya'","Susun kalimat Arab","ins"]][t%3];
  const demo=K[2][4].map(w=>w[0]);
  app.innerHTML=
  '<section class="card"><p class="eyebrow">Beginilah kitab gundul</p>'+
   '<div class="gl" id="demo" lang="ar">'+demo.map(w=>'<span>'+strip(w)+'</span>').join("")+'</div>'+
   '<p class="muted" id="demo-t">Tanpa harakat, tanpa arti. Tujuan Anda: membacanya sendiri.</p>'+
   '<div class="row"><button class="btn ghost" data-a="demo">Beri harakat</button></div></section>'+
  '<section class="card"><div class="row" style="justify-content:space-between"><h2>Rencana 15 menit</h2><span class="pill'+(st?' ok':'')+'">'+st+' hari berturut-turut</span></div>'+
   '<div>'+
   step(1,td[0],"Pelajaran "+(nl+1)+": "+L[nl][1],"Sekitar 7 menit, tiga soal di akhir","lesson:"+nl)+
   step(2,td[1],"Kosakata","8 kartu, sekitar 4 menit","tab:kosa")+
   step(3,td[2],third[0],third[1]+", sekitar 4 menit",third[2]==="kitab"?"go:kitab":"tab:"+third[2])+
   '</div></section>'+
  '<section class="card"><h2>Kemajuan</h2><div class="stats">'+
   '<div class="stat"><b>'+nDone()+'/'+L.length+'</b><span>pelajaran</span></div>'+
   '<div class="stat"><b>'+nWords()+'/'+W.length+'</b><span>kata dikuasai</span></div>'+
   '<div class="stat"><b>'+nRead()+'/'+K.length+'</b><span>teks dibaca</span></div></div>'+
   TINGKAT.map((g,i)=>{const ls=L.map((l,j)=>[l,j]).filter(x=>x[0][0]===i),d=ls.filter(x=>S.done["l"+x[1]]).length;
     return '<div class="lv"><div class="h"><span><b>Tingkat '+(i+1)+'.</b> '+g[0]+'</span><span class="muted">'+d+'/'+ls.length+'</span></div><div class="bar"><i style="width:'+(100*d/ls.length)+'%"></i></div></div>'}).join("")+
   '<p class="muted">'+"Kemajuan tersimpan di browser perangkat ini."+'</p></section>';
}
function step(n,done,t,s,a){return '<div class="step'+(done?" done":"")+'"><span class="n">'+(done?"✓":n)+'</span><div><div class="t">'+arw(t)+'</div><div class="muted">'+s+'</div></div><button class="btn'+(done?" ghost":"")+'" data-a="'+a+'">'+(done?"Ulangi":"Mulai")+'</button></div>'}

/* ===================== PELAJARAN ===================== */
function vLessons(){
  if(sub&&sub.l!=null)return vLesson();
  app.innerHTML='<h2>Peta pelajaran</h2><p class="muted">Urut dari atas. Satu pelajaran untuk satu hari.</p>'+
  TINGKAT.map((g,i)=>'<section class="card"><div><p class="eyebrow">Tingkat '+(i+1)+'</p><h3>'+g[0]+'</h3><p class="muted">'+g[1]+'</p></div><div class="list">'+
    L.map((l,j)=>l[0]!==i?"":'<button class="item" data-a="lesson:'+j+'"><span>'+(j+1)+'. '+l[1]+'<span class="s ar" lang="ar" dir="rtl">'+l[2]+'</span></span>'+(S.done["l"+j]?'<span class="pill ok">'+S.done["l"+j]+'/3</span>':'<span class="pill">belum</span>')+'</button>').join("")+
  '</div></section>').join("");
}
function vLesson(){
  const i=sub.l,l=L[i];
  if(!sub.ord){sub.ord=l[5].map(q=>shuffle([0,1,2]));sub.ans=l[5].map(()=>null)}
  const all=sub.ans.every(a=>a!=null),score=sub.ans.filter((a,q)=>a===0).length;
  app.innerHTML='<button class="back" data-a="go:pelajaran">‹ Peta pelajaran</button>'+
  '<section class="card"><p class="eyebrow">Tingkat '+(l[0]+1)+' · Pelajaran '+(i+1)+'</p><h2>'+l[1]+'</h2><div class="term" lang="ar">'+l[2]+'</div>'+
   l[3].map(p=>'<p>'+arw(p)+'</p>').join("")+'</section>'+
  '<section class="card"><h3>Contoh</h3><div>'+l[4].map(e=>'<div class="ex"><div class="a" lang="ar">'+e[0]+'</div><div class="m">'+arw(e[1])+'</div>'+sayBtn(e[0])+'</div>').join("")+'</div></section>'+
  '<section class="card"><h3>Uji pemahaman</h3>'+l[5].map((q,n)=>{const a=sub.ans[n];
    return '<div class="q"><p><b>'+(n+1)+'.</b> '+arw(q[0])+'</p>'+sub.ord[n].map(o=>'<button class="opt'+(a!=null&&o===0?" right":"")+(a===o&&o!==0?" wrong":"")+'" data-a="ans:'+n+':'+o+'"'+(a!=null?" disabled":"")+'>'+arw(q[1][o])+'</button>').join("")+
     (a!=null?'<p class="why">'+(a===0?"Benar. ":"Jawaban yang benar: "+arw(q[1][0])+". ")+arw(q[2])+'</p>':"")+'</div>'}).join("")+
   (all?'<p><b>Nilai '+score+'/3.</b> '+(score<2?"Baca lagi penjelasannya, lalu ulangi besok.":"Pelajaran ini tercatat selesai.")+'</p><div class="row">'+(i+1<L.length?'<button class="btn" data-a="lesson:'+(i+1)+'">Pelajaran berikutnya</button>':"")+'<button class="btn ghost" data-a="go:hari-ini">Kembali ke rencana</button></div>':"")+
  '</section>';
}

/* ===================== KITAB ===================== */
function vKitab(){
  if(sub&&sub.k!=null)return vRead();
  app.innerHTML='<h2>Teks gundul</h2><p class="muted">Baca dulu tanpa bantuan. Ketuk kata yang Anda ragukan untuk melihat harakat dan alasannya.</p><section class="card"><div class="list">'+
  K.map((k,i)=>'<button class="item" data-a="read:'+i+'"><span>'+(i+1)+'. '+k[0]+'<span class="s">'+k[1]+' · setelah Tingkat '+k[2]+'</span></span>'+(S.read["k"+i]?'<span class="pill ok">dibaca</span>':'<span class="pill">'+k[4].length+' kata</span>')+'</button>').join("")+
  '</div></section>';
}
function vRead(){
  const i=sub.k,k=K[i],sel=sub.sel;
  app.innerHTML='<button class="back" data-a="go:kitab">‹ Daftar teks</button>'+
  '<section class="card"><div><p class="eyebrow">'+k[1]+'</p><h2>'+k[0]+'</h2></div>'+
   '<div class="gl" lang="ar">'+k[4].map((w,n)=>'<button class="w'+(sel===n?" sel":"")+'" data-a="word:'+n+'">'+(sub.g?'<span class="sy">'+(GANDUL.has(w[2])?w[2]:"")+'</span>':"")+'<span>'+((sub.h||sel===n)?w[0]:strip(w[0]))+'</span>'+(sub.g?'<span class="mk" lang="id">'+w[1]+'</span>':"")+'</button>').join("")+'</div>'+
   (sel!=null?'<div class="detail"><div class="a" lang="ar">'+k[4][sel][0]+'</div><div><b>'+k[4][sel][1]+'</b> · '+SYM[k[4][sel][2]]+'</div><div>'+arw(k[4][sel][3])+'</div></div>':'<p class="muted">Ketuk sebuah kata untuk memeriksanya.</p>')+
   '<div class="row"><button class="btn ghost'+(sub.h?" on":"")+'" data-a="tog:h">Harakat</button><button class="btn ghost'+(sub.g?" on":"")+'" data-a="tog:g">Makna gandul</button><button class="btn ghost'+(sub.tr?" on":"")+'" data-a="tog:tr">Terjemah</button>'+sayBtn(k[4].map(w=>w[0]).join(" ")).replace('class="say"','class="say" style="grid-area:auto"')+'</div>'+
   (sub.tr?'<p><b>Terjemah.</b> '+k[3]+'</p>':"")+
   (sub.g?'<p class="muted">Simbol merah di atas kata: م mubtada\', خ khabar, فا atau ف fa\'il, مف maf\'ul bih, ص sifat.</p>':"")+
  '</section>'+
  '<div class="row">'+(S.read["k"+i]?'<span class="pill ok">Sudah dibaca</span>':'<button class="btn" data-a="readok">Saya bisa membacanya sendiri</button>')+(i+1<K.length?'<button class="btn ghost" data-a="read:'+(i+1)+'">Teks berikutnya</button>':"")+'</div>';
}

/* ===================== LATIHAN ===================== */
const IV=[0,1,3,7,16,35];
function queue(){const t=today(),due=[],fresh=[];W.forEach((_,i)=>{const s=S.srs["w"+i];if(!s)fresh.push(i);else if(s[1]<=t)due.push(i)});const q=due.slice(0,8);return q.concat(fresh.slice(0,Math.min(6,8-q.length)))}
function vLatihan(){
  if(!sub)sub={t:"kosa"};const t=sub.t;
  let h='<h2>Latihan</h2><div class="tabs">'+[["kosa","Kosakata"],["dlg","Muhadatsah"],["ins","Insya'"]].map(x=>'<button class="btn ghost'+(t===x[0]?" on":"")+'" data-a="tab:'+x[0]+'">'+x[1]+'</button>').join("")+'</div>';
  if(t==="kosa"){
    if(!sub.q){sub.q=queue();sub.n=sub.q.length;sub.f=false}
    if(!sub.q.length){h+='<section class="card"><h3>'+(sub.n?"Sesi selesai":"Tidak ada kartu jatuh tempo")+'</h3><p>'+nWords()+' dari '+W.length+' kata sudah Anda kuasai. Kartu yang Anda hafal akan muncul lagi dengan jarak makin panjang: 1, 3, 7, 16, lalu 35 hari.</p><div class="row"><button class="btn ghost" data-a="more">Tambah sesi</button></div></section>'}
    else{const i=sub.q[0],w=W[i],g=VG[Math.floor(i/12)];
      h+='<p class="muted">Sisa '+sub.q.length+' kartu · kelompok: '+g+'</p><section class="card flash"><div class="a" lang="ar">'+w[0]+'</div>'+(sub.f?'<div class="m">'+w[1]+'</div>':'<p class="muted">Apa artinya?</p>')+'</section>'+
      (sub.f?'<div class="row"><button class="btn ghost" data-a="srs:0">Belum hafal</button><button class="btn" data-a="srs:1">Hafal</button>'+sayBtn(w[0]).replace('class="say"','class="say" style="grid-area:auto"')+'</div>':'<div class="row"><button class="btn" data-a="flip">Lihat arti</button></div>')}
  }else if(t==="dlg"){
    if(sub.d==null){h+='<section class="card"><div class="list">'+D.map((d,i)=>'<button class="item" data-a="dlg:'+i+'"><span>'+d[0]+'<span class="s">'+d[1].length+' baris</span></span>'+(S.dlg["d"+i]?'<span class="pill ok">selesai</span>':'<span class="pill">belum</span>')+'</button>').join("")+'</div></section>'}
    else{const d=D[sub.d];h+='<section class="card"><h3>'+d[0]+'</h3><div>'+d[1].map((x,n)=>'<div class="line"><span class="who">'+(n%2?"B":"A")+'</span><div><div class="a" lang="ar">'+x[0]+'</div>'+(sub.ar?'<div class="muted">'+x[1]+'</div>':"")+'</div></div>').join("")+'</div>'+
      '<div class="row"><button class="btn ghost'+(sub.ar?" on":"")+'" data-a="tog:ar">Arti</button><button class="say" style="grid-area:auto" data-a="saydlg" aria-label="Dengarkan percakapan">♪</button></div>'+
      '<p class="muted">Baca keras-keras kedua peran, lalu ulangi tanpa melihat arti.</p></section><div class="row"><button class="btn" data-a="dlgok">Selesai berlatih</button><button class="btn ghost" data-a="tab:dlg">Percakapan lain</button></div>'}
  }else{
    if(sub.i==null){let n=INS.findIndex((_,i)=>!S.ins["i"+i]);sub.i=n<0?0:n}
    const it=INS[sub.i],ws=it[1].split(" ");
    if(!sub.sh){sub.sh=shuffle(ws.map((_,i)=>i));sub.p=[];sub.res=null}
    const rest=sub.sh.filter(x=>!sub.p.includes(x));
    h+='<p class="muted">Kalimat '+(sub.i+1)+' dari '+INS.length+'. Ketuk kata sesuai urutan yang benar.</p><section class="card"><h3>'+it[0]+'</h3>'+
     '<div class="chips slot" lang="ar">'+(sub.p.length?sub.p.map(x=>'<button class="chip" data-a="unpick:'+x+'"'+(sub.res?" disabled":"")+'>'+(sub.res?ws[x]:strip(ws[x]))+'</button>').join(""):'<span class="muted" style="direction:ltr">Susunan Anda muncul di sini</span>')+'</div>'+
     '<div class="chips" lang="ar">'+rest.map(x=>'<button class="chip" data-a="pick:'+x+'">'+strip(ws[x])+'</button>').join("")+'</div>'+
     (sub.res==="ok"?'<p class="why"><b>Benar.</b> Perhatikan harakat akhirnya, lalu salin kalimat ini ke buku tulis Anda.</p>':"")+
     (sub.res==="no"?'<p class="why"><b>Belum tepat.</b> Susunan yang benar: <bdi class="ar" lang="ar" dir="rtl">'+it[1]+'</bdi></p>':"")+
     '</section><div class="row">'+(sub.res?'<button class="btn" data-a="insnext">Kalimat berikutnya</button>':(rest.length?"":'<button class="btn" data-a="inscheck">Periksa</button>'))+'</div>'+
     '<p class="muted">Salin kalimat yang sudah benar ke buku tulis, lalu coba buat kalimat serupa sendiri.</p>';
  }
  app.innerHTML=h;
}

/* ===================== USTADZ (AI) ===================== */
function vUstadz(){
  if(!sub)sub={m:"tanya"};
  const ph={tanya:"Contoh: kapan khabar boleh mendahului mubtada'?",periksa:"Tulis kalimat Arab Anda di sini, dengan atau tanpa harakat.",latihan:""}[sub.m];
  app.innerHTML='<h2>Ustadz</h2><p class="muted">Tanya kaidah, minta tulisan Anda diperiksa, atau minta teks gundul baru sesuai tingkat Anda. Dijawab oleh Claude.</p>'+
  '<div class="tabs">'+[["tanya","Bertanya"],["periksa","Periksa tulisan"],["latihan","Teks baru"]].map(x=>'<button class="btn ghost'+(sub.m===x[0]?" on":"")+'" data-a="mode:'+x[0]+'">'+x[1]+'</button>').join("")+'</div>'+
  '<section class="card">'+(sub.m==="latihan"?'<p>Ustadz akan menyusun satu kalimat gundul baru. Baca dulu, baru buka jawabannya.</p>':'<label for="ask" class="eyebrow">'+(sub.m==="tanya"?"Pertanyaan Anda":"Kalimat Arab Anda")+'</label><textarea id="ask" dir="auto" placeholder="'+esc(ph)+'"></textarea>')+
  '<div class="row"><button class="btn" id="send" data-a="send">'+(sub.m==="latihan"?"Buatkan teks":"Kirim")+'</button></div></section>'+
  '<section class="card" id="ans" hidden><div class="out" id="out" dir="auto"></div><div class="row" id="rev" hidden><button class="btn ghost" data-a="reveal">Lihat jawaban</button></div></section>'+
  '<p class="muted">Jawaban AI bisa keliru, terutama pada harakat. Cocokkan dengan guru atau kitab rujukan Anda.</p>';
}
let hidden="";
async function send(){
  const out=$("#out"),box=$("#ans"),btn=$("#send"),ta=$("#ask"),txt=ta?ta.value.trim():"";
  box.hidden=false;$("#rev").hidden=true;
  if(sub.m!=="latihan"&&!txt){out.textContent="Tulis dulu pertanyaan atau kalimat Anda.";return}
  if(!sample){out.textContent="Ustadz belum tersedia di tampilan ini. Buka halaman ini dari aplikasi Claude saat masuk ke akun Anda, lalu coba lagi.";return}
  const n=nDone(),last=n?L[Math.max(0,nextLesson()-1)][1]:"belum ada";
  const base="Kamu adalah ustadz nahwu dan sharaf yang sabar, mengajar seorang santri Indonesia yang sedang belajar membaca kitab gundul. Jawab dalam bahasa Indonesia, ringkas (paling banyak 180 kata). Tulis setiap contoh Arab dengan harakat lengkap. Jangan pakai markdown atau tabel, cukup baris baru biasa. Santri sudah menyelesaikan "+n+" dari "+L.length+" pelajaran dasar (terakhir: "+last+").\n\n";
  const p={tanya:base+"Pertanyaan santri: "+txt,
    periksa:base+"Santri menulis kalimat Arab di bawah ini. Periksa nahwu, sharaf dan ejaannya. Tulis versi yang benar dengan harakat lengkap, lalu artinya, lalu jelaskan tiap kesalahan satu per satu. Jika sudah benar, katakan benar dan beri i'rab singkat.\n\nTulisan santri: "+txt,
    latihan:base+"Buat SATU kalimat latihan membaca gundul karanganmu sendiri yang sesuai tingkat santri (6 sampai 12 kata, bergaya kitab fikih atau akhlak). Gunakan format persis ini:\nGUNDUL: kalimat tanpa harakat sama sekali\nBERHARAKAT: kalimat yang sama dengan harakat lengkap\nARTI: terjemahannya\nI'RAB: satu baris pendek untuk tiap kata"}[sub.m];
  btn.disabled=true;out.textContent="Ustadz sedang menulis…";
  try{
    const lat=sub.m==="latihan";
    const r=await sample(p,{cache:false,onText:lat?undefined:({text})=>{out.textContent=text}});
    const text=(r&&r.text)||"";
    if(lat){const k=text.indexOf("BERHARAKAT");if(k>0){out.textContent=text.slice(0,k).replace(/^GUNDUL:\s*/,"").trim();hidden=text.slice(k);$("#rev").hidden=false}else out.textContent=text}
    else out.textContent=text;
    mark(null);
  }catch(e){
    out.textContent=e&&e.code==="rate_limited"?"Terlalu banyak permintaan. Tunggu sebentar lalu coba lagi.":e&&e.code==="not_granted"?"Izin untuk bertanya kepada Claude belum diberikan di halaman ini.":"Ustadz tidak bisa dihubungi sekarang. Coba lagi nanti.";
  }
  btn.disabled=false;
}

/* ===================== AKSI ===================== */
function speak(t,o){if(!tts)return;try{tts.speak(t,o).catch(()=>{})}catch(e){}}
document.addEventListener("click",ev=>{
  const el=ev.target.closest("[data-a]");if(!el)return;
  const [a,x,y]=el.dataset.a.split(":");
  if(a==="go")return go(x);
  if(a==="say")return speak(el.dataset.t,{language:"ar",rate:.85});
  if(a==="demo"){const d=$("#demo"),on=d.dataset.on==="1",ws=K[2][4];d.dataset.on=on?"":"1";d.innerHTML=ws.map(w=>'<span>'+(on?strip(w[0]):w[0])+'</span>').join("");el.textContent=on?"Beri harakat":"Sembunyikan harakat";$("#demo-t").textContent=on?"Tanpa harakat, tanpa arti. Tujuan Anda: membacanya sendiri.":K[2][3]+" Setiap harakat akhir di sini punya alasan, dan alasan itulah yang Anda pelajari.";return}
  if(a==="lesson")return go("pelajaran",{l:+x});
  if(a==="ans"){if(sub.ans[+x]!=null)return;sub.ans[+x]=+y;if(sub.ans.every(v=>v!=null)){S.done["l"+sub.l]=Math.max(S.done["l"+sub.l]||0,sub.ans.filter(v=>v===0).length)||1;mark(0)}return render()}
  if(a==="read")return go("kitab",{k:+x});
  if(a==="word"){sub.sel=sub.sel===+x?null:+x;return render()}
  if(a==="tog"){sub[x]=!sub[x];return render()}
  if(a==="readok"){S.read["k"+sub.k]=1;mark(2);return render()}
  if(a==="tab")return go("latihan",{t:x});
  if(a==="flip"){sub.f=true;return render()}
  if(a==="srs"){const i=sub.q.shift(),t=today(),s=S.srs["w"+i]||[0,t];if(x==="1"){const b=Math.min(5,s[0]+1);S.srs["w"+i]=[b,t+IV[b]]}else{S.srs["w"+i]=[0,t];sub.q.push(i)}sub.f=false;mark(sub.q.length?null:1);return render()}
  if(a==="more"){sub.q=null;return render()}
  if(a==="dlg"){sub.d=+x;sub.ar=false;return render()}
  if(a==="saydlg"){const voices=["buttery","airy"];return speak(D[sub.d][1].map((l,n)=>({text:l[0],voice:voices[n%2],language:"ar",rate:.85})))}
  if(a==="dlgok"){S.dlg["d"+sub.d]=1;mark(2);return go("latihan",{t:"dlg"})}
  if(a==="pick"){sub.p.push(+x);return render()}
  if(a==="unpick"){sub.p=sub.p.filter(v=>v!==+x);return render()}
  if(a==="inscheck"){const ws=INS[sub.i][1].split(" ");const ok=sub.p.every((v,n)=>ws[v]===ws[n]);sub.res=ok?"ok":"no";if(ok)S.ins["i"+sub.i]=1;mark(2);return render()}
  if(a==="insnext"){const n=(sub.i+1)%INS.length;sub={t:"ins",i:n};return render()}
  if(a==="mode"){sub={m:x};return render()}
  if(a==="send")return send();
  if(a==="reveal"){$("#out").textContent+="\n\n"+hidden;$("#rev").hidden=true;return}
});

const h0=location.hash.slice(1);if(VIEWS.includes(h0))view=h0;
render();localTTS();initCloud();
