import { Page, useState, useEffect, useMemo, useRef, type ChangeEvent } from "grok/canvas";

type Row = [string, string, number, number, number, string, number, number, number, number, number, string, string, string, string, string, string, string, string];
type Nav = { key: string; title: string; sub: string; url: string; current: boolean };

const TITLE = "Rak Fanfic Saki (Yuri)";
const SUMMARY = "Katalog 37 fanfic yuri/GL Saki dari FanFiction.net, dikelompokkan per pairing, dengan daftar Terpopuler.";
const HEAD = "Rak Fanfic Saki (Yuri)";
const SUB = "37 fanfic yuri/GL · 14 pairing · bahasa Inggris · ringkasan dalam bahasa Indonesia";
const INFO: { total: number; shelves: number; complete: number; wip: number; kr: string; cr: string; scanned: number; all: string; top: [string, number][] } | null = {"total": 37, "shelves": 1, "complete": 20, "wip": 17, "kr": "0–149", "cr": "1–27", "scanned": 37, "all": "37", "top": []};
const NAV: Nav[] = [];
const TAGS: string[] = [];
const RELS: string[] = [];
const ROWS: Row[] = [["Love in Bloom", "Erimo", 2, 0, 8, "8", 89160, 149, 179, 140, 0, "160719", "", "Saki × Lainnya", "Berlatar setelah kemenangan Saki di kejuaraan. Toyone, yang terpikat pada Saki, memutuskan pindah ke SMA Kiyosumi. Lalu ada Teru yang kesal dan mulai memperhatikan Saki. Tambahkan sedikit kecemburuan Nodoka. Kasihan Saki... Rating T untuk saat ini dan bisa berubah. Bagi yang bertanya-tanya di mana pertarungan mahjongnya, akan ada banyak di chapter 5.", "Take place after Saki's championship victory. Toyone, infatuated by Saki decided to move to kiyosumi high. And a dismayed Teru who starts noticing Saki. And let's add bits of Nodoka's jealousy. Poor Saki... Rated T for now, Rating subjects to change. For those who are wondering where the mahjong battles are, there will be lots for chapter 5", "3 Sep 2012", "", ""], ["Crushing the Alarm Clock", "sgcassidy", 2, 0, 5, "5", 30730, 134, 178, 88, 0, "140524", "Humor/Persahabatan", "Saki × Nodoka", "Bagaimana jika Saki yang datang ke Kiyosumi… yah… sedikit berbeda dari Saki yang ditarik ke ruang mahjong hari itu? Akan seperti apa jadinya? Sedikit rasa percaya diri bisa membawa perubahan besar.", "What would happen if the Saki that arrived at Kiyosumi was… well… slightly different from the Saki that was pulled into the Mahjong room that day. How would things turn out? A little bit of confidence goes a long way.", "16 Okt 2013", "", ""], ["Luck and Logic", "Kuricchi", 2, 0, 27, "27", 181910, 116, 128, 79, 0, "131221", "Romansa/Drama", "Saki × Nodoka", "Kisah cinta Nodoka dan Saki. Cerita ini mencakup periode yang sama dengan anime, tetapi kali ini Saki tidak pernah berselisih dengan Teru dan justru bersekolah di Shiraitodai. Fokus cerita ini adalah yuri, mahjong, dan drama.", "A romance involving Nodoka and Saki. This story covers the same period as the anime, but this time Saki never fell out with Teru and instead attends Shiraitodai. The focuses of this story are yuri, mahjong and drama. Going to update with rest of semi final on Saki S2 air day! (5. Jan)", "17 Agu 2013", "", ""], ["Of the Champion and Flowers", "Seigetsu Ren", 2, 0, 21, "21", 183197, 112, 132, 119, 0, "220420", "Keluarga/Persahabatan", "Teru × Sumire", "Sebuah kecelakaan mengguncang keluarga Miyanaga. Mendapat kesempatan untuk memperbaiki hubungan yang retak, Saki setuju pindah ke Tokyo untuk bertanding bersama kakaknya yang dulu renggang demi kejuaraan ketiga berturut-turut bagi Shiraitodai. Tetapi, apakah Teru siap menghadapi perubahan yang dibawa mahjong Saki ke timnya?", "An accident shakes the Miyanaga family. Presented with a chance to mend broken ties, Saki agrees to move to Tokyo where she would compete alongside her estranged sister for Shiraitodai's third consecutive championship. But is Teru ready to behold the changes Saki's mahjong would bring to her team?", "15 Sep 2014", "", ""], ["Such A Pretty Eye", "Ethereal Forest", 2, 1, 9, "9", 35345, 106, 46, 72, 0, "101024", "Romansa/Hurt/Comfort", "Hisa × Mihoko", "Fanfic yuri Hisa × Mihoko yang mengikuti hubungan mereka sejak kamp pelatihan, saat keduanya membangun awal yang baru dari luka-luka masa lalu.", "A HisaxMihoko yuri fanfic following their relationship from the training camp onwards as they create a new beginning from past hurts.", "7 Mei 2010", "", ""], ["Monster's Pet", "Erimo", 2, 0, 7, "7", 118607, 95, 111, 61, 0, "140612", "Romansa/Humor", "Saki × Kyouko", "Kita tahu Saki biasanya pemalu dan tidak banyak bicara. Pernahkah kamu membayangkan apa yang terjadi jika ada seseorang yang menarik perhatiannya? Saki × Kyouko", "We know that Saki is usually a shy and not an outspoken person. Ever wonder what will happen if someone catch her interest? Saki X Kyouko", "1 Okt 2012", "", ""], ["Fireflies", "Aesyl", 2, 0, 22, "22", 89487, 76, 96, 183, 0, "101110", "Romansa", "Hisa × Mihoko", "AU. \"Hidup ini lebih dari sekadar angka, bukan begitu?\"", "AU \"There's more to life than just numbers, wouldn't you agree?\"", "2 Nov 2009", "", ""], ["Falter Original", "Arwyn L", 2, 0, 14, "14", 42923, 73, 72, 111, 0, "110215", "Romansa/Persahabatan", "Hisa × Mihoko", "DIHENTIKAN DEMI VERSI REMAKE. Mihoko bertemu lagi dengan Ueno-san, tiga tahun setelah pertemuan pertama mereka yang menentukan. Perasaan lama kembali muncul di hatinya, tetapi apa yang bisa atau akan terjadi di antara mereka sekarang?", "DISCONTINUED IN FAVOUR OF THE REMAKE. Mihoko encounters her Ueno-san once again, three years after their first fateful meeting. Rekindled old feelings surface on her part, but what can or will happen between them now?", "18 Des 2009", "", ""], ["More Than Luck", "kirakero", 1, 1, 5, "5", 13535, 70, 26, 32, 0, "100531", "Romansa", "Saki × Nodoka", "Ada lebih banyak hal di kamp pelatihan empat sekolah selain mahjong. Cerita pendek yang berfokus pada Nodoka/Saki. Kelanjutan menyusul.", "There is more to the four school training camp then just mah-jong. A short story focusing on Nodoka/Saki. Continuation TBA Summer 2010.", "4 Mei 2010", "", ""], ["Deadly Nightshade", "diabolic86", 2, 0, 4, "4", 7115, 33, 41, 20, 0, "200103", "Persahabatan/Romansa", "Saki × Touka", "Demi menepati janjinya kepada sepupunya, Touka bertekad ikut turnamen mahjong nasional tahun depan. Masalahnya, ia kesulitan mencari anggota karena menolak siapa pun yang takut bermain melawan Koromo. Lalu pelayannya menunjukkan seseorang yang mungkin lebih kuat dari Koromo: Miyanaga Saki. Saki yang kuat. Yuri.", "In order to keep her promise to her cousin, Touka was determined to participate in the national mahjong tournament next year. The only problem was she struggled to find members as she refused to accept anyone who feared playing against Koromo. Then she was pointed in the direction of someone possibly stronger then Koromo by her butler, Miyanaga Saki. Strong Saki. Yuri.", "26 Nov 2019", "", ""], ["Rub a dub dub", "The Blunt Child", 2, 1, 1, "1", 2554, 33, 11, 24, 0, "100305", "Humor/Romansa", "Hisa × Mihoko", "MiHisa. Untuk sekarang berupa oneshot. Hari yang panjang di kamp pelatihan menuju nasional, dan kedua kapten adalah satu-satunya yang masih terjaga saat mereka tak sengaja bertemu di kamar mandi...", "MiHisa. Oneshot for now. It's been a long day during training camp for Nationals, and the two captains are the only ones left awake for a chance meeting in the showers...", "5 Mar 2010", "", ""], ["Yumi", "Lestaki", 2, 0, 17, "17", 42323, 24, 33, 79, 0, "091002", "Romansa", "Yumi × Momoko", "Setelah lulus SMA, Yumi lebih disibukkan oleh kekhawatiran tentang masa lalu daripada harapan akan masa depan. Namun liburan ini adalah kesempatan terakhirnya untuk bersinar, dalam cinta maupun mahjong. Siapa yang berani, dia yang menang. Yumi × Momo dan beberapa cameo.", "Graduating from High School, Yumi remains more worried about the past than hopeful for the future. But the holiday is one last chance for her to shine in love and in mahjong. She who dares, wins. Yumi x Momo and cameos.", "24 Agu 2009", "", ""], ["A Dream Destined To Come True", "Greenerin", 2, 1, 1, "1", 2219, 24, 6, 10, 0, "100219", "Romansa", "Hisa × Mihoko", "Mihoko Fukuji × Hisa Takei, romansa, sudut pandang orang pertama. Aku tahu aku bukan satu-satunya yang sangat menyukai pairing ini!", "Mihoko Fukuji x Hisa Takei, Romance, POV. I know I'm not the only one who likes this pairing very much!", "19 Feb 2010", "", ""], ["Interlude", "Xesphanite", 2, 1, 1, "1", 7072, 20, 11, 3, 0, "180725", "Romansa", "Saki × Nodoka", "Gambaran tentang bagaimana Saki dan Nodoka pertama kali bersama dan kencan pertama mereka. Berlatar saat turnamen Nasional. Penuh kemanisan.", "A take on how Saki and Nodoka first get together and their first date. Takes place during the Nationals. Lots and lots of fluff.", "25 Jul 2018", "", ""], ["Laugh it off", "Mynameiseverchanging", 1, 1, 1, "1", 1328, 19, 5, 3, 0, "130806", "Romansa/Humor", "Saki × Nodoka", "Cerita fluff kecil Saki × Nodoka. Berlatar setelah turnamen nasional. Aku tidak menjelaskan secara lengkap bagaimana jalannya turnamen itu, jadi karena kita belum tahu sampai musim berikutnya tayang, kamu bebas membayangkan versimu sendiri.", "Just a small SakixNodoka fluff story. Had no better title. This takes place after the national tournament. I do not explain fully in the story how the events of said event went, so since we won't know until another season comes out, it leaves room for you to imagine your own version. I do not speak Japanese other than repetitive phrases I've heard in anime, but I speak English well", "6 Agu 2013", "", ""], ["Yubikiri", "Sniperk", 1, 1, 1, "1", 1778, 17, 7, 13, 0, "090815", "Romansa", "Saki × Nodoka", "Apa yang terjadi di bagian yang tidak ditampilkan pada episode 8 anime di antara para tokoh utama kita. Sebagian besar fluff. NodoSaki.", "What happened in the offscreen parts in episode 8 of the anime between our heroines. Mostly fluff. My second english fic. NodoSaki. R&R plz.", "15 Agu 2009", "", ""], ["A Mistake", "Aesyl", 2, 1, 1, "1", 1562, 16, 5, 13, 0, "091111", "Humor", "Yumi × Momoko", "One-shot. Yumi keceplosan mengatakan sesuatu dan buru-buru berusaha membereskan kekacauan yang dibuatnya.", "One-shot. Yumi lets something slip and scrambles to pick up the mess she made.", "11 Nov 2009", "", ""], ["Can't Take My Eyes Off You", "Han dj", 2, 1, 1, "1", 1709, 16, 5, 8, 0, "110618", "Romansa/Humor", "Touka × Hajime", "Kadang, kamu hanya perlu melihat dan memperhatikan orang lain untuk mendapatkan apa yang sebenarnya kamu inginkan.", "Sometime, you just need to see another person and pay attention to them to gain what you really wanted.", "18 Jun 2011", "", ""], ["Untitled MihoHisa 1", "yoshikan-hime", 1, 1, 1, "1", 507, 15, 4, 7, 0, "120427", "Romansa", "Hisa × Mihoko", "Fluff pendek tentang bangun di pagi hari... sangat pendek sebenarnya. Menampilkan Mihoko dan Hisa dari anime... untuk sekarang berupa one shot.", "Short fluff about waking up in the morning...very short actually. Features Mihoko and Hisa from the anime...for now a one shot...please read and/or review?", "27 Apr 2012", "", ""], ["Calamitatis", "Redlin Vermilion", 2, 1, 1, "1", 1835, 15, 3, 5, 0, "130721", "Angst/Hurt/Comfort", "Saki × Teru", "\"Onee-chan, meskipun status kita sebagai kakak-adik sudah hilang, darah yang mengalir di pembuluh kita tetap sama.\" Fic Saki × Teru pertamaku, sekaligus yang pertama di sini dan dalam bahasa Inggris.", "\"Onee-chan, even if our status as sister is gone, the blood that runs in our vein still the same.\" My first SakiTeru fic. And also the first ever in this place as well as in english.", "21 Jul 2013", "", ""], ["Stealing the Wind", "Lestaki", 2, 0, 7, "7", 28935, 14, 12, 16, 0, "100820", "Romansa", "Yumi × Momoko", "Setelah menang tipis di Turnamen Beregu, Tsuruga melihat babak Individu sebagai kesempatan untuk membuktikan bahwa kemenangan mereka bukan sekadar kebetulan. AU, berpusat pada Tsuruga dan mahjong, dengan romansa ringan. Sekolah lain juga mendapat sorotan, terutama Ryumonbuchi.", "Following a narrow victory at the Team Tournament, Tsuruga look to the Individuals as a chance to prove their win was more than just a fluke. AU, Tsuruga-centric, mahjong-centric, light romance. The other schools get a look in, especially Ryumonbuchi.", "6 Jul 2010", "", ""], ["Enjoyment", "saki fangirl13", 0, 1, 1, "1", 612, 13, 7, 2, 0, "120829", "Romansa/Drama", "Hisa × Mihoko", "Mihoko sedang menikmati malam terakhirnya, tetapi apakah semuanya benar-benar seperti yang terlihat? Fluff Mihoko × Hisa.", "Mihoko is enjoying her last night but is it really what it makes out to be? Mihoko X Hisa fluff;", "29 Agu 2012", "", ""], ["Falter", "Arwyn L", 2, 0, 1, "1", 2984, 12, 32, 10, 0, "110717", "Romansa/Persahabatan", "Hisa × Mihoko", "Remake dari \"Falter\" versi asli, ditulis ulang sepenuhnya. Bagaimana hubungan Mihoko dan Ueno-san-nya akan semakin dalam, dengan lebih dari tiga tahun waktu yang berlalu, masa lalu Hisa, dan segala hal di antaranya?", "A remake of the original \"Falter\", and completely rewritten. How will the relationship between Mihoko and her Ueno-san deepen, with three-plus years of time, Hisa's past, and everything else in between?", "17 Jul 2011", "", ""], ["Untitled MihoHisa 2", "yoshikan-hime", 1, 0, 1, "1", 1084, 12, 10, 11, 0, "121120", "Romansa/Persahabatan", "Hisa × Mihoko", "Fluff dengan salah satu pasangan kapten/buchou favoritku! Hisa pulang dan mendapati Mihoko sedang demam! Tidak benar-benar berhubungan dengan Untitled MihoHisa 1. Tidak banyak plot, hanya interaksi manis antara pasangan yang menggemaskan ini.", "Fluff involving one of my favorite Captain/Buchou pair! Hisa comes home to find Mihoko with a fever! Not really related to UMH 1 (unless that changes later) No plot really, just some cute interaction between the cute couple...please read/review?", "20 Nov 2012", "", ""], ["More Than Enough", "Grand Phoenix", 0, 1, 1, "1", 559, 12, 2, 1, 0, "110123", "Romansa", "Saki × Nodoka", "Nodoka berharap Saki lebih sering tersandung. /Setelah babak individu; shoujo-ai ringan/", "Nodoka hopes Saki will trip more often. /Post-individuals; light shoujo-ai/", "23 Jan 2011", "", ""], ["Serendipity's Bloom", "lockonstrats", 2, 0, 21, "21", 124588, 11, 8, 7, 0, "250212", "Romansa/Persahabatan", "Saki × Nodoka", "Nodoka mengalami kekalahan mengejutkan dari Saki yang membuatnya terkesan sekaligus bingung, sehingga memicu tekadnya untuk kembali menghadapi Saki. Cerita ini mengikuti perkembangan hubungan mereka saat Saki bergulat dengan semangatnya yang mulai memudar terhadap permainan dan tekad Nodoka yang semakin besar untuk menantangnya. Terinspirasi dari dua cerita: Flower of Zenith dan Luck and Logic.", "Nodoka faced a surprising defeat against Saki that leaves her both impressed and puzzled, fueling her determination to face Saki again. The story follows their evolving relationship as Saki grapples with her waning passion for the game and Nodoka's growing resolve to challenge her. Inspired by both stories: Flower of Zenith and Luck and Logic", "20 Agu 2024", "", ""], ["Lining", "Lineoflights", 2, 0, 4, "4", 3519, 7, 21, 20, 0, "101101", "", "Saki × Nodoka", "Dari satu hal ke hal lain, seberapa tebal garis yang memisahkan keduanya? Bagaimanapun, majalah itu mungkin bukan hal yang baik. 7 cerita pendek. Saki × Nodoka", "From one to another, how thick is the line keeping things separate? Either way, that magazine probably wasn't a good thing. 7 shorts. SakixNodoka", "23 Agu 2010", "", ""], ["Ako's Confession", "T. D. Linger", 1, 0, 1, "1", 1191, 7, 4, 3, 0, "130415", "Romansa/Persahabatan", "Ako × Shizuno", "Pada malam setelah lolos ke perempat final, Ako mengakui perasaannya yang telah lama dipendam kepada Shizuno. Ke mana arah hubungan mereka selanjutnya? Yuri, fluff. (Kita butuh lebih banyak cinta untuk Achiga!)", "The night of advancing through the quarter-finals, Ako admits her long-held feelings to Shizuno. Where will the two go from here? Yuri, Guilty Pleasure Shipping Fluff. (We need more love for Achiga!)", "15 Apr 2013", "", ""], ["I Will Win for Her", "diav", 0, 1, 1, "1", 929, 4, 3, 7, 0, "090801", "Hurt/Comfort/Romansa", "Saki × Koromo", "Di sela hanchan pertama dan kedua pada babak final penyisihan inter-high. Apa yang dirasakan Saki setelah haitei raoyue milik Koromo?", "Sandwiched in-between the first and second hanchans of the final round of the inter-high preliminaries. What is Saki feeling after Koromo's haitei raoyues?", "1 Agu 2009", "", ""], ["So, Ryuuchan's Got it Bad for Toki, eh?", "Evil Detective", 2, 1, 1, "1", 3975, 4, 1, 2, 0, "120416", "Romansa/Hurt/Comfort", "Ryuuka × Toki", "Oohoshi Awai berbicara dengan Shimizudani Ryuuka saat pertandingan Vanguard dan menanyakan hubungan Ryuuka dengan Toki, lalu Ryuuka mengakui bahwa ia takut menyatakan perasaannya kepada Toki. Ryuu × Toki, sedikit Awai × Mire.", "Oohoshi Awai talked to Shimizudani Ryuuka during the Vanguard Match, and questioning about Ryuuka and Toki's relationship, and Ryuuka admitted that she's afraid to confess to Toki. RyuuToki, slight AwaiMire", "16 Apr 2012", "", ""], ["ToraHime", "Chicken Parmesan", 2, 0, 2, "2", 1692, 3, 6, 8, 0, "180115", "Romansa", "Teru × Sumire", "Ketika sang putri jatuh cinta pada sang harimau, percikan api pun akan beterbangan. Sumire berjuang menahan perasaannya, yakin cintanya tak akan pernah terbalas, tetapi Teru tidak membuatnya lebih mudah. Dia tidak sedang sengaja menggodanya... kan? Sumire × Teru.", "When the princess falls in love with the tiger, sparks will fly. Sumire is struggling to keep her feelings in check, certain her love will never be returned, but Teru isn't making it any easier on her. She's not deliberately tempting her... is she? Sumire x Teru.", "22 Mei 2017", "", ""], ["That's not what I meant!", "Evil Detective", 2, 0, 1, "1", 1645, 2, 1, 2, 0, "121018", "Romansa/Humor", "Kouko × Sukoya", "Jangan pernah menganggap sesuatu sudah pasti. Kouko belajar hal itu dengan cara yang sulit ketika seorang pemain pro yang berlekuk tubuh mulai menunjukkan ketertarikan pada Sukoyan kesayangannya. Tentu saja, ia tidak akan menyerahkan Sukoyan begitu saja. Kouko/Sukoya/Hayari yang yandere. Keseruan OT3?", "Never take everything for granted. Kouko learned this the hard way as a certain busty pro is showing interest at her favorite Sukoyan. Of course, she won't give up on Sukoyan that easily. Kouko/Sukoya/Yandere!Hayari. OT3 Fun?", "18 Okt 2012", "", ""], ["Zero-Sum", "AMysteriousWriter", 2, 1, 1, "1", 1797, 2, 1, 2, 0, "130714", "Romansa/Supernatural", "Yumi × Momoko", "Kadang kamu perlu menahan perasaanmu. Di lain waktu, kamu akhirnya harus melepaskannya; bahkan di saat-saat terakhir dunia seperti yang kita kenal. Yumi × Momo, AU, one-shot, judulnya diambil dari lagu NIN dengan nama yang sama (tetapi bukan songfic).", "Sometimes you need to hold in what you feel. Other times, you just finally need to let it out; even in the final hours of existence as we know it. Yumi x Momo, AU, one-shot, takes its title from the NIN song of the same name (but not a songfic).", "14 Jul 2013", "", ""], ["Finding Hisa", "Caribous", 1, 1, 2, "2", 2893, 2, 0, 5, 0, "180208", "Romansa/Drama", "Hisa × Mihoko", "Buchou playgirl Kiyosumi dan orang-orang yang terpengaruh olehnya. Hisa/Mako, Hisa/Yasuko, Hisa/Nodoka, Hisa/Mihoko, Mako/Yasuko, Nodoka/Saki.", "Kiyosumi's playgirl bucho and the ones she affects. Hisa T./Mako S., Hisa T./Yasuko F., Hisa T./Nodoka H., Hisa T./Mihoko F., Mako S./Yasuko F., Nodoka H./Saki M.", "2 Feb 2017", "", ""], ["Between the Pages", "lockonstrats", 2, 1, 1, "1", 2612, 2, 0, 0, 0, "241009", "Romansa", "Saki × Nodoka", "Miyanaga Saki menemukan ketenangan dalam hidupnya yang damai dan biasa saja. Setelah dewasa, ia menjalani kehidupan yang jauh dari mahjong. AU! Saki × Nodoka", "Between the Pages by lockonstrats Miyanaga Saki finds comfort in her peaceful, mundane life. Having grown up, she leads a life worlds away from mahjong. AU! SakixNodoka Disclaimer: Saki and its characters are not mine", "9 Okt 2024", "", ""], ["Smoke Trails", "Aesyl", 2, 1, 1, "1", 1099, 1, 2, 3, 0, "130520", "Romansa", "Hisa × Yasuko", "(Yasuko) Fujita/Hisa. Kita punya kesepakatan: jangan pernah bertanya, jangan pernah bercerita. Namun itu tidak menghentikan kita untuk menjadi seperti apa kita bagi satu sama lain.", "(Yasuko) Fujita/Hisa We had an agreement; never ask, never tell. That didn't stop us from being what we were to each other.", "20 Mei 2013", "", ""], ["A Wonderful Life", "Theralion", 1, 1, 1, "1", 6359, 0, 0, 0, 0, "131209", "Angst/Parodi", "Yumi × Momoko", "Pada malam setelah kekalahan dirinya dan rekan-rekan setimnya di babak individu, Yumi bertanya-tanya bagaimana jadinya jika ia bersekolah di tempat lain, dan apa yang tersisa untuknya sekarang karena ia tak bisa lagi bertanding di turnamen. Nodocchi membantunya menemukan jawabannya.", "A Wonderful Life by Theralion Yumi wonders how things would have been if she had gone to a different school on the night after her and her teammates' defeat in the individuals, and what is left for her now that she can no longer compete in the tournament. Nodocchi helps her find the answers.", "9 Des 2013", "", ""]];
const TOP_N: number = 25;
const TOP_ROWS: Row[] = [["Love in Bloom", "Erimo", 2, 0, 8, "8", 89160, 149, 179, 140, 0, "160719", "", "Saki × Lainnya", "Berlatar setelah kemenangan Saki di kejuaraan. Toyone, yang terpikat pada Saki, memutuskan pindah ke SMA Kiyosumi. Lalu ada Teru yang kesal dan mulai memperhatikan Saki. Tambahkan sedikit kecemburuan Nodoka. Kasihan Saki... Rating T untuk saat ini dan bisa berubah. Bagi yang bertanya-tanya di mana pertarungan mahjongnya, akan ada banyak di chapter 5.", "Take place after Saki's championship victory. Toyone, infatuated by Saki decided to move to kiyosumi high. And a dismayed Teru who starts noticing Saki. And let's add bits of Nodoka's jealousy. Poor Saki... Rated T for now, Rating subjects to change. For those who are wondering where the mahjong battles are, there will be lots for chapter 5", "3 Sep 2012", "", ""], ["Crushing the Alarm Clock", "sgcassidy", 2, 0, 5, "5", 30730, 134, 178, 88, 0, "140524", "Humor/Persahabatan", "Saki × Nodoka", "Bagaimana jika Saki yang datang ke Kiyosumi… yah… sedikit berbeda dari Saki yang ditarik ke ruang mahjong hari itu? Akan seperti apa jadinya? Sedikit rasa percaya diri bisa membawa perubahan besar.", "What would happen if the Saki that arrived at Kiyosumi was… well… slightly different from the Saki that was pulled into the Mahjong room that day. How would things turn out? A little bit of confidence goes a long way.", "16 Okt 2013", "", ""], ["Luck and Logic", "Kuricchi", 2, 0, 27, "27", 181910, 116, 128, 79, 0, "131221", "Romansa/Drama", "Saki × Nodoka", "Kisah cinta Nodoka dan Saki. Cerita ini mencakup periode yang sama dengan anime, tetapi kali ini Saki tidak pernah berselisih dengan Teru dan justru bersekolah di Shiraitodai. Fokus cerita ini adalah yuri, mahjong, dan drama.", "A romance involving Nodoka and Saki. This story covers the same period as the anime, but this time Saki never fell out with Teru and instead attends Shiraitodai. The focuses of this story are yuri, mahjong and drama. Going to update with rest of semi final on Saki S2 air day! (5. Jan)", "17 Agu 2013", "", ""], ["Of the Champion and Flowers", "Seigetsu Ren", 2, 0, 21, "21", 183197, 112, 132, 119, 0, "220420", "Keluarga/Persahabatan", "Teru × Sumire", "Sebuah kecelakaan mengguncang keluarga Miyanaga. Mendapat kesempatan untuk memperbaiki hubungan yang retak, Saki setuju pindah ke Tokyo untuk bertanding bersama kakaknya yang dulu renggang demi kejuaraan ketiga berturut-turut bagi Shiraitodai. Tetapi, apakah Teru siap menghadapi perubahan yang dibawa mahjong Saki ke timnya?", "An accident shakes the Miyanaga family. Presented with a chance to mend broken ties, Saki agrees to move to Tokyo where she would compete alongside her estranged sister for Shiraitodai's third consecutive championship. But is Teru ready to behold the changes Saki's mahjong would bring to her team?", "15 Sep 2014", "", ""], ["Such A Pretty Eye", "Ethereal Forest", 2, 1, 9, "9", 35345, 106, 46, 72, 0, "101024", "Romansa/Hurt/Comfort", "Hisa × Mihoko", "Fanfic yuri Hisa × Mihoko yang mengikuti hubungan mereka sejak kamp pelatihan, saat keduanya membangun awal yang baru dari luka-luka masa lalu.", "A HisaxMihoko yuri fanfic following their relationship from the training camp onwards as they create a new beginning from past hurts.", "7 Mei 2010", "", ""], ["Monster's Pet", "Erimo", 2, 0, 7, "7", 118607, 95, 111, 61, 0, "140612", "Romansa/Humor", "Saki × Kyouko", "Kita tahu Saki biasanya pemalu dan tidak banyak bicara. Pernahkah kamu membayangkan apa yang terjadi jika ada seseorang yang menarik perhatiannya? Saki × Kyouko", "We know that Saki is usually a shy and not an outspoken person. Ever wonder what will happen if someone catch her interest? Saki X Kyouko", "1 Okt 2012", "", ""], ["Fireflies", "Aesyl", 2, 0, 22, "22", 89487, 76, 96, 183, 0, "101110", "Romansa", "Hisa × Mihoko", "AU. \"Hidup ini lebih dari sekadar angka, bukan begitu?\"", "AU \"There's more to life than just numbers, wouldn't you agree?\"", "2 Nov 2009", "", ""], ["Falter Original", "Arwyn L", 2, 0, 14, "14", 42923, 73, 72, 111, 0, "110215", "Romansa/Persahabatan", "Hisa × Mihoko", "DIHENTIKAN DEMI VERSI REMAKE. Mihoko bertemu lagi dengan Ueno-san, tiga tahun setelah pertemuan pertama mereka yang menentukan. Perasaan lama kembali muncul di hatinya, tetapi apa yang bisa atau akan terjadi di antara mereka sekarang?", "DISCONTINUED IN FAVOUR OF THE REMAKE. Mihoko encounters her Ueno-san once again, three years after their first fateful meeting. Rekindled old feelings surface on her part, but what can or will happen between them now?", "18 Des 2009", "", ""], ["More Than Luck", "kirakero", 1, 1, 5, "5", 13535, 70, 26, 32, 0, "100531", "Romansa", "Saki × Nodoka", "Ada lebih banyak hal di kamp pelatihan empat sekolah selain mahjong. Cerita pendek yang berfokus pada Nodoka/Saki. Kelanjutan menyusul.", "There is more to the four school training camp then just mah-jong. A short story focusing on Nodoka/Saki. Continuation TBA Summer 2010.", "4 Mei 2010", "", ""], ["Deadly Nightshade", "diabolic86", 2, 0, 4, "4", 7115, 33, 41, 20, 0, "200103", "Persahabatan/Romansa", "Saki × Touka", "Demi menepati janjinya kepada sepupunya, Touka bertekad ikut turnamen mahjong nasional tahun depan. Masalahnya, ia kesulitan mencari anggota karena menolak siapa pun yang takut bermain melawan Koromo. Lalu pelayannya menunjukkan seseorang yang mungkin lebih kuat dari Koromo: Miyanaga Saki. Saki yang kuat. Yuri.", "In order to keep her promise to her cousin, Touka was determined to participate in the national mahjong tournament next year. The only problem was she struggled to find members as she refused to accept anyone who feared playing against Koromo. Then she was pointed in the direction of someone possibly stronger then Koromo by her butler, Miyanaga Saki. Strong Saki. Yuri.", "26 Nov 2019", "", ""], ["Rub a dub dub", "The Blunt Child", 2, 1, 1, "1", 2554, 33, 11, 24, 0, "100305", "Humor/Romansa", "Hisa × Mihoko", "MiHisa. Untuk sekarang berupa oneshot. Hari yang panjang di kamp pelatihan menuju nasional, dan kedua kapten adalah satu-satunya yang masih terjaga saat mereka tak sengaja bertemu di kamar mandi...", "MiHisa. Oneshot for now. It's been a long day during training camp for Nationals, and the two captains are the only ones left awake for a chance meeting in the showers...", "5 Mar 2010", "", ""], ["Yumi", "Lestaki", 2, 0, 17, "17", 42323, 24, 33, 79, 0, "091002", "Romansa", "Yumi × Momoko", "Setelah lulus SMA, Yumi lebih disibukkan oleh kekhawatiran tentang masa lalu daripada harapan akan masa depan. Namun liburan ini adalah kesempatan terakhirnya untuk bersinar, dalam cinta maupun mahjong. Siapa yang berani, dia yang menang. Yumi × Momo dan beberapa cameo.", "Graduating from High School, Yumi remains more worried about the past than hopeful for the future. But the holiday is one last chance for her to shine in love and in mahjong. She who dares, wins. Yumi x Momo and cameos.", "24 Agu 2009", "", ""], ["A Dream Destined To Come True", "Greenerin", 2, 1, 1, "1", 2219, 24, 6, 10, 0, "100219", "Romansa", "Hisa × Mihoko", "Mihoko Fukuji × Hisa Takei, romansa, sudut pandang orang pertama. Aku tahu aku bukan satu-satunya yang sangat menyukai pairing ini!", "Mihoko Fukuji x Hisa Takei, Romance, POV. I know I'm not the only one who likes this pairing very much!", "19 Feb 2010", "", ""], ["Interlude", "Xesphanite", 2, 1, 1, "1", 7072, 20, 11, 3, 0, "180725", "Romansa", "Saki × Nodoka", "Gambaran tentang bagaimana Saki dan Nodoka pertama kali bersama dan kencan pertama mereka. Berlatar saat turnamen Nasional. Penuh kemanisan.", "A take on how Saki and Nodoka first get together and their first date. Takes place during the Nationals. Lots and lots of fluff.", "25 Jul 2018", "", ""], ["Laugh it off", "Mynameiseverchanging", 1, 1, 1, "1", 1328, 19, 5, 3, 0, "130806", "Romansa/Humor", "Saki × Nodoka", "Cerita fluff kecil Saki × Nodoka. Berlatar setelah turnamen nasional. Aku tidak menjelaskan secara lengkap bagaimana jalannya turnamen itu, jadi karena kita belum tahu sampai musim berikutnya tayang, kamu bebas membayangkan versimu sendiri.", "Just a small SakixNodoka fluff story. Had no better title. This takes place after the national tournament. I do not explain fully in the story how the events of said event went, so since we won't know until another season comes out, it leaves room for you to imagine your own version. I do not speak Japanese other than repetitive phrases I've heard in anime, but I speak English well", "6 Agu 2013", "", ""], ["Yubikiri", "Sniperk", 1, 1, 1, "1", 1778, 17, 7, 13, 0, "090815", "Romansa", "Saki × Nodoka", "Apa yang terjadi di bagian yang tidak ditampilkan pada episode 8 anime di antara para tokoh utama kita. Sebagian besar fluff. NodoSaki.", "What happened in the offscreen parts in episode 8 of the anime between our heroines. Mostly fluff. My second english fic. NodoSaki. R&R plz.", "15 Agu 2009", "", ""], ["A Mistake", "Aesyl", 2, 1, 1, "1", 1562, 16, 5, 13, 0, "091111", "Humor", "Yumi × Momoko", "One-shot. Yumi keceplosan mengatakan sesuatu dan buru-buru berusaha membereskan kekacauan yang dibuatnya.", "One-shot. Yumi lets something slip and scrambles to pick up the mess she made.", "11 Nov 2009", "", ""], ["Can't Take My Eyes Off You", "Han dj", 2, 1, 1, "1", 1709, 16, 5, 8, 0, "110618", "Romansa/Humor", "Touka × Hajime", "Kadang, kamu hanya perlu melihat dan memperhatikan orang lain untuk mendapatkan apa yang sebenarnya kamu inginkan.", "Sometime, you just need to see another person and pay attention to them to gain what you really wanted.", "18 Jun 2011", "", ""], ["Untitled MihoHisa 1", "yoshikan-hime", 1, 1, 1, "1", 507, 15, 4, 7, 0, "120427", "Romansa", "Hisa × Mihoko", "Fluff pendek tentang bangun di pagi hari... sangat pendek sebenarnya. Menampilkan Mihoko dan Hisa dari anime... untuk sekarang berupa one shot.", "Short fluff about waking up in the morning...very short actually. Features Mihoko and Hisa from the anime...for now a one shot...please read and/or review?", "27 Apr 2012", "", ""], ["Calamitatis", "Redlin Vermilion", 2, 1, 1, "1", 1835, 15, 3, 5, 0, "130721", "Angst/Hurt/Comfort", "Saki × Teru", "\"Onee-chan, meskipun status kita sebagai kakak-adik sudah hilang, darah yang mengalir di pembuluh kita tetap sama.\" Fic Saki × Teru pertamaku, sekaligus yang pertama di sini dan dalam bahasa Inggris.", "\"Onee-chan, even if our status as sister is gone, the blood that runs in our vein still the same.\" My first SakiTeru fic. And also the first ever in this place as well as in english.", "21 Jul 2013", "", ""], ["Stealing the Wind", "Lestaki", 2, 0, 7, "7", 28935, 14, 12, 16, 0, "100820", "Romansa", "Yumi × Momoko", "Setelah menang tipis di Turnamen Beregu, Tsuruga melihat babak Individu sebagai kesempatan untuk membuktikan bahwa kemenangan mereka bukan sekadar kebetulan. AU, berpusat pada Tsuruga dan mahjong, dengan romansa ringan. Sekolah lain juga mendapat sorotan, terutama Ryumonbuchi.", "Following a narrow victory at the Team Tournament, Tsuruga look to the Individuals as a chance to prove their win was more than just a fluke. AU, Tsuruga-centric, mahjong-centric, light romance. The other schools get a look in, especially Ryumonbuchi.", "6 Jul 2010", "", ""], ["Enjoyment", "saki fangirl13", 0, 1, 1, "1", 612, 13, 7, 2, 0, "120829", "Romansa/Drama", "Hisa × Mihoko", "Mihoko sedang menikmati malam terakhirnya, tetapi apakah semuanya benar-benar seperti yang terlihat? Fluff Mihoko × Hisa.", "Mihoko is enjoying her last night but is it really what it makes out to be? Mihoko X Hisa fluff;", "29 Agu 2012", "", ""], ["Falter", "Arwyn L", 2, 0, 1, "1", 2984, 12, 32, 10, 0, "110717", "Romansa/Persahabatan", "Hisa × Mihoko", "Remake dari \"Falter\" versi asli, ditulis ulang sepenuhnya. Bagaimana hubungan Mihoko dan Ueno-san-nya akan semakin dalam, dengan lebih dari tiga tahun waktu yang berlalu, masa lalu Hisa, dan segala hal di antaranya?", "A remake of the original \"Falter\", and completely rewritten. How will the relationship between Mihoko and her Ueno-san deepen, with three-plus years of time, Hisa's past, and everything else in between?", "17 Jul 2011", "", ""], ["Untitled MihoHisa 2", "yoshikan-hime", 1, 0, 1, "1", 1084, 12, 10, 11, 0, "121120", "Romansa/Persahabatan", "Hisa × Mihoko", "Fluff dengan salah satu pasangan kapten/buchou favoritku! Hisa pulang dan mendapati Mihoko sedang demam! Tidak benar-benar berhubungan dengan Untitled MihoHisa 1. Tidak banyak plot, hanya interaksi manis antara pasangan yang menggemaskan ini.", "Fluff involving one of my favorite Captain/Buchou pair! Hisa comes home to find Mihoko with a fever! Not really related to UMH 1 (unless that changes later) No plot really, just some cute interaction between the cute couple...please read/review?", "20 Nov 2012", "", ""], ["More Than Enough", "Grand Phoenix", 0, 1, 1, "1", 559, 12, 2, 1, 0, "110123", "Romansa", "Saki × Nodoka", "Nodoka berharap Saki lebih sering tersandung. /Setelah babak individu; shoujo-ai ringan/", "Nodoka hopes Saki will trip more often. /Post-individuals; light shoujo-ai/", "23 Jan 2011", "", ""]];
const TOP_IDS: string[] = ["8492593", "9769669", "9604391", "10695298", "5951993", "8572111", "5484719", "5589944", "5945779", "13440292", "5794312", "5329089", "5760566", "13013379", "9570102", "5305563", "5504794", "7093563", "8065655", "9513000", "6115833", "8479108", "7190011", "8720871", "6680836"];
const KICKER = "FANFICTION.NET · YURI / GL";
const SCAN_TXT = "Semua fanfic ditampilkan sebagai kartu teks.";

