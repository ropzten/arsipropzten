import { Page, useState, useEffect, useMemo, useRef, type ChangeEvent } from "grok/canvas";

type Row = [string, string, number, number, number, string, number, number, number, number, number, string, string, string, string, string, string, string, string, string, string];
type Nav = { key: string; title: string; sub: string; url: string; current: boolean };

const TITLE = "Rak Fanfic ShizNat (Mai-HiME)";
const SUMMARY = "Katalog 68 fanfic populer Shizuru F. × Natsuki K. dari FanFiction.net (Mai-HiME / Mai-Otome) dengan minimal 5 chapter, lengkap dengan ringkasan bahasa Indonesia.";
const HEAD = "Rak Fanfic ShizNat (Mai-HiME)";
const SUB = "68 fanfic Shizuru × Natsuki berbahasa Inggris · minimal 5 chapter · diurutkan dari favorit terbanyak";
const INFO: { total: number; shelves: number; complete: number; wip: number; kr: string; cr: string; scanned: number; all: string; top: [string, number][] } | null = null;
const NAV: Nav[] = [];
const TAGS: string[] = ["Romance","Drama","Humor","Adventure","Angst","Sci-Fi","Fantasy","Suspense","Supernatural","Crime","Hurt","Comfort","Family","Friendship","Mystery"];
const RELS: string[] = ["[Natsuki K., Shizuru F.]","[Shizuru F., Natsuki K.]","Nao Y.","Mai T.","[Mai T., Nao Y.]","Reito K.","[Natsuki K., Shizuru F., Yukino K., Haruka S.]","[Chie H., Aoi S.]","Sarah G.","[Saeko K., OC]","Midori S.","[Mikoto M., Mai T.]","Laura B.","[Reito K., Mai T.]"];
const ROWS: Row[] = [["Reinforced Steel","StarvingLunatic",3,1,22,"22",114253,395,153,715,0,"090701","0.1","0","Mai Otome. Sekuel dari \"Penyok di Armornya\". Natsuki dan Shizuru mencoba melanjutkan hubungan mereka. Satu-satunya masalah adalah orang tua Natsuki terus membuat penghalang jalan. Seri dilanjutkan di Playing with Mercury.","Mai Otome. Sequel to \"Dents in Her Armor.\" Natsuki and Shizuru try to move forward with their relationship. Only thing is that Natsuki's parents keep setting up road blocks. Series continued in Playing with Mercury.","https://www.fanfiction.net/u/932292/StarvingLunatic","Romance/Drama","31 Okt 2008","Dari komunitas FanFiction.net Mai-Otome (tidak muncul di daftar filter pairing Mai-HiME).","Romance Drama"],["Never Let Go","guubear",3,1,5,"5",11949,356,99,259,0,"070924","0.2","1","Shizuru mengundang Natsuki untuk menginap di rumah keluarganya di Kyoto. Lalu momen manis pun terjadi. Dinilai M untuk konten yuri.","Shizuru invites Natsuki to stay over at her family estate in Kyoto. Fluff ensues. Rated M for yuri content.","https://www.fanfiction.net/u/1128525/guubear","Romance/Humor","16 Agu 2007","","Romance Humor"],["The Consequences of Falling in Love","Setch",3,0,18,"18",58415,270,304,407,0,"141004","0.2","0","Dia membuat darahnya mendidih dengan sentuhan paling sederhana. Sungguh, kalau dipikir-pikir lagi, dia telah memasuki bidang cinta dengan gagasan setengah matang tentang apa sebenarnya cinta itu. Humor-ShizNat. Sekolah-AU. OOC. Futa.","She made her blood boil with the simplest of touches. Really, looking back, she had walked into the field of love with half-baked ideas of what it actually is. Humor-ShizNat. School-AU. OOC. Futa.","https://www.fanfiction.net/u/2059512/Setch","Romance/Humor","13 Des 2010","","Romance Humor"],["Duran and Kiyohime's Omake Theater","DezoPenguin",2,1,139,"139",128313,251,237,1393,0,"250707","2","0","Menampilkan hewan peliharaan keluarga Kuga-Fujino! Kumpulan drabble dan lelucon acak dengan versi chibi dari para Child yang menghidupkan kehidupan tuan mereka. Beberapa ShizNat mengintai di latar belakang.","Featuring the Kuga-Fujino family pets! A collection of random drabbles and gags with chibi versions of the Childs livening up their masters' lives. Some ShizNat lurking in the background.","https://www.fanfiction.net/u/746291/DezoPenguin","Humor","24 Agu 2009","","Humor"],["Not Quite Over Yet","guubear",2,0,30,"30",78919,250,214,624,0,"100124","0.3","1","[HiME Otome crossover] Setelah Karnaval, Natsuki masih merasa gelisah. Apakah semuanya benar-benar sudah berakhir? Rupanya Searrs belum selesai dengan HiME. ShizNat sentris.","[HiME Otome crossover] After the Carnival, Natsuki is still feeling restless. Is everything really over? Apparently Searrs is not done with the HiME yet. ShizNat centric.","https://www.fanfiction.net/u/1128525/guubear","Romance/Adventure","19 Jan 2007","","Romance Adventure"],["The Winter Guard","Evelyn JD",3,1,23,"23",54852,228,182,440,0,"140729","0.6","0","Seorang musafir yang kesepian datang ke kota kecil Fuuka, di mana dia terlibat dalam pertarungan demi seseorang yang bahkan tidak dia kenal. Setelah itu, dia diminta untuk tinggal selama musim dingin oleh Nyonya Fujino Shizuru yang cantik, sebagai pengawalnya. Dia menerima. Namun ada banyak rahasia yang tersembunyi di balik salju. Akankah Natsuki mengungkap jati dirinya kepada Wanita yang perlahan-lahan mulai mengusik hatinya?","A lonely traveler comes to the small town of Fuuka, where he is drawn into a fight for a person he doesn't even know. Afterwards, he is asked to stay for the winter by a lovely Lady Fujino Shizuru, as her guard. He acepts. But there are many secrets hidden in the snow. Will Natsuki uncover her true self to the Lady who is slowly getting under her skin?","https://www.fanfiction.net/u/4746930/Evelyn-JD","Romance/Fantasy","14 Apr 2014","","Romance Fantasy"],["Brought Back Together by You","nh1021",3,1,37,"37",265293,227,184,578,0,"180125","1.0","0","Shizuru yang terluka & Natsuki yang menyesal hanya bisa berarti tiga hal - Kegelisahan, Romansa & Drama! - Kehidupan setelah Karnaval, akhirnya ShizNat. Tema Musim 1: Cobalah Tidur dengan Patah Hati. Tema Musim 2: Perlahan Merangkak Kembali ke Cinta. [Cerita LENGKAP 25-1-2018]","A hurt Shizuru & a sorry Natsuki can only mean three things - Angst, Romance & Drama! - Life after the Carnival, eventually ShizNat. Season 1 Theme: Try Sleeping with a Broken Heart. Season 2 Theme: Slowly Crawling Back to Love. [Story COMPLETE 1-25-2018]","https://www.fanfiction.net/u/1997517/nh1021","Drama/Romance","23 Jul 2009","","Drama Romance"],["That Client of Mine","Renkhal",3,1,18,"18",39891,196,88,211,0,"091228","0.2","0","Itu salah satu cerita Mekanik Natsuki/Wanita Bisnis Shizuru AU... Shizuru jatuh cinta pada Natsuki, tapi siapa yang memiliki hati Natsuki? Dan apa yang akan Shizuru katakan tentang rival barunya?","It's another one of those Mechanic Natsuki/Business Woman Shizuru AU stories... Shizuru's falling for Natsuki, but who has Natsuki's heart? And what will Shizuru have to say about her new rival?","https://www.fanfiction.net/u/1914478/Renkhal","Romance/Humor","17 Okt 2009","","Romance Humor"],["My Lovely Sacrifice","dagomir",3,1,10,"10",38316,182,187,207,0,"150101","0","0","Menjadi seorang dewi mempunyai keuntungan tersendiri: sesekali kamu bisa mendapatkan pengorbanan. Namun ada juga kekurangannya: beberapa pengorbanan tidak mau dikorbankan. ShizNat, AU","Being a goddess has it's perks: once in a while you may get a sacrifice. But there are also flaws: some sacrifices are unwilling to be sacrificed. ShizNat, AU","https://www.fanfiction.net/u/578286/dagomir","Romance","31 Mar 2012","","Romance"],["Undisclosed","Sayosi",2,1,25,"25",18226,171,98,266,0,"100526","4.0","0","ShizNat / Kemunafikan itu hal yang aneh ya?","ShizNat / Hypocrisy is a strange thing, isn't it?","https://www.fanfiction.net/u/292806/Sayosi","Angst/Romance","20 Jan 2007","","Angst Romance"],["The Empty House","DezoPenguin",2,1,11,"11",49798,170,62,296,0,"110617","7.0","0","Kisah EMDN 6. Enam bulan setelah berakhirnya \"Masalah Terakhir\", Natsuki masih berusaha mengatasi kejadian mengejutkan dari kejadian itu. Namun, masa lalu akan kembali lagi padanya ketika sebuah kasus baru memunculkan kembali wajah lama...","EMDN Story 6. Six months after the conclusion of \"The Final Problem,\" Natsuki is still trying to cope with the shocking events of that incident. However, the past will come back to her once again when a new case brings back an old face...","https://www.fanfiction.net/u/746291/DezoPenguin","Suspense/Romance","8 Apr 2011","","Suspense Romance"],["Thoughts: Kiss or Kill","SolarHaze",2,0,27,"27",77998,166,190,423,0,"150121","5","1","[AU]. ShizNat. Agen Kuga Natsuki dikirim ke Swiss. Menyamar sebagai Nina Wang, misinya adalah menyelidiki Keluarga Viola. Pengendara motor kami segera menemukan dirinya terjerat dalam hubungan yang dilarang dalam lebih dari satu cara. Godaan dan ketegangan pun terjadi.","[AU]. ShizNat. Agent Kuga Natsuki is sent to Switzerland. Disguised as Nina Wang, her mission is to investigate the Viola Family. Our biker soon finds herself entangled in a relationship forbidden in more ways than one. Teasing and suspense ensues.","https://www.fanfiction.net/u/367142/SolarHaze","Sci-Fi","28 Jul 2007","","Sci-Fi"],["Tears of Warriors","Galadan",3,1,17,"17",135335,164,67,143,0,"090927","5.3","0","3.000 tahun telah berlalu setelah peristiwa Mai Otome dan sebuah kerajaan bangkit. AU dan sedikit OC menggabungkan semua alam semesta Mai Otome dengan beberapa analogi Dune. Otome adalah Bene Gesserit baru?. Pasangan Natsuki dan Shizuru, Nao yang \"pedas\" dan lainnya.","3,000 years have passed after the events of Mai Otome and an empire has raised. AU and slightly OC combining all the Mai Otome universes with some Dune analogies. The Otome is the new Bene Gesserit?. Natsuki and Shizuru pairing, a \"spicy\" Nao and others.","https://www.fanfiction.net/u/1564583/Galadan","Sci-Fi/Adventure","3 Jul 2008","Dari komunitas FanFiction.net Mai-Otome (tidak muncul di daftar filter pairing Mai-HiME).","Sci-Fi Adventure"],["A Cowgirl's Heart","Yuri-hime",3,0,18,"18",33786,160,188,549,0,"160215","0","1","Bukan cerita koboi (Western) biasa...futa. Chapter 18 sudah terbit!","Not your everyday Western...futa. Chapter 18 Up!","https://www.fanfiction.net/u/77588/Yuri-hime","Romance","28 Jun 2015","","Romance"],["White Wolf Whispers","diablosflame",3,1,21,"21",110196,144,127,287,0,"131104","0.8","0","Buku terbaru Fujino Shizuru, White Wolf Whispers, telah dikritik habis-habisan dan dia dipermalukan karenanya sehingga dia pindah ke desa kecil Fuuka di mana dia bertemu Kuga Natsuki, seorang wanita dengan kondisi aneh yang mungkin menginspirasi Shizuru untuk mengambil pena sekali lagi. Bisakah cinta baru mereka bertahan dari badai yang mengelilingi Natsuki, atau akankah konsekuensinya terlalu mahal bagi Shizuru?","Fujino Shizuru's latest book, White Wolf Whispers, has been critically panned and she is humiliated by it so she moves out to the small village of Fuuka where she meets Kuga Natsuki, a woman with a peculiar condition that may inspire Shizuru to pick up the pen once more. Can their new found love survive the storm that surrounds Natsuki, or will the cost be too high for Shizuru?","https://www.fanfiction.net/u/4238551/diablosflame","Romance/Supernatural","5 Jul 2013","","Romance Supernatural"],["Smoke and Mirrors","Sativaa",3,0,61,"61",211256,144,194,1925,0,"161223","12.9","1.2","Berlatar di Chicago pada awalnya. Natsuki adalah raja obat bius terkemuka, Shizuru adalah seorang Ahli Kimia yang brilian, dan Nao... Yah, dia adalah Nao. Tambahkan dua putri cantik, senjata besar, lelucon buruk, dan mobil cepat, Anda punya cerita Shiznat yang sangat aneh di tangan Anda. Tema tipe FUTA. Sekuel disertakan.","Set in Chicago during the beginning. Natsuki's a top-notch drug lord, Shizuru's a brilliant Chemist, and Nao's... Well, she's Nao. Add two beautiful daughters, big guns, bad jokes, and fast cars, you've got a very peculiar Shiznat story on your hands. FUTA type theme. Sequel included.","https://www.fanfiction.net/u/5982720/Sativaa","Family/Crime","22 Sep 2014","","Family Crime"],["Getting to Know You","Renkhal",2,1,12,"12",12104,125,106,157,0,"110520","0.13","0","Natsuki adalah seorang mahasiswa Universitas Tokyo. Shizuru adalah seorang mahasiswa Universitas Kyoto. Universitas-universitas di Jepang memutuskan untuk membuat layanan chat untuk menghubungkan mahasiswanya. Akankah keduanya mampu mengatasi jarak agar cinta bisa bersemi? Didedikasikan untuk pacar saya.","Natsuki is a Tokyo University student. Shizuru is a Kyoto University student. The universities of Japan decide to create a chat service to connect their students. Will the two be able to overcome distance for love to bloom? Dedicated to my girlfriend.","https://www.fanfiction.net/u/1914478/Renkhal","Romance/Friendship","15 Apr 2010","","Romance Friendship"],["The Last Rose","diablosflame",3,1,6,"6",22583,118,101,125,0,"140624","7.0","0","Natsuki Kruger, yang terluka dalam pertempuran, tiba di sebuah rumah misterius di mana penghuninya yang misterius, Shizuru Viola, merawatnya hingga pulih lalu memberitahunya bahwa dia tidak bisa pergi. Seiring berjalannya waktu, dia menemukan cara menyembuhkan tanah dan melarikan diri dari kungkungan istana, namun pada saat dia melakukannya, apakah dia akan mau melakukannya? BUKAN Futa.","Natsuki Kruger, wounded in battle, arrives at a mysterious manor where it's mysterious occupant, Shizuru Viola, nurses her back to health then informs her that she cannot leave. Over time she discovers how to heal the land and escape the confines of the manor, but by the time she does will she even want to? NOT Futa.","https://www.fanfiction.net/u/4238551/diablosflame","Suspense/Romance","28 Nov 2013","","Suspense Romance"],["The Corners of this Room","w.y.back",2,0,8,"8",49675,118,158,242,0,"191231","1.0","0","\"Natsuki berpikir karena kami berdua wanita yang menyukai wanita, cinta kami sama. Dia tidak mengerti. Cintaku padanya, dan selalu, berbeda...\" Di dunia di mana Otomes harus melepaskan setiap kesempatan untuk bahagia, ini adalah kisah cinta yang tidak seharusnya ada. ShizNat Otomeverse","\"Natsuki thinks that because we're both women who like women, our love is the same. She doesn't understand. My love for her is, and has always been, different...\" In a world where Otomes should relinquish any chance at happiness, this is the story of a love that wasn't supposed to exist. ShizNat Otomeverse","https://www.fanfiction.net/u/2133471/w-y-back","Drama/Romance","13 Nov 2014","","Drama Romance"],["Wolves Blood","Wolf Tenshi of Ice and Water",3,0,24,"24",47044,117,131,212,0,"140112","8.0","0","Chapter 24 sudah terbit. Selamat Tahun Baru, aku belum mati.","Chapter 24 is up. Happy New Year, I'm not dead.","https://www.fanfiction.net/u/2012698/Wolf-Tenshi-of-Ice-and-Water","Supernatural/Romance","14 Nov 2010","","Supernatural Romance"],["Project Otome","KonstantineXIII",3,1,18,"18",170594,113,110,217,0,"161101","3.0","0.4","\"Saya Brigadir Jenderal Natsuki Kruger. Rekan saya, Mayor Jenderal Shizuru Viola saat ini sedang menjalankan misi pengintaian dan tidak bisa berada di sini. Saya menyambut Anda di Proyek Otome.\" Super AU, sangat berpusat pada Nao, ShizNat yang sudah terjalin, MaiNao dan lainnya. [Dalam masa jeda permanen]","\"I am Brigadier General Natsuki Kruger. My counterpart, Major General Shizuru Viola is currently on a reconnaissance mission and could not be here. I welcome you to Project Otome.\" Super AU, very Nao-centric, established ShizNat, MaiNao and others. [On permanent hiatus]","https://www.fanfiction.net/u/3286147/KonstantineXIII","Adventure/Romance","13 Okt 2013","","Adventure Romance"],["Reunited Soulmates","RebelGEEK",3,1,11,"11",66352,102,143,245,0,"161219","0.14","0","Agen FBI yang menyamar, Natsuki Kuga, ditugaskan untuk menangani salah satu kasus paling membingungkan dalam kariernya. Banyak gadis muda menghilang di sekitar Kota Fuuka dan satu-satunya tersangka yang mereka miliki adalah Reito Kanzaki. Saat Natsuki mengetahui kebenaran tentang kasus tersebut, Shizuru memasuki adegan yang membuatnya semakin rumit. Mengapa rumit? baca saja SHIZNAT","An undercover FBI agent Natsuki Kuga is assigned to one of the most baffling case in her career. Many young girls are vanishing around the Fuuka City and the only suspect they had is Reito Kanzaki. As Natsuki discovers the truth about the case, Shizuru enters the scene which makes it more complicated. Why complicated? just read it SHIZNAT","https://www.fanfiction.net/u/3233455/RebelGEEK","Romance/Mystery","8 Okt 2013","","Romance Mystery"],["Heaven Of My Heart","SkyKnight07",2,0,5,"5",20871,99,152,132,0,"140217","0.10.11","0","DIHENTIKAN - Sebuah kecelakaan mobil merenggut ibu dan anjingnya Duran dari Natsuki dan menyebabkan lengan kirinya lumpuh di dunia di mana tak seorang pun ingin mengasosiasikan diri mereka dengan orang cacat, di dunia di mana dia sendirian...sendirian... (Shiznat) - DIHENTIKAN","DISCONTINUED - A car accident took her mother and her dog Duran from Natsuki and left her with a paralysed left arm in a world where no one wants to associate themselves with cripples, in a world where she is all...alone... (Shiznat) - DISCONTINUED","https://www.fanfiction.net/u/3420811/SkyKnight07","Romance/Hurt/Comfort","6 Mar 2013","","Romance Hurt Comfort"],["Forbidden Guardian","InZanity R",2,0,16,"16",81492,97,120,209,0,"131108","6","0","\"Penjaga Fuuka Summoner hanya boleh berasal dari Fuuka, yang dari luar akan dihukum.\" hukum Fuuka yang paling diprioritaskan yang akan menantang Shizuru dan Natsuki.","\"Guardians of the Fuuka Summoners must only come from Fuuka, those who are outsiders will be punished.\" the most prioritized law of Fuuka that would challenge both Shizuru and Natsuki.","https://www.fanfiction.net/u/1744586/InZanity-R","Fantasy","14 Okt 2009","","Fantasy"],["No Rest for the Wicked","Sativaa",3,0,23,"23",87126,92,122,748,0,"170516","9.0","0.5.2","“Tidak ada istirahat bagi orang jahat, uang tidak tumbuh di pohon, aku punya tagihan yang harus dibayar, aku punya mulut untuk diberi makan, tidak ada apa pun di dunia ini yang gratis. Kau tahu, aku tidak bisa melambat, aku tidak bisa menahan diri meskipun aku berharap bisa. Aku bilang tidak ada istirahat bagi orang jahat, sampai aku memejamkan mata untuk selamanya.” Natsuki Kruger tidak pernah jahat sampai dia tiba-tiba tidak punya apa-apa dan akan memiliki bayi.","\"Ain't no rest for the wicked, money don't grow on trees, I got bills to pay, I got mouths to feed, there ain't nothin' in this world for free. You know I can't slow down, I can't hold back even though I wish I could. I said there ain't no rest for the wicked, until I close my eyes for good.\" Natsuki Kruger had never been wicked until she suddenly had nothing and a baby on the way.","https://www.fanfiction.net/u/5982720/Sativaa","Crime/Romance","15 Jun 2015","","Crime Romance"],["Making a Future","LightInDarkness13",3,0,72,"72",169501,89,144,296,0,"181119","1.10.11","0","Ketika hidup Anda tidak sesuai dengan keinginan Anda, seberapa keras Anda bersedia mencoba mengubahnya? Natsuki Kruger memiliki masa depan yang cukup buruk menunggunya kecuali dia bisa mengubahnya dan dia berada di ujung tanduk. Dengan semua orang di sekitarnya melakukan semua yang mereka bisa untuk menahannya, akankah murid pindahan baru itu menjadi dukungan yang dibutuhkan Natsuki untuk menjadikan dirinya masa depan? ShizNat","When your life is not what you want, how hard are you willing to try to change that? Natsuki Kruger has a pretty nasty future waiting for her unless she can change it and she's on a knife edge. With everyone around her doing all they can to hold her back, will the new transfer student be just the support Natsuki needs to make herself a future? ShizNat","https://www.fanfiction.net/u/4219034/LightInDarkness13","Drama/Hurt/Comfort","25 Mei 2013","","Drama Hurt Comfort"],["In the Darkness - A Mai Otome ShizNat Story","nh1021",3,1,18,"18",118730,86,61,208,0,"180412","0.1","0","Shizuru Viola, si Amethyst dengan Senyum Memikat,, telah menghilang tanpa jejak. Bertahun-tahun kemudian dia kembali, tapi tidak sama. Kisah Mai Otome 'ShizNat' berlatar belakang Zwei. -Romansa & Drama Berat, beberapa SciFi, Kegelisahan, dan jika Anda menyipitkan mata Anda mungkin melihat Humor- [Cerita SELESAI 12-4-18]","The Bewitching Smile Amethyst, Shizuru Viola, has disappeared without a trace. Years later she returns, but not the same. A Mai Otome 'ShizNat' Story set after Zwei. -Heavy Romance & Drama, some SciFi, Angst, and if you squint you might see Humor- [Story COMPLETE 4-12-18]","https://www.fanfiction.net/u/1997517/nh1021","Romance/Drama","28 Jan 2018","","Romance Drama"],["Mai Otome: Our Legacy","E.M.PRAETORIAN",2,1,58,"58",172210,75,56,287,0,"100111","1","6","Shoujo-ai. Saat file Old Earth dieksplorasi, pintu baru terbuka bagi Otome: anak-anak tanpa kehilangan kekuatan mereka. Apakah ini benar-benar suatu manfaat? Apakah Tomoe akhirnya kehilangan akal sehatnya?","Shoujo-ai. As the Old Earth files are explored a new door is open to Otome: children without losing their power. Is this truly a benefit? Has Tomoe finally lost all her marbles?","https://www.fanfiction.net/u/1511412/E-M-PRAETORIAN","Drama","28 Mar 2008","Dari komunitas FanFiction.net Mai-Otome (tidak muncul di daftar filter pairing Mai-HiME).","Drama"],["Secrets of a Secret Agent","WindChaser0001",3,0,8,"8",10278,73,120,105,0,"140430","2.0","1","Setelah dipasangkan dengan seorang penggoda tertentu, agen Kuga mendapati dirinya berjuang untuk merahasiakan rahasianya. Peringatan: panasnya futanari.","After having been paired up with a certain seductress, agent Kuga finds herself struggling to keep her secret a secret. Warning: futanari hotness.","https://www.fanfiction.net/u/1554594/WindChaser0001","Humor/Romance","1 Feb 2014","","Humor Romance"],["Mai HiME How it all began","irina67",3,0,12,"12",57085,72,72,98,0,"091207","0","0","Upaya untuk menggambarkan bagaimana hubungan antara Natsuki dan Shizuru dimulai dan berkembang selama mereka bersama. Bab pertama terjadi sebelum anime.","An attempt to describe the way the relationship between Natsuki and Shizuru started and evolved during their time together. The first chapters take place before the anime.","https://www.fanfiction.net/u/1038731/irina67","Romance","8 Mei 2006","","Romance"],["All That Remains","Tenshuki",3,1,24,"24",104454,72,62,152,0,"140523","0.1","0.2","Mereka telah memburumu. Menyakiti teman-temanmu, membunuh keluargamu, menghancurkan hidupmu. Sementara itu, Anda menutup mata terhadap kengerian di sekitar Anda karena Anda hanya ingin melewati ini. Yakuza ini, mereka telah melakukan segalanya untuk membuatmu membenci mereka. Tapi mereka mencintaimu, Natsuki. Nao, Shizuru, semua temanmu; bahkan yakuza ini. Biarkan mereka mencintaimu.","They've hunted you. Hurt your friends, killed your family, ruined your life. Meanwhile, you're turning a blind eye to the horrors around you because you just want to get through this. These yakuza, they've done everything to make you hate them. But they love you, Natsuki. Nao, Shizuru, all your friends; even these yakuza. Let them love you.","https://www.fanfiction.net/u/2083355/Tenshuki","Romance/Drama","5 Jan 2014","","Romance Drama"],["Touch","diablosflame",3,0,8,"8",26052,71,112,126,0,"150105","0.1","0","Setelah terbangun dari malam buruk yang tidak dapat dia ingat, Natsuki Kuga yang berusia delapan belas tahun, seorang remaja sekolah menengah yang bermasalah, bertemu Shizuru Fujino, seorang guru sekolah dasar berusia dua puluh sembilan tahun, yang menyentuh hidupnya dengan cara yang dramatis. Teman, orang kepercayaan, kekasih, Shizuru menjadi sangat berarti baginya di saat-saat berharga yang mereka habiskan bersama.","After waking up from a bad night she can't remember, eighteen year old Natsuki Kuga, a troubled high school teen, meets Shizuru Fujino, a twenty nine year old primary school teacher, who touches her life in dramatic ways. Friend, confidante, lover, Shizuru comes to mean all these things to her in the precious moments they spend together.","https://www.fanfiction.net/u/4238551/diablosflame","Romance/Drama","21 Sep 2014","","Romance Drama"],["House of Wolves: Fury in My Eyes","Sativaa",3,0,9,"9",33390,70,97,192,0,"170711","1.9","1.5.2","\"Dear diary, sesuatu yang gila terjadi pada aku dan saudara perempuanku hari ini. Kami akhirnya bertemu ayah kami, tapi dia tidak seperti yang kami bayangkan... dan maksudku bukan dalam arti yang baik...\" A/U S&M. Sebuah kisah di mana pahlawan tercinta kita adalah penjahatnya. Antagonis! Natsuki. Rogue!Natsuki. Sosiopat! Natsuki. FUTA. SHIZNAT. (Natsuki-sentris)","\"Dear diary, something crazy happened to my sisters and I today. We've finally met our father, but she's nothing like we imagined... and I don't mean that in a good way...\" A/U S&M. A story in which our beloved hero is the villain. Antagonist!Natsuki. Rogue!Natsuki. Sociopath!Natsuki. FUTA. SHIZNAT. (Natsuki-centric)","https://www.fanfiction.net/u/5982720/Sativaa","Drama/Crime","18 Jul 2016","","Drama Crime"],["Jump Drive","oncoming-traffic",3,0,36,"36",185710,68,112,460,0,"160703","3.8","0.3","Apakah terlalu berlebihan untuk mengharapkan hidup sederhana setelah semua yang mereka lalui? Terbagi, sendirian, takut. Ketika ancaman terbesar terungkap sepenuhnya, di manakah HiME akan berada? Pasca Karnaval, dengan sedikit perubahan.","Was it too much to expect to have a simple life after all they had gone through? Divided, alone, afraid. When the biggest threat fully reveals itself, where will the HiME be? Post-Carnival, with a bit of a twist.","https://www.fanfiction.net/u/2579910/oncoming-traffic","Adventure/Supernatural","7 Jul 2013","","Adventure Supernatural"],["Surf and Skate","Yuri-hime",2,0,5,"5",9198,65,103,96,0,"150920","0.2","1","Seseorang berselancar. Satu sepatu roda. Mereka berdua mengendarai ombak yang berbeda. Satu terbuat dari air, satu lagi terbuat dari beton dan rel. Dimana keduanya bertemu di tengah, akan menentukan jalan yang akan mereka lalui bersama. Setelah seumur hidup yang singkat, Chapter 5 sudah terbit!","One surfs. One skates. They both ride different waves. One made of water, one of concrete and rails. Where they both meet in the middle, will determine the path they'll follow together. After a small lifetime, Chapter 5 is Up!","https://www.fanfiction.net/u/77588/Yuri-hime","Romance/Humor","6 Sep 2011","","Romance Humor"],["To Rescue A FireFighters Heart","TextGirl",3,0,19,"19",55498,64,80,473,0,"161213","0.1","0","Shizuru seorang Pemadam Kebakaran Kota Fuuka, menjalani kehidupan yang cukup stabil ketika dia tidak memadamkan api dan menghindari kematian. Pada suatu kesempatan, dia menyelamatkan seorang wanita misterius berambut kobalt yang memikat saat menjalankan tugas. Bagi Petugas Pemadam Kebakaran, pertemuan keduanya tampak seperti pertemuan pertama. Tidak menyadari bahwa dia dan wanita yang diselamatkan memiliki ikatan, ikatan kecil yang sangat lucu, dengan nama Shizuka. FutaShiz/Nat.","Shizuru a Firefighter for Fuuka City, lives a pretty stable life when she's not fighting fires and dodging death. On a chance encounter she rescues a mysterious alluring cobalt-haired woman on a call. To the Firefighter the meeting between the two seemed like a first. Unaware that she and the rescued woman share a link, a very small cute link, by the name of Shizuka. FutaShiz/Nat.","https://www.fanfiction.net/u/1438096/TextGirl","Romance/Drama","13 Jan 2016","","Romance Drama"],["Coming Home","miggit91",2,1,14,"14",21236,64,26,147,0,"090411","0.4","0","ShizNat, 13 Bab ditambah epilog. Ini cukup gelap, jadi berhati-hatilah. Ini adalah fic pertama untuk CH-universe-ku. Shizuru dan Natsuki berjuang untuk menemukan satu sama lain, sementara kekuatan luar mencoba memisahkan mereka. (TW untuk R*** dan pelecehan)","ShizNat, 13 Chapters plus an epilogue. It's pretty dark, so be warned. This is the first fic for my CH-universe. Shizuru and Natsuki struggle to find each other, while outside forces try to rip them apart. (TW for R*** and abuse)","https://www.fanfiction.net/u/1408185/miggit91","Romance/Angst","8 Sep 2008","","Romance Angst"],["Wolf's Heart","LadyForestshade",3,0,15,"15",59943,64,121,115,0,"230612","6.0","0.7","Negara-negara Aries, Artai, Windbloom, dan Zipang hidup dengan damai. Shizuru berperan sebagai ksatria yang bekerja terlalu keras di militer Artai dan kembali ke rumah, berharap untuk bersantai. Sebaliknya, dia mendapati pekerjaan diberikan padanya sekali lagi dan kali ini dia diserahkan kepada belas kasihan serigala yang tinggal di hutan luas di selatan. Dia ditugaskan untuk berdamai dengan mereka, atau mati saat mencoba.","The countries of Aries, Artai, Windbloom, and Zipang live an easy peace. Shizuru serves as an overworked knight in Artai's military and returns home, expecting to relax. Instead, she finds work thrown on her once again and this time she's thrown to the mercy of wolves living in the vast forest to the south. She is charged with making peace with them, or die trying.","https://www.fanfiction.net/u/3643013/LadyForestshade","Fantasy/Romance","6 Jun 2015","","Fantasy Romance"],["It's Complicated","SleepyCrimson Ninja",3,0,7,"7",35464,63,109,183,0,"160708","1.0","0","Dua kehidupan yang berbeda bertemu secara kebetulan... tanpa disadari terhubung oleh takdir, tepat ketika ketegangan keluarga dan frustrasi tertentu menambah stres... Tidak ada yang lebih buruk dari itu...kan? (Bertempat di GTA 3 Liberty City modern dan SR 3 Steeleport. AU, Kejahatan, Kekerasan Geng, Futa, Semua Manusia, Slow Burn)","Two distinct lives meet by chance…unknowingly connected by the destined red-string of fate, just when the familial tensions and certain frustrations add more to the stress... Can't get worse than that...right? (Set in modern day GTA 3 Liberty City and SR 3 Steeleport. AU, Crime, Gang Violence, Futa, All Human, Slow Burn)","https://www.fanfiction.net/u/4206193/SleepyCrimson-Ninja","Drama/Romance","21 Jan 2014","","Drama Romance"],["Acquiesce II: Renascence","Twisted Eternal Wolvetta",3,0,20,"20",210795,62,91,166,0,"230601","1.0","0.3.8","[HIATUS] [Sekarang Solo] [Direvisi] Bingung dan lemah, Natsuki Kruger terbangun dari koma selama setahun. Yang membuatnya ngeri, dia mendapati dunianya telah terbalik. Akankah dia mendapatkan kembali ingatannya atau berkembang menjadi orang lain sepenuhnya? Mungkin Archmeister-nya adalah satu-satunya harapannya...","[HIATUS] [Now Solo] [Revamped] Baffled and weak, Natsuki Kruger awakens from a year long coma. To her horror, she's discovers her world's been turned upside down. Will she regain her memories or develop into someone else entirely? Perhaps her Archmeister is her only hope...","https://www.fanfiction.net/u/2124726/Twisted-Eternal-Wolvetta","Drama/Romance","14 Nov 2014","","Drama Romance"],["Demons of Paradise","TextGirl",3,0,11,"11",40708,60,80,244,0,"170107","0.1","0","Natsuki Kruger yang berusia enam belas tahun mendapati dirinya menjadi target pembunuhan yang ditujukan untuk saudara tirinya yang belum pernah dia temui. Setelah upaya hidupnya gagal, Natsuki mengetahui bahwa saudara perempuannya tidak lain adalah akuntan keluarga Shizuru Voila. Rahasia apa yang dimiliki keluarga Kruger bersama akuntan misterius itu & siapa yang memburu Shizuru dan Natsuki? Pseudo-Incest Futa Shiz/Nat","Sixteen-year old Natsuki Kruger finds herself the target bound for assassination meant for a half-sister she never met. After an attempt on her life gose wrong, Natsuki finds out that her sister is none other than the family accountant Shizuru Voila. What secrets do the Kruger's share with the mysterious accountant & whose hunting Shizuru and Natsuki? Pseudo-Incest Futa Shiz/Nat","https://www.fanfiction.net/u/1438096/TextGirl","Romance/Drama","4 Mei 2016","","Romance Drama"],["Just A Feelin'","Katen Kagutsuchi",3,0,12,"12",44605,55,72,95,0,"150106","0.1","0","Fanfic Shiznat pertama jadi jangan dibenci. Dinilai M untuk...yah.. lho. Sekilas tentang tahun yang meresahkan bagi mereka. Masa lalu hadir untuk menyentuh masa kini, dan selamanya mempengaruhi masa depan dua kekasih cantik ini.","First Shiznat fanfic so don't hate. Rated M for...well.. you know. A look into a troubling year for them. The past comes forward to touch the present, and forever effect the future of these two beautiful lovers.","https://www.fanfiction.net/u/4285578/Katen-Kagutsuchi","Romance/Drama","16 Feb 2013","","Romance Drama"],["Fujino Lab","Seigetsu Ren",2,0,9,"9",38306,51,139,171,0,"140302","0.5","0","ShizNat AU - Masih kuliah di usia 26 tahun sudah cukup buruk, tapi akan lebih buruk lagi jika profesor Anda baru berusia 27 tahun. Yang lebih buruk lagi, dia gagal dalam mata kuliah profesor tersebut dan harus bekerja sebagai mahasiswa musim panas untuk mendapatkan kredit tambahan. Selamat datang di Lab Fujino, Natsuki. (Saat ini sedang ditulis ulang. Akan diperbarui ketika penulisan ulang selesai.)","ShizNat AU - It's bad enough to still be in college at age 26, but it gets worse when your prof is only 27. To make it double worse, she just failed said prof's course and has to work as her summer student for extra credit. Welcome to the Fujino Lab, Natsuki. (Currently being rewritten. Will be updated when rewriting is complete.)","https://www.fanfiction.net/u/460142/Seigetsu-Ren","Romance/Sci-Fi","25 Jun 2012","","Romance Sci-Fi"],["Rigged!","Sombereyes",3,0,13,"13",73453,48,80,141,0,"140216","0","0","Ringkasan: Orang-orang kota tidak bisa mengimbangi Shizuru Fujino, seorang wanita desa yang bisa bertahan di dunia pria. Sebagai seorang mekanik karena keahliannya, bukan karena kesenangannya, dia sering kali dibebani dengan perbaikan. Ketika seorang remaja nakal, Natsuki Kuga membutuhkan kehidupan baru, dunia Shizuru menjadi terbalik. Mampukah mereka bertahan dalam percintaan yang tertatih-tatih di lereng licin setebal minyak? Shiz/Nat. AU.","Summary: City-slickers can't keep up with Shizuru Fujino, a country woman who can hold her own in a man's world. A mechanic by trade, not by pleasure, she's often saddled with repairs. When a Juvenile delinquent, Natsuki Kuga needs a new lease on life, Shizuru's world gets turned upside down. Can they survive a romance that teeters on a slippery slope as thick as oil? Shiz/Nat. AU.","https://www.fanfiction.net/u/3714605/Sombereyes","Romance","24 Sep 2013","","Romance"],["Apples of Our Eyes","Sombereyes",3,0,12,"12",32864,47,72,75,0,"150316","0.1","0.9","Mereka mengatakan apel tidak jatuh jauh dari pohonnya, dan ketika Natsuki dan Shizuru mulai mengulangi kesalahan masa lalu, Saeko dan Suzume harus menerima kenyataan hidup mereka. Itu berantakan, dan tidak selalu sempurna, tapi itu adalah milik mereka untuk dijalani. Dua keluarga akhirnya menjadi satu, ketika kebohongan terungkap, dan pengakuan menyembuhkan luka lama.","They say the apple doesn't fall far from the tree, and when Natsuki and Shizuru begin repeating past mistakes, Saeko and Suzume have to come to terms with the facts of their lives. It's messy, and not always perfect, but it is theirs to live. Two families become one at last, when lies come clean, and confessions mend old wounds.","https://www.fanfiction.net/u/3714605/Sombereyes","Romance/Drama","16 Mei 2014","","Romance Drama"],["Impasse II: Twanged Nerves","Twisted Eternal Wolvetta",3,1,22,"22",71336,46,50,77,0,"200428","0.1","1","[Diedit Juli 2022] Jika ada sesuatu yang Natsuki Kruger tidak kuasai, itu adalah jujur ​​pada dirinya sendiri. Tapi siapa sangka hal-hal akan mengambil rute ini? Natsuki tentu saja tidak melakukannya.","[Edited July 2022] If there was something Natsuki Kruger wasn't good at, it was being honest with herself. But who would've known things would take this route? Natsuki certainly hadn't.","https://www.fanfiction.net/u/2124726/Twisted-Eternal-Wolvetta","Romance/Drama","29 Jun 2016","","Romance Drama"],["The Nation For You","Seigetsu Ren",2,0,10,"10",46040,45,99,110,0,"160123","3.0","1","Sebuah perang, sebuah pernikahan untuk mengakhiri perang ini, dan sebuah belati untuk mengakhiri pernikahan ini. Natsuki dari Kuga mencengkeram pedang ini saat dia berangkat ke Tanah Fujino di mana seorang putri yang dianggap bodoh sedang menunggu tangannya, hanya untuk memegangnya secara terbalik. [AU meniru Sengoku Jepang] (sedang jeda)","A war, a marriage to end this war, and a dagger to end this marriage. Natsuki of Kuga clutches onto this blade as she embarks for the Land of Fujino where a supposedly foolish princess is waiting for her hand, only to be holding it in reverse. [AU modelled after Sengoku Japan] (on hiatus)","https://www.fanfiction.net/u/460142/Seigetsu-Ren","Adventure/Romance","10 Nov 2013","","Adventure Romance"],["Long distance","Brad Smith",3,0,7,"7",25516,44,79,82,0,"221004","0","0","Jatuh cinta dengan seseorang yang tinggal jauh memang sulit, apalagi jika Anda sama sekali tidak merencanakan hal itu terjadi mengingat itu adalah hal terakhir yang ada dalam pikiran Anda, namun kini setelah hal itu terjadi, Anda tidak dapat menahan perasaan Anda. Namun, bagaimana Natsuki dan Shizuru menghadapi pergulatan uang, masalah waktu dan masalah sehari-hari dan segala hal lainnya sambil berusaha untuk saling mencintai? Futa.","Falling in love with someone that lives far away is difficult, especially when you weren't planning on it happening at all considering it was the last thing on your mind, but now that it's happened you can't help how you feel. However, how will Natsuki and Shizuru deal with money struggles, time issues and everyday problems and everything else while trying to love each other? Futa.","https://www.fanfiction.net/u/5120127/Brad-Smith","Romance","5 Feb 2017","","Romance"],["The Diary of Our Past","nh1021",2,0,7,"7",16544,44,48,78,0,"190205","0.1","0","Diary berupa 'Flashback' awal hubungan Natsuki dan Shizuru. Ini adalah pendamping -atau Prekuel- dari Kisah 'BROUGHT BACK TOGETHER BY YOU' saya.","A Diary in the form of 'Flashbacks' of Natsuki and Shizuru's early relationship. It's a side companion -or Prequel- to my 'BROUGHT BACK TOGETHER BY YOU' Story.","https://www.fanfiction.net/u/1997517/nh1021","Romance/Drama","24 Jul 2010","","Romance Drama"],["Leaf and Moon","KeiFujino",1,0,5,"5",8920,41,83,91,0,"170325","2.0","0","Natsuki, seorang gadis pemalas, pemarah dan nakal, \"Putri Es\" yang terkenal suatu hari bangun untuk merawat seorang anak. Anaknya yang datang dari masa depan. Parahnya dia tidak bisa melakukannya sendiri, dia membutuhkan bantuan “ayah” anak tersebut dan calon istrinya. Fujino Shizuru.","Natsuki, a lazy, ill-tempered and bad-ass girl, the infamous \"Ice Princess\" woke up one day to take care of a child. Her child who came from the future. What's worse is she can't do it alone, she need the help of the child's \"father\" and her future wife. Fujino Shizuru.","https://www.fanfiction.net/u/4025607/KeiFujino","Humor/Romance","30 Mei 2014","","Humor Romance"],["Reverse Migrations","portendpike",2,0,8,"8",45055,41,86,90,0,"170828","0.3","1.10","Ketika satu pintu tertutup, pintu lain terbuka. Jika Anda menutup pintu dan mendapati hal ini tidak benar, maka Anda harus membuka jendela, dan keluar dari gedung. Putus asa untuk melarikan diri dari kehidupan yang sudah diatur untuknya, Shizuru berada di belakang kemudi dan menuju ke Selatan. Dalam proses menyelinap keluar dari hidupnya, dia tersandung ke dalam kehidupan Natsuki. AU","When one door closes, another door opens. If you close a door and find this to not be true, then you should open a window instead, and climb out of the building. Desperate to escape her scripted life, Shizuru gets behind the wheel and heads South. In the process of slipping out of her life, she stumbles into Natsuki's. AU","https://www.fanfiction.net/u/4052607/portendpike","Romance/Adventure","14 Jun 2012","","Romance Adventure"],["Lēoht Gaest II: Cyne Wælcyrgan","Twisted Eternal Wolvetta",3,0,25,"25",267608,41,69,155,0,"260612","6.14","0","[PEMBARUAN BESAR] Natsuki tidak menyangka akan dipilih pada saat kematian itu sendiri. Mungkin ini ironi atau bahkan konsekuensi bahwa dia tidak memiliki ingatan sama sekali? Siapa dia? Menjadi apa dia? Namun yang lebih penting, rahasia apa yang disembunyikan Ærcéwælcyrge miliknya, Shizuru Viola? Cerita ini bertujuan untuk membayangkan kembali Seri Mai dalam latar fantasi gelap/abad pertengahan yang dibalut monarki dan peperangan.","[MASSIVE UPDATE] Natsuki couldn't have expected to be chosen during death itself. Perhaps it's irony or even consequence that she has no memories at all? Who is she? What has she become? But more importantly, what secrets does her Ærcéwælcyrge, Shizuru Viola hide? This story aims to reimagine the Mai-Series in a dark-fantasy/mediaeval setting wrapped in monarchy and warfare.","https://www.fanfiction.net/u/2124726/Twisted-Eternal-Wolvetta","Fantasy/Mystery","11 Feb 2015","","Fantasy Mystery"],["Memories","writerbyboredom",1,1,25,"25",91066,38,19,35,0,"160305","0.5","0","Sekolah elit. Sebuah program pertukaran. Sebuah drama sekolah. Cinta yang akan mekar. Sebuah kecelakaan. Sebuah pilihan.","An elite school. An exchange program. A school play. A love about to bloom. An accident. A choice.","https://www.fanfiction.net/u/7609000/writerbyboredom","Romance/Sci-Fi","5 Mar 2016","","Romance Sci-Fi"],["Mai HiME A Second Chance","irina67",3,0,6,"6",27383,37,23,50,0,"060802","0","11.1","[MaiMikoto] Sudah lama berlalu sejak Festival. Mai dan Mikoto bertemu secara kebetulan dan perasaan mereka menjadi hidup kembali. Akankah mereka bisa menemukan kebahagiaan saat ada Reito?","[MaiMikoto]A long time has passed since the Festival. Mai and Mikoto meet by chance and their feelings come alive once again. Will they be able to find hapiness when Reito is around?","https://www.fanfiction.net/u/1038731/irina67","Romance","2 Jun 2006","","Romance"],["A Twist in My Story","Ackire",2,0,5,"5",23150,37,53,47,0,"150627","2.0","0","Sejak kejadian 'itu' terjadi, Natsuki Kuga menjadi orang yang berbeda. Dia bukan dirinya yang biasanya lagi. Dia membolos, terlibat perkelahian, dan banyak lagi tindakan nakal lainnya. Dan kemudian Shizuru Fujino datang, kebalikan dari Natsuki yang tangguh ini. Akankah hidup Natsuki menjadi lebih mudah jika Kaichou ini ada? Baca dan cari tahu! Kisah ShizNat. Dinilai T untuk saat ini. Selamat menikmati :)","Eversince 'that' incident happened, Natsuki Kuga became a different person. She's not her usual self anymore. She ditches classes, involves in fights, and many more delinquent acts. And then Shizuru Fujino came, a total opposite of this badass Natsuki. Will life be easier to Natsuki if this Kaichou is around? Read and find out! A ShizNat Story. Rated T as for now. Enjoy :)","https://www.fanfiction.net/u/5496180/Ackire","Humor/Romance","26 Mar 2014","","Humor Romance"],["My Terrible Secret","guubear",2,1,6,"6",9459,36,21,100,0,"080411","2.7","1","Semua orang punya rahasia, apa rahasianya? Baca dan cari tahu. ShizNat dan banyak lagi.","Everyone has secrets, what's theirs? Read and find out. ShizNat and more.","https://www.fanfiction.net/u/1128525/guubear","Humor/Suspense","24 Mar 2007","","Humor Suspense"],["On Location","J. Peterson",2,0,5,"5",18689,33,57,77,0,"130301","0","0","Kisah Sinematografi 2. Kesuksesan memiliki sisi positif dan negatif, dan berpisah dari orang yang Anda cintai tidak pernah mudah.","Cinematography story 2. Success has both upsides and downfalls, and being apart from the one you love is never easy.","https://www.fanfiction.net/u/133897/J-Peterson","Romance","3 Okt 2012","","Romance"],["Feel the beat","WeirdoAtWork",2,0,7,"7",23259,30,49,57,0,"141201","0.1","0","Natsuki, seorang gadis yang kehilangan hampir segalanya, bertemu Shizuru, seorang gadis yang bisa mati setiap menitnya. Natsuki bersumpah bahwa dia tidak akan pernah membiarkan seseorang masuk ke dalam hatinya lagi tapi entah bagaimana dia merasa tertarik pada kecantikan berambut kastanye. Lalu dia membuat janji yang bisa mengubah semua yang dia yakini.. dan hidup mereka berdua. Yuri! - DIHENTIKAN","Natsuki, a girl that lost nearly everything, meets Shizuru, a girl that could die every minute. Natsuki swore that she would never let a person into her heart again but she somehow feels drawn to the chestnut haired beauty. Then she makes a promise that could change everything she ever believed in.. and both of their lives. Yuri! - DISCONTINUED","https://www.fanfiction.net/u/5214891/WeirdoAtWork","Romance/Drama","10 Feb 2014","","Romance Drama"],["What Money Can't Buy","Yuri-hime",2,0,5,"5",13325,29,53,49,0,"150524","0","1","Natsuki kaya...Shizuru miskin...persamaan apa yang mungkin mereka miliki di antara mereka? Chapter 5 sudah terbit.","Natsuki was rich...Shizuru was poor...what could they possibly have in common between them? Chapter 5 Up.","https://www.fanfiction.net/u/77588/Yuri-hime","Romance","16 Mei 2015","","Romance"],["Entwined Empyrean","Twisted Eternal Wolvetta",2,0,18,"18",15629,26,47,57,0,"220710","0.1","1","[HIATUS] Oh, betapa Natsuki sangat ingin menyentuh langit! Tapi dia tidak bisa. Secara fisik dia terikat pada kursi roda terkutuk ini. Dia terjebak, dan emosinya terus melingkari dirinya. Bagaimana dia bisa menyentuh empyrean biru ketika dia bahkan tidak bisa berdiri? Mungkin hanya Meisternya yang benar-benar bisa membantunya sukses?","[HIATUS] Oh, how Natsuki yearned to touch the sky! But she couldn't. Physically she was bound to this accursed wheelchair. She was entrapped, and her emotions kept her tightly coiled. How could she touch the blue empyrean when she couldn't even stand? Perhaps only her Meister could truly help her succeed?","https://www.fanfiction.net/u/2124726/Twisted-Eternal-Wolvetta","Romance/Drama","28 Des 2015","","Romance Drama"],["Melt","Sombereyes",2,0,23,"23",27026,26,31,37,0,"141219","0.2","0.4","Kisah Mai HiME bertema Natal. Sebagian besar Shiz/Nat yang penuh momen manis...Sedikit Nao/Mai juga.","A Christmas themed Mai HiME tale. Mostly really fluffy Shiz/nat...Tiny bit of Nao/Mai as well.","https://www.fanfiction.net/u/3714605/Sombereyes","Romance/Humor","19 Des 2013","","Romance Humor"],["The Twelve-Year War","nh1021",2,0,5,"5",18632,23,40,85,0,"180509","3.0","0","[AU] Kapan perang dimulai? Dan tahukah Anda bagaimana hal itu dimulai? Tergantung pada siapa Anda bertanya, Anda akan menerima berbagai jawaban. Jika kamu bertanya pada Kruger, Natsuki, sang putri Duranian, dia akan mengatakan itu dimulai saat dia tersesat masuk ke dalam hutan; masuk ke gua yang gelap dan dingin itu. -Kisah ShizNat AU dengan Elemen Ajaib-","[AU] When did the war start? And do you know how it began? Depending on who you asked, you would receive a variety of answers. If you asked Kruger, Natsuki, the Duranian princess, she'd say it began the moment she had wondered into the forest; wondered into that dark, cold cave. -A ShizNat AU Story with Magical Elements-","https://www.fanfiction.net/u/1997517/nh1021","Adventure/Romance","16 Apr 2018","","Adventure Romance"],["Yet Another Christmas Carol","dagomir",2,1,7,"7",13101,21,14,60,0,"140107","1.0","1.2","Karya klasik Charles Dickens yang tak lekang oleh waktu bertemu dengan ShizNat. Ditambah seorang gadis kecil berusia enam tahun yang lucu di sampingnya :P Peringatan: mungkin berisi lebih dari sekadar jejak Kristus di Natal!","Charles Dickens's timeless classic meets ShizNat. Plus a little cute six year old girl on the side :P Warning: may contain more than traces of Christ in Christmas!","https://www.fanfiction.net/u/578286/dagomir","Drama/Romance","25 Des 2013","","Drama Romance"],["Serenade, Part 2","manekinekotan",2,1,5,"5",5823,21,12,5,0,"140719","0.2","0","Sekilas tentang kehidupan Natsuki dan Shizuru selama masa kuliah mereka. Kelanjutan dari \"Serenade\"","A quick peek into the lives of Natsuki and Shizuru during their college years. Continuation of \"Serenade\"","https://www.fanfiction.net/u/2718172/manekinekotan","Romance/Humor","17 Jul 2014","","Romance Humor"],["Subtle Sovereignty","Twisted Eternal Wolvetta",3,0,10,"10",11566,19,25,28,0,"230607","0","1","[HIATUS] Suatu hari nanti, Ratunya yang penggoda akan membuatnya hancur.","[HIATUS] One day, her seductive Queen will make her crumble.","https://www.fanfiction.net/u/2124726/Twisted-Eternal-Wolvetta","Romance","13 Apr 2021","","Romance"],["Woe is Me","Twisted Eternal Wolvetta",3,0,16,"16",19453,13,16,22,0,"261003","4.1","0.3.12","Hanya tinggal beberapa bulan lagi sampai Natsuki lulus dari Garderobe. Bisakah dia memperbaiki hubungannya yang hancur dengan Shizuru, atau sudah terlambat?","There are only a few months left until Natsuki graduates from Garderobe. Can she fix her crumbling relationship with Shizuru, or is it too late?","https://www.fanfiction.net/u/2124726/Twisted-Eternal-Wolvetta","Angst/Drama","10 Jan 2023","","Angst Drama"],["PROJECT PEGASUS","Twisted Eternal Wolvetta",3,0,6,"6",12405,11,10,4,0,"220601","1.4","0.3.2","[HIATUS] Konspirasi, korupsi dan perang saudara; O.T.O.M.E dirancang untuk mengalihkan Earl dari agenda semacam itu. Rasa berpuas diri selama berabad-abad mengakibatkan pembusukan Earl. Mungkin hanya sekarang planet mereka dapat disembuhkan dengan perpaduan ilmu pengetahuan dan kekuatan militer. Tanpa sepengetahuan Natsuki Kruger, langkah pertamanya di tanah Garderobe akan menyebabkan reaksi berantai terhadap masa depan umat manusia.","[HIATUS] Conspiracy, corruption and civil war; The O.T.O.M.E was designed to divert Earl from such agendas. Centuries worth of complacency resulted in the decay of Earl. Perhaps only now can their planet be cured with the union of science and military might. Unbeknownst to Natsuki Kruger, her first step upon the soil of Garderobe would cause a chain reaction into humanity's future.","https://www.fanfiction.net/u/2124726/Twisted-Eternal-Wolvetta","Drama/Angst","24 Okt 2019","","Drama Angst"],["Night Fall AU","Desillusion Mind",2,0,6,"6",5043,5,10,22,0,"180614","10.11","0","Dia tertarik padanya seperti magnet, tapi itu bukan cinta pertamanya lagi, tapi cinta lain yang perlahan bisa menghancurkannya.","She was attracted to her like a magnet, but it was not her first love anymore, but another one that could destroy her slowly.","https://www.fanfiction.net/u/10800301/Desillusion-Mind","Hurt/Comfort","4 Jun 2018","","Hurt Comfort"]];
const TOP_N: number = 25;
const TOP_ROWS: Row[] = [["Reinforced Steel","StarvingLunatic",3,1,22,"22",114253,395,153,715,0,"090701","0.1","0","Mai Otome. Sekuel dari \"Penyok di Armornya\". Natsuki dan Shizuru mencoba melanjutkan hubungan mereka. Satu-satunya masalah adalah orang tua Natsuki terus membuat penghalang jalan. Seri dilanjutkan di Playing with Mercury.","Mai Otome. Sequel to \"Dents in Her Armor.\" Natsuki and Shizuru try to move forward with their relationship. Only thing is that Natsuki's parents keep setting up road blocks. Series continued in Playing with Mercury.","https://www.fanfiction.net/u/932292/StarvingLunatic","Romance/Drama","31 Okt 2008","Dari komunitas FanFiction.net Mai-Otome (tidak muncul di daftar filter pairing Mai-HiME).","Romance Drama"],["Never Let Go","guubear",3,1,5,"5",11949,356,99,259,0,"070924","0.2","1","Shizuru mengundang Natsuki untuk menginap di rumah keluarganya di Kyoto. Lalu momen manis pun terjadi. Dinilai M untuk konten yuri.","Shizuru invites Natsuki to stay over at her family estate in Kyoto. Fluff ensues. Rated M for yuri content.","https://www.fanfiction.net/u/1128525/guubear","Romance/Humor","16 Agu 2007","","Romance Humor"],["The Consequences of Falling in Love","Setch",3,0,18,"18",58415,270,304,407,0,"141004","0.2","0","Dia membuat darahnya mendidih dengan sentuhan paling sederhana. Sungguh, kalau dipikir-pikir lagi, dia telah memasuki bidang cinta dengan gagasan setengah matang tentang apa sebenarnya cinta itu. Humor-ShizNat. Sekolah-AU. OOC. Futa.","She made her blood boil with the simplest of touches. Really, looking back, she had walked into the field of love with half-baked ideas of what it actually is. Humor-ShizNat. School-AU. OOC. Futa.","https://www.fanfiction.net/u/2059512/Setch","Romance/Humor","13 Des 2010","","Romance Humor"],["Duran and Kiyohime's Omake Theater","DezoPenguin",2,1,139,"139",128313,251,237,1393,0,"250707","2","0","Menampilkan hewan peliharaan keluarga Kuga-Fujino! Kumpulan drabble dan lelucon acak dengan versi chibi dari para Child yang menghidupkan kehidupan tuan mereka. Beberapa ShizNat mengintai di latar belakang.","Featuring the Kuga-Fujino family pets! A collection of random drabbles and gags with chibi versions of the Childs livening up their masters' lives. Some ShizNat lurking in the background.","https://www.fanfiction.net/u/746291/DezoPenguin","Humor","24 Agu 2009","","Humor"],["Not Quite Over Yet","guubear",2,0,30,"30",78919,250,214,624,0,"100124","0.3","1","[HiME Otome crossover] Setelah Karnaval, Natsuki masih merasa gelisah. Apakah semuanya benar-benar sudah berakhir? Rupanya Searrs belum selesai dengan HiME. ShizNat sentris.","[HiME Otome crossover] After the Carnival, Natsuki is still feeling restless. Is everything really over? Apparently Searrs is not done with the HiME yet. ShizNat centric.","https://www.fanfiction.net/u/1128525/guubear","Romance/Adventure","19 Jan 2007","","Romance Adventure"],["Gib Mir Noch Zeit","J. Peterson",3,1,4,"4",22644,238,70,89,0,"121007","4.0","0","Jika dia tidak bisa menghentikan tarian ganas ini dengan mendorong Shizuru menjauh sepenuhnya, maka dia hanya punya satu pilihan lain. Dinilai M pada bab 4.","If she couldn't stop this vicious dance by pushing Shizuru away completely, then she really only had one other option. M-rated as of chapter 4.","https://www.fanfiction.net/u/133897/J-Peterson","Angst/Romance","19 Jan 2009","","Angst Romance"],["The Winter Guard","Evelyn JD",3,1,23,"23",54852,228,182,440,0,"140729","0.6","0","Seorang musafir yang kesepian datang ke kota kecil Fuuka, di mana dia terlibat dalam pertarungan demi seseorang yang bahkan tidak dia kenal. Setelah itu, dia diminta untuk tinggal selama musim dingin oleh Nyonya Fujino Shizuru yang cantik, sebagai pengawalnya. Dia menerima. Namun ada banyak rahasia yang tersembunyi di balik salju. Akankah Natsuki mengungkap jati dirinya kepada Wanita yang perlahan-lahan mulai mengusik hatinya?","A lonely traveler comes to the small town of Fuuka, where he is drawn into a fight for a person he doesn't even know. Afterwards, he is asked to stay for the winter by a lovely Lady Fujino Shizuru, as her guard. He acepts. But there are many secrets hidden in the snow. Will Natsuki uncover her true self to the Lady who is slowly getting under her skin?","https://www.fanfiction.net/u/4746930/Evelyn-JD","Romance/Fantasy","14 Apr 2014","","Romance Fantasy"],["Brought Back Together by You","nh1021",3,1,37,"37",265293,227,184,578,0,"180125","1.0","0","Shizuru yang terluka & Natsuki yang menyesal hanya bisa berarti tiga hal - Kegelisahan, Romansa & Drama! - Kehidupan setelah Karnaval, akhirnya ShizNat. Tema Musim 1: Cobalah Tidur dengan Patah Hati. Tema Musim 2: Perlahan Merangkak Kembali ke Cinta. [Cerita LENGKAP 25-1-2018]","A hurt Shizuru & a sorry Natsuki can only mean three things - Angst, Romance & Drama! - Life after the Carnival, eventually ShizNat. Season 1 Theme: Try Sleeping with a Broken Heart. Season 2 Theme: Slowly Crawling Back to Love. [Story COMPLETE 1-25-2018]","https://www.fanfiction.net/u/1997517/nh1021","Drama/Romance","23 Jul 2009","","Drama Romance"],["Glimpse","J. Peterson",3,1,1,"1",5472,217,32,60,0,"080729","0","0","Rasa manis ShizNat dengan sedikit konten dewasa (lemon). Adegan singkat dari kehidupan mereka beberapa tahun setelah Karnaval. Cerita tunggal (oneshot). Mandiri.","ShizNat sweetness with a slight hint of lemon. Brief scenes from what their lives might be like a few years after the Carnival. Oneshot. Standalone.","https://www.fanfiction.net/u/133897/J-Peterson","Romance","29 Jul 2008","","Romance"],["Behind the Scenes","J. Peterson",3,1,3,"3",20597,213,69,64,0,"100314","0","1","Cerita Sinematografi 1. \"Sisi Natsuki ini seluruhnya perempuan. Semua milikku. Dan sangat, sangat cantik.\" M pada bagian kedua.","Cinematography story 1. \"This side of Natsuki is all woman. All mine. And so very, very beautiful.\" M as of part two.","https://www.fanfiction.net/u/133897/J-Peterson","Romance","4 Jan 2009","","Romance"],["That Client of Mine","Renkhal",3,1,18,"18",39891,196,88,211,0,"091228","0.2","0","Itu salah satu cerita Mekanik Natsuki/Wanita Bisnis Shizuru AU... Shizuru jatuh cinta pada Natsuki, tapi siapa yang memiliki hati Natsuki? Dan apa yang akan Shizuru katakan tentang rival barunya?","It's another one of those Mechanic Natsuki/Business Woman Shizuru AU stories... Shizuru's falling for Natsuki, but who has Natsuki's heart? And what will Shizuru have to say about her new rival?","https://www.fanfiction.net/u/1914478/Renkhal","Romance/Humor","17 Okt 2009","","Romance Humor"],["My Lovely Sacrifice","dagomir",3,1,10,"10",38316,182,187,207,0,"150101","0","0","Menjadi seorang dewi mempunyai keuntungan tersendiri: sesekali kamu bisa mendapatkan pengorbanan. Namun ada juga kekurangannya: beberapa pengorbanan tidak mau dikorbankan. ShizNat, AU","Being a goddess has it's perks: once in a while you may get a sacrifice. But there are also flaws: some sacrifices are unwilling to be sacrificed. ShizNat, AU","https://www.fanfiction.net/u/578286/dagomir","Romance","31 Mar 2012","","Romance"],["Undisclosed","Sayosi",2,1,25,"25",18226,171,98,266,0,"100526","4.0","0","ShizNat / Kemunafikan itu hal yang aneh ya?","ShizNat / Hypocrisy is a strange thing, isn't it?","https://www.fanfiction.net/u/292806/Sayosi","Angst/Romance","20 Jan 2007","","Angst Romance"],["The Empty House","DezoPenguin",2,1,11,"11",49798,170,62,296,0,"110617","7.0","0","Kisah EMDN 6. Enam bulan setelah berakhirnya \"Masalah Terakhir\", Natsuki masih berusaha mengatasi kejadian mengejutkan dari kejadian itu. Namun, masa lalu akan kembali lagi padanya ketika sebuah kasus baru memunculkan kembali wajah lama...","EMDN Story 6. Six months after the conclusion of \"The Final Problem,\" Natsuki is still trying to cope with the shocking events of that incident. However, the past will come back to her once again when a new case brings back an old face...","https://www.fanfiction.net/u/746291/DezoPenguin","Suspense/Romance","8 Apr 2011","","Suspense Romance"],["Thoughts: Kiss or Kill","SolarHaze",2,0,27,"27",77998,166,190,423,0,"150121","5","1","[AU]. ShizNat. Agen Kuga Natsuki dikirim ke Swiss. Menyamar sebagai Nina Wang, misinya adalah menyelidiki Keluarga Viola. Pengendara motor kami segera menemukan dirinya terjerat dalam hubungan yang dilarang dalam lebih dari satu cara. Godaan dan ketegangan pun terjadi.","[AU]. ShizNat. Agent Kuga Natsuki is sent to Switzerland. Disguised as Nina Wang, her mission is to investigate the Viola Family. Our biker soon finds herself entangled in a relationship forbidden in more ways than one. Teasing and suspense ensues.","https://www.fanfiction.net/u/367142/SolarHaze","Sci-Fi","28 Jul 2007","","Sci-Fi"],["Tears of Warriors","Galadan",3,1,17,"17",135335,164,67,143,0,"090927","5.3","0","3.000 tahun telah berlalu setelah peristiwa Mai Otome dan sebuah kerajaan bangkit. AU dan sedikit OC menggabungkan semua alam semesta Mai Otome dengan beberapa analogi Dune. Otome adalah Bene Gesserit baru?. Pasangan Natsuki dan Shizuru, Nao yang \"pedas\" dan lainnya.","3,000 years have passed after the events of Mai Otome and an empire has raised. AU and slightly OC combining all the Mai Otome universes with some Dune analogies. The Otome is the new Bene Gesserit?. Natsuki and Shizuru pairing, a \"spicy\" Nao and others.","https://www.fanfiction.net/u/1564583/Galadan","Sci-Fi/Adventure","3 Jul 2008","Dari komunitas FanFiction.net Mai-Otome (tidak muncul di daftar filter pairing Mai-HiME).","Sci-Fi Adventure"],["A Cowgirl's Heart","Yuri-hime",3,0,18,"18",33786,160,188,549,0,"160215","0","1","Bukan cerita koboi (Western) biasa...futa. Chapter 18 sudah terbit!","Not your everyday Western...futa. Chapter 18 Up!","https://www.fanfiction.net/u/77588/Yuri-hime","Romance","28 Jun 2015","","Romance"],["The Morning After the Night Before","J. Peterson",3,1,2,"2",9693,155,31,60,0,"121118","0","0","Meskipun dia membutuhkan waktu lama untuk memutuskan apakah dia menginginkan sesuatu, begitu dia menginginkannya, dia memiliki kecenderungan untuk melompat lebih dulu dari titik tertinggi ke ujung kolam terdalam yang tersedia. ShizNat. Konten dewasa (lemon). Cerita dua bagian (twoshot).","While she can certainly take an age to decide if she wants something, once she has, she has a tendency to jump in headfirst from the highest possible point into the deepest available end of the pool. ShizNat. Lemon. Twoshot.","https://www.fanfiction.net/u/133897/J-Peterson","Romance","5 Nov 2012","","Romance"],["Checkmate","J. Peterson",2,1,1,"1",10972,150,36,45,0,"140217","0","0.13","Ratu memegang erat sementara ksatria, benteng, dan raja masing-masing bergerak. Papan sudah ditetapkan sejak lama, dan inilah waktunya untuk menyelesaikan permainan.","The queen holds fast while the knight, the rook and the king each make their moves. The board was set a long time ago, and it's time to finish the game.","https://www.fanfiction.net/u/133897/J-Peterson","Romance","17 Feb 2014","","Romance"],["White Wolf Whispers","diablosflame",3,1,21,"21",110196,144,127,287,0,"131104","0.8","0","Buku terbaru Fujino Shizuru, White Wolf Whispers, telah dikritik habis-habisan dan dia dipermalukan karenanya sehingga dia pindah ke desa kecil Fuuka di mana dia bertemu Kuga Natsuki, seorang wanita dengan kondisi aneh yang mungkin menginspirasi Shizuru untuk mengambil pena sekali lagi. Bisakah cinta baru mereka bertahan dari badai yang mengelilingi Natsuki, atau akankah konsekuensinya terlalu mahal bagi Shizuru?","Fujino Shizuru's latest book, White Wolf Whispers, has been critically panned and she is humiliated by it so she moves out to the small village of Fuuka where she meets Kuga Natsuki, a woman with a peculiar condition that may inspire Shizuru to pick up the pen once more. Can their new found love survive the storm that surrounds Natsuki, or will the cost be too high for Shizuru?","https://www.fanfiction.net/u/4238551/diablosflame","Romance/Supernatural","5 Jul 2013","","Romance Supernatural"],["Smoke and Mirrors","Sativaa",3,0,61,"61",211256,144,194,1925,0,"161223","12.9","1.2","Berlatar di Chicago pada awalnya. Natsuki adalah raja obat bius terkemuka, Shizuru adalah seorang Ahli Kimia yang brilian, dan Nao... Yah, dia adalah Nao. Tambahkan dua putri cantik, senjata besar, lelucon buruk, dan mobil cepat, Anda punya cerita Shiznat yang sangat aneh di tangan Anda. Tema tipe FUTA. Sekuel disertakan.","Set in Chicago during the beginning. Natsuki's a top-notch drug lord, Shizuru's a brilliant Chemist, and Nao's... Well, she's Nao. Add two beautiful daughters, big guns, bad jokes, and fast cars, you've got a very peculiar Shiznat story on your hands. FUTA type theme. Sequel included.","https://www.fanfiction.net/u/5982720/Sativaa","Family/Crime","22 Sep 2014","","Family Crime"],["Your Fault","Sayosi",2,1,2,"2",7222,131,18,52,0,"080314","0","0","ShizNat / Dia tidak pernah pandai mengatasi emosinya, tapi ada permulaan dalam segala hal.","ShizNat / She was never good at dealing with her emotions, but there's a start to everything.","https://www.fanfiction.net/u/292806/Sayosi","Romance","26 Agu 2006","","Romance"],["Getting to Know You","Renkhal",2,1,12,"12",12104,125,106,157,0,"110520","0.13","0","Natsuki adalah seorang mahasiswa Universitas Tokyo. Shizuru adalah seorang mahasiswa Universitas Kyoto. Universitas-universitas di Jepang memutuskan untuk membuat layanan chat untuk menghubungkan mahasiswanya. Akankah keduanya mampu mengatasi jarak agar cinta bisa bersemi? Didedikasikan untuk pacar saya.","Natsuki is a Tokyo University student. Shizuru is a Kyoto University student. The universities of Japan decide to create a chat service to connect their students. Will the two be able to overcome distance for love to bloom? Dedicated to my girlfriend.","https://www.fanfiction.net/u/1914478/Renkhal","Romance/Friendship","15 Apr 2010","","Romance Friendship"],["Silk","J. Peterson",3,1,1,"1",1647,124,19,32,0,"090110","0","0","ShizNat dengan konten dewasa ringan (lime). Cerita tunggal (oneshot). \"Sekarang, apa yang membuat Natsuki tersipu begitu manis?\" gadis yang lebih tua merenung secara filosofis. Tentu saja, jika kita sudah melakukan hal seperti itu, tidak ada gunanya merasa malu membicarakannya. ((Cover oleh Krystal dari Nol))","ShizNat lime. Oneshot. \"Now, whatever could it have been that made Natsuki blush so cutely?\" the older girl pondered philosophically. \"Certainly, if we've already done such things, there's no sense in being embarrassed by talking about them.\" ((Cover by Krystal of Nol))","https://www.fanfiction.net/u/133897/J-Peterson","Romance","10 Jan 2009","","Romance"],["The Last Rose","diablosflame",3,1,6,"6",22583,118,101,125,0,"140624","7.0","0","Natsuki Kruger, yang terluka dalam pertempuran, tiba di sebuah rumah misterius di mana penghuninya yang misterius, Shizuru Viola, merawatnya hingga pulih lalu memberitahunya bahwa dia tidak bisa pergi. Seiring berjalannya waktu, dia menemukan cara menyembuhkan tanah dan melarikan diri dari kungkungan istana, namun pada saat dia melakukannya, apakah dia akan mau melakukannya? BUKAN Futa.","Natsuki Kruger, wounded in battle, arrives at a mysterious manor where it's mysterious occupant, Shizuru Viola, nurses her back to health then informs her that she cannot leave. Over time she discovers how to heal the land and escape the confines of the manor, but by the time she does will she even want to? NOT Futa.","https://www.fanfiction.net/u/4238551/diablosflame","Suspense/Romance","28 Nov 2013","","Suspense Romance"]];
const TOP_IDS: string[] = ["4626183","3725498","6551331","5325335","3348694","4802991","10266445","5240260","4431182","4767158","5447690","7972105","3349841","6887472","3686410","4366459","11343254","8674111","10117634","9458182","10707645","3123563","5897566","4780667","9881712"];
const KICKER = "KATALOG FANFIC · FANFICTION.NET · SHIZURU × NATSUKI";
const SCAN_TXT = "";

