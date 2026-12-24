import { Page, useState, useEffect, useMemo, useRef, type ChangeEvent } from "grok/canvas";

type Src = {
  id: string; rank: number; N: number; words: number; ch: number; cht: string; done: boolean;
  rating: string; date: string; dk: number; summary: string; author: string;
  kudos?: number; hits?: number; bm?: number; cm?: number; warns?: string;
  favs?: number; follows?: number; reviews?: number; genre?: string; pub?: string; rels?: string[];
};
type Item = { ti: string; au: string; score: number; a: Src | null; f: Src | null; syn: string };

const TITLE = "Rak Fanfic Yang × Blake (Yuri)";
const PAIR = "Yang × Blake";
const SUB = "39 fanfic yuri/GL Yang × Blake · AO3 + FanFiction.net · bahasa Inggris · ringkasan dalam bahasa Indonesia";
const ITEMS: Item[] = [{"ti": "Shelter", "au": "pugoata", "score": 96.7, "a": {"id": "17868830", "rank": 3, "N": 60, "words": 73354, "ch": 15, "cht": "15/15", "done": true, "rating": "Mature", "date": "20 Mar 2019", "dk": 20190320, "summary": "AU: Escaping an abusive boyfriend, Blake finds herself hiding out in a hayloft during a storm. The next morning, the farmer finds her. Working on the farm may be the solution for Blake's current homelessness and for the farmer's loneliness. TW: A few descriptions of domestic abuse.\nThis may take place on a farm, but it is not BeeHaw. There will especially be no Yorse of any sort.", "author": "pugoata", "kudos": 3947, "hits": 86932, "bm": 652, "cm": 760, "warns": "Penulis memilih tidak memakai peringatan", "rels": ["Blake Belladonna/Yang Xiao Long"]}, "f": null, "syn": "AU: Melarikan diri dari pacarnya yang suka menganiaya, Blake mendapati dirinya bersembunyi di loteng jerami saat terjadi badai. Keesokan paginya, petani menemukannya. Bekerja di pertanian mungkin menjadi solusi bagi Blake yang saat ini menjadi tuna wisma dan kesepian yang dialami petani. TW: Beberapa deskripsi tentang kekerasan dalam rumah tangga.\nIni mungkin terjadi di sebuah peternakan, tapi ini bukan BeeHaw. Terutama tidak akan ada Yorse dalam bentuk apa pun."}, {"ti": "Surrender", "au": "SimplyKorra", "score": 91.7, "a": {"id": "10446291", "rank": 6, "N": 60, "words": 56666, "ch": 13, "cht": "13/13", "done": true, "rating": "Mature", "date": "20 Jun 2017", "dk": 20170620, "summary": "Newly graduated and given their first assignment, team RWBY are sent to a beach resort near Menagerie to find and kill a Grimm that has been terrorizing the island. It's an ideal first mission, except Yang is in love with Blake - who she last saw kissing Sun. Made worse since new couple Weiss and Ruby want to share a room, leaving Yang in a very difficult spot.", "author": "SimplyKorra", "kudos": 3409, "hits": 67700, "bm": 427, "cm": 539, "warns": "Tidak ada peringatan", "rels": ["Blake Belladonna/Yang Xiao Long", "Ruby Rose/Weiss Schnee"]}, "f": null, "syn": "Baru lulus dan diberi tugas pertama, tim RWBY dikirim ke resor pantai dekat Menagerie untuk mencari dan membunuh Grimm yang telah meneror pulau tersebut. Ini adalah misi pertama yang ideal, kecuali Yang jatuh cinta dengan Blake - yang terakhir dia lihat mencium Sun. Lebih buruk lagi karena pasangan baru Weiss dan Ruby ingin berbagi kamar, meninggalkan Yang di tempat yang sangat sulit."}, {"ti": "Underneath The Surface", "au": "RandomHeroX", "score": 90.0, "a": null, "f": {"id": "10056179", "rank": 6, "N": 50, "words": 645580, "ch": 76, "cht": "76", "done": true, "rating": "M", "date": "7 Apr 2018", "dk": 20180407, "pub": "27 Jan 2014", "summary": "Time passed since the fight with Torchwick and the White Fang. With less time fighting, the team members of RWBY are able to concentrate on each other, causing a few members to think twice about what their partners actually mean to themselves. Will they follow through with the feelings they harbor or let opportunity slip between their fingers? Bumblebee and White Rose represented.", "author": "RandomHeroX", "favs": 1778, "follows": 1886, "reviews": 637, "genre": "Romance/Adventure", "rels": ["[Blake B., Yang X.L.]", "[Ruby R., Weiss S.]"]}, "syn": "Waktu berlalu sejak pertarungan dengan Torchwick dan White Fang. Dengan lebih sedikit waktu bertarung, anggota tim RWBY dapat berkonsentrasi satu sama lain, menyebabkan beberapa anggota berpikir dua kali tentang apa sebenarnya arti pasangan mereka bagi diri mereka sendiri. Akankah mereka menindaklanjuti perasaan yang mereka simpan atau membiarkan peluang berlalu begitu saja? Bumblebee dan Mawar Putih diwakili."}, {"ti": "let you see my wilder side (if i can see your bones)", "au": "explosivesky", "score": 88.3, "a": {"id": "18727567", "rank": 8, "N": 60, "words": 107564, "ch": 5, "cht": "5/5", "done": true, "rating": "Explicit", "date": "15 Jul 2019", "dk": 20190715, "summary": "Yang's untouchable; Blake's anything but. The first time they meet can't be the first at all, not with Yang lighting up every billboard on the Sunset Strip and Blake's voice crooning through the radio regardless of the station, not when every motion of Yang's is achingly familiar and every turn of Blake's mouth leads like a staircase. It's Hollywood, and Yang's spent years learning how to get exactly what wants her - Blake's spent years running from it.\nIf I could, Blake says, I'd kiss you right now.\nIf I could, Yang says, I'd let you.", "author": "explosivesky", "kudos": 3139, "hits": 82986, "bm": 733, "cm": 894, "warns": "Tidak ada peringatan", "rels": ["Blake Belladonna/Yang Xiao Long"]}, "f": null, "syn": "Yang tak tersentuh; Blake sama sekali tidak. Pertama kali mereka bertemu bukanlah yang pertama sama sekali, tidak dengan Yang yang menerangi setiap papan reklame di Sunset Strip dan suara Blake yang bersenandung di radio terlepas dari stasiunnya, tidak ketika setiap gerakan Yang sangat familiar dan setiap putaran mulut Blake mengarah seperti tangga. Ini Hollywood, dan Yang menghabiskan waktu bertahun-tahun mempelajari cara mendapatkan apa yang diinginkannya - Blake menghabiskan waktu bertahun-tahun untuk lari darinya.\nJika aku bisa, kata Blake, aku akan menciummu sekarang.\nJika saya bisa, kata Yang, saya akan mengizinkan Anda."}, {"ti": "A Dose Of RWBY", "au": "Raziel12", "score": 86.0, "a": null, "f": {"id": "10727737", "rank": 8, "N": 50, "words": 256651, "ch": 244, "cht": "244", "done": false, "rating": "M", "date": "31 Mei 2023", "dk": 20230531, "pub": "1 Okt 2014", "summary": "A collection of RWBY drabbles covering different themes and styles. Chapter 244: What do you get for the dragon who has everything? Blake the Wise has some very... peculiar requirements.", "author": "Raziel12", "favs": 1610, "follows": 1698, "reviews": 3530, "genre": "Romance/Humor", "rels": ["[Blake B., Yang X.L.]", "[Ruby R., Weiss S.]"]}, "syn": "Koleksi RWBY drabbles yang mencakup berbagai tema dan gaya. Bab 244: Apa yang kamu dapat dari naga yang memiliki segalanya? Blake the Wise memiliki beberapa... persyaratan yang aneh."}, {"ti": "you've got me seeing stars", "au": "explosivesky", "score": 83.3, "a": {"id": "13212498", "rank": 11, "N": 60, "words": 25732, "ch": 1, "cht": "1/1", "done": true, "rating": "Mature", "date": "31 Des 2017", "dk": 20171231, "summary": "In another life, Beacon never falls and Blake is a little less haunted.\nShe doesn't even know when it starts, to be honest; the attraction seems to always just be there, like a possession she's owned forever with a long-faded label, the maker's mark now washed out and forgotten. Let me take you out, Yang says with a smile. Another day and it's Blake, fingers knotted in Yang's hair, sighing against her mouth.\nSun never stood a chance, and the thought doesn't bother him at all.", "author": "explosivesky", "kudos": 2914, "hits": 42465, "bm": 677, "cm": 260, "warns": "Tidak ada peringatan", "rels": ["Blake Belladonna/Yang Xiao Long"]}, "f": null, "syn": "Di kehidupan lain, Beacon tidak pernah jatuh dan Blake tidak terlalu berhantu.\nSejujurnya, dia bahkan tidak tahu kapan itu dimulai; daya tariknya seakan-akan selalu ada begitu saja, bagaikan milik yang dimiliki selamanya dengan label yang sudah lama pudar, tanda pembuatnya kini luntur dan terlupakan. Biarkan aku mengajakmu keluar, kata Yang sambil tersenyum. Suatu hari dan itu Blake, jari-jari diikat di rambut Yang, mendesah di mulutnya.\nSun tidak pernah punya peluang, dan pemikiran itu tidak mengganggunya sama sekali."}, {"ti": "what i'm trying to say is i think i love you again", "au": "explosivesky", "score": 81.7, "a": {"id": "13398981", "rank": 12, "N": 60, "words": 29542, "ch": 1, "cht": "1/1", "done": true, "rating": "Mature", "date": "17 Jan 2018", "dk": 20180117, "summary": "It’s been a year but Yang knows her, knows what her body means in the way it moves, knows every tilt of her mouth, every blink, every beat of her heart, every chamber of it, the way it bruises and bleeds and bumps against her chest. I’ve lived there, Yang thinks of telling her, please let me leave. But Blake is silent and doesn’t move.\nThe truth is easy for Yang to see until it isn't. I love you, Blake says. It's the only reason I've ever done anything.\nThere you go, Yang says, lying again.", "author": "explosivesky", "kudos": 2809, "hits": 38107, "bm": 586, "cm": 331, "warns": "Tidak ada peringatan", "rels": ["Blake Belladonna/Yang Xiao Long", "Ruby Rose/Weiss Schnee"]}, "f": null, "syn": "Sudah setahun tapi Yang mengenalnya, mengetahui apa arti tubuhnya dalam cara bergeraknya, mengetahui setiap kemiringan mulutnya, setiap kedipan, setiap detak jantungnya, setiap biliknya, bagaimana memar dan berdarah serta benturan di dadanya. Saya pernah tinggal di sana, Yang berpikir untuk memberitahunya, tolong izinkan saya pergi. Namun Blake diam dan tidak bergerak.\nKebenarannya mudah dilihat oleh Yang sampai sebenarnya tidak. Aku mencintaimu, kata Blake. Itulah satu-satunya alasan saya melakukan apa pun.\nIni dia, kata Yang sambil berbohong lagi."}, {"ti": "Red Carpet Romance", "au": "mikotyzini", "score": 78.0, "a": null, "f": {"id": "10977028", "rank": 12, "N": 50, "words": 219867, "ch": 44, "cht": "44", "done": false, "rating": "T", "date": "12 Feb 2023", "dk": 20230212, "pub": "17 Jan 2015", "summary": "A movie star. An author. A chance meeting and an instant spark. This is the story of how two strangers fall in love - and all of the adventures that come with it. [Hollywood AU - all fluff!]", "author": "mikotyzini", "favs": 1319, "follows": 1587, "reviews": 1004, "genre": "Romance/Humor", "rels": ["[Blake B., Yang X.L.]"]}, "syn": "Seorang bintang film. Seorang penulis. Sebuah pertemuan kebetulan dan percikan instan. Ini adalah kisah tentang bagaimana dua orang asing jatuh cinta – dan semua petualangan yang menyertainya. [Hollywood AU - semuanya fluff!]"}, {"ti": "Soulbound", "au": "xT-Zealot", "score": 76.0, "a": null, "f": {"id": "10062463", "rank": 13, "N": 50, "words": 242228, "ch": 15, "cht": "15", "done": true, "rating": "T", "date": "31 Jan 2015", "dk": 20150131, "pub": "29 Jan 2014", "summary": "\"These teammates will be with you for the rest of your time here at Beacon, so it is in your best interest to be paired with someone with whom you can work well. That being said, the first person you make eye contact with after landing will be your partner for the next four years.\" [Pseudo-Novelization] -Completed-", "author": "xT-Zealot", "favs": 1199, "follows": 727, "reviews": 419, "genre": "Romance/Adventure", "rels": ["[Blake B., Yang X.L.]"]}, "syn": "“Rekan satu tim ini akan bersamamu selama sisa waktumu di sini di Beacon, jadi demi kepentingan terbaikmu untuk dipasangkan dengan seseorang yang bisa bekerja sama dengan baik. Meski begitu, orang pertama yang melakukan kontak mata setelah mendarat akan menjadi partnermu selama empat tahun ke depan.” [Novelisasi Semu] -Selesai-"}, {"ti": "A Different Shade of RWBY", "au": "ElectronicYarn", "score": 75.0, "a": {"id": "15206426", "rank": 16, "N": 60, "words": 142635, "ch": 32, "cht": "32/32", "done": true, "rating": "Mature", "date": "10 Apr 2019", "dk": 20190410, "summary": "What if Yang was raised by Raven? What if Blake never left the White Fang? What if Weiss never decided to become a huntress? What if Ruby didn’t get into Beacon early?\nWelcome to a world of new solutions, where everything is the same except what really matters.", "author": "ElectronicYarn", "kudos": 2744, "hits": 92905, "bm": 456, "cm": 1097, "warns": "Tidak ada peringatan", "rels": ["Blake Belladonna/Yang Xiao Long", "Ruby Rose/Weiss Schnee"]}, "f": null, "syn": "Bagaimana jika Yang dimunculkan oleh Raven? Bagaimana jika Blake tidak pernah meninggalkan White Fang? Bagaimana jika Weiss tidak pernah memutuskan menjadi pemburu? Bagaimana jika Ruby tidak masuk ke Beacon lebih awal?\nSelamat datang di dunia solusi baru, di mana segala sesuatunya sama kecuali hal yang benar-benar penting."}, {"ti": "Anchor", "au": "pugoata", "score": 73.3, "a": {"id": "18726889", "rank": 17, "N": 60, "words": 100992, "ch": 19, "cht": "19/19", "done": true, "rating": "Mature", "date": "20 Agu 2019", "dk": 20190820, "summary": "AU: Blake was damaged, too damaged. Her parents had brought her along on their vacation to Maine out of pity, and Blake could only look forward to a summer of trying to find and put together all of her broken pieces. It wasn't like there was much else to do on the island of Patch. Here, there were only sailboats, lobsters, and Xiao Long Shipyard.\n\"We don't just build,\" Yang explained, gesturing to the boat above them. \"We fix things, too.\"", "author": "pugoata", "kudos": 2716, "hits": 68673, "bm": 466, "cm": 1136, "warns": "Penulis memilih tidak memakai peringatan", "rels": ["Blake Belladonna/Yang Xiao Long"]}, "f": null, "syn": "AU: Blake rusak, terlalu rusak. Orang tuanya membawanya berlibur ke Maine karena kasihan, dan Blake hanya bisa menantikan musim panas untuk mencoba menemukan dan mengumpulkan semua pecahannya. Sepertinya tidak banyak hal lain yang bisa dilakukan di Pulau Patch. Di sini yang ada hanya perahu layar, lobster, dan Galangan Kapal Xiao Long.\n“Kami tidak hanya membangun,” jelas Yang sambil menunjuk ke perahu di atas mereka. \"Kami juga memperbaiki keadaan.\""}, {"ti": "Gold", "au": "momoxtoshiro", "score": 72.0, "a": null, "f": {"id": "10347106", "rank": 15, "N": 50, "words": 48907, "ch": 8, "cht": "8", "done": true, "rating": "T", "date": "2 Jul 2014", "dk": 20140702, "pub": "14 Mei 2014", "summary": "A cat, a coincidence, and a childhood friendship brought them together. But just because people come together, does not necessarily mean they will stay that way, for people are fickle, fragile, and foolishly selfless in terms of love.", "author": "momoxtoshiro", "favs": 1013, "follows": 526, "reviews": 526, "genre": "Romance/Hurt/Comfort", "rels": ["[Blake B., Yang X.L.]", "[Ruby R., Weiss S.]"]}, "syn": "Seekor kucing, suatu kebetulan, dan persahabatan masa kecil mempertemukan mereka. Namun hanya karena orang-orang berkumpul, bukan berarti mereka akan tetap seperti itu, karena orang-orang itu plin-plan, rapuh, dan bodohnya tidak mementingkan diri sendiri dalam hal cinta."}, {"ti": "Let Us Be Your Poison", "au": "GodSaveTheKings", "score": 70.0, "a": {"id": "13152609", "rank": 19, "N": 60, "words": 600221, "ch": 120, "cht": "120/120", "done": true, "rating": "Mature", "date": "14 Apr 2022", "dk": 20220414, "summary": "When Ruby was four, she saw her mother executed by the Kingdom of Atlas. In a world without Grimm, Huntsmen are mere soldiers, and Ruby is trained in secret to redeem her mom's destructive legacy. But to succeed, she'll have to survive her own teammates: an heiress born with a terrible curse, a revolutionary with a murderous past, and her own sister, who's slowly losing her mind.", "author": "GodSaveTheKings", "kudos": 2511, "hits": 140525, "bm": 387, "cm": 1494, "warns": "Kekerasan grafis", "rels": ["Blake Belladonna/Yang Xiao Long", "Ruby Rose/Weiss Schnee"]}, "f": {"id": "12774156", "rank": 31, "N": 50, "words": 639303, "ch": 120, "cht": "120", "done": true, "rating": "M", "date": "11 Mei 2023", "dk": 20230511, "pub": "26 Des 2017", "summary": "When Ruby was four, she saw her mother executed by the Kingdom of Atlas. In a world without Grimm, Huntsmen are mere soldiers, and Ruby is trained in secret to redeem her mom's haunted legacy. But to succeed, she'll have to survive her own teammates: an heiress born with a terrible curse, a revolutionary with a murderous past, and her own sister, who's slowly losing her mind. AU.", "author": "GodSaveTheKings", "favs": 702, "follows": 742, "reviews": 830, "genre": "Adventure/Drama", "rels": ["[Blake B., Yang X.L.]", "[Ruby R., Weiss S.]"]}, "syn": "Ketika Ruby berusia empat tahun, dia melihat ibunya dieksekusi oleh Kerajaan Atlas. Di dunia tanpa Grimm, Pemburu hanyalah tentara belaka, dan Ruby dilatih secara rahasia untuk menebus warisan ibunya yang merusak. Namun untuk berhasil, dia harus bertahan hidup dari rekan satu timnya: seorang pewaris yang terlahir dengan kutukan mengerikan, seorang revolusioner dengan masa lalu yang penuh pembunuhan, dan saudara perempuannya sendiri, yang perlahan-lahan kehilangan akal sehatnya."}, {"ti": "The Fire Within", "au": "mikotyzini", "score": 70.0, "a": null, "f": {"id": "10334240", "rank": 16, "N": 50, "words": 144890, "ch": 37, "cht": "37", "done": true, "rating": "T", "date": "20 Des 2014", "dk": 20141220, "pub": "9 Mei 2014", "summary": "Years have passed since Blake Belladonna left her teammates behind. It's not until she stumbles across an old flame does she begin to realize the path she took may not have been the correct one. As she tries to fix her mistakes, Team RWBY must try to save Vale from an unknown villain. Bumblebee focused, but some White Rose also included!", "author": "mikotyzini", "favs": 1005, "follows": 678, "reviews": 482, "genre": "Romance/Adventure", "rels": ["[Blake B., Yang X.L.]", "[Weiss S., Ruby R.]"]}, "syn": "Bertahun-tahun telah berlalu sejak Blake Belladonna meninggalkan rekan satu timnya. Baru setelah dia menemukan cinta lama, dia mulai menyadari bahwa jalan yang diambilnya mungkin bukan jalan yang benar. Saat dia mencoba memperbaiki kesalahannya, Tim RWBY harus berusaha menyelamatkan Vale dari penjahat tak dikenal. Bumblebee terfokus, tetapi beberapa Mawar Putih juga disertakan!"}, {"ti": "Fire and Gold", "au": "Beatonen", "score": 68.3, "a": {"id": "10791405", "rank": 20, "N": 60, "words": 103097, "ch": 14, "cht": "14/14", "done": true, "rating": "Teen And Up Audiences", "date": "11 Jul 2017", "dk": 20170711, "summary": "After traveling all the way to Menagerie, Yang finds Blake.\nThat's it. I just want some bumblebee.", "author": "Beatonen", "kudos": 2457, "hits": 75070, "bm": 360, "cm": 287, "warns": "Tidak ada peringatan", "rels": ["Blake Belladonna/Yang Xiao Long"]}, "f": null, "syn": "Setelah melakukan perjalanan jauh ke Menagerie, Yang menemukan Blake.\nItu saja. Aku hanya ingin lebah."}, {"ti": "Compass", "au": "pugoata", "score": 66.7, "a": {"id": "18253064", "rank": 21, "N": 60, "words": 74648, "ch": 10, "cht": "10/10", "done": true, "rating": "Mature", "date": "15 Mei 2019", "dk": 20190515, "summary": "AU: Yang's never been the kind of person to pick up hitchhikers, but most hitchhikers don't end up in the middle of the desert with no water. Blake might as well have been dropped there by aliens.\nYou can come as far as you want with me. Maybe we'll find our way home.", "author": "pugoata", "kudos": 2436, "hits": 53225, "bm": 441, "cm": 597, "warns": "Penulis memilih tidak memakai peringatan", "rels": ["Blake Belladonna/Yang Xiao Long"]}, "f": null, "syn": "AU: Yang bukanlah tipe orang yang suka menjemput penumpang, tapi sebagian besar penumpang tidak berakhir di tengah gurun tanpa air. Blake mungkin juga dijatuhkan di sana oleh alien.\nKamu bisa datang sejauh yang kamu mau bersamaku. Mungkin kita akan menemukan jalan pulang."}, {"ti": "I’m straight. Prove me wrong.", "au": "Frenchsoda", "score": 65.0, "a": {"id": "23771068", "rank": 22, "N": 60, "words": 29127, "ch": 4, "cht": "4/4", "done": true, "rating": "Explicit", "date": "17 Mei 2020", "dk": 20200517, "summary": "“Let me get this straight. You broke up with Sun on the night of your six-month anniversary, after he spent hundreds of dollars to impress you, just because you got some texts from a total stranger?” Weiss stares at her, an eyebrow lifted so high it’s lost behind her bangs, and then she cracks up in the loudest laugh Blake ever heard coming out of her. “Oh. My. God. And they say I’m the ice queen bitch!”", "author": "Frenchsoda", "kudos": 2399, "hits": 42539, "bm": 418, "cm": 325, "warns": "Tidak ada peringatan", "rels": ["Blake Belladonna/Yang Xiao Long"]}, "f": null, "syn": "\"Biar aku luruskan ini. Kamu putus dengan Sun pada malam hari jadimu yang ke enam bulan, setelah dia menghabiskan ratusan dolar untuk membuatmu terkesan, hanya karena kamu menerima pesan dari orang asing?\" Weiss menatapnya, alisnya terangkat begitu tinggi hingga hilang di balik poninya, dan kemudian dia tertawa terbahak-bahak dalam tawa paling keras yang pernah Blake dengar keluar dari dirinya. \"Ya ampun. Ya Tuhan. Dan mereka bilang aku ini ratu es jalang!\""}, {"ti": "Premium Well - Redux", "au": "Dinas Emrys", "score": 56.0, "a": null, "f": {"id": "9916943", "rank": 23, "N": 50, "words": 166481, "ch": 38, "cht": "38", "done": false, "rating": "M", "date": "26 Mar 2018", "dk": 20180326, "pub": "11 Des 2013", "summary": "Yang decides her teammates need to socialize outside of other hunter teams, ending in the girls realizing their feelings for each other. Unfortunately Weiss' family, and enemies both old and new, may have other plans for the four young women. WhiteRose and Bumbleby pairings. Classic Fluff and Angst with a lemony taste, now with extra Plot.", "author": "Dinas Emrys", "favs": 831, "follows": 1003, "reviews": 440, "genre": "Romance/Drama", "rels": ["[Yang X.L., Blake B.]", "[Weiss S., Ruby R.]"]}, "syn": "Yang memutuskan rekan satu timnya perlu bersosialisasi di luar tim pemburu lainnya, yang berakhir dengan para gadis menyadari perasaan mereka satu sama lain. Sayangnya keluarga Weiss, dan musuh baik lama maupun baru, mungkin punya rencana lain untuk keempat remaja putri tersebut. Pasangan WhiteRose dan Bumbleby. fluff dan Angst klasik dengan rasa lemon, kini dengan Plot ekstra."}, {"ti": "you're a mountain, full of glory", "au": "lescousinsdangereux", "score": 48.3, "a": {"id": "18170048", "rank": 32, "N": 60, "words": 111788, "ch": 10, "cht": "10/10", "done": true, "rating": "Explicit", "date": "22 Apr 2021", "dk": 20210422, "summary": "There are a few things Yang knows for sure: nothing beats a fresh snowfall; all skiers are total nerds; her sister has never done anything wrong in her entire life; and every single time Blake Belladonna smiles at her, she feels like she’s at the top of her favorite slope, heart in her throat, board hanging over the edge. (She also knows that, someday soon, she’s going to have to do something about that last one.)", "author": "lescousinsdangereux", "kudos": 2142, "hits": 50808, "bm": 527, "cm": 1005, "warns": "Tidak ada peringatan", "rels": ["Blake Belladonna/Yang Xiao Long"]}, "f": null, "syn": "Ada beberapa hal yang Yang ketahui dengan pasti: tidak ada yang mengalahkan hujan salju segar; semua pemain ski benar-benar kutu buku; saudara perempuannya tidak pernah melakukan kesalahan apa pun sepanjang hidupnya; dan setiap kali Blake Belladonna tersenyum padanya, dia merasa seperti berada di puncak lereng favoritnya, jantung berdebar-debar, papan tergantung di tepinya. (Dia juga tahu bahwa, suatu hari nanti, dia harus melakukan sesuatu terhadap hal terakhir itu.)"}, {"ti": "shake us together like a snow globe", "au": "explosivesky", "score": 43.3, "a": {"id": "17370578", "rank": 35, "N": 60, "words": 34287, "ch": 1, "cht": "1/1", "done": true, "rating": "Mature", "date": "10 Jan 2019", "dk": 20190110, "summary": "Blake looks at her and swears she can see the particles of the universe settling, can see them laid out and miraculous like a map of fates for gods, can see the stars all spinning at her from underneath a sky that could very well be a dark, murky ocean. The truth is that it's been six years of too much fear and not enough skin. This is the anatomy of breaking down.\nDate me, Yang says, which seems like a great idea at the time.", "author": "explosivesky", "kudos": 2092, "hits": 28628, "bm": 432, "cm": 257, "warns": "Tidak ada peringatan", "rels": ["Blake Belladonna/Yang Xiao Long"]}, "f": null, "syn": "Blake menatapnya dan bersumpah dia bisa melihat partikel-partikel alam semesta mengendap, bisa melihatnya tersusun dan ajaib seperti peta nasib para dewa, bisa melihat bintang-bintang berputar ke arahnya dari bawah langit yang bisa jadi merupakan lautan yang gelap dan keruh. Kenyataannya adalah enam tahun ini sudah terlalu banyak ketakutan dan tidak cukup kulit. Ini adalah anatomi kehancuran.\nBerkencanlah dengan saya, kata Yang, yang sepertinya merupakan ide bagus saat itu."}, {"ti": "Brighter", "au": "y8ay8a", "score": 42.0, "a": {"id": "12929652", "rank": 48, "N": 60, "words": 212188, "ch": 10, "cht": "10/10", "done": true, "rating": "Explicit", "date": "1 Mar 2023", "dk": 20230301, "summary": "It took that three day mission away from Beacon Academy, but if Yang looked back on the last months, their relationship was probably bound to change sooner or later. - Bumbleby smut /w heavy angst in later chapters. Is set to start in between V2 and V3, follows along V3. Story was originally posted on ff.net, re-uploading it here as I'm revising the chapters.", "author": "y8ay8a", "kudos": 1827, "hits": 97389, "bm": 359, "cm": 267, "warns": "Tidak ada peringatan", "rels": ["Blake Belladonna/Yang Xiao Long"]}, "f": {"id": "12152566", "rank": 30, "N": 50, "words": 220740, "ch": 10, "cht": "10", "done": true, "rating": "M", "date": "1 Mar 2023", "dk": 20230301, "pub": "17 Sep 2016", "summary": "It took that three day mission away from Beacon Academy, but if Yang looked back on the last months, their relationship was probably bound to change sooner or later. - Bumbleby smut. Starts in between V2 and V3, follows events of V3. May very well be continued with V5.", "author": "y8ay8a", "favs": 717, "follows": 723, "reviews": 249, "genre": "Romance/Drama", "rels": ["[Blake B., Yang X.L.]"]}, "syn": "Dibutuhkan misi tiga hari jauhnya dari Beacon Academy, tetapi jika Yang mengingat kembali beberapa bulan terakhir, hubungan mereka mungkin akan berubah cepat atau lambat. - Bumbleby smut /w angst berat di bab selanjutnya. Diatur untuk memulai di antara V2 dan V3, mengikuti V3. Cerita awalnya diposting di ff.net, diunggah ulang di sini karena saya merevisi bab-babnya."}, {"ti": "walk where the wild things grow", "au": "explosivesky", "score": 41.7, "a": {"id": "13943010", "rank": 36, "N": 60, "words": 45717, "ch": 2, "cht": "2/2", "done": true, "rating": "Mature", "date": "12 Mar 2018", "dk": 20180312, "summary": "She’s staring at Blake like she’s giving up, like she loves her, like she’s handing her that sky. Take this, she’s saying, this clap of thunder, this wildfire waiting to start. Take this like it’s my heart.\nBlake runs away, and only after realizes what she's been running to. I've seen enough destruction, Yang says. Sometimes it's nice just to watch the flowers bloom.", "author": "explosivesky", "kudos": 2058, "hits": 36286, "bm": 560, "cm": 319, "warns": "Tidak ada peringatan", "rels": ["Blake Belladonna/Yang Xiao Long"]}, "f": null, "syn": "Dia menatap Blake seperti dia menyerah, seperti dia mencintainya, seperti dia menyerahkan langit itu padanya. Ambillah ini, katanya, gemuruh guntur ini, kebakaran hutan yang menunggu untuk dimulai. Anggaplah ini seperti hatiku.\nBlake melarikan diri, dan baru menyadari apa yang dia lakukan. Saya sudah cukup melihat kehancuran, kata Yang. Terkadang menyenangkan hanya melihat bunga bermekaran."}, {"ti": "Banshee", "au": "pugoata", "score": 40.0, "a": {"id": "23571262", "rank": 37, "N": 60, "words": 98012, "ch": 15, "cht": "15/15", "done": true, "rating": "Mature", "date": "18 Sep 2020", "dk": 20200918, "summary": "AU: Blake Belladonna was bad luck. At least, this was Adam’s excuse when their crops began to fail. She was a curse, he liked to say. She began to dread each moment spent alone with him, and how quickly his eyes would flash with anger. Blake wasn’t a superstitious woman, but after a while, it was hard not to feel like she was cursed. Maybe he had a point.\nBut curses weren’t the only superstition in their village. One night, Blake heard a sweet song echoing through the valley. Blake had never heard of a banshee before, but she couldn’t believe that such a beautiful song could be an omen of death. There had to be more to it than that. So it was refreshing, to meet someone who agreed with her.\n“You know,” Yang remarked, tilting her head thoughtfully. “You almost make me want to sing.”", "author": "pugoata", "kudos": 2048, "hits": 51105, "bm": 382, "cm": 1231, "warns": "Tidak ada peringatan", "rels": ["Blake Belladonna/Yang Xiao Long"]}, "f": null, "syn": "AU: Blake Belladonna adalah nasib buruk. Setidaknya, inilah alasan Adam ketika panen mereka mulai gagal. Dia adalah seorang kutukan, katanya suka. Dia mulai takut setiap saat dihabiskan berduaan dengannya, dan betapa cepatnya matanya berkilat marah. Blake bukanlah wanita yang percaya takhayul, tetapi setelah beberapa saat, sulit untuk tidak merasa seperti dia dikutuk. Mungkin dia ada benarnya.\nNamun kutukan bukanlah satu-satunya takhayul di desa mereka. Suatu malam, Blake mendengar lagu merdu bergema di seluruh lembah. Blake belum pernah mendengar tentang banshee sebelumnya, tapi dia tidak percaya lagu seindah itu bisa menjadi pertanda kematian. Pasti ada yang lebih dari itu. Jadi sungguh menyegarkan, bertemu seseorang yang sependapat dengannya.\n“Kau tahu,” kata Yang sambil memiringkan kepalanya sambil berpikir. “Kamu hampir membuatku ingin bernyanyi.”"}, {"ti": "Coffee With Strangers", "au": "TigerLilly22", "score": 38.0, "a": null, "f": {"id": "9785958", "rank": 32, "N": 50, "words": 45627, "ch": 12, "cht": "12", "done": true, "rating": "T", "date": "20 Nov 2013", "dk": 20131120, "pub": "23 Okt 2013", "summary": "AU. Yang decides to sit down with an enticing stranger for coffee.", "author": "TigerLilly22", "favs": 687, "follows": 346, "reviews": 221, "genre": "Humor/Romance", "rels": ["[Blake B., Yang X.L.]"]}, "syn": "AU. Yang memutuskan untuk duduk bersama orang asing yang menggoda untuk minum kopi."}, {"ti": "but i know you feel right (so i'm coming)", "au": "explosivesky", "score": 35.0, "a": {"id": "17899700", "rank": 40, "N": 60, "words": 4310, "ch": 1, "cht": "1/1", "done": true, "rating": "Explicit", "date": "23 Feb 2019", "dk": 20190223, "summary": "They’re twenty when Blake breaks up with her; they’re twenty-one when Blake comes back. And, well, Yang’s method of dealing with that isn’t really conventional, even if it works.\nIf you keep fucking me like this, Blake says, I won’t run away again, because I won’t even be able to walk.", "author": "explosivesky", "kudos": 2005, "hits": 38462, "bm": 232, "cm": 142, "warns": "Tidak ada peringatan", "rels": ["Blake Belladonna/Yang Xiao Long"]}, "f": null, "syn": "Mereka berusia dua puluh tahun ketika Blake putus dengannya; mereka berumur dua puluh satu ketika Blake kembali. Dan, metode Yang untuk mengatasinya tidak terlalu konvensional, meskipun berhasil.\nJika kamu terus meniduriku seperti ini, Blake berkata, aku tidak akan lari lagi, karena aku bahkan tidak bisa berjalan."}, {"ti": "pretending i was made for you", "au": "explosivesky", "score": 31.7, "a": {"id": "17642516", "rank": 42, "N": 60, "words": 3431, "ch": 1, "cht": "1/1", "done": true, "rating": "Mature", "date": "3 Feb 2019", "dk": 20190203, "summary": "Yang's fourteen the first time she meets her soulmate, but not according to the color of her eyes. Her heart, though - her heart's a different story. Blake turns her back on fate, wants to believe there's a love that belongs to her. It's one more thing they don't talk about.\nI swear, Yang says, I swear it should've been you.", "author": "explosivesky", "kudos": 1971, "hits": 15300, "bm": 296, "cm": 131, "warns": "Tidak ada peringatan", "rels": ["Blake Belladonna/Yang Xiao Long"]}, "f": null, "syn": "Yang berumur empat belas saat pertama kali bertemu belahan jiwanya, tapi tidak sesuai dengan warna matanya. Namun hatinya – hatinya lain cerita. Blake meninggalkan takdirnya, ingin percaya bahwa ada cinta yang menjadi miliknya. Ada satu hal lagi yang tidak mereka bicarakan.\nAku bersumpah, Yang berkata, aku bersumpah seharusnya kamulah yang melakukannya."}, {"ti": "i've got a bullet with your mouth on it", "au": "explosivesky", "score": 30.0, "a": {"id": "16279670", "rank": 43, "N": 60, "words": 22396, "ch": 1, "cht": "1/1", "done": true, "rating": "Explicit", "date": "13 Okt 2018", "dk": 20181013, "summary": "She kisses Yang back just as furiously, teeth biting on her bottom lip hard enough to hurt, and when they part her swollen lip is the only thing Blake’s able to comprehend - how pretty Yang looks without her cocky smile, when her mouth is relegated to other things and can’t fucking speak. How pretty she looks when she’s so close Blake can barely see the details, cataloging the sun setting against a lavender sky and the tip of her tongue slipping out to wet her lips. Oh, but that’s later; they’ll deny this, first. It’s just better for business.\nWhat, Yang says, do I look like I'm made of money?\nYes, Blake thinks of saying. Yes, you kind of do. Like the world owes you just for living.", "author": "explosivesky", "kudos": 1942, "hits": 36585, "bm": 338, "cm": 164, "warns": "Tidak ada peringatan", "rels": ["Blake Belladonna/Yang Xiao Long"]}, "f": null, "syn": "Dia membalas ciuman Yang dengan sama marahnya, giginya menggigit bibir bawahnya cukup keras hingga terasa sakit, dan ketika mereka membelah bibir bengkaknya adalah satu-satunya hal yang bisa dipahami oleh Blake - betapa cantiknya Yang tanpa senyum sombongnya, ketika mulutnya terkulai ke hal lain dan tidak bisa berbicara. Betapa cantiknya dia saat berada begitu dekat. Blake hampir tidak bisa melihat detailnya, membuat katalog matahari terbenam di langit lavender dan ujung lidahnya keluar untuk membasahi bibirnya. Oh, tapi itu nanti; mereka akan menyangkal hal ini terlebih dahulu. Itu lebih baik untuk bisnis.\nApa, kata Yang, apakah saya terlihat kaya?\nYa, Blake berpikir untuk mengatakannya. Ya, memang begitu. Seolah-olah dunia berhutang padamu hanya untuk hidup."}, {"ti": "Something Borrowed", "au": "mikotyzini", "score": 28.0, "a": null, "f": {"id": "12361104", "rank": 37, "N": 50, "words": 27919, "ch": 9, "cht": "9", "done": true, "rating": "T", "date": "18 Feb 2017", "dk": 20170218, "pub": "12 Feb 2017", "summary": "Blake's new neighbor is beautiful, gregarious, and definitely NOT interested in someone as boring as herself - no matter how much her imagination loves to think otherwise. Yang's new neighbor is gorgeous, reserved, and shy enough that she worries about being too forward...so she finds another way for them to get to know each other.", "author": "mikotyzini", "favs": 643, "follows": 383, "reviews": 240, "genre": "Romance/Humor", "rels": ["[Blake B., Yang X.L.]", "[Ruby R., Weiss S.]"]}, "syn": "Tetangga baru Blake itu cantik, suka berteman, dan jelas TIDAK tertarik pada seseorang yang membosankan seperti dirinya - tidak peduli seberapa besar imajinasinya suka berpikir sebaliknya. Tetangga baru Yang cantik, pendiam, dan cukup pemalu sehingga dia khawatir akan bersikap terlalu terbuka...jadi dia menemukan cara lain agar mereka bisa saling mengenal."}, {"ti": "Welcome to Vale High", "au": "mikotyzini", "score": 20.0, "a": null, "f": {"id": "13141963", "rank": 41, "N": 50, "words": 120109, "ch": 19, "cht": "19", "done": true, "rating": "T", "date": "4 Mei 2019", "dk": 20190504, "pub": "9 Des 2018", "summary": "Yang knows that school can be hard for some, which is why she goes out of her way to be friends with anyone and everyone. Vale High's newest student, however, captures much more of her interest than usual - sending her on a quest to learn more. (Bumblebee High School AU)", "author": "mikotyzini", "favs": 606, "follows": 511, "reviews": 454, "genre": "Romance/Humor", "rels": ["[Yang X.L., Blake B.]", "[Ruby R., Weiss S.]"]}, "syn": "Yang tahu bahwa sekolah bisa jadi sulit bagi sebagian orang, itulah sebabnya dia berusaha keras untuk berteman dengan siapa saja dan semua orang. Namun, siswa terbaru SMA Vale menarik minatnya lebih dari biasanya - mengirimnya pada upaya untuk mempelajari lebih lanjut. (SMA Bumblebee AU)"}, {"ti": "it's a three way call (and he knows nothing)", "au": "kienava", "score": 16.7, "a": {"id": "33827374", "rank": 51, "N": 60, "words": 72272, "ch": 15, "cht": "15/15", "done": true, "rating": "Explicit", "date": "1 Okt 2022", "dk": 20221001, "summary": "Sun is pretty confident that Blake Belladona's into him, and he's out to prove it to Neptune. He doesn't know that Blake's been hooking up with with Yang Xiao Long for months, and Yang doesn't know that Blake's a little bit in love with her.\nWhen Sun won't stop calling Blake on a Saturday night, he almost finds out the truth the hard way.", "author": "kienava", "kudos": 1782, "hits": 49390, "bm": 282, "cm": 615, "warns": "Tidak ada peringatan", "rels": ["Blake Belladonna/Yang Xiao Long", "background schneekos - Relationship"]}, "f": null, "syn": "Sun cukup yakin bahwa Blake Belladona menyukainya, dan dia ingin membuktikannya kepada Neptunus. Dia tidak tahu bahwa Blake telah berhubungan dengan Yang Xiao Long selama berbulan-bulan, dan Yang tidak tahu bahwa Blake sedikit jatuh cinta padanya.\nKetika Sun tidak berhenti menelepon Blake pada Sabtu malam, dia hampir menemukan kebenarannya dengan susah payah."}, {"ti": "One Shot Wonders", "au": "mikotyzini", "score": 16.0, "a": null, "f": {"id": "12939598", "rank": 43, "N": 50, "words": 316611, "ch": 75, "cht": "75", "done": false, "rating": "M", "date": "11 Agu 2024", "dk": 20240811, "pub": "18 Mei 2018", "summary": "A collection of bite-sized Bumblebee and White Rose one shots written for others. Expect fluff, happiness, kisses, and whatever other romantic/funny/adventurous scenarios people can come up with. (Will be updated at least once a month for the foreseeable future.)", "author": "mikotyzini", "favs": 592, "follows": 564, "reviews": 628, "genre": "Romance/Humor", "rels": ["[Blake B., Yang X.L.]", "[Weiss S., Ruby R.]"]}, "syn": "Koleksi foto Bumblebee dan White Rose seukuran gigitan yang ditulis untuk orang lain. Harapkan fluff, kebahagiaan, ciuman, dan skenario romantis/lucu/petualangan apa pun yang bisa dibuat orang. (Akan diperbarui setidaknya sebulan sekali di masa mendatang.)"}, {"ti": "The Queens of Remnant", "au": "Mikotyzini", "score": 13.3, "a": {"id": "45323116", "rank": 53, "N": 60, "words": 312806, "ch": 48, "cht": "48/48", "done": true, "rating": "Mature", "date": "3 Feb 2024", "dk": 20240203, "summary": "Two prideful kingdoms locked in never-ending war.  A once-peaceful region torn apart by the bloodshed and left to decay.  An unstoppable disease destroying anyone falling into its clutches.\nWith this corner of Remnant on the brink of collapse, four young women are thrust into roles they never expected to play, forced to confront challenges they never expected to face.  But if they rely on their inner sparks, and on the relationships they build along the way, they might be able to accomplish the impossible.", "author": "Mikotyzini", "kudos": 1761, "hits": 72059, "bm": 254, "cm": 654, "warns": "Penulis memilih tidak memakai peringatan", "rels": ["Blake Belladonna/Yang Xiao Long", "Ruby Rose/Weiss Schnee"]}, "f": null, "syn": "Dua kerajaan sombong terlibat dalam perang yang tiada akhir.  Wilayah yang dulunya damai terkoyak oleh pertumpahan darah dan dibiarkan membusuk.  Penyakit yang tidak dapat dihentikan menghancurkan siapa pun yang terjerumus ke dalam cengkeramannya.\nSaat sudut Remnant berada di ambang kehancuran, empat remaja putri didorong ke dalam peran yang tidak pernah mereka duga, dipaksa untuk menghadapi tantangan yang tidak pernah mereka duga akan mereka hadapi.  Namun jika mereka mengandalkan semangat batin mereka, dan pada hubungan yang mereka bangun selama ini, mereka mungkin bisa mencapai hal yang mustahil."}, {"ti": "Bees and Roses", "au": "mikotyzini", "score": 12.0, "a": null, "f": {"id": "10851689", "rank": 45, "N": 50, "words": 136529, "ch": 30, "cht": "30", "done": false, "rating": "T", "date": "15 Nov 2018", "dk": 20181115, "pub": "27 Nov 2014", "summary": "Needing a little more Bumblebee or White Rose in your life? These little one shots might be just what you need! Primarily Bumblebee, but White Rose will have their own features as well.", "author": "mikotyzini", "favs": 577, "follows": 581, "reviews": 349, "genre": "Humor/Romance", "rels": ["[Blake B., Yang X.L.]", "[Weiss S., Ruby R.]"]}, "syn": "Membutuhkan lebih banyak Bumblebee atau Mawar Putih dalam hidup Anda? One-shot kecil ini mungkin yang Anda butuhkan! Terutama Bumblebee, tetapi White Rose juga memiliki fiturnya sendiri."}, {"ti": "Summer's Place", "au": "DazzleYourMindsEye", "score": 11.7, "a": {"id": "22444201", "rank": 54, "N": 60, "words": 53493, "ch": 24, "cht": "24/24", "done": true, "rating": "Teen And Up Audiences", "date": "9 Jan 2026", "dk": 20260109, "summary": "After a bad break up and an unplanned pregnancy, Blake Belladonna is in desperate need of a fresh start. Luckily, she may have just found one in the last place she expected.", "author": "DazzleYourMindsEye", "kudos": 1726, "hits": 53607, "bm": 226, "cm": 557, "warns": "Tidak ada peringatan", "rels": ["Blake Belladonna/Yang Xiao Long", "Ruby Rose/Weiss Schnee"]}, "f": null, "syn": "Setelah putus cinta dan kehamilan yang tidak direncanakan, Blake Belladonna sangat membutuhkan awal yang baru. Untungnya, dia mungkin baru saja menemukannya di tempat terakhir yang dia harapkan."}, {"ti": "the home inside your head", "au": "writeriguess", "score": 10.0, "a": {"id": "20304607", "rank": 55, "N": 60, "words": 117514, "ch": 13, "cht": "13/?", "done": false, "rating": "Explicit", "date": "9 Jul 2023", "dk": 20230709, "summary": "While renovating her house, Yang takes in a friend of Weiss’s who needs a place to regroup after ending things with an abusive ex.\nBlake learns how renovating a house can look a lot like recovery.\n-\nShe presses hope between her ribs like petals between pages and thinks of new beginnings, of growth.", "author": "writeriguess", "kudos": 1695, "hits": 46163, "bm": 332, "cm": 916, "warns": "Tidak ada peringatan", "rels": ["Blake Belladonna/Yang Xiao Long"]}, "f": null, "syn": "Saat merenovasi rumahnya, Yang menemui teman Weiss yang membutuhkan tempat untuk berkumpul kembali setelah mengakhiri hubungan dengan mantan yang kasar.\nBlake mempelajari bagaimana renovasi rumah bisa terlihat seperti pemulihan.\n-\nDia menekan harapan di antara tulang rusuknya seperti kelopak di antara halaman dan memikirkan awal yang baru, tentang pertumbuhan."}, {"ti": "Pages", "au": "mikotyzini", "score": 8.0, "a": null, "f": {"id": "11299529", "rank": 47, "N": 50, "words": 11295, "ch": 4, "cht": "4", "done": true, "rating": "T", "date": "12 Jun 2015", "dk": 20150612, "pub": "8 Jun 2015", "summary": "Yang Xiao Long is an expert at flirting with girls - tall ones, short ones, princesses or thieves...it made no difference to her. But when she stumbles into Pages, a tiny bookstore she's never even noticed before, she might as well have entered an alternate dimension.", "author": "mikotyzini", "favs": 550, "follows": 258, "reviews": 117, "genre": "Humor/Romance", "rels": ["[Blake B., Yang X.L.]"]}, "syn": "Yang Xiao Long ahli dalam menggoda gadis - yang tinggi, yang pendek, putri atau pencuri...tidak ada bedanya baginya. Namun ketika dia memasuki Pages, sebuah toko buku kecil yang belum pernah dia sadari sebelumnya, dia mungkin telah memasuki dimensi alternatif."}, {"ti": "check you off across every dotted line", "au": "explosivesky", "score": 6.7, "a": {"id": "17802554", "rank": 57, "N": 60, "words": 4861, "ch": 1, "cht": "1/1", "done": true, "rating": "Mature", "date": "15 Feb 2019", "dk": 20190215, "summary": "Your perfect match, the test results read, and Blake's name imprints in its bold, black type against the backs of her eyelids. Honestly, neither of them are even remotely surprised. It's been two years. An official excuse doesn't make it any easier, until it does.\nDo you know what this means? Blake asks.\nYeah, Yang says. I'm so in love with you that even a fucking machine can tell. Ugh.", "author": "explosivesky", "kudos": 1640, "hits": 15532, "bm": 211, "cm": 78, "warns": "Tidak ada peringatan", "rels": ["Blake Belladonna/Yang Xiao Long"]}, "f": null, "syn": "Pasangan sempurna Anda, hasil tes terbaca, dan nama Blake tercetak dalam huruf hitam tebal di bagian belakang kelopak matanya. Sejujurnya, tak satu pun dari mereka yang terkejut. Sudah dua tahun. Alasan resmi tidak akan membuat segalanya menjadi lebih mudah, sampai hal itu terjadi.\nTahukah Anda apa artinya ini? Blake bertanya.\nYa, kata Yang. Aku sangat mencintaimu sehingga mesin sialan pun bisa mengetahuinya. Ugh."}, {"ti": "you and every dark pretty thing", "au": "explosivesky", "score": 5.0, "a": {"id": "14909823", "rank": 58, "N": 60, "words": 30943, "ch": 1, "cht": "1/1", "done": true, "rating": "Mature", "date": "12 Jun 2018", "dk": 20180612, "summary": "It starts at a party on a Friday night, as things in college ordinarily do. She's drunk with a loose grip around a series of bad habits. One of them takes her to bed, and then does it again, and again, and again. They've all seen the movies. Yang should've interpreted them as warning signs.\nI don't want to talk about love, Blake says.\nWell, Yang answers, I don't want to feel it.", "author": "explosivesky", "kudos": 1617, "hits": 25105, "bm": 340, "cm": 220, "warns": "Tidak ada peringatan", "rels": ["Blake Belladonna/Yang Xiao Long"]}, "f": null, "syn": "Ini dimulai di sebuah pesta pada Jumat malam, seperti yang biasa dilakukan di kampus. Dia mabuk karena serangkaian kebiasaan buruk. Salah satu dari mereka membawanya ke tempat tidur, lalu melakukannya lagi, lagi, dan lagi. Mereka semua sudah menonton filmnya. Yang seharusnya menafsirkannya sebagai tanda peringatan.\nSaya tidak ingin berbicara tentang cinta, kata Blake.\nNah, Yang menjawab, saya tidak mau merasakannya."}, {"ti": "Fans and Girlfriends", "au": "dvdson", "score": 4.0, "a": null, "f": {"id": "12790994", "rank": 49, "N": 50, "words": 198514, "ch": 43, "cht": "43", "done": true, "rating": "T", "date": "7 Jan 2020", "dk": 20200107, "pub": "7 Jan 2018", "summary": "Falling in love is easy for everyone. Falling in love with a famous band member? Still easy. But befriending them and hoping they'd return her feelings? Nope. Not easy. Yang never takes it the easy way, though. So, if there's a line between being a fan and a girlfriend, then she's going to break it! (Band AU - Fangirl Yang/Ruby - Musician Blake/Weiss)", "author": "dvdson", "favs": 532, "follows": 533, "reviews": 516, "genre": "Romance/Humor", "rels": ["[Blake B., Yang X.L.]", "[Ruby R., Weiss S.]"]}, "syn": "Jatuh cinta itu mudah bagi semua orang. Jatuh cinta dengan anggota band terkenal? Masih mudah. Tapi berteman dengan mereka dan berharap mereka membalas perasaannya? Tidak. Tidak mudah. Yang tidak pernah melakukannya dengan cara yang mudah. Jadi, jika ada batasan antara menjadi penggemar dan pacar, maka dia akan melanggarnya! (Band AU - Fangirl Yang/Ruby - Musisi Blake/Weiss)"}];
const NOTE_SRC = "Daftar AO3 yang dipakai: halaman 1, 2, 3 (urut kudos); daftar FanFiction.net: 2 halaman teratas (urut favorit).";
const TOP_N = 25;
const ACCENT = "#c9920a";
const ACCENT_D = "#6e4f05";
const ACCENT_L = "#fbefc9";
const ACCENT2 = "#7b5cc7";