const INK = "#221a2e";
const PAPER = "#fdfcff";
const BLUE = "#5b3a8e";
const BLUE_D = "#2e1a47";
const PINK = "#ec5a9c";
const PINK_D = "#c22f74";
const FONT = "'Hiragino Sans', 'Noto Sans JP', 'Noto Sans', system-ui, -apple-system, 'Segoe UI', sans-serif";
const DISPLAY = "'Arial Black', 'Hiragino Sans', 'Noto Sans JP', system-ui, sans-serif";
const SITE: string = "https://www.fanfiction.net/anime/Saki/";
const SITE_LABEL: string = "FanFiction.net · Saki · pairing yuri/GL · bahasa Inggris";
const BATCH = 30;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
const RATINGS = ["K (semua umur)", "K+ (9 tahun ke atas)", "T (remaja)", "M (dewasa)", "Tidak diketahui"];
const WARN_ID: { [k: string]: string } = {
  "No Archive Warnings Apply": "Tidak ada peringatan",
  "Creator Chose Not To Use Archive Warnings": "Penulis memilih tidak memakai peringatan",
  "Graphic Depictions Of Violence": "Kekerasan grafis",
  "Major Character Death": "Kematian karakter utama",
  "Rape/Non-Con": "Pemerkosaan/tanpa persetujuan",
  "Underage Sex": "Seks di bawah umur",
  "Underage": "Di bawah umur",
};
const SORTS = ["Favorit terbanyak", "Follow terbanyak", "Chapter terbanyak", "Kata terbanyak", "Terbaru diperbarui"];