const INK = "#221d38";
const PAPER = "#fdfcff";
const BLUE = "#5b3f8f";
const BLUE_D = "#3b2766";
const PINK = "#23407e";
const PINK_D = "#1a3068";
const FONT = "'Hiragino Sans', 'Noto Sans JP', 'Noto Sans', system-ui, -apple-system, 'Segoe UI', sans-serif";
const DISPLAY = "'Arial Black', 'Hiragino Sans', 'Noto Sans JP', system-ui, sans-serif";
const SITE: string = "https://www.fanfiction.net/anime/Mai-HiME/?&srt=4&lan=1&r=10&c1=6567&c2=6566&pm=1";
const SITE_LABEL: string = "FanFiction.net · Mai-HiME · pairing Shizuru F./Natsuki K. · bahasa Inggris";
const BATCH = 30;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
const RATINGS = ["K · Semua umur", "K+ · 9 tahun ke atas", "T · 13 tahun ke atas", "M · 16 tahun ke atas", "Belum diberi rating"];
const WARN_ID: { [k: string]: string } = {
  "No Archive Warnings Apply": "Tidak ada peringatan",
  "Creator Chose Not To Use Archive Warnings": "Penulis memilih tidak memakai peringatan",
  "Graphic Depictions Of Violence": "Kekerasan grafis",
  "Major Character Death": "Kematian karakter utama",
  "Rape/Non-Con": "Pemerkosaan/tanpa persetujuan",
  "Underage Sex": "Seks di bawah umur",
  "Underage": "Di bawah umur",
};
const SORTS = ["Favorit terbanyak", "Diikuti terbanyak", "Chapter terbanyak", "Kata terbanyak", "Terbaru diperbarui"];