const FONT = "'Hiragino Sans', 'Noto Sans JP', 'Noto Sans', system-ui, -apple-system, 'Segoe UI', sans-serif";
const DISPLAY = "'Arial Black', 'Hiragino Sans', 'Noto Sans JP', system-ui, sans-serif";
const INK = "#221a2e";
const PAPER = "#fdfcff";
const BATCH = 24;

const RATE_AO3: { [k: string]: number } = { "General Audiences": 0, "Teen And Up Audiences": 1, "Mature": 2, "Explicit": 3, "Not Rated": 4 };
const RATE_FFN: { [k: string]: number } = { "K": 0, "K+": 0, "T": 1, "M": 2 };
const RATE_LBL = ["Umum", "Remaja", "Dewasa", "Dewasa (eksplisit)", "Tanpa rating"];
const RATE_FILTER = ["Semua rating", "Umum (G / K / K+)", "Remaja (T)", "Dewasa (M / E)"];
const LEN_FILTER = ["Semua panjang", "Pendek (< 5.000 kata)", "Sedang (5.000–20.000)", "Panjang (20.000–50.000)", "Sangat panjang (> 50.000)"];
const SRC_FILTER = ["Semua sumber", "Ada di AO3", "Ada di FanFiction.net", "Ada di kedua situs"];
const SORTS = ["Skor popularitas", "Kudos AO3 terbanyak", "Favorit FFN terbanyak", "Chapter terbanyak", "Kata terbanyak", "Terbaru"];