const PALETTE: { bg: string; fg: string; spine: string; accent: string }[] = [
  { bg: "#2e1a47", fg: "#ffffff", spine: "#1b0f2b", accent: "#f9bcd8" },
  { bg: "#5b3a8e", fg: "#ffffff", spine: "#412869", accent: "#fbd3e6" },
  { bg: "#8a6bb8", fg: "#ffffff", spine: "#6a4d97", accent: "#ffffff" },
  { bg: "#1f1a24", fg: "#ffffff", spine: "#0f0c13", accent: "#f4a3c9" },
  { bg: "#c22f74", fg: "#ffffff", spine: "#8f2056", accent: "#e6d8f7" },
  { bg: "#ec5a9c", fg: "#ffffff", spine: "#c93f80", accent: "#ffffff" },
  { bg: "#f7a8cc", fg: "#5e1440", spine: "#e583af", accent: "#ffffff" },
  { bg: "#3d2a5c", fg: "#ffffff", spine: "#281a40", accent: "#f9bcd8" },
  { bg: "#d6336c", fg: "#ffffff", spine: "#a8234f", accent: "#e6d8f7" },
];

type Book = {
  n: number; ti: string; a: string; r: number; done: boolean; ch: number; cht: string;
  words: number; kudos: number; hits: number; bm: number; cm: number;
  upd: string; updKey: number; tags: number[]; tagNames: string[]; rels: string[];
  genre: string; chars: string; syn: string; synEn: string; series: string; warn: string; cat: string; url: string; c: number; hay: string; cover: string;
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
  const tagNames = r[12] ? [r[12]] : [];
  const tags = tagNames.map(() => -1);
  const rels = r[13] ? [r[13]] : [];
  const h = hash(r[0] + r[1]);
  return {
    n: i + 1, ti: r[0], a: r[1], r: r[2], done: r[3] === 1, ch: r[4], cht: r[5],
    words: r[6], kudos: r[7], hits: r[8], bm: r[9], cm: r[10],
    upd: fmtDate(r[11]), updKey: parseInt(r[11], 10) || 0, tags, tagNames, rels,
    syn: r[14], synEn: r[15], series: r[16], warn: r[17], cat: r[18],
    cover: "", url: "", c: h % PALETTE.length, genre: r[12], chars: r[13],
    hay: (r[0] + " " + r[1] + " " + tagNames.join(" ") + " " + rels.join(" ") + " " + r[16]).toLowerCase(),
  };
}
const IDS: string[] = ["8492593", "9769669", "9604391", "10695298", "5951993", "8572111", "5484719", "5589944", "5945779", "13440292", "5794312", "5329089", "5760566", "13013379", "9570102", "5305563", "5504794", "7093563", "8065655", "9513000", "6115833", "8479108", "7190011", "8720871", "6680836", "14384644", "6266689", "9205130", "5268388", "8030434", "12499731", "8620869", "9491173", "12348240", "14400398", "9310391", "9914485"];
const BOOKS: Book[] = ROWS.map(mkBook);
BOOKS.forEach((b) => { b.cover = ""; });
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
    <div className={"bk-cover bk-txt" + (big ? " big" : "")} style={{ borderTopColor: p.bg }}>
      <div className="bk-tpair" style={{ color: p.bg }}>{b.rels[0] || ""}</div>
      <div className="bk-tti" style={{ fontSize: big ? coverFont(b.ti) + 3 : coverFont(b.ti) - 1 }}>{b.ti}</div>
      <div className="bk-tta">{b.a}</div>
      <div className="bk-tst" style={{ background: p.bg }}>{b.done ? "Selesai" : "Berlanjut"}</div>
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
          <div className="bk-dmeta"><b>Penulis:</b> {b.a}</div>
          {b.rels.length ? <div className="bk-dmeta"><b>Pairing:</b> {b.rels[0]}</div> : null}
          <div className="bk-dmeta"><b>Status:</b> {b.done ? "Selesai" : "Berlanjut (belum tamat)"} · {b.cht} chapter</div>
          <div className="bk-dmeta"><b>Rating:</b> {RATINGS[b.r] || RATINGS[4]}</div>
          {b.genre ? <div className="bk-dmeta"><b>Genre:</b> {b.genre.split("/").join(" / ")}</div> : null}
          <div className="bk-dmeta"><b>Jumlah kata:</b> {fmtNum(b.words)}</div>
          <div className="bk-dmeta"><b>Favorit:</b> ★ {fmtNum(b.kudos)} · <b>Follow:</b> {fmtNum(b.hits)}</div>
          <div className="bk-dmeta"><b>Review:</b> {fmtNum(b.bm)}</div>
          <div className="bk-dmeta"><b>Diperbarui:</b> {b.upd}{b.series ? " · " : ""}{b.series ? <span><b>Dipublikasikan:</b> {b.series}</span> : null}</div>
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
          {!orig && b.syn ? <div className="bk-note">Diterjemahkan ke bahasa Indonesia dari ringkasan penulis di FanFiction.net.</div> : null}
        </div>
      ) : null}
      {b.rels.length ? (
        <div className="bk-dtags"><div className="bk-lbl">Pairing</div>{b.rels.map((t, i) => <span key={i} className="bk-tag coral">{t}</span>)}</div>
      ) : null}
      {b.tagNames.length ? (
        <div className="bk-dtags"><div className="bk-lbl">Genre</div>{b.tagNames.map((t, i) => <span key={i} className="bk-tag">{t}</span>)}</div>
      ) : null}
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
      <div className="bk-tpairline">{b.rels[0] || ""}</div>
      <div className="bk-foot"><span>{b.cht} ch · {fmtNum(b.words)} kata</span><span className="bk-like">★ {fmtNum(b.kudos)}</span></div>
    </button>
  );
}