const PALETTE: { bg: string; fg: string; spine: string; accent: string }[] = [
  { bg: "#3b2766", fg: "#ffffff", spine: "#271845", accent: "#d9c9f0" },
  { bg: "#1a3068", fg: "#ffffff", spine: "#0f1f47", accent: "#cfc0ea" },
  { bg: "#6d51a3", fg: "#ffffff", spine: "#513a80", accent: "#e6dcf5" },
  { bg: "#2c4f9a", fg: "#ffffff", spine: "#1d3770", accent: "#ddd1f2" },
  { bg: "#b9a6dc", fg: "#2c1d4d", spine: "#9a84c4", accent: "#3b2766" },
  { bg: "#4a3a86", fg: "#ffffff", spine: "#332763", accent: "#e0d4f3" },
  { bg: "#8f7cc4", fg: "#ffffff", spine: "#6f5ca6", accent: "#f1ebfa" },
  { bg: "#16264f", fg: "#ffffff", spine: "#0c1733", accent: "#c7b6e6" },
  { bg: "#5b3f8f", fg: "#ffffff", spine: "#422c6d", accent: "#e3d8f4" },
];

type Book = {
  n: number; ti: string; a: string; r: number; done: boolean; ch: number; cht: string;
  words: number; kudos: number; hits: number; bm: number; cm: number;
  upd: string; updKey: number; tags: number[]; tagNames: string[]; rels: string[];
  syn: string; synEn: string; series: string; warn: string; cat: string; url: string; c: number; hay: string;
  aurl: string; pub: string; src: string;
};

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