function fmtNum(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
function scoreTxt(s: number): string {
  return s.toFixed(1).replace(".", ",");
}

type Book = Item & {
  n: number; done: boolean; ch: number; words: number; rate: number; dk: number;
  kudos: number; favs: number; srcKey: number; hay: string; synEn: string;
};

function mk(it: Item, i: number): Book {
  const a = it.a, f = it.f;
  const done = !!((a && a.done) || (f && f.done));
  const ch = Math.max(a ? a.ch : 0, f ? f.ch : 0) || 1;
  const words = Math.max(a ? a.words : 0, f ? f.words : 0);
  let rate = 4;
  if (a) rate = RATE_AO3[a.rating] ?? 4;
  if (f) { const r = RATE_FFN[f.rating] ?? 4; rate = rate === 4 ? r : Math.max(rate, r); }
  const dk = Math.max(a ? a.dk : 0, f ? f.dk : 0);
  const synEn = (a && a.summary) || (f && f.summary) || "";
  const rels = ((a && a.rels) || []).concat((f && f.rels) || []).join(" ");
  return {
    ...it, n: i + 1, done, ch, words, rate, dk,
    kudos: a ? (a.kudos || 0) : 0, favs: f ? (f.favs || 0) : 0,
    srcKey: a && f ? 2 : a ? 0 : 1, synEn,
    hay: (it.ti + " " + it.au + " " + (a ? a.author : "") + " " + (f ? f.author : "") + " " + rels + " " + ((f && f.genre) || "") + " " + it.syn + " " + synEn).toLowerCase(),
  };
}
const BOOKS: Book[] = ITEMS.map(mk);

function srcLabel(b: Book): string {
  return b.srcKey === 2 ? "AO3 + FFN" : b.srcKey === 0 ? "AO3" : "FanFiction.net";
}
function lenBucket(w: number): number {
  if (w < 5000) return 0;
  if (w <= 20000) return 1;
  if (w <= 50000) return 2;
  return 3;
}
function rateGroup(r: number): number {
  if (r === 0) return 1;
  if (r === 1) return 2;
  if (r === 2 || r === 3) return 3;
  return 0;
}

function Badges({ b }: { b: Book }) {
  return (
    <div className="fc-badges">
      {b.a ? <span className="fc-badge ao3">AO3 · ♥ {fmtNum(b.a.kudos || 0)} kudos</span> : null}
      {b.f ? <span className="fc-badge ffn">FFN · ★ {fmtNum(b.f.favs || 0)} favorit</span> : null}
    </div>
  );
}

function Card({ b, onOpen, active, rank }: { b: Book; onOpen: (b: Book) => void; active?: boolean; rank?: number }) {
  return (
    <button type="button" className={"fc-card" + (active ? " on" : "")} onClick={() => onOpen(b)} aria-expanded={!!active} aria-label={(active ? "Tutup detail " : "Lihat detail ") + b.ti}>
      <div className="fc-top">
        <span className="fc-pair">{PAIR}</span>
        {rank ? <span className="fc-rankno">#{rank}</span> : <span className="fc-src">{srcLabel(b)}</span>}
      </div>
      <div className="fc-ti">{b.ti}</div>
      <div className="fc-au">oleh {b.au}</div>
      <div className="fc-meta">
        <span className={"fc-st" + (b.done ? "" : " wip")}>{b.done ? "Selesai" : "Berlanjut"}</span>
        <span>{fmtNum(b.ch)} chapter</span>
        <span>{fmtNum(b.words)} kata</span>
      </div>
      <Badges b={b} />
      <div className="fc-score">Skor {scoreTxt(b.score)}</div>
    </button>
  );
}

function Detail({ b, onClose, dref }: { b: Book; onClose: () => void; dref: (el: HTMLDivElement | null) => void }) {
  useEffect(() => {
    const f = (e: globalThis.KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", f);
    return () => window.removeEventListener("keydown", f);
  }, [onClose]);
  const a = b.a, f = b.f;
  const authors = a && f && a.author !== f.author ? a.author + " (AO3) · " + f.author + " (FFN)" : b.au;
  return (
    <div ref={dref} className="fc-detail" role="region" aria-label={"Detail fanfic " + b.ti}>
      <div className="fc-dhead">
        <span className="fc-dlbl">Detail fanfic · {PAIR}</span>
        <button type="button" className="fc-close" onClick={onClose} aria-label="Tutup detail">✕ Tutup</button>
      </div>
      <div className="fc-dti">{b.ti}</div>
      <div className="fc-dmeta"><b>Penulis:</b> {authors}</div>
      <div className="fc-dmeta"><b>Sumber:</b> {srcLabel(b)} · <b>Status:</b> {b.done ? "Selesai" : "Berlanjut (belum tamat)"}</div>
      <div className="fc-dmeta"><b>Skor popularitas:</b> {scoreTxt(b.score)}{a ? " · AO3 peringkat #" + a.rank + " dari " + a.N : ""}{f ? " · FFN peringkat #" + f.rank + " dari " + f.N : ""}</div>
      {a ? (
        <div className="fc-dblock ao3">
          <div className="fc-dblockh">Archive of Our Own (AO3)</div>
          <div className="fc-dmeta"><b>Rating:</b> {a.rating || "–"} · <b>Chapter:</b> {a.cht} · <b>Kata:</b> {fmtNum(a.words)}</div>
          <div className="fc-dmeta"><b>Kudos:</b> ♥ {fmtNum(a.kudos || 0)} · <b>Hits:</b> {fmtNum(a.hits || 0)} · <b>Bookmark:</b> {fmtNum(a.bm || 0)} · <b>Komentar:</b> {fmtNum(a.cm || 0)}</div>
          {a.rels && a.rels.length ? <div className="fc-dmeta"><b>Pairing:</b> {a.rels.join(" · ")}</div> : null}
          <div className="fc-dmeta"><b>Diperbarui:</b> {a.date}{a.warns ? " · " : ""}{a.warns ? <span><b>Peringatan:</b> {a.warns}</span> : null}</div>
        </div>
      ) : null}
      {f ? (
        <div className="fc-dblock ffn">
          <div className="fc-dblockh">FanFiction.net</div>
          <div className="fc-dmeta"><b>Rating:</b> {f.rating || "–"} · <b>Chapter:</b> {f.cht} · <b>Kata:</b> {fmtNum(f.words)}</div>
          <div className="fc-dmeta"><b>Favorit:</b> ★ {fmtNum(f.favs || 0)} · <b>Follow:</b> {fmtNum(f.follows || 0)} · <b>Review:</b> {fmtNum(f.reviews || 0)}</div>
          {f.rels && f.rels.length ? <div className="fc-dmeta"><b>Pairing:</b> {f.rels.join(" · ")}</div> : null}
          {f.genre ? <div className="fc-dmeta"><b>Genre:</b> {f.genre.split("/").join(" / ")}</div> : null}
          <div className="fc-dmeta"><b>Diperbarui:</b> {f.date}{f.pub ? " · " : ""}{f.pub ? <span><b>Dipublikasikan:</b> {f.pub}</span> : null}</div>
        </div>
      ) : null}
      {b.syn || b.synEn ? (
        <div className="fc-syn">
          <div className="fc-lbl">Ringkasan</div>
          {(b.syn || b.synEn).split("\n").map((p, i) => p.trim() ? <p key={i} className="fc-synp">{p}</p> : null)}
          {b.syn && b.synEn && b.syn !== b.synEn ? (
            <details className="fc-orig">
              <summary>Teks asli</summary>
              {b.synEn.split("\n").map((p, i) => p.trim() ? <p key={i} className="fc-synp en">{p}</p> : null)}
            </details>
          ) : null}
        </div>
      ) : null}
      <div className="fc-links">
        {a ? <a className="fc-open ao3" href={"https://archiveofourown.org/works/" + a.id} target="_blank" rel="noopener noreferrer">Buka di AO3 ↗</a> : null}
        {f ? <a className="fc-open ffn" href={"https://www.fanfiction.net/s/" + f.id + "/1/"} target="_blank" rel="noopener noreferrer">Buka di FanFiction.net ↗</a> : null}
      </div>
    </div>
  );
}

function Catalog() {
  const [q, setQ] = useState("");
  const [src, setSrc] = useState(0);
  const [st, setSt] = useState(-1);
  const [rate, setRate] = useState(0);
  const [len, setLen] = useState(0);
  const [sort, setSort] = useState(0);
  const [shown, setShown] = useState(BATCH);
  const [selN, setSelN] = useState<number | null>(null);
  const detailRef = useRef<HTMLDivElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const [cols, setCols] = useState(3);

  const list = useMemo(() => {
    const words = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const out = BOOKS.filter((b) =>
      (src === 0 || (src === 1 ? !!b.a : src === 2 ? !!b.f : !!(b.a && b.f))) &&
      (st < 0 || (st === 1 ? b.done : !b.done)) &&
      (rate === 0 || rateGroup(b.rate) === rate) &&
      (len === 0 || lenBucket(b.words) === len - 1) &&
      words.every((w) => b.hay.includes(w)));
    if (sort === 1) out.sort((x, y) => y.kudos - x.kudos || y.score - x.score);
    else if (sort === 2) out.sort((x, y) => y.favs - x.favs || y.score - x.score);
    else if (sort === 3) out.sort((x, y) => y.ch - x.ch || y.score - x.score);
    else if (sort === 4) out.sort((x, y) => y.words - x.words || y.score - x.score);
    else if (sort === 5) out.sort((x, y) => y.dk - x.dk || y.score - x.score);
    else out.sort((x, y) => y.score - x.score || (y.kudos + y.favs) - (x.kudos + x.favs));
    return out;
  }, [q, src, st, rate, len, sort]);

  useEffect(() => { setShown(BATCH); setSelN(null); }, [q, src, st, rate, len, sort]);

  useEffect(() => {
    const measure = () => {
      const el = gridRef.current;
      if (!el) return;
      try {
        const t = getComputedStyle(el).gridTemplateColumns || "";
        const n = t.split(" ").filter((x) => x && x !== "none").length;
        if (n > 0) setCols(n);
      } catch { /* keep */ }
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [list.length > 0]);

  useEffect(() => {
    if (selN == null) return;
    const el = detailRef.current;
    if (!el) return;
    try { if (typeof el.scrollIntoView === "function") el.scrollIntoView({ block: "nearest" }); } catch { /* ignore */ }
  }, [selN]);

  const toggle = (b: Book) => setSelN((cur) => (cur === b.n ? null : b.n));
  const vis = list.slice(0, shown);
  const filtered = q.trim() !== "" || src !== 0 || st >= 0 || rate !== 0 || len !== 0;
  return (
    <>
      <div className="fc-tools">
        <input className="fc-search" type="search" value={q} placeholder="Cari judul, penulis, pairing, atau ringkasan…" aria-label="Cari fanfic"
          onChange={(e: ChangeEvent<HTMLInputElement>) => setQ(e.target.value)} />
        <div className="fc-filters">
          <select className="fc-select" value={String(src)} aria-label="Filter sumber" onChange={(e: ChangeEvent<HTMLSelectElement>) => setSrc(parseInt(e.target.value, 10))}>
            {SRC_FILTER.map((s, i) => <option key={i} value={String(i)}>{s}</option>)}
          </select>
          <select className="fc-select" value={String(st)} aria-label="Filter status" onChange={(e: ChangeEvent<HTMLSelectElement>) => setSt(parseInt(e.target.value, 10))}>
            <option value="-1">Semua status</option>
            <option value="1">Selesai</option>
            <option value="0">Berlanjut</option>
          </select>
          <select className="fc-select" value={String(rate)} aria-label="Filter rating" onChange={(e: ChangeEvent<HTMLSelectElement>) => setRate(parseInt(e.target.value, 10))}>
            {RATE_FILTER.map((s, i) => <option key={i} value={String(i)}>{s}</option>)}
          </select>
          <select className="fc-select" value={String(len)} aria-label="Filter panjang" onChange={(e: ChangeEvent<HTMLSelectElement>) => setLen(parseInt(e.target.value, 10))}>
            {LEN_FILTER.map((s, i) => <option key={i} value={String(i)}>{s}</option>)}
          </select>
          <select className="fc-select" value={String(sort)} aria-label="Urutkan" onChange={(e: ChangeEvent<HTMLSelectElement>) => setSort(parseInt(e.target.value, 10))}>
            {SORTS.map((s, i) => <option key={i} value={String(i)}>{"Urut: " + s}</option>)}
          </select>
          {filtered || sort !== 0 ? <button type="button" className="fc-reset" onClick={() => { setQ(""); setSrc(0); setSt(-1); setRate(0); setLen(0); setSort(0); }}>Atur ulang</button> : null}
        </div>
        <div className="fc-count">{filtered ? fmtNum(list.length) + " fanfic cocok dari " + fmtNum(BOOKS.length) : fmtNum(BOOKS.length) + " fanfic"} · {SORTS[sort].toLowerCase()} · menampilkan {fmtNum(Math.min(shown, list.length))}</div>
      </div>
      {vis.length ? (
        <div ref={gridRef} className="fc-grid">
          {vis.map((b, i) => {
            const endRow = (i + 1) % cols === 0 || i === vis.length - 1;
            const rowStart = i - (i % cols);
            const chosen = endRow ? vis.slice(rowStart, i + 1).find((x) => x.n === selN) : undefined;
            return [
              <Card key={"c" + b.n} b={b} onOpen={toggle} active={b.n === selN} />,
              chosen ? <Detail key={"d" + chosen.n} b={chosen} onClose={() => setSelN(null)} dref={(el: HTMLDivElement | null) => { detailRef.current = el; }} /> : null,
            ];
          })}
        </div>
      ) : <div className="fc-none">Tidak ada fanfic yang cocok. Coba kata lain atau atur ulang filter.</div>}
      {shown < list.length ? (
        <div className="fc-morewrap"><button type="button" className="fc-more" onClick={() => setShown((x) => x + BATCH)}>Muat lebih banyak ↓</button></div>
      ) : null}
      <div className="fc-sentinel">{shown < list.length ? "Menampilkan " + fmtNum(Math.min(shown, list.length)) + " dari " + fmtNum(list.length) + " fanfic" : list.length ? "Akhir rak · " + fmtNum(list.length) + " fanfic" : ""}</div>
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
  const items = BOOKS.slice().sort((x, y) => y.score - x.score || (y.kudos + y.favs) - (x.kudos + x.favs)).slice(0, Math.max(TOP_N, Math.min(20, BOOKS.length)));
  if (!items.length) return null;
  return (
    <section className="fc-pop" aria-label="Terpopuler">
      <div className="fc-sect"><span>🏆 Terpopuler</span><i /></div>
      <div className="fc-popsub">{items.length} fanfic {PAIR} dengan skor popularitas tertinggi · ketuk judul untuk melihat detail</div>
      <div className="fc-poplist">
        {items.map((b, i) => {
          const on = sel === i;
          return (
            <div key={b.n} className={"fc-popitem" + (on ? " on" : "")}>
              <div className="fc-poprow">
                <span className={"fc-rank" + (i < 3 ? " top" + (i + 1) : "")}>{i + 1}</span>
                <button type="button" className="fc-popmain" onClick={() => setSel(on ? null : i)} aria-expanded={on}>
                  <span className="fc-popti">{b.ti}</span>
                  <span className="fc-popa">{b.au} · {srcLabel(b)}</span>
                  <span className="fc-popmeta">
                    <span className="fc-popk">Skor {scoreTxt(b.score)}</span>
                    {b.a ? <span>♥ {fmtNum(b.a.kudos || 0)} kudos</span> : null}
                    {b.f ? <span>★ {fmtNum(b.f.favs || 0)} favorit</span> : null}
                    <span>{fmtNum(b.ch)} chapter</span>
                    <span className={"fc-popst" + (b.done ? "" : " wip")}>{b.done ? "Selesai" : "Berlanjut"}</span>
                  </span>
                </button>
              </div>
              {on ? <Detail b={b} onClose={() => setSel(null)} dref={(el: HTMLDivElement | null) => { ref.current = el; }} /> : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Stats() {
  const both = BOOKS.filter((b) => b.srcKey === 2).length;
  const ao3 = BOOKS.filter((b) => !!b.a).length;
  const ffn = BOOKS.filter((b) => !!b.f).length;
  const done = BOOKS.filter((b) => b.done).length;
  return (
    <>
      <div className="fc-stats">
        <div className="fc-stat"><b>{fmtNum(BOOKS.length)}</b><small>fanfic di rak</small></div>
        <div className="fc-stat"><b>{fmtNum(ao3)}</b><small>dari AO3</small></div>
        <div className="fc-stat"><b>{fmtNum(ffn)}</b><small>dari FanFiction.net</small></div>
        <div className="fc-stat"><b>{fmtNum(both)}</b><small>ada di kedua situs</small></div>
        <div className="fc-stat"><b>{fmtNum(done)}</b><small>selesai</small></div>
      </div>
      <div className="fc-help">
        <b>Cara pakai:</b> ketuk sebuah kartu untuk melihat detail, ringkasan dalam bahasa Indonesia (teks asli ada di bagian <i>Teks asli</i>), statistik, dan tombol menuju AO3 atau FanFiction.net. Gunakan pencarian, filter sumber, status, rating, panjang, dan pilihan urutan. Daftar <i>Terpopuler</i> ada di bawah rak.
      </div>
      <div className="fc-help">
        <b>Skor popularitas:</b> setiap sumber dinilai dari peringkatnya di daftar terpopuler sumber itu, yaitu (jumlah cerita − peringkat + 1) ÷ jumlah cerita × 100. Peringkat AO3 berdasarkan kudos, peringkat FanFiction.net berdasarkan favorit. Jika cerita ada di kedua situs, dipakai skor tertinggi. {NOTE_SRC}
      </div>
      <div className="fc-help">
        <b>Penyaringan:</b> hanya fanfic berbahasa Inggris dengan pairing {PAIR} sebagai pairing utama (tag relasi pertama di AO3 atau bracket pertama di FanFiction.net), dan semua pairing-nya sesama perempuan. Cerita yang memuat pairing dengan tokoh laki-laki dibuang.
      </div>
    </>
  );
}

const CSS = [
  ".fc-root{font-family:" + FONT + ";color:" + INK + ";background-color:" + PAPER + ";background-image:radial-gradient(" + ACCENT_L + " 1.4px, transparent 1.6px);background-size:18px 18px;padding:10px 8px 18px;border-radius:22px;display:flex;flex-direction:column;gap:12px}",
  ".fc-banner{position:relative;border-radius:26px;background:linear-gradient(135deg," + ACCENT_L + " 0%,#ffffff 55%,#ffffff 100%);border:2px solid " + ACCENT_L + ";box-shadow:0 8px 22px rgba(40,30,60,0.12);padding:18px 18px 16px;overflow:hidden}",
  ".fc-kicker{display:inline-block;font-size:11px;font-weight:900;letter-spacing:1.2px;color:#ffffff;background:" + ACCENT + ";border-radius:999px;padding:3px 10px}",
  ".fc-title{font-family:" + DISPLAY + ";font-size:28px;line-height:1.15;color:" + ACCENT_D + ";margin-top:8px}",
  ".fc-sub{font-size:13px;font-weight:700;color:#5b5570;margin-top:6px}",
  ".fc-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:8px}",
  ".fc-stat{background:#ffffff;border:1.5px solid " + ACCENT_L + ";border-radius:16px;padding:10px 8px;text-align:center;box-shadow:0 3px 10px rgba(40,30,60,0.06)}",
  ".fc-stat b{display:block;font-size:22px;color:" + ACCENT_D + "}",
  ".fc-stat small{font-size:11px;font-weight:700;color:#6b6580}",
  ".fc-help{background:#ffffff;border:1.5px dashed " + ACCENT_L + ";border-radius:14px;padding:9px 12px;font-size:12.5px;line-height:1.5;color:#4a4560}",
  ".fc-tools{background:#ffffff;border:1.5px solid " + ACCENT_L + ";border-radius:18px;padding:10px;display:flex;flex-direction:column;gap:8px;box-shadow:0 4px 12px rgba(40,30,60,0.06)}",
  ".fc-search{width:100%;box-sizing:border-box;border:1.5px solid " + ACCENT_L + ";border-radius:12px;padding:9px 12px;font-size:14px;font-family:inherit;background:#ffffff;color:" + INK + "}",
  ".fc-filters{display:flex;flex-wrap:wrap;gap:6px}",
  ".fc-select{border:1.5px solid " + ACCENT_L + ";border-radius:10px;padding:6px 8px;font-size:12.5px;font-family:inherit;background:#ffffff;color:" + INK + ";max-width:100%}",
  ".fc-reset{border:none;border-radius:10px;padding:6px 10px;font-size:12.5px;font-weight:800;background:" + ACCENT + ";color:#ffffff;cursor:pointer}",
  ".fc-count{font-size:12px;font-weight:700;color:#6b6580}",
  ".fc-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px}",
  ".fc-card{position:relative;display:flex;flex-direction:column;gap:5px;text-align:left;background:#ffffff;border:1.5px solid " + ACCENT_L + ";border-left:6px solid " + ACCENT + ";border-radius:16px;padding:11px 12px 10px 12px;cursor:pointer;font-family:inherit;color:" + INK + ";box-shadow:0 3px 10px rgba(40,30,60,0.07);transition:transform .12s ease, box-shadow .12s ease}",
  ".fc-card:hover{transform:translateY(-2px);box-shadow:0 8px 18px rgba(40,30,60,0.13)}",
  ".fc-card.on{box-shadow:0 0 0 3px " + ACCENT2 + ",0 6px 14px rgba(40,30,60,0.12)}",
  ".fc-top{display:flex;justify-content:space-between;align-items:center;gap:6px}",
  ".fc-pair{font-size:10.5px;font-weight:900;letter-spacing:.3px;color:" + ACCENT + ";background:" + ACCENT_L + ";border-radius:999px;padding:2px 8px}",
  ".fc-src,.fc-rankno{font-size:10.5px;font-weight:800;color:#7a7490}",
  ".fc-ti{font-family:" + DISPLAY + ";font-size:16px;line-height:1.25;color:" + ACCENT_D + ";overflow-wrap:anywhere}",
  ".fc-au{font-size:12px;font-weight:700;color:#5b6585;overflow-wrap:anywhere}",
  ".fc-meta{display:flex;flex-wrap:wrap;gap:6px;font-size:11.5px;font-weight:700;color:#5b5570}",
  ".fc-st{background:#e3f5ea;color:#1f7a45;border-radius:999px;padding:1px 7px;font-weight:800}",
  ".fc-st.wip{background:#fff3d6;color:#8a5a00}",
  ".fc-badges{display:flex;flex-wrap:wrap;gap:5px;margin-top:2px}",
  ".fc-badge{font-size:11px;font-weight:800;border-radius:8px;padding:2px 7px}",
  ".fc-badge.ao3{background:#fbe9e7;color:#8f1d14}",
  ".fc-badge.ffn{background:#e6f0fb;color:#1d4f8f}",
  ".fc-score{font-size:11px;font-weight:800;color:" + ACCENT + "}",
  ".fc-detail{grid-column:1/-1;background:#ffffff;border:2px solid " + ACCENT + ";border-radius:18px;padding:14px;display:flex;flex-direction:column;gap:6px;box-shadow:0 8px 22px rgba(40,30,60,0.12)}",
  ".fc-dhead{display:flex;justify-content:space-between;align-items:center}",
  ".fc-dlbl{font-size:11.5px;font-weight:900;letter-spacing:.6px;color:" + ACCENT + ";text-transform:uppercase}",
  ".fc-close{border:1.5px solid " + ACCENT_L + ";background:#ffffff;border-radius:10px;padding:4px 9px;font-size:12px;font-weight:800;color:" + ACCENT_D + ";cursor:pointer}",
  ".fc-dti{font-family:" + DISPLAY + ";font-size:20px;line-height:1.25;color:" + ACCENT_D + ";overflow-wrap:anywhere}",
  ".fc-dmeta{font-size:13px;line-height:1.5;color:#3d3850}",
  ".fc-dblock{border-radius:12px;padding:8px 10px;margin-top:2px}",
  ".fc-dblock.ao3{background:#fdf3f2;border:1px solid #f3d3cf}",
  ".fc-dblock.ffn{background:#f2f7fd;border:1px solid #cfe0f3}",
  ".fc-dblockh{font-size:12px;font-weight:900;color:" + ACCENT_D + ";margin-bottom:2px}",
  ".fc-syn{margin-top:4px;background:#fbfaff;border:1px solid " + ACCENT_L + ";border-radius:12px;padding:9px 11px}",
  ".fc-lbl{font-size:11.5px;font-weight:900;color:" + ACCENT + ";text-transform:uppercase;letter-spacing:.5px}",
  ".fc-synp{margin:4px 0 0;font-size:13.5px;line-height:1.55}",
  ".fc-synp.en{color:#5b5570;font-style:italic}",
  ".fc-orig{margin-top:6px}",
  ".fc-orig summary{cursor:pointer;font-size:12.5px;font-weight:800;color:" + ACCENT + "}",
  ".fc-links{display:flex;flex-wrap:wrap;gap:8px;margin-top:4px}",
  ".fc-open{display:inline-block;border-radius:12px;padding:8px 14px;font-size:13px;font-weight:900;color:#ffffff;text-decoration:none}",
  ".fc-open.ao3{background:#8f1d14}",
  ".fc-open.ffn{background:#1d4f8f}",
  ".fc-morewrap{text-align:center}",
  ".fc-more{border:none;border-radius:999px;padding:9px 18px;font-size:13px;font-weight:900;background:" + ACCENT + ";color:#ffffff;cursor:pointer}",
  ".fc-sentinel{text-align:center;font-size:12px;font-weight:700;color:#7a7490}",
  ".fc-none{background:#ffffff;border:1.5px dashed " + ACCENT_L + ";border-radius:14px;padding:14px;text-align:center;font-size:13px;color:#5b5570}",
  ".fc-sect{display:flex;align-items:center;gap:10px;font-family:" + DISPLAY + ";font-size:20px;color:" + ACCENT_D + ";margin-top:6px}",
  ".fc-sect i{flex:1;height:3px;border-radius:3px;background:linear-gradient(90deg," + ACCENT + "," + ACCENT_L + ")}",
  ".fc-popsub{font-size:12.5px;font-weight:700;color:#6b6580}",
  ".fc-poplist{display:flex;flex-direction:column;gap:7px}",
  ".fc-popitem{background:#ffffff;border:1.5px solid " + ACCENT_L + ";border-radius:14px;padding:8px 10px}",
  ".fc-popitem.on{border-color:" + ACCENT + "}",
  ".fc-popitem .fc-detail{margin-top:8px}",
  ".fc-poprow{display:flex;align-items:center;gap:10px}",
  ".fc-rank{flex:none;width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:13px;background:" + ACCENT + ";color:#ffffff}",
  ".fc-rank.top1{background:#e0a800}",
  ".fc-rank.top2{background:#9aa3ad}",
  ".fc-rank.top3{background:#c47a3d}",
  ".fc-popmain{flex:1;display:flex;flex-direction:column;gap:2px;text-align:left;border:none;background:transparent;cursor:pointer;font-family:inherit;color:" + INK + ";padding:0;min-width:0}",
  ".fc-popti{font-weight:900;font-size:14.5px;color:" + ACCENT_D + ";overflow-wrap:anywhere}",
  ".fc-popa{font-size:12px;font-weight:700;color:#5b6585}",
  ".fc-popmeta{display:flex;flex-wrap:wrap;gap:6px;font-size:11.5px;font-weight:700;color:#5b5570}",
  ".fc-popk{color:" + ACCENT + ";font-weight:900}",
  ".fc-popst{background:#e3f5ea;color:#1f7a45;border-radius:999px;padding:0 6px}",
  ".fc-popst.wip{background:#fff3d6;color:#8a5a00}",
  ".fc-credit{font-size:12px;line-height:1.5;color:#6b6580;text-align:center;padding:6px}",
  ".fc-credit a{color:" + ACCENT + ";font-weight:800}",
].join("");

export default function App() {
  return (
    <Page title={TITLE} summary={SUB} width="wide">
      <style>{CSS}</style>
      <div className="fc-root">
        <header className="fc-banner">
          <span className="fc-kicker">AO3 + FANFICTION.NET · YURI / GL</span>
          <div className="fc-title">{TITLE}</div>
          <div className="fc-sub">{SUB}</div>
        </header>
        <Stats />
        <Catalog />
        <Popular />
        <footer className="fc-credit">
          <div>Sumber: <a href="https://archiveofourown.org" target="_blank" rel="noopener noreferrer">Archive of Our Own</a> · <a href="https://www.fanfiction.net" target="_blank" rel="noopener noreferrer">FanFiction.net</a></div>
          <div>Katalog ini hanya memuat data singkat tiap fanfic (judul, penulis, rating, ringkasan, jumlah chapter dan statistik). Isi ceritanya tidak disalin; untuk membaca, buka karya tersebut di situs sumbernya.</div>
        </footer>
      </div>
    </Page>
  );
}