function Catalog() {
  const [q, setQ] = useState("");
  const [st, setSt] = useState(-1);
  const [sort, setSort] = useState(0);
  const [shown, setShown] = useState(BATCH);
  const [selN, setSelN] = useState<number | null>(null);
  const sentinel = useRef<HTMLDivElement | null>(null);
  const shelfRef = useRef<HTMLDivElement | null>(null);
  const detailRef = useRef<HTMLDivElement | null>(null);
  const [cols, setCols] = useState(3);

  const tagOpts = useMemo(() => {
    const cnt = new Map<string, number>();
    BOOKS.forEach((b) => b.genre.split("/").filter(Boolean).forEach((g) => cnt.set(g, (cnt.get(g) || 0) + 1)));
    return [...cnt.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, []);
  const [genre, setGenre] = useState("");
  const [pair, setPair] = useState("");
  const pairOpts = useMemo(() => {
    const cnt = new Map<string, number>();
    BOOKS.forEach((b) => { const p = b.rels[0] || ""; if (p) cnt.set(p, (cnt.get(p) || 0) + 1); });
    return [...cnt.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, []);

  const list = useMemo(() => {
    const words = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const out = BOOKS.filter((b) =>
      (genre === "" || b.genre.split("/").includes(genre)) &&
      (pair === "" || b.rels[0] === pair) &&
      (st < 0 || (st === 1 ? b.done : !b.done)) &&
      words.every((w) => b.hay.includes(w)));
    if (sort === 1) out.sort((a, b) => b.hits - a.hits || b.kudos - a.kudos);
    else if (sort === 2) out.sort((a, b) => b.ch - a.ch || b.kudos - a.kudos);
    else if (sort === 3) out.sort((a, b) => b.words - a.words || b.kudos - a.kudos);
    else if (sort === 4) out.sort((a, b) => b.updKey - a.updKey || b.kudos - a.kudos);
    else out.sort((a, b) => b.kudos - a.kudos);
    return out;
  }, [q, genre, pair, st, sort]);

  useEffect(() => { setShown(BATCH); setSelN(null); }, [q, genre, pair, st, sort]);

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
  const filtered = q.trim() !== "" || genre !== "" || pair !== "" || st >= 0;
  return (
    <>
      <div className="bk-tools">
        <input className="bk-search" type="search" value={q} placeholder="Cari judul, penulis, atau genre…" aria-label="Cari fanfic"
          onChange={(e: ChangeEvent<HTMLInputElement>) => setQ(e.target.value)} />
        <div className="bk-filters">
          <select className="bk-select" value={String(sort)} aria-label="Urutkan" onChange={(e: ChangeEvent<HTMLSelectElement>) => setSort(parseInt(e.target.value, 10))}>
            {SORTS.map((s, i) => <option key={i} value={String(i)}>{"Urut: " + s}</option>)}
          </select>
          <select className="bk-select" value={String(st)} aria-label="Filter status" onChange={(e: ChangeEvent<HTMLSelectElement>) => setSt(parseInt(e.target.value, 10))}>
            <option value="-1">Semua status</option>
            <option value="1">Selesai</option>
            <option value="0">Berlanjut</option>
          </select>
          <select className="bk-select" value={pair} aria-label="Filter pairing" onChange={(e: ChangeEvent<HTMLSelectElement>) => setPair(e.target.value)}>
            <option value="">Semua pairing</option>
            {pairOpts.map(([t, c]) => <option key={t} value={t}>{t} ({c})</option>)}
          </select>
          <select className="bk-select" value={genre} aria-label="Filter genre" onChange={(e: ChangeEvent<HTMLSelectElement>) => setGenre(e.target.value)}>
            <option value="">Semua genre</option>
            {tagOpts.map(([t, c]) => <option key={t} value={t}>{t} ({c})</option>)}
          </select>
          {filtered || sort !== 0 ? <button type="button" className="bk-reset" onClick={() => { setQ(""); setGenre(""); setPair(""); setSt(-1); setSort(0); }}>Atur ulang</button> : null}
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
      <div className="bk-popsub">{items.length} fanfic yuri/GL Saki berbahasa Inggris dengan favorit terbanyak di FanFiction.net · ketuk judul untuk melihat detail, atau buka langsung di FanFiction.net</div>
      <div className="bk-poplist">
        {items.map((b, i) => {
          const on = sel === i;
          return (
            <div key={i} className={"bk-popitem" + (on ? " on" : "")}>
              <div className="bk-poprow">
                <span className={"bk-rank" + (i < 3 ? " top" + (i + 1) : "")} style={i < 3 ? undefined : { background: PALETTE[b.c].bg }}>{i + 1}</span>
                <button type="button" className="bk-popmain" onClick={() => setSel(on ? null : i)} aria-expanded={on}>
                  <span className="bk-popti">{b.ti}</span>
                  <span className="bk-popa">{b.a}</span>
                  <span className="bk-popmeta"><span className="bk-popk">★ {fmtNum(b.kudos)} favorit</span><span>{b.cht} chapter</span><span className={"bk-popst" + (b.done ? "" : " wip")}>{b.done ? "Selesai" : "Berlanjut"}</span></span>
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

function Stats() {
  if (!INFO) return null;
  return (
    <>
      <div className="bk-stats">
        <div className="bk-stat"><b>{fmtNum(INFO.total)}</b><small>fanfic di rak</small></div>
        <div className="bk-stat"><b>{14}</b><small>pairing yuri/GL</small></div>
        <div className="bk-stat"><b>{fmtNum(INFO.complete)}</b><small>selesai</small></div>
        <div className="bk-stat"><b>{fmtNum(INFO.wip)}</b><small>berlanjut</small></div>
      </div>
      <div className="bk-range">Favorit {INFO.kr} · chapter {INFO.cr}<br />{SCAN_TXT}</div>
      <div className="bk-help">
        <b>Cara pakai:</b> gulir ke bawah, buku berikutnya muncul sendiri. Ketuk sebuah buku untuk melihat ringkasan (bahasa Indonesia, dengan tombol <i>Lihat asli</i>), rating, genre, statistik, dan tombol <i>Buka di FanFiction.net ↗</i>. Di atas rak ada pencarian, filter pairing, filter status (Selesai/Berlanjut), filter genre, dan pilihan urutan. Daftar <i>Terpopuler</i> ada di bawah rak.
      </div>
    </>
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
      <div className="bk-range">Favorit {INFO.kr} · chapter {INFO.cr}<br />{SCAN_TXT}</div>
      <div className="bk-sect"><span>Tag terpopuler</span><i /></div>
      <div className="bk-toptags">{INFO.top.map(([t, c], i) => <span key={i} className={"bk-tag" + (i % 2 ? " coral" : "")}>{t} · {fmtNum(c)}</span>)}</div>
      <div className="bk-sect"><span>Rak fanfic</span><i /></div>
      <div className="bk-toc">
        {shelves.map((x, i) => x.url
          ? <a key={x.key} href={x.url}><span className="bk-tocn" style={{ background: i % 2 ? PINK : BLUE }}>{x.title}</span><small>{x.sub}</small></a>
          : <span key={x.key}><span className="bk-tocn" style={{ background: i % 2 ? PINK : BLUE }}>{x.title}</span><small>{x.sub}</small></span>)}
      </div>
      <div className="bk-help">
        <b>Cara pakai:</b> buka salah satu rak, lalu gulir ke bawah. Buku berikutnya muncul sendiri. Ketuk sebuah buku untuk melihat ringkasan (bahasa Indonesia, dengan tombol <i>Lihat asli</i>), rating, tag, dan tombol <i>Buka di FanFiction.net ↗</i>. Di tiap rak ada pencarian, filter status (Selesai/Berlanjut), filter tag, dan pilihan urutan.
      </div>
    </>
  );
}

const CSS = [
  ".bk-root{font-family:" + FONT + ";color:" + INK + ";background-color:" + PAPER + ";background-image:radial-gradient(rgba(91,58,142,0.13) 1.4px, transparent 1.6px),radial-gradient(rgba(236,90,156,0.12) 1.2px, transparent 1.5px);background-size:18px 18px,18px 18px;background-position:0 0,9px 9px;padding:10px 8px 18px;border-radius:22px;display:flex;flex-direction:column;gap:12px}",
  ".bk-banner{position:relative;border-radius:26px;background:linear-gradient(135deg,#efe7fa 0%,#ffffff 55%,#ffe4f0 100%);border:2px solid #dccff0;box-shadow:0 8px 22px rgba(91,58,142,0.14);padding:18px 18px 16px;overflow:hidden}",
  ".bk-banner:before{content:'';position:absolute;right:-40px;top:-50px;width:190px;height:190px;border-radius:50%;background:radial-gradient(circle,rgba(236,90,156,0.28) 0 38%,transparent 39%),radial-gradient(rgba(236,90,156,0.55) 2px,transparent 2.5px);background-size:100% 100%,10px 10px;pointer-events:none}",
  ".bk-banner:after{content:'';position:absolute;left:-30px;bottom:-60px;width:150px;height:150px;border-radius:50%;border:3px dashed rgba(91,58,142,0.35);pointer-events:none}",
  ".bk-kicker{position:relative;display:inline-block;background:" + PINK + ";color:#ffffff;font-weight:800;font-size:11px;letter-spacing:1.6px;padding:4px 12px;border-radius:999px;box-shadow:0 2px 6px rgba(194,47,116,0.3)}",
  ".bk-title{position:relative;font-family:" + DISPLAY + ";font-weight:900;font-size:30px;line-height:1.1;margin-top:10px;color:" + BLUE_D + ";letter-spacing:0.2px;overflow-wrap:anywhere}",
  ".bk-sub{position:relative;font-size:13px;font-weight:700;margin-top:6px;color:#3a4566}",
  ".bk-nav{border:2px solid #dccff0;border-radius:18px;background:#ffffff;box-shadow:0 4px 12px rgba(91,58,142,0.10)}",
  ".bk-navbtn{width:100%;display:flex;justify-content:space-between;gap:8px;align-items:center;cursor:pointer;border:none;background:transparent;padding:10px 14px;font-size:13.5px;font-weight:800;color:" + BLUE_D + ";text-align:left;font-family:inherit}",
  ".bk-navlist{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px;padding:0 10px 10px}",
  ".bk-navitem{display:flex;flex-direction:column;gap:1px;padding:7px 10px;border:1.5px solid #e2d8f1;border-radius:12px;text-decoration:none;color:" + INK + ";font-size:12.5px;font-weight:800;background:#f7f3fc}",
  ".bk-navitem small{font-weight:600;font-size:11px;color:#5b6585}",
  ".bk-navitem.cur{background:" + BLUE + ";color:#ffffff;border-color:" + BLUE + "}",
  ".bk-navitem.cur small{color:#efe7fa}",
  ".bk-tools{display:flex;flex-direction:column;gap:8px;border:2px solid #dccff0;border-radius:18px;background:#ffffff;padding:10px;box-shadow:0 4px 12px rgba(91,58,142,0.10)}",
  ".bk-search{width:100%;box-sizing:border-box;border:2px solid " + BLUE + ";border-radius:12px;padding:10px 12px;font-size:15px;font-family:inherit;color:" + INK + ";background:#f7f3fc;outline:none}",
  ".bk-filters{display:flex;gap:8px;flex-wrap:wrap}",
  ".bk-select{flex:1 1 140px;min-width:0;border:2px solid #ffc9e0;border-radius:12px;padding:8px 10px;font-size:13.5px;font-weight:700;font-family:inherit;color:" + INK + ";background:#fff5fa}",
  ".bk-reset{cursor:pointer;border:2px solid " + PINK + ";border-radius:12px;padding:8px 12px;font-size:13px;font-weight:800;font-family:inherit;color:" + PINK_D + ";background:#ffffff}",
  ".bk-count{font-size:12px;font-weight:700;color:#5b6585}",
  ".bk-shelf{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:18px 10px;padding:16px 10px 14px;border:2px dotted " + BLUE + ";border-radius:18px;background:linear-gradient(180deg,#f2ecfa 0%,#ffffff 100%);align-items:start}",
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
  ".bk-none{border:2px dashed " + PINK + ";border-radius:16px;padding:16px;text-align:center;font-size:13.5px;font-weight:700;background:#fff5fa}",
  ".bk-tile.on{border-bottom-color:" + PINK + "}",
  ".bk-tile.on .bk-cover{box-shadow:0 0 0 3px " + PINK + ",3px 4px 9px rgba(15,30,60,0.28)}",
  ".bk-detail{grid-column:1 / -1;position:relative;width:100%;background:" + PAPER + ";border-radius:20px;border:3px solid " + BLUE + ";padding:12px 14px 16px;box-sizing:border-box;display:flex;flex-direction:column;gap:12px;box-shadow:0 6px 18px rgba(91,58,142,0.18);margin:2px 0 6px;scroll-margin:12px}",
  ".bk-dhead{display:flex;justify-content:space-between;align-items:center;gap:8px}",
  ".bk-dlbl{font-size:11px;font-weight:900;letter-spacing:1.2px;text-transform:uppercase;color:" + BLUE_D + "}",
  ".bk-close2{align-self:center}",
  ".bk-morewrap{display:flex;justify-content:center;padding:2px 0}",
  ".bk-more{cursor:pointer;border:2px solid " + BLUE + ";border-radius:999px;padding:10px 22px;font-size:14px;font-weight:900;font-family:inherit;color:#ffffff;background:" + BLUE + ";box-shadow:0 3px 8px rgba(91,58,142,0.3)}",
  ".bk-close{align-self:flex-end;cursor:pointer;border:none;background:" + BLUE + ";color:#ffffff;border-radius:10px;padding:7px 12px;font-size:13px;font-weight:800;font-family:inherit}",
  ".bk-dtop{display:grid;grid-template-columns:120px 1fr;gap:14px;align-items:start}",
  ".bk-dcover{min-width:0}",
  ".bk-dinfo{min-width:0;display:flex;flex-direction:column;gap:3px}",
  ".bk-dti{font-family:" + DISPLAY + ";font-weight:900;font-size:19px;line-height:1.2;color:" + BLUE_D + ";overflow-wrap:anywhere;margin-bottom:4px}",
  ".bk-dmeta{font-size:13px;line-height:1.4}",
  ".bk-lbl{font-size:11px;font-weight:900;letter-spacing:1.2px;text-transform:uppercase;color:" + PINK_D + ";margin-bottom:3px}",
  ".bk-syn{border:2px solid " + PINK + ";border-radius:16px;background:#fff5fa;padding:10px 12px;font-size:14px;line-height:1.5}",
  ".bk-synhead{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px}",
  ".bk-synhead .bk-lbl{margin-bottom:0}",
  ".bk-orig{cursor:pointer;border:1.5px solid " + PINK + ";border-radius:999px;padding:3px 10px;font-size:11.5px;font-weight:800;font-family:inherit;color:" + PINK_D + ";background:#ffffff;white-space:nowrap}",
  ".bk-synp{margin:0 0 6px;white-space:pre-line;overflow-wrap:anywhere}.bk-synp:last-child{margin-bottom:0}",
  ".bk-dtags{display:flex;flex-wrap:wrap;gap:6px;align-items:center}",
  ".bk-dtags .bk-lbl{width:100%}",
  ".bk-tag{font-size:12px;font-weight:800;border-radius:999px;padding:3px 10px;background:#ece3f8;color:" + BLUE_D + ";border:1.5px solid rgba(91,58,142,0.25)}",
  ".bk-tag.coral{background:#ffe0ee;color:" + PINK_D + ";border-color:#ffc9e0}",
  ".bk-open{display:block;text-align:center;padding:12px 14px;border-radius:14px;background:" + PINK + ";color:#ffffff;font-size:15px;font-weight:900;text-decoration:none;box-shadow:0 3px 8px rgba(194,47,116,0.35)}",
  ".bk-stats{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}",
  ".bk-stat{border:2px solid #dccff0;border-radius:18px;background:#ffffff;box-shadow:0 4px 10px rgba(91,58,142,0.10);text-align:center;padding:9px 4px}",
  ".bk-stat b{display:block;font-family:" + DISPLAY + ";font-weight:900;font-size:22px;color:" + BLUE_D + "}",
  ".bk-stat small{font-size:11px;font-weight:700;color:#3a4566}",
  ".bk-range{text-align:center;font-size:13px;font-weight:800;color:#3a4566;line-height:1.5}",
  ".bk-sect{display:flex;align-items:center;gap:10px;margin:4px 0 0}",
  ".bk-sect span{font-family:" + DISPLAY + ";font-weight:900;font-size:17px;background:#ffffff;color:" + BLUE_D + ";border:2px solid " + BLUE + ";box-shadow:0 3px 8px rgba(91,58,142,0.16);padding:4px 16px;border-radius:999px}",
  ".bk-sect i{flex:1;height:0;border-top:3px dotted " + PINK + "}",
  ".bk-toptags{display:flex;flex-wrap:wrap;gap:6px}",
  ".bk-toc{display:grid;grid-template-columns:1fr;gap:7px}",
  ".bk-toc a,.bk-toc>span{display:flex;justify-content:space-between;gap:8px;align-items:center;padding:8px 12px;border:2px solid #dccff0;border-radius:14px;background:#ffffff;color:" + INK + ";text-decoration:none;font-weight:800;font-size:13.5px;box-shadow:0 3px 8px rgba(91,58,142,0.08)}",
  ".bk-toc small{font-weight:600;color:#5b6585;font-size:11.5px;text-align:right}",
  ".bk-tocn{font-family:" + DISPLAY + ";font-weight:900;color:#ffffff;border-radius:6px 10px 10px 6px;padding:3px 10px;white-space:nowrap;box-shadow:inset 3px 0 0 rgba(0,0,0,0.15)}",
  ".bk-help{border:2px solid #dccff0;border-radius:18px;background:#ffffff;padding:10px 12px;font-size:13px;line-height:1.5}",
  ".bk-credit{border:2px solid #dccff0;border-radius:18px;background:#ffffff;padding:10px 12px;font-size:13px;font-weight:800;text-align:center}",
  ".bk-credit a{color:" + BLUE_D + "}",
  ".bk-note{font-weight:500;font-size:11.5px;color:#5b6585;margin-top:3px}",
  ".bk-pop{display:flex;flex-direction:column;gap:8px;margin-top:4px}",
  ".bk-popsub{font-size:12.5px;font-weight:700;color:#5b6585;text-align:center}",
  ".bk-poplist{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:7px}",
  ".bk-popitem{display:block;border:2px solid #dccff0;border-radius:16px;background:#ffffff;box-shadow:0 3px 8px rgba(91,58,142,0.08);overflow:hidden}",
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
  ".bk-popst{border-radius:999px;padding:0 7px;background:#ece3f8;color:" + BLUE_D + "}",
  ".bk-popst.wip{background:#ffe0ee;color:" + PINK_D + "}",
  ".bk-poplink{display:block;text-align:center;text-decoration:none;font-size:11px;font-weight:900;line-height:1.2;color:#ffffff;background:" + PINK + ";border-radius:12px;padding:7px 4px;box-shadow:0 2px 6px rgba(194,47,116,0.3)}",
  ".bk-popitem .bk-detail{margin:0 6px 8px;width:auto}",
  "@media (min-width: 600px){.bk-shelf{grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:22px 14px}.bk-detail{max-width:760px;justify-self:center}.bk-dtop{grid-template-columns:160px 1fr}.bk-stats{grid-template-columns:repeat(4,1fr)}}",
  "@media (min-width: 760px){.bk-toc{grid-template-columns:1fr 1fr}.bk-root{padding:16px}.bk-title{font-size:36px}}",
  "@media (max-width: 360px){.bk-shelf{grid-template-columns:repeat(2,1fr)}.bk-dtop{grid-template-columns:100px 1fr}}",
  ".bk-real{padding:0;background:#efe7fa}",
  ".bk-cimg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}",
  ".bk-cgimg{position:absolute;left:6px;bottom:6px;background:rgba(46,26,71,0.82);color:#ffffff;z-index:1}",
  ".bk-txt{background:linear-gradient(180deg,#ffffff 0%,#fbf7ff 100%);border:1.5px solid #e2d8f1;border-top:6px solid " + BLUE + ";box-shadow:2px 3px 8px rgba(15,30,60,0.16);padding:10px 8px 8px 10px;align-items:flex-start;justify-content:flex-start;gap:5px;color:" + INK + "}",
  ".bk-txt.big{padding:16px 10px 12px 12px}",
  ".bk-tpair{font-size:10px;font-weight:900;letter-spacing:0.3px;line-height:1.2}",
  ".bk-tti{font-family:" + DISPLAY + ";font-weight:900;line-height:1.2;color:" + BLUE_D + ";overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden}",
  ".bk-tta{font-size:10.5px;font-weight:700;color:#5b6585;overflow-wrap:anywhere}",
  ".bk-tst{margin-top:auto;font-size:9.5px;font-weight:800;color:#ffffff;border-radius:999px;padding:2px 7px}",
  ".bk-tpairline{font-size:10.5px;font-weight:800;color:" + PINK_D + ";line-height:1.2}",
  ".bk-tile.on .bk-txt{box-shadow:0 0 0 3px " + PINK + ",2px 3px 8px rgba(15,30,60,0.16)}",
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
        {NAV.length > 1 ? <ShelfNav /> : null}
        {INFO ? <Stats /> : null}
        {BOOKS.length ? <Catalog /> : null}
        <Popular />
        {NAV.length > 1 ? <ShelfNav /> : null}
        <footer className="bk-credit">
          <div>Sumber: <a href={SITE} target="_blank" rel="noopener noreferrer">{SITE_LABEL}</a> ↗</div>
          <div className="bk-note">Katalog ini hanya memuat data singkat tiap fanfic (judul, penulis, rating, genre, ringkasan, jumlah chapter dan statistik). Isi ceritanya tidak disalin; untuk membaca, buka karya tersebut di FanFiction.net.</div>
        </footer>
      </div>
    </Page>
  );
}