function fmtDate(d: string): string {
  const y = "20" + d.slice(0, 2), m = parseInt(d.slice(2, 4), 10), day = parseInt(d.slice(4, 6), 10);
  return day + " " + (MONTHS[m - 1] || "") + " " + y;
}

function fmtNum(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

function warnId(w: string): string {
  if (!w) return "";
  return w.split(", ").map((x) => WARN_ID[x] || x).join(", ");
}

function mkBook(r: Row, i: number): Book {
  const tags = r[12] ? r[12].split(".").map((x) => parseInt(x, 10)) : [];
  const tagNames = tags.map((t) => TAGS[t] || "");
  const rels = r[13] ? r[13].split(".").map((x) => RELS[parseInt(x, 10)] || "") : [];
  const h = hash(r[0] + r[1]);
  return {
    n: i + 1, ti: r[0], a: r[1], r: r[2], done: r[3] === 1, ch: r[4], cht: r[5],
    words: r[6], kudos: r[7], hits: r[8], bm: r[9], cm: r[10],
    upd: fmtDate(r[11]), updKey: parseInt(r[11], 10) || 0, tags, tagNames, rels,
    syn: r[14], synEn: r[15], series: r[16], warn: r[17], cat: r[18],
    url: "", c: h % PALETTE.length, aurl: r[16], pub: r[18], src: r[19],
    hay: (r[0] + " " + r[1] + " " + tagNames.join(" ") + " " + rels.join(" ") + " " + r[17]).toLowerCase(),
  };
}
const IDS: string[] = ["4626183","3725498","6551331","5325335","3348694","10266445","5240260","5447690","7972105","3349841","6887472","3686410","4366459","11343254","9458182","10707645","5897566","9881712","10822729","6473866","9760449","9748392","9072789","5440325","11314624","9325809","12816273","4160411","10070803","2927914","9994871","10705884","12055632","9466409","7358095","11730366","4525870","11295919","10040906","10822796","11929015","9013740","8252468","9712236","10351124","12022835","9834536","12351043","6171667","10390063","8216283","11035564","11824503","2969091","10218211","3455334","8575741","10096711","11250372","11696198","9937381","12905395","9955039","10542996","13861404","14184423","13416873","12957505"];
const BOOKS: Book[] = ROWS.map(mkBook);
BOOKS.forEach((b, i) => { b.url = "https://www.fanfiction.net/s/" + IDS[i] + "/1/"; });
const TOPB: Book[] = TOP_ROWS.map(mkBook);
TOPB.forEach((b, i) => { b.url = "https://www.fanfiction.net/s/" + TOP_IDS[i] + "/1/"; b.n = 100000 + i; });

function coverFont(t: string): number {
  const n = t.length;
  if (n <= 14) return 17;
  if (n <= 26) return 15;
  if (n <= 42) return 13;
  if (n <= 64) return 11.5;
  return 10.5;
}

function Cover({ b, big }: { b: Book; big?: boolean }) {
  const p = PALETTE[b.c];
  return (
    <div className={"bk-cover" + (big ? " big" : "")} style={{ background: p.bg, color: p.fg }}>
      <div className="bk-spine" style={{ background: p.spine }} />
      <div className="bk-shine" />
      <div className="bk-ct" style={{ fontSize: big ? coverFont(b.ti) + 5 : coverFont(b.ti) }}>{b.ti}</div>
      <div className="bk-ca" style={{ borderTopColor: p.accent }}>{b.a}</div>
      <div className="bk-cg" style={{ background: p.accent, color: p.spine }}>{b.done ? "Selesai" : "Berlanjut"}</div>
    </div>
  );
}

function ShelfNav() {
  const [open, setOpen] = useState(false);
  const cur = NAV.find((x) => x.current);
  return (
    <div className="bk-nav">
      <button type="button" className="bk-navbtn" onClick={() => setOpen(!open)} aria-expanded={open}>
        <span>📚 {cur ? cur.title : "Rak"} · pindah rak</span><span>{open ? "▲" : "▼"}</span>
      </button>
      {open ? (
        <div className="bk-navlist">
          {NAV.map((x) => x.current
            ? <span key={x.key} className="bk-navitem cur">{x.title}<small>{x.sub}</small></span>
            : x.url
              ? <a key={x.key} className="bk-navitem" href={x.url}>{x.title}<small>{x.sub}</small></a>
              : <span key={x.key} className="bk-navitem">{x.title}<small>{x.sub}</small></span>)}
        </div>
      ) : null}
    </div>
  );
}

function Detail({ b, onClose, dref }: { b: Book; onClose: () => void; dref: (el: HTMLDivElement | null) => void }) {
  const [orig, setOrig] = useState(false);
  useEffect(() => {
    const f = (e: globalThis.KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", f);
    return () => window.removeEventListener("keydown", f);
  }, [onClose]);
  const text = orig ? b.synEn : (b.syn || b.synEn);
  return (
    <div ref={dref} className="bk-detail" role="region" aria-label={"Detail fanfic " + b.ti}>
      <div className="bk-dhead">
        <span className="bk-dlbl">Detail fanfic</span>
        <button type="button" className="bk-close" onClick={onClose} aria-label="Tutup detail">✕ Tutup</button>
      </div>
      <div className="bk-dtop">
        <div className="bk-dcover"><Cover b={b} big /></div>
        <div className="bk-dinfo">
          <div className="bk-dti">{b.ti}</div>
          <div className="bk-dmeta"><b>Penulis:</b> {b.aurl ? <a href={b.aurl} target="_blank" rel="noopener noreferrer" className="bk-alink">{b.a}</a> : b.a}</div>
          <div className="bk-dmeta"><b>Status:</b> {b.done ? "Selesai" : "Berlanjut (belum tamat)"} · {b.cht} chapter</div>
          <div className="bk-dmeta"><b>Rating:</b> {RATINGS[b.r] || RATINGS[4]} · <b>Bahasa:</b> Inggris</div>
          {b.warn ? <div className="bk-dmeta"><b>Genre:</b> {b.warn}</div> : null}
          <div className="bk-dmeta"><b>Jumlah kata:</b> {fmtNum(b.words)}</div>
          <div className="bk-dmeta"><b>Favorit:</b> ♥ {fmtNum(b.kudos)} · <b>Diikuti:</b> {fmtNum(b.hits)}</div>
          <div className="bk-dmeta"><b>Review:</b> {fmtNum(b.bm)}</div>
          <div className="bk-dmeta"><b>Diperbarui:</b> {b.upd} · <b>Terbit:</b> {b.cat}</div>

        </div>
      </div>
      {text ? (
        <div className="bk-syn">
          <div className="bk-synhead">
            <div className="bk-lbl">{orig ? "Ringkasan (asli, Inggris)" : "Ringkasan"}</div>
            {b.syn && b.synEn && b.syn !== b.synEn ? (
              <button type="button" className="bk-orig" onClick={() => setOrig(!orig)}>{orig ? "Lihat terjemahan" : "Lihat asli"}</button>
            ) : null}
          </div>
          {text.split("\n").map((p, i) => p.trim() ? <p key={i} className="bk-synp">{p}</p> : null)}
          {!orig && b.syn ? <div className="bk-note">Terjemahan mesin dari ringkasan penulis di FanFiction.net.</div> : null}
        </div>
      ) : null}
      {b.rels.some((t) => t.startsWith("[")) ? (
        <div className="bk-dtags"><div className="bk-lbl">Pairing</div>{b.rels.filter((t) => t.startsWith("[")).map((t, i) => <span key={i} className="bk-tag coral">{t}</span>)}</div>
      ) : null}
      {b.rels.some((t) => !t.startsWith("[")) ? (
        <div className="bk-dtags"><div className="bk-lbl">Karakter</div>{b.rels.filter((t) => !t.startsWith("[")).map((t, i) => <span key={i} className="bk-tag">{t}</span>)}</div>
      ) : null}
      {b.src ? <div className="bk-dmeta bk-note" style={{ marginTop: 0 }}>{b.src}</div> : null}
      <a className="bk-open" href={b.url} target="_blank" rel="noopener noreferrer">Buka di FanFiction.net ↗</a>
      <button type="button" className="bk-close bk-close2" onClick={onClose} aria-label="Tutup detail">✕ Tutup</button>
    </div>
  );
}

function BookTile({ b, onOpen, active }: { b: Book; onOpen: (b: Book) => void; active?: boolean }) {
  return (
    <button type="button" className={"bk-tile" + (active ? " on" : "")} onClick={() => onOpen(b)} aria-expanded={!!active} aria-label={(active ? "Tutup detail " : "Lihat detail ") + b.ti}>
      <Cover b={b} />
      <div className="bk-ti">{b.ti}</div>
      <div className="bk-tz">{b.a}</div>
      <div className="bk-foot"><span>{b.cht} chapter</span><span className="bk-like">♥ {fmtNum(b.kudos)}</span></div>
    </button>
  );
}

function Catalog() {
  const [q, setQ] = useState("");
  const [tag, setTag] = useState(-1);
  const [st, setSt] = useState(-1);
  const [sort, setSort] = useState(0);
  const [shown, setShown] = useState(BATCH);
  const [selN, setSelN] = useState<number | null>(null);
  const sentinel = useRef<HTMLDivElement | null>(null);
  const shelfRef = useRef<HTMLDivElement | null>(null);
  const detailRef = useRef<HTMLDivElement | null>(null);
  const [cols, setCols] = useState(3);

  const tagOpts = useMemo(() => {
    const cnt = new Map<number, number>();
    BOOKS.forEach((b) => b.tags.forEach((t) => cnt.set(t, (cnt.get(t) || 0) + 1)));
    return [...cnt.entries()].sort((a, b) => b[1] - a[1]).slice(0, 40);
  }, []);

  const list = useMemo(() => {
    const words = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const out = BOOKS.filter((b) =>
      (tag < 0 || b.tags.includes(tag)) &&
      (st < 0 || (st === 1 ? b.done : !b.done)) &&
      words.every((w) => b.hay.includes(w)));
    if (sort === 1) out.sort((a, b) => b.hits - a.hits || b.kudos - a.kudos);
    else if (sort === 2) out.sort((a, b) => b.ch - a.ch || b.kudos - a.kudos);
    else if (sort === 3) out.sort((a, b) => b.words - a.words || b.kudos - a.kudos);
    else if (sort === 4) out.sort((a, b) => b.updKey - a.updKey || b.kudos - a.kudos);
    else out.sort((a, b) => b.kudos - a.kudos);
    return out;
  }, [q, tag, st, sort]);

  useEffect(() => { setShown(BATCH); setSelN(null); }, [q, tag, st, sort]);

  useEffect(() => {
    const measure = () => {
      const el = shelfRef.current;
      if (!el) return;
      try {
        const t = getComputedStyle(el).gridTemplateColumns || "";
        const n = t.split(" ").filter((x) => x && x !== "none").length;
        if (n > 0) setCols(n);
      } catch { /* keep previous */ }
    };
    measure();
    window.addEventListener("resize", measure);
    let ro: ResizeObserver | null = null;
    try {
      if (typeof ResizeObserver !== "undefined" && shelfRef.current) { ro = new ResizeObserver(measure); ro.observe(shelfRef.current); }
    } catch { ro = null; }
    return () => { window.removeEventListener("resize", measure); if (ro) ro.disconnect(); };
  }, [list.length > 0]);

  useEffect(() => {
    if (selN == null) return;
    const el = detailRef.current;
    if (!el) return;
    try { if (typeof el.scrollIntoView === "function") el.scrollIntoView({ block: "nearest" }); } catch { /* ignore */ }
  }, [selN]);

  const toggle = (b: Book) => setSelN((cur) => (cur === b.n ? null : b.n));

  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      const f = () => { if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 900) setShown((s) => s + BATCH); };
      window.addEventListener("scroll", f);
      return () => window.removeEventListener("scroll", f);
    }
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) setShown((s) => s + BATCH); }, { rootMargin: "800px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [list]);

  const vis = list.slice(0, shown);
  const filtered = q.trim() !== "" || tag >= 0 || st >= 0;
  return (
    <>
      <div className="bk-tools">
        <input className="bk-search" type="search" value={q} placeholder="Cari judul, penulis, genre, atau karakter…" aria-label="Cari fanfic"
          onChange={(e: ChangeEvent<HTMLInputElement>) => setQ(e.target.value)} />
        <div className="bk-filters">
          <select className="bk-select" value={String(sort)} aria-label="Urutkan" onChange={(e: ChangeEvent<HTMLSelectElement>) => setSort(parseInt(e.target.value, 10))}>
            {SORTS.map((s, i) => <option key={i} value={String(i)}>{s}</option>)}
          </select>
          <select className="bk-select" value={String(st)} aria-label="Filter status" onChange={(e: ChangeEvent<HTMLSelectElement>) => setSt(parseInt(e.target.value, 10))}>
            <option value="-1">Semua status</option>
            <option value="1">Selesai</option>
            <option value="0">Berlanjut</option>
          </select>
          <select className="bk-select" value={String(tag)} aria-label="Filter genre" onChange={(e: ChangeEvent<HTMLSelectElement>) => setTag(parseInt(e.target.value, 10))}>
            <option value="-1">Semua genre</option>
            {tagOpts.map(([t, c]) => <option key={t} value={String(t)}>{TAGS[t]} ({c})</option>)}
          </select>
          {filtered || sort !== 0 ? <button type="button" className="bk-reset" onClick={() => { setQ(""); setTag(-1); setSt(-1); setSort(0); }}>Atur ulang</button> : null}
        </div>
        <div className="bk-count">{filtered ? fmtNum(list.length) + " fanfic cocok dari " + fmtNum(BOOKS.length) + " di rak ini" : fmtNum(BOOKS.length) + " fanfic di rak ini"} · {SORTS[sort].toLowerCase()} · menampilkan {fmtNum(Math.min(shown, list.length))}</div>
      </div>
      {vis.length ? (
        <div ref={shelfRef} className="bk-shelf">
          {vis.map((b, i) => {
            const endRow = (i + 1) % cols === 0 || i === vis.length - 1;
            const rowStart = i - (i % cols);
            const chosen = endRow ? vis.slice(rowStart, i + 1).find((x) => x.n === selN) : undefined;
            return [
              <BookTile key={"t" + b.n} b={b} onOpen={toggle} active={b.n === selN} />,
              chosen ? <Detail key={"d" + chosen.n} b={chosen} onClose={() => setSelN(null)} dref={(el: HTMLDivElement | null) => { detailRef.current = el; }} /> : null,
            ];
          })}
        </div>
      ) : <div className="bk-none">Tidak ada fanfic yang cocok di rak ini. Coba kata lain, atau cari di rak lain lewat menu rak.</div>}
      {shown < list.length ? (
        <div className="bk-morewrap">
          <button type="button" className="bk-more" onClick={() => setShown((x) => x + BATCH)}>Muat lebih banyak ↓</button>
        </div>
      ) : null}
      <div ref={sentinel} className="bk-sentinel">{shown < list.length ? "Menampilkan " + fmtNum(Math.min(shown, list.length)) + " dari " + fmtNum(list.length) + " fanfic" : list.length ? "Akhir rak ini · " + fmtNum(list.length) + " fanfic" : ""}</div>
    </>
  );
}

function Popular() {
  const [sel, setSel] = useState<number | null>(null);
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (sel == null) return;
    const el = ref.current;
    if (!el) return;
    try { if (typeof el.scrollIntoView === "function") el.scrollIntoView({ block: "nearest" }); } catch { /* ignore */ }
  }, [sel]);
  const items = TOPB.slice(0, TOP_N);
  if (!items.length) return null;
  return (
    <section className="bk-pop" aria-label="Terpopuler">
      <div className="bk-sect"><span>🏆 Terpopuler</span><i /></div>
      <div className="bk-popsub">{items.length} fanfic Shizuru × Natsuki dengan favorit terbanyak (termasuk yang chapternya sedikit) · ketuk judul untuk melihat detail, atau buka langsung di FanFiction.net</div>
      <div className="bk-poplist" role="list">
        {items.map((b, i) => {
          const on = sel === i;
          return (
            <div key={i} role="listitem" className={"bk-popitem" + (on ? " on" : "")}>
              <div className="bk-poprow">
                <span className={"bk-rank" + (i < 3 ? " top" + (i + 1) : "")} style={i < 3 ? undefined : { background: PALETTE[b.c].bg }}>{i + 1}</span>
                <button type="button" className="bk-popmain" onClick={() => setSel(on ? null : i)} aria-expanded={on}>
                  <span className="bk-popti">{b.ti}</span>
                  <span className="bk-popa">{b.a}</span>
                  <span className="bk-popmeta"><span className="bk-popk">♥ {fmtNum(b.kudos)}</span><span>{b.cht} chapter</span><span className={"bk-popst" + (b.done ? "" : " wip")}>{b.done ? "Selesai" : "Berlanjut"}</span></span>
                </button>
                <a className="bk-poplink" href={b.url} target="_blank" rel="noopener noreferrer" aria-label={"Buka " + b.ti + " di FanFiction.net"}>Buka di<br />FFN ↗</a>
              </div>
              {on ? <Detail b={b} onClose={() => setSel(null)} dref={(el: HTMLDivElement | null) => { ref.current = el; }} /> : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Home() {
  if (!INFO) return null;
  const shelves = NAV.filter((x) => x.key !== "home");
  return (
    <>
      <div className="bk-stats">
        <div className="bk-stat"><b>{fmtNum(INFO.total)}</b><small>fanfic terpilih</small></div>
        <div className="bk-stat"><b>{INFO.shelves}</b><small>rak</small></div>
        <div className="bk-stat"><b>{fmtNum(INFO.complete)}</b><small>selesai</small></div>
        <div className="bk-stat"><b>{fmtNum(INFO.wip)}</b><small>berlanjut</small></div>
      </div>
      <div className="bk-range">Kudos {INFO.kr} · chapter {INFO.cr}<br />{SCAN_TXT}</div>
      <div className="bk-sect"><span>Tag terpopuler</span><i /></div>
      <div className="bk-toptags">{INFO.top.map(([t, c], i) => <span key={i} className={"bk-tag" + (i % 2 ? " coral" : "")}>{t} · {fmtNum(c)}</span>)}</div>
      <div className="bk-sect"><span>Rak fanfic</span><i /></div>
      <div className="bk-toc">
        {shelves.map((x, i) => x.url
          ? <a key={x.key} href={x.url}><span className="bk-tocn" style={{ background: i % 2 ? PINK : BLUE }}>{x.title}</span><small>{x.sub}</small></a>
          : <span key={x.key}><span className="bk-tocn" style={{ background: i % 2 ? PINK : BLUE }}>{x.title}</span><small>{x.sub}</small></span>)}
      </div>
      <div className="bk-help">
        <b>Cara pakai:</b> buka salah satu rak, lalu gulir ke bawah. Buku berikutnya muncul sendiri. Ketuk sebuah buku untuk melihat ringkasan (bahasa Indonesia, dengan tombol <i>Lihat asli</i>), rating, tag, dan tombol <i>Buka di AO3 ↗</i>. Di tiap rak ada pencarian, filter status (Selesai/Berlanjut), filter tag, dan pilihan urutan.
      </div>
    </>
  );
}

const CSS = [
  ".bk-root{font-family:" + FONT + ";color:" + INK + ";background-color:" + PAPER + ";background-image:radial-gradient(rgba(91,63,143,0.13) 1.4px, transparent 1.6px),radial-gradient(rgba(35,64,126,0.12) 1.2px, transparent 1.5px);background-size:18px 18px,18px 18px;background-position:0 0,9px 9px;padding:10px 8px 18px;border-radius:22px;display:flex;flex-direction:column;gap:12px}",
  ".bk-banner{position:relative;border-radius:26px;background:linear-gradient(135deg,#f0eafb 0%,#ffffff 55%,#e3e9f8 100%);border:2px solid #ddd3ef;box-shadow:0 8px 22px rgba(91,63,143,0.14);padding:18px 18px 16px;overflow:hidden}",
  ".bk-banner:before{content:'';position:absolute;right:-40px;top:-50px;width:190px;height:190px;border-radius:50%;background:radial-gradient(circle,rgba(35,64,126,0.28) 0 38%,transparent 39%),radial-gradient(rgba(35,64,126,0.55) 2px,transparent 2.5px);background-size:100% 100%,10px 10px;pointer-events:none}",
  ".bk-banner:after{content:'';position:absolute;left:-30px;bottom:-60px;width:150px;height:150px;border-radius:50%;border:3px dashed rgba(91,63,143,0.35);pointer-events:none}",
  ".bk-kicker{position:relative;display:inline-block;background:" + PINK + ";color:#ffffff;font-weight:800;font-size:11px;letter-spacing:1.6px;padding:4px 12px;border-radius:999px;box-shadow:0 2px 6px rgba(26,48,104,0.3)}",
  ".bk-title{position:relative;font-family:" + DISPLAY + ";font-weight:900;font-size:30px;line-height:1.1;margin-top:10px;color:" + BLUE_D + ";letter-spacing:0.2px;overflow-wrap:anywhere}",
  ".bk-sub{position:relative;font-size:13px;font-weight:700;margin-top:6px;color:#3a4566}",
  ".bk-nav{border:2px solid #ddd3ef;border-radius:18px;background:#ffffff;box-shadow:0 4px 12px rgba(91,63,143,0.10)}",
  ".bk-navbtn{width:100%;display:flex;justify-content:space-between;gap:8px;align-items:center;cursor:pointer;border:none;background:transparent;padding:10px 14px;font-size:13.5px;font-weight:800;color:" + BLUE_D + ";text-align:left;font-family:inherit}",
  ".bk-navlist{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px;padding:0 10px 10px}",
  ".bk-navitem{display:flex;flex-direction:column;gap:1px;padding:7px 10px;border:1.5px solid #e2daf2;border-radius:12px;text-decoration:none;color:" + INK + ";font-size:12.5px;font-weight:800;background:#f6f3fc}",
  ".bk-navitem small{font-weight:600;font-size:11px;color:#5b6585}",
  ".bk-navitem.cur{background:" + BLUE + ";color:#ffffff;border-color:" + BLUE + "}",
  ".bk-navitem.cur small{color:#f0eafb}",
  ".bk-tools{display:flex;flex-direction:column;gap:8px;border:2px solid #ddd3ef;border-radius:18px;background:#ffffff;padding:10px;box-shadow:0 4px 12px rgba(91,63,143,0.10)}",
  ".bk-search{width:100%;box-sizing:border-box;border:2px solid " + BLUE + ";border-radius:12px;padding:10px 12px;font-size:15px;font-family:inherit;color:" + INK + ";background:#f6f3fc;outline:none}",
  ".bk-filters{display:flex;gap:8px;flex-wrap:wrap}",
  ".bk-select{flex:1 1 140px;min-width:0;border:2px solid #c3cdec;border-radius:12px;padding:8px 10px;font-size:13.5px;font-weight:700;font-family:inherit;color:" + INK + ";background:#f2f4fc}",
  ".bk-reset{cursor:pointer;border:2px solid " + PINK + ";border-radius:12px;padding:8px 12px;font-size:13px;font-weight:800;font-family:inherit;color:" + PINK_D + ";background:#ffffff}",
  ".bk-count{font-size:12px;font-weight:700;color:#5b6585}",
  ".bk-shelf{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:18px 10px;padding:16px 10px 14px;border:2px dotted " + BLUE + ";border-radius:18px;background:linear-gradient(180deg,#f1ecfa 0%,#ffffff 100%);align-items:start}",
  ".bk-tile{position:relative;display:flex;flex-direction:column;gap:3px;border:none;background:transparent;padding:0 0 8px;text-align:left;cursor:pointer;font-family:inherit;color:" + INK + ";min-width:0;border-bottom:7px solid #b08d57;border-radius:0 0 3px 3px;box-shadow:0 6px 0 -3px rgba(120,80,40,0.18)}",
  ".bk-cover{position:relative;width:100%;aspect-ratio:2/3;border-radius:5px 11px 11px 5px;overflow:hidden;box-shadow:3px 4px 9px rgba(15,30,60,0.28),inset 0 0 0 1px rgba(255,255,255,0.18);display:flex;flex-direction:column;justify-content:center;padding:22px 8px 26px 16px;box-sizing:border-box}",
  ".bk-cover.big{padding:26px 10px 30px 18px}",
  ".bk-spine{position:absolute;left:0;top:0;bottom:0;width:9px;box-shadow:inset -2px 0 0 rgba(255,255,255,0.22),inset 2px 0 0 rgba(0,0,0,0.12)}",
  ".bk-shine{position:absolute;right:-30%;top:-20%;width:70%;height:60%;border-radius:50%;background:rgba(255,255,255,0.10);pointer-events:none}",
  ".bk-ct{position:relative;font-family:" + DISPLAY + ";font-weight:900;line-height:1.18;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden;text-shadow:0 1px 1px rgba(0,0,0,0.12)}",
  ".bk-ca{position:absolute;left:16px;right:8px;bottom:7px;font-size:10px;font-weight:700;opacity:0.92;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;border-top:1.5px solid;padding-top:3px}",
  ".bk-cg{position:absolute;right:6px;top:6px;font-size:9px;font-weight:800;border-radius:999px;padding:1px 6px;max-width:80%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
  ".bk-ti{font-size:12.5px;font-weight:800;line-height:1.25;margin-top:4px;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere}",
  ".bk-tz{font-size:11px;color:#5b6585;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
  ".bk-foot{display:flex;justify-content:space-between;gap:4px;flex-wrap:wrap;font-size:11px;font-weight:800;color:" + BLUE_D + "}",
  ".bk-like{color:" + PINK_D + "}",
  ".bk-sentinel{text-align:center;font-size:12.5px;font-weight:800;color:#5b6585;padding:6px 0 2px;min-height:20px}",
  ".bk-none{border:2px dashed " + PINK + ";border-radius:16px;padding:16px;text-align:center;font-size:13.5px;font-weight:700;background:#f2f4fc}",
  ".bk-tile.on{border-bottom-color:" + PINK + "}",
  ".bk-tile.on .bk-cover{box-shadow:0 0 0 3px " + PINK + ",3px 4px 9px rgba(15,30,60,0.28)}",
  ".bk-detail{grid-column:1 / -1;position:relative;width:100%;background:" + PAPER + ";border-radius:20px;border:3px solid " + BLUE + ";padding:12px 14px 16px;box-sizing:border-box;display:flex;flex-direction:column;gap:12px;box-shadow:0 6px 18px rgba(91,63,143,0.18);margin:2px 0 6px;scroll-margin:12px}",
  ".bk-dhead{display:flex;justify-content:space-between;align-items:center;gap:8px}",
  ".bk-dlbl{font-size:11px;font-weight:900;letter-spacing:1.2px;text-transform:uppercase;color:" + BLUE_D + "}",
  ".bk-close2{align-self:center}",
  ".bk-morewrap{display:flex;justify-content:center;padding:2px 0}",
  ".bk-more{cursor:pointer;border:2px solid " + BLUE + ";border-radius:999px;padding:10px 22px;font-size:14px;font-weight:900;font-family:inherit;color:#ffffff;background:" + BLUE + ";box-shadow:0 3px 8px rgba(91,63,143,0.3)}",
  ".bk-close{align-self:flex-end;cursor:pointer;border:none;background:" + BLUE + ";color:#ffffff;border-radius:10px;padding:7px 12px;font-size:13px;font-weight:800;font-family:inherit}",
  ".bk-dtop{display:grid;grid-template-columns:120px 1fr;gap:14px;align-items:start}",
  ".bk-dcover{min-width:0}",
  ".bk-dinfo{min-width:0;display:flex;flex-direction:column;gap:3px}",
  ".bk-dti{font-family:" + DISPLAY + ";font-weight:900;font-size:19px;line-height:1.2;color:" + BLUE_D + ";overflow-wrap:anywhere;margin-bottom:4px}",
  ".bk-dmeta{font-size:13px;line-height:1.4}",
  ".bk-lbl{font-size:11px;font-weight:900;letter-spacing:1.2px;text-transform:uppercase;color:" + PINK_D + ";margin-bottom:3px}",
  ".bk-syn{border:2px solid " + PINK + ";border-radius:16px;background:#f2f4fc;padding:10px 12px;font-size:14px;line-height:1.5}",
  ".bk-synhead{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px}",
  ".bk-synhead .bk-lbl{margin-bottom:0}",
  ".bk-orig{cursor:pointer;border:1.5px solid " + PINK + ";border-radius:999px;padding:3px 10px;font-size:11.5px;font-weight:800;font-family:inherit;color:" + PINK_D + ";background:#ffffff;white-space:nowrap}",
  ".bk-synp{margin:0 0 6px;white-space:pre-line;overflow-wrap:anywhere}.bk-synp:last-child{margin-bottom:0}",
  ".bk-dtags{display:flex;flex-wrap:wrap;gap:6px;align-items:center}",
  ".bk-dtags .bk-lbl{width:100%}",
  ".bk-tag{font-size:12px;font-weight:800;border-radius:999px;padding:3px 10px;background:#e9e1f6;color:" + BLUE_D + ";border:1.5px solid rgba(91,63,143,0.25)}",
  ".bk-tag.coral{background:#e1e7f7;color:" + PINK_D + ";border-color:#c3cdec}",
  ".bk-open{display:block;text-align:center;padding:12px 14px;border-radius:14px;background:" + PINK + ";color:#ffffff;font-size:15px;font-weight:900;text-decoration:none;box-shadow:0 3px 8px rgba(26,48,104,0.35)}",
  ".bk-stats{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}",
  ".bk-stat{border:2px solid #ddd3ef;border-radius:18px;background:#ffffff;box-shadow:0 4px 10px rgba(91,63,143,0.10);text-align:center;padding:9px 4px}",
  ".bk-stat b{display:block;font-family:" + DISPLAY + ";font-weight:900;font-size:22px;color:" + BLUE_D + "}",
  ".bk-stat small{font-size:11px;font-weight:700;color:#3a4566}",
  ".bk-range{text-align:center;font-size:13px;font-weight:800;color:#3a4566;line-height:1.5}",
  ".bk-sect{display:flex;align-items:center;gap:10px;margin:4px 0 0}",
  ".bk-sect span{font-family:" + DISPLAY + ";font-weight:900;font-size:17px;background:#ffffff;color:" + BLUE_D + ";border:2px solid " + BLUE + ";box-shadow:0 3px 8px rgba(91,63,143,0.16);padding:4px 16px;border-radius:999px}",
  ".bk-sect i{flex:1;height:0;border-top:3px dotted " + PINK + "}",
  ".bk-toptags{display:flex;flex-wrap:wrap;gap:6px}",
  ".bk-toc{display:grid;grid-template-columns:1fr;gap:7px}",
  ".bk-toc a,.bk-toc>span{display:flex;justify-content:space-between;gap:8px;align-items:center;padding:8px 12px;border:2px solid #ddd3ef;border-radius:14px;background:#ffffff;color:" + INK + ";text-decoration:none;font-weight:800;font-size:13.5px;box-shadow:0 3px 8px rgba(91,63,143,0.08)}",
  ".bk-toc small{font-weight:600;color:#5b6585;font-size:11.5px;text-align:right}",
  ".bk-tocn{font-family:" + DISPLAY + ";font-weight:900;color:#ffffff;border-radius:6px 10px 10px 6px;padding:3px 10px;white-space:nowrap;box-shadow:inset 3px 0 0 rgba(0,0,0,0.15)}",
  ".bk-help{border:2px solid #ddd3ef;border-radius:18px;background:#ffffff;padding:10px 12px;font-size:13px;line-height:1.5}",
  ".bk-credit{border:2px solid #ddd3ef;border-radius:18px;background:#ffffff;padding:10px 12px;font-size:13px;font-weight:800;text-align:center}",
  ".bk-credit a{color:" + BLUE_D + "}",
  ".bk-alink{color:" + PINK_D + ";font-weight:800}",
  ".bk-note{font-weight:500;font-size:11.5px;color:#5b6585;margin-top:3px}",
  ".bk-pop{display:flex;flex-direction:column;gap:8px;margin-top:4px}",
  ".bk-popsub{font-size:12.5px;font-weight:700;color:#5b6585;text-align:center}",
  ".bk-poplist,.bk-poplist li{list-style:none !important;list-style-type:none !important;padding-left:0;margin:0;padding:0;display:flex;flex-direction:column;gap:7px}",
  ".bk-popitem{border:2px solid #ddd3ef;border-radius:16px;background:#ffffff;box-shadow:0 3px 8px rgba(91,63,143,0.08);overflow:hidden}",
  ".bk-popitem.on{border-color:" + PINK + "}",
  ".bk-poprow{display:grid;grid-template-columns:40px 1fr 62px;gap:8px;align-items:center;padding:8px}",
  ".bk-rank{display:flex;align-items:center;justify-content:center;width:38px;height:38px;border-radius:10px 14px 14px 10px;font-family:" + DISPLAY + ";font-weight:900;font-size:16px;color:#ffffff;box-shadow:inset 3px 0 0 rgba(0,0,0,0.15)}",
  ".bk-rank.top1{background:linear-gradient(135deg,#f6c445,#d99a12);color:#3d2a00}",
  ".bk-rank.top2{background:linear-gradient(135deg,#dfe4ee,#a9b2c4);color:#2b3245}",
  ".bk-rank.top3{background:linear-gradient(135deg,#e6a877,#b9743f);color:#3a1d08}",
  ".bk-popmain{display:flex;flex-direction:column;gap:2px;border:none;background:transparent;padding:0;text-align:left;cursor:pointer;font-family:inherit;color:" + INK + ";min-width:0}",
  ".bk-popti{font-size:14px;font-weight:900;line-height:1.25;color:" + BLUE_D + ";overflow-wrap:anywhere}",
  ".bk-popa{font-size:12px;font-weight:700;color:#5b6585;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
  ".bk-popmeta{display:flex;flex-wrap:wrap;gap:4px 8px;font-size:11.5px;font-weight:800;color:#3a4566;align-items:center}",
  ".bk-popk{color:" + PINK_D + "}",
  ".bk-popst{border-radius:999px;padding:0 7px;background:#e9e1f6;color:" + BLUE_D + "}",
  ".bk-popst.wip{background:#e1e7f7;color:" + PINK_D + "}",
  ".bk-poplink{display:block;text-align:center;text-decoration:none;font-size:11px;font-weight:900;line-height:1.2;color:#ffffff;background:" + PINK + ";border-radius:12px;padding:7px 4px;box-shadow:0 2px 6px rgba(26,48,104,0.3)}",
  ".bk-popitem .bk-detail{margin:0 6px 8px;width:auto}",
  "@media (min-width: 600px){.bk-shelf{grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:22px 14px}.bk-detail{max-width:760px;justify-self:center}.bk-dtop{grid-template-columns:160px 1fr}.bk-stats{grid-template-columns:repeat(4,1fr)}}",
  "@media (min-width: 760px){.bk-toc{grid-template-columns:1fr 1fr}.bk-root{padding:16px}.bk-title{font-size:36px}}",
  "@media (max-width: 360px){.bk-shelf{grid-template-columns:repeat(2,1fr)}.bk-dtop{grid-template-columns:100px 1fr}}",
  ".bk-poplist li::marker{content:\"\"}",
].join("");

export default function App() {
  return (
    <Page title={TITLE} summary={SUMMARY} width="wide">
      <style>{CSS}</style>
      <div className="bk-root">
        <header className="bk-banner">
          <span className="bk-kicker">{KICKER}</span>
          <div className="bk-title">{HEAD}</div>
          <div className="bk-sub">{SUB}</div>
        </header>
        {INFO || NAV.length <= 1 ? null : <ShelfNav />}
        {INFO ? <Home /> : <Catalog />}
        <Popular />
        {NAV.length > 1 ? <ShelfNav /> : null}
        <footer className="bk-credit">
          <div>Sumber: <a href={SITE} target="_blank" rel="noopener noreferrer">{SITE_LABEL}</a> ↗</div>
          <div className="bk-note">Katalog ini hanya memuat data singkat tiap fanfic (judul, penulis, rating, genre, karakter, ringkasan, jumlah chapter dan statistik). Isi ceritanya tidak disalin; untuk membaca, buka karya tersebut di FanFiction.net.</div>
        </footer>
      </div>
    </Page>
  );
}
