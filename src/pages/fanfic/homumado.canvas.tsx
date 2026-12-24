import { Page, useState, useEffect, useMemo, useRef, type ChangeEvent } from "grok/canvas";

type Row = [string, string, number, number, number, string, number, number, number, number, number, string, string, string, string, string, string, string, string];
type Nav = { key: string; title: string; sub: string; url: string; current: boolean };

const TITLE = "Rak Fanfic HomuMado (Madoka Magica)";
const SUMMARY = "Katalog 48 fanfic populer Homura × Madoka dari FanFiction.net dengan minimal 3 chapter, plus daftar Terpopuler.";
const HEAD = "Rak Fanfic HomuMado (Madoka Magica)";
const SUB = "48 fanfic populer · minimal 3 chapter · Homura A. × Madoka K. · bahasa Inggris";
const INFO: { total: number; shelves: number; complete: number; wip: number; kr: string; cr: string; scanned: number; all: string; top: [string, number][] } | null = {"total":48,"shelves":1,"complete":16,"wip":32,"kr":"2–558","cr":"3–161","scanned":162,"all":"162","top":[]};
const NAV: Nav[] = [];
const TAGS: string[] = [];
const RELS: string[] = [];
const ROWS: Row[] = [["cat's cradle","rumiberri",2,0,31,"31",222744,558,597,476,0,"171021","Hurt/Comfort/Friendship","[Madoka K., Homura A.]","Mereka bilang kucing punya sembilan nyawa, tapi bagi Homura, rasanya dia sudah hidup sembilan terlalu lama. Mungkin kali ini, dia akhirnya bisa melakukan segalanya dengan benar dan menyelamatkan Madoka. Namun, satu-satunya masalah, seperti biasa, adalah mencapainya. [Pembangunan lambat] [akhirnya MadokaxHomura] [Jangan khawatir karakter lain juga ada di sini] [AU] [Meong] [Tidak Ada Pemberontakan]","They say a cat has nine lives, but for Homura, it feels like she has lived nine too many. Maybe this time, she'll finally get everything right and save Madoka. The only problem though, like always, is getting there. [Slow build up] [eventual MadokaxHomura] [Don'tworrytheothercharactersareinheretoo] [AU][Meow][No Rebellion]","25 Jan 2014","",""],["cautious steps","rumiberri",2,0,17,"17",129542,330,350,255,0,"180430","","[Madoka K., Homura A.]","karena kehidupan mengajarkannya untuk tidak terlalu naif, jadi wajar saja, butuh waktu lebih lama baginya untuk jatuh (jatuh cinta) [AU] [No Magic] [Sekuel ke 10 langkah]","because life taught her not to be so naive, so naturally, it would take her longer to fall (in love) [AU][No Magic][Sequel to 10 steps]","13 Apr 2014","",""],["Spider Lilies","Masterdramon",2,1,12,"12",92978,280,271,143,0,"181228","Romance/Angst","[Madoka K., Homura A.] [Sayaka M., Kyoko S.]","Sejak dia dipindahkan ke kelas, Madoka Kaname penasaran dengan gadis berambut hitam yang sepertinya memperhatikannya seperti elang. Meskipun mereka sudah menjadi teman dekat, dia merasakan Homura menyembunyikan sesuatu darinya - sesuatu yang menggerogoti temannya seperti penyakit. Madoka bertekad untuk mencari tahu kebenarannya...dan kunjungan ke rumah bibinya mungkin adalah kesempatan yang dia butuhkan.","Ever since she transferred into class, Madoka Kaname has been curious about the raven-haired girl who seems to watch her like a hawk. Though they've grown to be close friends, she senses Homura is keeping something from her - something gnawing away at her friend like a disease. Madoka's determined to find out the truth...and a trip to her aunt's may be just the chance she needs.","17 Des 2017","",""],["to eternity","rumiberri",2,1,4,"4",46360,254,115,52,0,"150111","","[Madoka K., Homura A.]","Homura, Madoka, dan proses pelepasan. [Super AU!] [Berpusat pada Homura]","Homura, Madoka, and the process of letting go. [Super AU!][Homura-centric]","15 Mar 2014","",""],["Kreise der Spiralen","MayaMerci",1,0,15,"15",96674,186,265,84,0,"261101","Supernatural/Drama","[Homura A., Madoka K.] Sayaka M., Kyubey","Dia mengatur ulang... hanya untuk mengetahui bahwa dia bukan gadis penyihir lagi. Kini, Akemi Homura hanyalah seorang gadis manusia yang menderita penyakit jantung, penglihatan buruk, dan masalah mental yang serius. Dengan kerugian yang begitu kejam kali ini, apakah dia masih bisa menyelamatkan Madoka dari nasibnya?","She resets... only to find out she's not a magical girl anymore. Now, Akemi Homura's just a human girl with heart disease, bad eyesight, and serious mental issues. With such a cruel disadvantage this time around, can she still save Madoka from her fate?","28 Jun 2013","",""],["Les Fleurs du Mal","Masterdramon",2,1,19,"19",221009,144,137,191,0,"220410","Romance/Drama","[Homura A., Madoka K.] [Sayaka M., Kyoko S.]","\"Ada wanita yang menginspirasi Anda dengan keinginan untuk menaklukkan mereka dan mendapatkan kesenangan Anda dari mereka; tapi yang satu ini hanya memenuhi Anda dengan keinginan untuk mati perlahan di bawah tatapannya.\" -Charles Baudelaire. Sekuel langsung dan kesimpulan dari \"Spider Lilies.\"","\"There are women who inspire you with the desire to conquer them and to take your pleasure of them; but this one fills you only with the desire to die slowly beneath her gaze.\" - Charles Baudelaire. The direct sequel and conclusion to \"Spider Lilies.\"","21 Mar 2021","",""],["The Road to Recovery","TTGL Machine",1,0,4,"4",19342,106,146,25,0,"171130","Hurt/Comfort/Family","[Madoka K., Homura A.] Junko K.","Setelah jangka waktu yang tak terhitung jumlahnya, Homura akhirnya menemukan cara untuk mengalahkan Walpurgisnacht dan mencegah Madoka tertular. Namun waktu terus bergerak maju, dan Homura menyadari bahwa menyesuaikan diri kembali dengan masyarakat setelah mengenang bulan yang sama berulang kali tidaklah mudah. Apalagi jika satu langkah salah bisa berakibat kematian Madoka.","After countless timelines, Homura finally found a way to defeat Walpurgisnacht and prevent Madoka from contracting. Time however, continues to move forward, and Homura finds that re-adjusting to society after reliving the same month over and over again isn't so easy. Especially when one wrong move could mean Madoka's death.","20 Sep 2017","",""],["Country of Sweets","Bong Bong Bong",2,0,8,"8",60409,92,103,45,0,"180617","Romance/Humor","[Homura A., Madoka K.] [Kyoko S., Sayaka M.]","[Pasca Pemberontakan] [Berkelanjutan] Di Silla, pada tengah malam, matahari bersinar terang. Di dunia Homura, semua orang menjalani kehidupan sehari-harinya. Madoka tersenyum, Sayaka tertawa, Kyoko makan, Mami melihat, Nagisa tidur. Dunia baik-baik saja. Tidak ada bedanya di mana Anda berada atau di mana Anda ingin berada. Dan tidak perlu berjuang untuk kebahagiaan. Tidak pernah ada. Cinta tidak mengenal keselamatan lain.","[Post-Rebellion] [Ongoing] In Silla, at midnight, the sun shines bright. In Homura's world, everyone leads their everyday lives. Madoka smiles, Sayaka laughs, Kyoko eats, Mami sees, Nagisa sleeps. All's right with the world. It makes no difference where you are or where you'd like to be. And there is no need to strive for happiness. There never was. Love knows no other salvation.","19 Nov 2014","",""],["Cinnamon and Spears","Serie11",2,0,10,"10",17367,80,101,49,0,"140621","Romance/Friendship","[Sayaka M., Kyoko S.] [Madoka K., Homura A.]","Sayaka bekerja di kedai kopi. Kyouko kadang-kadang datang. Sayaka tidak ingin berurusan apa pun dengan gadis berambut merah itu, kecuali fakta kecil bahwa dia mengira dia jatuh cinta padanya.","Sayaka works in a coffee shop. Kyouko comes in sometimes. Sayaka doesn't want anything to do with the red haired girl, except for the not-so-small fact that she thinks she's falling in love with her.","23 Mar 2014","",""],["Sleepover at Homura's Place","BlueDragonIsAwesome",2,0,5,"5",26835,77,91,31,0,"190524","Romance","[Madoka K., Homura A.]","Homura mengajak Madoka menginap di apartemennya dengan harapan bisa lebih dekat dengannya. Apa yang mungkin salah?","Homura invites Madoka to a sleepover at her apartment with the hopes that she can become closer to her. What could possibly go wrong?","10 Des 2018","",""],["Days in a Gilded Cage","HiddenArch",2,0,44,"44",235747,77,92,55,0,"230417","Romance/Hurt/Comfort","[Madoka K., Homura A.] [Sayaka M., Kyoko S.]","Fanfic Madoka Magica Pasca-pemberontakan di mana kita melihat kehidupan sehari-hari Holy Quintet dan teman-temannya. Melihat hubungan yang terjalin, masalah yang muncul dan iblis berusaha melindungi Madoka. Kenangan yang sepertinya kembali, janji-janji yang kini terlupakan, dan Homura yang sangat stabil berusaha menjaga semuanya tetap bersama.","A Madoka Magica Post-rebellion fanfic in which we see the day to day lives of the Holy Quintet and friends. Seeing the relationships that form, the problems that arise and the devil trying to protect Madoka. Memories that seem to come back, promises now forgotten, and a perfectly stable Homura trying to keep everything together.","28 Agu 2022","",""],["保無樂道八夢 (Homura-chan)","Bong Bong Bong",1,1,161,"161",238544,75,69,93,0,"190401","Friendship/Family","[Madoka K., Homura A.] Kyoko S., Nagisa M.","[Pasca Pemberontakan] [Lengkap] Apakah kebahagiaan sejati itu?","[Post-Rebellion] [Complete] What is true happiness?","11 Feb 2017","",""],["Heartache","Shades 0f Dawn",2,0,4,"4",40630,74,103,19,0,"150418","Romance/Drama","[Homura A., Madoka K.] Sayaka M., Kyoko S.","Kalahkan Walpurgisnacht tanpa tertular Madoka. Jaga agar semua orang tetap hidup. Begitulah seharusnya rencana Homura berjalan. Dan sebelum iterasi ke-100, dia akhirnya berhasil. Namun bertualang ke perairan yang tidak diketahui memiliki risiko dan bahaya tersendiri, dan Homura mulai belajar bahwa rantai nasib tidak mudah terombang-ambing. [HomuMado] [PSP Happy Ending AU] [Bisakah kamu memperjuangkan akhir yang bahagia ini?]","Beat Walpurgisnacht without Madoka contracting. Keep everyone else alive. That was how Homura's plan should've gone. And before the 100th iteration, she finally succeeds. But venturing into unknown waters has its own risks and dangers, and Homura begins to learn that the chains of fate are not so easily swayed. [HomuMado][PSP Happy Ending AU][Can you fight for this happy ending?]","16 Jan 2015","",""],["Seeing Clearly","SarahLia",2,0,29,"29",163795,68,82,85,0,"210616","Romance/Tragedy","[Mami T., Kyoko S.] [Madoka K., Homura A.]","Saat Homura Akemi melanjutkan upayanya untuk menyelamatkan Madoka Kaname dari kematian sambil bergulat dengan masalahnya sendiri, sebuah pertemuan kebetulan mempertemukan kembali Mami Tomoe dengan teman lama dan muridnya Kyouko Sakura. Pertikaian ini membuat mereka berdua bekerja sama lagi, saat mereka mencoba untuk tidak hanya menghadapi gadis penyihir lain yang membuat masalah tetapi juga perasaan yang muncul di antara mereka.","As Homura Akemi continues in her quest to save Madoka Kaname from death while grappling with problems of her own, a chance meeting reunites Mami Tomoe with her old friend and student Kyouko Sakura. This run-in finds them two of them working together again, as they try to deal not only with other magical girls making trouble but the feelings that spring up between them.","9 Jun 2020","",""],["A Red Umbrella","DevinTowerwood",1,1,4,"4",8601,65,31,16,0,"201029","Romance/Angst","[Homura A., Madoka K.]","Homura telah mengulang waktu selama setahun terakhir, dan dia kelelahan. Dia sangat kelelahan sehingga dia bahkan tidak menyadari bahwa Madoka jatuh cinta padanya dan bersikap sangat jelas tentang hal itu. Ini dimainkan untuk ditertawakan.","Homura has been looping time for the past year, and she's exhausted. She's so exhausted she hasn't even noticed that Madoka is in love with her and being really obvious about it. This is played for laughs.","22 Okt 2020","",""],["Fading Fast","Shades 0f Dawn",2,0,13,"13",140064,64,78,73,0,"141102","Adventure/Romance","[Kyoko S., Sayaka M.] [Homura A., Madoka K.]","Apakah Anda puas dengan akhir cerita ini? Homura, Kyouko, dan Mami hidup terus setelah kematian teman-teman mereka. Namun saat hantu menyelimuti Kota Mitakihara, tidak lama kemudian keputusasaan pun muncul. Hingga sosok misterius muncul dengan tawaran yang tidak bisa ditolak oleh gadis penyihir. Mungkinkah ini terlalu bagus untuk menjadi kenyataan? Akankah mereka bisa berdamai dengan diri mereka sendiri dan menemukan kebahagiaan yang mereka dambakan?","Are you content with this ending? Homura, Kyouko, and Mami live on after the death of their friends. But as the wraiths envelop Mitakihara City, it isn't long before despair sets in. That is, until a mysterious figure appears with an offer the magical girls can't refuse. Could this be too good to be true? Will they come to terms with themselves and find the happiness they long for?","2 Jan 2013","",""],["What is Love?","Lynx You Nerd",3,1,7,"7",20041,63,35,29,0,"131122","Angst/Romance","[Homura A., Madoka K.]","Madoka dan Homura menyesuaikan diri untuk hidup bersama, dan akhirnya bahagia ketika Madoka mengungkapkan bahwa dia tahu lebih banyak daripada yang dia ungkapkan. MadoHomu","Madoka and Homura adjust to living together, and finally settle into happiness when Madoka reveals she knows more than she was letting on. MadoHomu","18 Nov 2013","",""],["Mayn't Change the World","Dessert Maniac",2,1,14,"14",60917,53,54,24,0,"240813","Hurt/Comfort/Romance","[Homura A., Madoka K.] [Mami T., Kyoko S.]","Hasil yang lebih baik: alam semesta alternatif di mana Homura tidak terlalu kacau dan anggota geng lainnya masih hidup. Mereka mungkin tidak bisa mengubah dunia, tapi mereka bisa mengubah diri mereka sendiri dan memikirkan kehidupan sebaik mungkin, dengan harapan mereka tidak akan mati besok. [Plot yang bergerak sangat lambat, introspeksi yang berat.] [POV dekat orang ke-3 bergantian.]","A better outcome: an alternate universe in which Homura isn't too messed up and the rest of the gang are alive. They may not be able to change the world, but they can change themselves and figure out life as best they can, hoping they won't die tomorrow. [Very slow-moving plot, heavy introspection.] [Alternating 3rd person close POVs.]","15 Agu 2014","",""],["A Mitakihara Midsummer's Melody","Shades 0f Dawn",2,1,4,"4",39303,52,35,35,0,"140209","Humor/Romance","[Sayaka M., Kyoko S.] [Homura A., Madoka K.]","Kolaborasi multi-bab dengan Larkabel - Hari musim panas lainnya bersama Puella Magi di Kota Mitakihara. Kyouko mencoba menarik perhatian Sayaka, Homura merencanakan harinya bersama Madoka, dan Mami yang mengatur semuanya.","A multi-chapter Collab with Larkabel - Just any other summer day with the Puella Magi of Mitakihara City. Kyouko tries to get Sayaka's attention, Homura plans her day with Madoka, and Mami pulls the strings behind it all.","1 Des 2013","",""],["She wore a mask","MadoHomu",2,0,4,"4",5107,40,44,37,0,"131120","Romance/Friendship","[Madoka K., Homura A.]","Dan di balik topeng itu ada hati yang penuh kasih. AU","And behind that mask was a loving heart. AU","15 Okt 2013","",""],["Mitakihara Winter Story Arc","Shades 0f Dawn",2,0,4,"4",42884,39,64,24,0,"141002","Humor/Romance","[Madoka K., Homura A.] [Sayaka M., Kyoko S.]","Gadis penyihir Mitakihara menemukan diri mereka di kabin retret musim dingin selama liburan musim dingin. Terisolasi dari masyarakat, bagaimana mereka menghadapi situasi baru ini? Akankah Madoka belajar bermain ski? Bisakah Sayaka menggunakan keterampilan pemecahan masalahnya? Akankah romansa berkembang seiring tibanya Natal? - Kolaborasi Multi-bab dengan Foxtrot0220.","The Mitakihara magical girls find themselves in a winter retreat cabin during Winter break. Isolated from the rest of society, how will they deal with their new situation? Will Madoka learn how to ski? Can Sayaka put her problem solving skills to use? Will romance thrive as Christmas arrives? - Multi-chapter Collab with Foxtrot0220.","6 Mei 2014","",""],["Remember","qwerty19",0,1,7,"7",10115,39,21,8,0,"210930","Romance/Friendship","[Homura A., Madoka K.] Sayaka M.","Sebuah janji mengikat mereka, dan sebuah keinginan mengabulkannya. Bulu Madoka x Homura.","A promise binds them, and a wish fulfills it. Madoka x Homura fluff.","11 Sep 2021","",""],["MadoHomu Collection","Lynx You Nerd",1,0,15,"15",11878,38,30,24,0,"141202","Romance/Humor","[Homura A., Madoka K.]","Bulu halus MadoHomu dan drabble kecemasan ringan yang terputus, diposting silang dari Tumblr saya. Masing-masing berkisar antara 500 hingga 1500 kata.","Disconnected MadoHomu fluff and light angst drabbles, cross-posted from my Tumblr. Ranging from about 500 to 1500 words each.","28 Okt 2014","",""],["Puella Magi Madoka Magica: Atonement","dancingpasta",2,0,4,"4",38068,36,40,8,0,"220126","Romance/Drama","[Madoka K., Homura A.]","Ini dimulai dengan Madoka yang merindukan kekasihnya dan berakhir dengan hal lain.","It started with Madoka pining on her crush and ended in something else.","24 Nov 2021","",""],["In Saecula Saeculorum","WinterCactus",2,0,9,"9",17366,32,40,19,0,"181103","Romance/Angst","[Homura A., Madoka K.] [Kyoko S., Sayaka M.]","Sebagian besar dunia berada dalam reruntuhan setelah Walpurgisnacht muncul, jauh lebih kuat daripada yang diingat Homura. Mami binasa dalam pertempuran dan perisai Homura hancur. Pertarungan sepihak ini berujung pada perjuangan untuk bertahan hidup setelah kehancuran yang ditimbulkan oleh sang penyihir, mengirim para penyintas ke wilayah yang belum dipetakan.","Much of the entire world lies in ruins after Walpurgisnacht appears, infinitely more powerful than Homura remembers it. Mami perishes in the battle and Homura's shield is shattered. The one-sided battle leads to a struggle for survival in the wake of the destruction wrought by the witch, sending the survivors into uncharted territory.","27 Feb 2017","",""],["Caged Bird","AlphaChaser",0,0,4,"4",6287,29,47,11,0,"180106","Romance/Drama","[Madoka K., Homura A.]","[Pasca-Pemberontakan]MadoHomu yang bertubuh lambat])(Pasangan masa depan) \"Di padang rumput, kamu memberitahuku betapa kamu benci sendirian. Tapi jangan khawatir sayangku Madoka, aku akan membuatmu bahagia, aku akan membuatmu tetap aman, dan aku akan menghancurkan apa pun yang akan menyakitimu. Kamu mungkin, tidak, kamu akan membenciku, tapi aku tidak peduli, karena aku akan mencintaimu tidak peduli seberapa besar kamu menyakitiku.\"","[Post-Rebellion][Slow-build MadoHomu])(Future-pairings) \"In the meadow, you told me how you hated being alone. But don't worry my dear Madoka, I will keep you happy, I will keep you safe, and I will destroy anything that will come to harm you. You might, no you will hate me, but I don't care, because I will love you no matter how much you hurt me.\"","14 Jul 2017","",""],["Unity in Magic","crazyringo",2,0,13,"13",91595,29,26,14,0,"170404","Adventure/Romance","[Mami T., OC] [Homura A., Madoka K.]","Ketika serangkaian peristiwa aneh terjadi di kota Mitakihara, reaksi di antara sedikit orang yang memperhatikannya mencakup penyelidikan - yang pasti bukan penguntitan - terhadap seseorang; percakapan ramah dengan alien kecil berbulu dari luar angkasa; dan mempelajari proses rumit dalam menjalin pertemanan. Oh, dan jangan lupa mengasuh anak. Ditulis bersama dengan Sixelle-of-Fireyness. Silakan R&R!","When a series of weird events happen at the town of Mitakihara, the reactions among the few who notice includes an investigation - definitely not stalking - of an individual; friendly conversations with a furry, little alien from outer space; and learning the delicate process of making friends. Oh, and lets not forget babysitting. Co-written with Sixelle-of-Fireyness. Please R&R!","12 Jul 2014","",""],["Struck","homuyuki",2,0,3,"3",5762,27,34,14,0,"150416","Romance/Supernatural","[Madoka K., Homura A.]","Sungguh lucu betapa persahabatan sederhana bisa berubah menjadi sesuatu yang lebih intim. Madoka Kaname berteman dengan Homura Akemi, tetapi persahabatan mereka mungkin semakin erat setelah kejadian itu.","It's funny how simple friendships can turn into something much intimate. Madoka Kaname befriended Homura Akemi, but their friendship may deepen after that one event.","19 Mei 2014","",""],["I Love You More (Than You'll Ever Know)","Bong Bong Bong",2,0,7,"7",22801,26,27,9,0,"210725","Romance/Suspense","[Madoka K., Homura A.] [Kyoko S., Sayaka M.]","Ketika Homura menyadari bahwa dia mendapatkan kekuatan baru, seluruh pandangannya terhadap situasinya berubah drastis, dan dia berhasil menghidupkan kembali persahabatannya dengan Madoka dan yang lainnya kembali seperti dulu. Namun saat dia berjuang untuk mengendalikan kemampuannya dan memahami sifat sebenarnya dari kekuatannya, dia mulai sadar bahwa tidak semuanya seperti yang terlihat tentang dirinya dan dunia tempat mereka tinggal.","When Homura realises she's gained new powers, her entire outlook on her situation flips on its head, and she manages to rekindle her friendship with Madoka and the rest back to what it once used to be. But as she struggles to control her abilities and understand the true nature of her power, it begins to dawn on her that not all is as it seems about her and the world they live in.","14 Mar 2021","",""],["How Flowers in Futility Bloom","silentmusic16",2,1,5,"5",12326,25,16,10,0,"170425","Drama/Romance","[Kyoko S., Sayaka M.] [Homura A., Madoka K.]","Sayaka dan Kyouko mendapati diri mereka terhenti, tidak mampu bergerak maju dan tidak mampu mundur. Bagaimana mereka bisa menerima satu sama lain ketika, di sekitar mereka, bahaya mengintai? Garis waktu pra-final/Pra-Pemberontakan.","Sayaka and Kyouko find themselves at a standstill, unable to move forward and unable to go backwards. How do they accept one another when, all around them, danger lurks? Pre-final timeline/Pre-Rebellion.","27 Mar 2017","",""],["Clutch","Nagone",3,0,4,"4",2495,16,12,2,0,"131126","Romance/Tragedy","[Madoka K., Homura A.]","Pegang saja aku sampai kita bertemu lagi.","Just hold me until we meet again.","20 Nov 2013","",""],["Puella Magi Piano Quintet","wtfoctagon",2,1,4,"4",4177,15,14,4,0,"150706","Romance/Friendship","[Homura A., Madoka K.] [Kyoko S., Sayaka M.]","Masa muda adalah petualangan yang penuh gejolak. Di dunia tanpa inkubator atau gadis penyihir, Kaname Madoka kembali setelah tiga tahun di luar negeri dan membentuk kwintet piano di sekolahnya dengan bantuan sahabatnya, Miki Sayaka. Serangkaian sketsa di luar urutan kronologis tentang lima gadis yang puas dengan bakat musik dan persahabatan mereka yang sulit.","Youth is a tumultuous adventure. In a world without incubators or magical girls, Kaname Madoka returns after three years abroad and forms a piano quintet at her school with the help of her best friend, Miki Sayaka. A series of vignettes out of chronological order about five girls making do with their musical gifts and rocky friendships.","4 Jul 2015","",""],["Ribbons","XionTheBlackRose",1,1,3,"3",7126,15,9,5,0,"170207","Hurt/Comfort","[Madoka K., Homura A.] Mami T.","Homura sedang sekarat dan dia percaya membiarkan dirinya mati lebih baik daripada memberikan utang rumah sakitnya yang melumpuhkan kepada Madoka. Meskipun pilihan ini menyakitkan bagi teman-temannya, Mami telah memutuskan untuk membantu Homura mencapai beberapa tujuan hidup sebelum dia meninggal. \"Aku tidak ingin kamu mengingatku sebagai orang yang sakit dan hancur. Aku ingin.. Kamu mengingatku.. Sebagai gadis yang kamu cintai. Ambillah ini.. Dan ingatlah aku apa adanya\"","Homura is dying and she believes letting herself die is better than giving her crippling hospital debt to Madoka. Despite the pain this choice is causing her friends, Mami has decided to help Homura achieve some life goals before she dies. \"I don't want you to remember me as sick and broken. I want.. You to remember me.. As the girl you loved. Take these.. And remember me as I was\"","26 Jan 2017","",""],["Yuuta Magica","XMinerCobra",2,1,12,"12",55797,14,16,12,0,"151213","Fantasy/Humor","[Homura A., Madoka K.] OC","Homura selalu percaya dirinya berkepala dingin, tenang, dan tenang. Begitulah yang terjadi sampai dia bertemu dengannya. Dia membutuhkan lebih banyak Morning Rescue untuk menghilangkan kebingungannya tentang apa yang sedang terjadi. PERINGATAN: fanfiction ini dibuat dari crack. Menyelesaikan.","Homura always believed herself to be levelheaded, calm, and collected. That was the case until she met him. She needs a lot of more Morning Rescue to drown her confusion on what the bloody hell is happening. WARNING: this fanfiction is made of crack. Complete.","17 Okt 2015","",""],["Bittersweet Beginnings & Ends","homuyuki",2,0,4,"4",9490,14,22,9,0,"141215","Supernatural/Romance","[Homura A., Madoka K.] [Kyoko S., Sayaka M.]","Saat dunia berada dalam kekacauan dan kehancuran, sebuah aliansi harus berjuang melawan kemungkinan korupsi dan makhluk jahat yang mengintai kota. Ikatan akan putus dan diuji, cinta dipertanyakan, dan kematian mungkin akan segera tiba.","With the world in pure chaos and destruction, an alliance has to fight against the odds of corruption and evil creatures that lurk the city. Bonds will be broken and put to the test, love is questioned, and death may be just around the corner.","26 Mar 2014","",""],["Treasure be mine","Pinktarget",2,0,3,"3",7363,14,21,3,0,"170502","Romance","[Homura A., Madoka K.]","Homura sedang dalam masa pemulihan dari operasi jantungnya dan pekerja sosialnya menganggap kota seperti Tokyo bukanlah tempat terbaik untuk memulihkan diri. Dia mengirim Homura ke kota yang tenang di tepi laut. Homura kecewa dan tahu dia tidak akan melakukan apa pun di kota yang lambat ini selama sisa musim panasnya. Harapannya yang rendah hilang ketika dia mendapatkan teman ikan. (putri duyung au)","Homura is recovering from her heart surgery and her social worker thinks a city like Tokyo isn't the best place to recuperate. She sends Homura to a quiet town by the sea. Homura is disappointed and knows she won't have anything to do in this slow town for the rest of her summer. Her low expectations are washed away when she gains a fish friend. (mermaid au)","27 Apr 2017","",""],["Lost Soul","jxssimarie",2,0,8,"8",2909,12,15,6,0,"181019","Romance/Drama","[Madoka K., Homura A.] Kyoko S., Kyubey","Sekarang Madoka telah menjadi Dewi, dia memiliki kekuatan untuk melakukan hampir semua hal. Seiring berlalunya waktu, Homura mulai melupakan siapa pun bernama Madoka yang pernah ada. Madoka harus menemukan cara untuk mengubah kontrak yang dibuatnya dengan Kyubey agar bisa bersama cinta sejatinya, Homura, sebelum terlambat. Akankah nasib mereka mustahil diubah? Akankah kekuatan jahat menghalangi cinta? Cari tahu di \"Jiwa yang Hilang\"","Now that Madoka had become a Goddess she has the power to do almost anything. As the years pass Homura begins to forget anyone named Madoka ever existed. Madoka must find a way to alter the contract she made with Kyubey to be with her true love , Homura, before it is too late. Will their fate be impossible to alter? Will evil forces get in the way of love? Find out in \"Lost Soul\"","15 Feb 2014","",""],["Colorful Worlds","KuroShiro2000",2,0,5,"5",4965,12,12,10,0,"140928","Hurt/Comfort/Romance","[Madoka K., Homura A.]","Harapannya musnah selamanya. Di detik terakhir, seseorang datang menyelamatkan. Setelah bertahun-tahun sendirian, bagaimana dia bisa menghadapi gadis berambut merah muda yang ingin menyelamatkannya? Mereka hanyalah makhluk berbeda di dunia berbeda. (Peringkat mungkin berubah, dll.)","Her hope was perishing away forever. At the last second, someone came to rescue. After all these years of being alone, how will she cope when a certain pink-haired girl wants to save her? They were simply different creatures in different worlds. (Rating might change, etc.)","25 Jul 2014","",""],["Two Faced Clock","Z75",2,0,10,"10",48339,11,13,21,0,"261126","Romance/Angst","[Madoka K., Homura A.] [Sayaka M., Kyoko S.]","Madoka Kaname terbangun pada suatu hari yang normal dan menemukan bahwa dua gadis yang hampir identik telah memutuskan untuk menjadi malaikat pelindungnya… dan juga bahwa dia tampaknya menyukai gadis bersenjata. Apakah Harem jika keduanya secara teknis adalah orang yang sama? Moemura/Madoka/Coolmura. TIDAK ADA AI! SEMUA SLOP BUATAN MANUSIA! (Juga, hilangkan komentar bot spam, saya tidak akan membayar untuk \"seni\" AI jelek Anda)","Madoka Kaname woke up one completely normal day to find that two nearly identical girls had decided to become her guardian angels… and also that she apparently has a thing for girls with guns. Is it a Harem if they're both technically the same person? Moemura/Madoka/Coolmura. NO AI! ALL MAN MADE SLOP! (Also, fuck off bot spam comments, I won't pay for your shitty AI \"art\")","Nov 3","",""],["Regret","SuffocatingRomano",3,1,5,"5",1738,10,5,1,0,"150913","Tragedy/Romance","[Madoka K., Homura A.] [Kyoko S., Mami T.]","Ini tidak cukup.","This isn't enough.","13 Sep 2015","",""],["pas de deux","Bong Bong Bong",2,0,6,"6",14258,7,3,5,0,"261003","Romance/Humor","[Madoka K., Homura A.]","[Pasca-Walpurgis: Rising] Terima kasih telah memilih saya.","[Post-Walpurgis:Rising] Thank you for choosing me.","Sep 3","",""],["I want to have you back with me","DuchessofMoonbrooke",3,0,14,"14",6934,6,4,17,0,"140823","Romance/Hurt/Comfort","[Homura A., Madoka K.] [Mami T., Kyoko S.]","Homura menemukan cara untuk mengembalikan Madoka ke dunia nyata karena dia sangat kesepian tanpa Madoka. Kyoko dan Mami juga ada di dalamnya. Juga Madoka adalah seorang gadis trans dan ini adalah fakta kanonik jadi tidak ada keluhan tentang itu.","Homura finds a way to return Madoka to the world because she's terribly lonely without Madoka. Kyoko and Mami are in it too. Also Madoka is a trans girl and this is canonical fact so no complaints about that.","23 Jun 2014","",""],["Marigold Perfume","Yotsubadancesintherain5",2,0,10,"10",22576,5,2,0,0,"191002","Romance/Angst","[Madoka K., Homura A.]","Dibutuhkan seratus kali percobaan untuk menemukan kebahagiaan. Bagian ke-3 dari serial A Mighty Ocean or a Gentle Kiss.","It would take a hundred tries to find happiness. Part 3 of the A Mighty Ocean or a Gentle Kiss series.","2 Okt 2019","",""],["Shield and Arrow","True Lonely Royalty",2,1,3,"3",511,4,3,3,0,"140328","Romance","[Homura A., Madoka K.]","Serangkaian one-shot kecil Homura x Madoka! Permintaan ditutup, ulasan diterima! Dinilai K-T dan beberapa petunjuk tentang Mami x Kyoko.","A series of small Homura x Madoka one-shots! Request closed, reviews accepted! Rated K-T and some hints of Mami x Kyoko.","27 Mar 2014","",""],["Compliance","StopReadingMyFanFics",2,0,6,"6",1240,4,9,6,0,"140717","","[Homura A., Madoka K.]","Kisah Homura yang merefleksikan garis waktu, dan Madoka, Anda dapat menebaknya, luar angkasa. Potensi MadokaxHomura, dan diberi peringkat T karena Madoka Magica menyedihkan. Terjadi setelah anime. Saya mungkin memasukkan Pemberontakan atau tidak.","A story of Homura reflecting on timelines, and Madoka in, you guessed it, space. Potential MadokaxHomura, and rated T because Madoka Magica is depressing. Takes place after the anime. I may or may not include Rebellion.","28 Mar 2014","",""],["Jupiter","Yotsubadancesintherain5",0,0,5,"5",2300,4,3,2,0,"190724","Romance","[Madoka K., Homura A.]","Kumpulan one shot pendek yang menampilkan Madoka/Homura.","A collection of short one shots featuring Madoka/Homura.","24 Jul 2019","",""],["Mahou Shoujo Drabbles","Puella.Magi.Kuro.Magica",1,0,3,"3",2000,2,3,3,0,"150904","Romance/Hurt/Comfort","[Homura A., Madoka K.] [Kyoko S., Sayaka M.]","Serangkaian drabble satu tembakan. Jika saya ingin menulis tentang Drabble, saya akan mengunggahnya di sini. Saya akan memperingatkan Anda bahwa ini tidak akan konsisten, hanya setiap kali saya terinspirasi. Sebagian besar akan terasa pahit, dan banyak bulu halus. (Saya menyarankan Anda untuk menonton pemberontakan agar Anda memahami beberapa isinya) Bab Tiga: Kue Pelangi","A series of one shot drabbles. When I feel like writing about a Drabble I will upload it here. I will warn you this won't be consistent, just whenever I'm inspired. Most will be bittersweet, and lots of fluff. (I would advise you to watch rebellion so you would understand some of the content) Chapter Three: Rainbow Cake","27 Agu 2015","",""],["moshimoshimo","3edw.0jst",2,1,3,"3",7099,2,2,2,0,"261013","Angst/Romance","[Homura A., Madoka K.]","bagaimana jika tidak ada keajaiban atau keajaiban? bagaimana jika homura tidak bisa memutar balik waktu, tapi bisa melihat masa depan? (ada akhir yang bahagia :))","what if there were no magic nor miracles? what if homura could not turn back time, but could see the future? (there is a happy ending :))","Oct 13","",""]];
const TOP_N: number = 25;
const TOP_ROWS: Row[] = [["cat's cradle","rumiberri",2,0,31,"31",222744,558,597,476,0,"171021","Hurt/Comfort/Friendship","[Madoka K., Homura A.]","Mereka bilang kucing punya sembilan nyawa, tapi bagi Homura, rasanya dia sudah hidup sembilan terlalu lama. Mungkin kali ini, dia akhirnya bisa melakukan segalanya dengan benar dan menyelamatkan Madoka. Namun, satu-satunya masalah, seperti biasa, adalah mencapainya. [Pembangunan lambat] [akhirnya MadokaxHomura] [Jangan khawatir karakter lain juga ada di sini] [AU] [Meong] [Tidak Ada Pemberontakan]","They say a cat has nine lives, but for Homura, it feels like she has lived nine too many. Maybe this time, she'll finally get everything right and save Madoka. The only problem though, like always, is getting there. [Slow build up] [eventual MadokaxHomura] [Don'tworrytheothercharactersareinheretoo] [AU][Meow][No Rebellion]","25 Jan 2014","",""],["cautious steps","rumiberri",2,0,17,"17",129542,330,350,255,0,"180430","","[Madoka K., Homura A.]","karena kehidupan mengajarkannya untuk tidak terlalu naif, jadi wajar saja, butuh waktu lebih lama baginya untuk jatuh (jatuh cinta) [AU] [No Magic] [Sekuel ke 10 langkah]","because life taught her not to be so naive, so naturally, it would take her longer to fall (in love) [AU][No Magic][Sequel to 10 steps]","13 Apr 2014","",""],["Spider Lilies","Masterdramon",2,1,12,"12",92978,280,271,143,0,"181228","Romance/Angst","[Madoka K., Homura A.] [Sayaka M., Kyoko S.]","Sejak dia dipindahkan ke kelas, Madoka Kaname penasaran dengan gadis berambut hitam yang sepertinya memperhatikannya seperti elang. Meskipun mereka sudah menjadi teman dekat, dia merasakan Homura menyembunyikan sesuatu darinya - sesuatu yang menggerogoti temannya seperti penyakit. Madoka bertekad untuk mencari tahu kebenarannya...dan kunjungan ke rumah bibinya mungkin adalah kesempatan yang dia butuhkan.","Ever since she transferred into class, Madoka Kaname has been curious about the raven-haired girl who seems to watch her like a hawk. Though they've grown to be close friends, she senses Homura is keeping something from her - something gnawing away at her friend like a disease. Madoka's determined to find out the truth...and a trip to her aunt's may be just the chance she needs.","17 Des 2017","",""],["to eternity","rumiberri",2,1,4,"4",46360,254,115,52,0,"150111","","[Madoka K., Homura A.]","Homura, Madoka, dan proses pelepasan. [Super AU!] [Berpusat pada Homura]","Homura, Madoka, and the process of letting go. [Super AU!][Homura-centric]","15 Mar 2014","",""],["10 steps","rumiberri",2,0,1,"1",7599,193,71,25,0,"140328","Romance/Humor","[Madoka K., Homura A.]","untuk membangun hubungan yang sukses. (10 langkah saat aku perlahan jatuh cinta) [AU] [Tidak ada keajaiban]","for building a successful relationship. (10 steps as I slowly fall in love) [AU][No magic]","28 Mar 2014","",""],["Kreise der Spiralen","MayaMerci",1,0,15,"15",96674,186,265,84,0,"261101","Supernatural/Drama","[Homura A., Madoka K.] Sayaka M., Kyubey","Dia mengatur ulang... hanya untuk mengetahui bahwa dia bukan gadis penyihir lagi. Kini, Akemi Homura hanyalah seorang gadis manusia yang menderita penyakit jantung, penglihatan buruk, dan masalah mental yang serius. Dengan kerugian yang begitu kejam kali ini, apakah dia masih bisa menyelamatkan Madoka dari nasibnya?","She resets... only to find out she's not a magical girl anymore. Now, Akemi Homura's just a human girl with heart disease, bad eyesight, and serious mental issues. With such a cruel disadvantage this time around, can she still save Madoka from her fate?","28 Jun 2013","",""],["just you and I","rumiberri",2,1,1,"1",9571,178,50,25,0,"140501","","[Madoka K., Homura A.]","segalanya seharusnya menjadi lebih baik setelah mencapai akhir. Mereka tidak melakukannya. [AU] [Satu tembakan]","things were supposed to get better once they reached the end. They didn't. [AU][One-shot]","1 Mei 2014","",""],["Never Alone","SkywalkerT-65",2,0,2,"2",9285,157,192,43,0,"150727","Friendship/Romance","[Homura A., Madoka K.] [Sayaka M., Kyoko S.]","Itu adalah keputusasaan. Seharusnya itu tidak berhasil, dan melanggar setiap aturan kekuatannya yang dia tahu. Namun Homura Akemi tetap mencobanya, karena dia tidak tega melihat Madoka mati. Apalagi bukan dengan tangannya sendiri. [AU Setelah Garis Waktu 3]","It was desperation. It should never have worked, and broke every rule of her powers that she knew of. But Homura Akemi tried anyway, because she could not bear to see Madoka die. Especially not by her own hands. [AU After Timeline 3]","2 Jul 2015","",""],["heart beat","rumiberri",2,1,2,"2",16389,154,51,21,0,"150318","Romance/Hurt/Comfort","[Madoka K., Homura A.]","rasa sakitnya tidak pernah benar-benar hilang—dia hanya membuatnya tampak seperti hilang. [AU] [Dua Bidikan] [Tanpa Sihir] [Selamat Valentine]","the pain never really did fade away—she just made it seem like it did. [AU][Two-Shot][No Magic][Happy Valentine's]","14 Feb 2014","",""],["Les Fleurs du Mal","Masterdramon",2,1,19,"19",221009,144,137,191,0,"220410","Romance/Drama","[Homura A., Madoka K.] [Sayaka M., Kyoko S.]","\"Ada wanita yang menginspirasi Anda dengan keinginan untuk menaklukkan mereka dan mendapatkan kesenangan Anda dari mereka; tapi yang satu ini hanya memenuhi Anda dengan keinginan untuk mati perlahan di bawah tatapannya.\" -Charles Baudelaire. Sekuel langsung dan kesimpulan dari \"Spider Lilies.\"","\"There are women who inspire you with the desire to conquer them and to take your pleasure of them; but this one fills you only with the desire to die slowly beneath her gaze.\" - Charles Baudelaire. The direct sequel and conclusion to \"Spider Lilies.\"","21 Mar 2021","",""],["5 Kisses","Five Tailed Demon Dog",2,1,1,"1",1533,121,30,20,0,"121007","Romance/Drama","[Homura A., Madoka K.]","Lima kali Homura dan Madoka berciuman, Homura x Madoka","Five times Homura and Madoka kissed, Homura x Madoka","7 Okt 2012","",""],["Absolution","Azdoine",2,1,1,"1",3330,118,49,11,0,"160501","Romance/Hurt/Comfort","[Homura A., Madoka K.]","Jika Tuhan sendiri berpakaian putih, apakah itu berarti kebohongan putih adalah kata-kata yang paling suci? [Pasca-Pemberontakan]","If God herself is garbed in white, does that mean white lies are the holiest words of all? [Post-Rebellion]","1 Mei 2016","",""],["A World Without Its Goddess","Infinite Fate",2,1,1,"1",1661,108,47,13,0,"140106","Romance/Angst","[Homura A., Madoka K.]","AU. Pasca Pemberontakan. Cinta Akemi Homura menulis ulang alam semesta dan Kaname Madoka mendapati dirinya terbangun di dunia yang tidak lagi memiliki keberadaan kekasihnya.","AU. Post-Rebellion. Akemi Homura's love rewrote the universe and Kaname Madoka found herself waking up in a world which no longer had the existence of her beloved.","6 Jan 2014","",""],["The Road to Recovery","TTGL Machine",1,0,4,"4",19342,106,146,25,0,"171130","Hurt/Comfort/Family","[Madoka K., Homura A.] Junko K.","Setelah jangka waktu yang tak terhitung jumlahnya, Homura akhirnya menemukan cara untuk mengalahkan Walpurgisnacht dan mencegah Madoka tertular. Namun waktu terus bergerak maju, dan Homura menyadari bahwa menyesuaikan diri kembali dengan masyarakat setelah mengenang bulan yang sama berulang kali tidaklah mudah. Apalagi jika satu langkah salah bisa berakibat kematian Madoka.","After countless timelines, Homura finally found a way to defeat Walpurgisnacht and prevent Madoka from contracting. Time however, continues to move forward, and Homura finds that re-adjusting to society after reliving the same month over and over again isn't so easy. Especially when one wrong move could mean Madoka's death.","20 Sep 2017","",""],["Country of Sweets","Bong Bong Bong",2,0,8,"8",60409,92,103,45,0,"180617","Romance/Humor","[Homura A., Madoka K.] [Kyoko S., Sayaka M.]","[Pasca Pemberontakan] [Berkelanjutan] Di Silla, pada tengah malam, matahari bersinar terang. Di dunia Homura, semua orang menjalani kehidupan sehari-harinya. Madoka tersenyum, Sayaka tertawa, Kyoko makan, Mami melihat, Nagisa tidur. Dunia baik-baik saja. Tidak ada bedanya di mana Anda berada atau di mana Anda ingin berada. Dan tidak perlu berjuang untuk kebahagiaan. Tidak pernah ada. Cinta tidak mengenal keselamatan lain.","[Post-Rebellion] [Ongoing] In Silla, at midnight, the sun shines bright. In Homura's world, everyone leads their everyday lives. Madoka smiles, Sayaka laughs, Kyoko eats, Mami sees, Nagisa sleeps. All's right with the world. It makes no difference where you are or where you'd like to be. And there is no need to strive for happiness. There never was. Love knows no other salvation.","19 Nov 2014","",""],["artificial sunlight","rumiberri",2,0,1,"1",9622,84,77,21,0,"140914","","[Madoka K., Homura A.]","Dia tidak yakin apa yang mendorongnya untuk melamar, hanya saja ketika dia melihat mata itu, dia tahu dia telah menemukan alasannya. [AU] [Fiksi ilmiah] [Tanpa Sihir] [A]","She's not sure what had compelled her to apply, just that when she saw those eyes, she knew she had found a reason. [AU][Sci-fi ish][No Magic][A]","14 Sep 2014","",""],["Always by Your Side","SkywalkerT-65",2,1,1,"1",3573,82,37,8,0,"150722","Hurt/Comfort/Friendship","[Homura A., Madoka K.]","\"Bahkan jika kamu tidak bisa melihatku Homura-chan, aku akan selalu ada. Selalu menjagamu, karena kamu adalah sahabatku tersayang. Jadi jangan sedih, karena kamu tidak bisa melihatku. Kamu akan selalu mengingatku...dan aku akan selalu mengingatmu.\"","\"Even if you can't see me Homura-chan, I will always be there. Always watching over you, because you're my dearest friend. So don't be sad, because you can't see me. You'll remember me always...and I will always remember you.\"","22 Jul 2015","",""],["Confessions","Lynx You Nerd",2,1,1,"1",6192,81,21,8,0,"131125","Romance","[Homura A., Madoka K.] Junko K., Kyoko S.","Ulang tahun ke-20 Madoka lebih sepi dari yang diperkirakan bagi dirinya dan Homura. Tapi mereka mendapat kejutan yang menyenangkan ketika Homura juga mencapai usia legal untuk meminum minuman beralkohol. [Seri Pasca-Portabel]","Madoka's 20th birthday is lonelier than expected for both her and Homura. But they're met with a pleasant surprise when Homura reaches legal drinking age as well. [Post-Portable series]","25 Nov 2013","",""],["And The Clock Ticks Ever Onwards","bipping",2,1,1,"1",9185,81,32,14,0,"140210","Angst/Parody","[Homura A., Madoka K.] Walpurgis N.","Ada alasan mengapa jam berputar, dan itulah sebabnya jam dapat terus berjalan selamanya, dan selama-lamanya. Tidak ada yang bisa menghentikan jam untuk terus berdetak. Tidak ada seorang pun yang bisa menghentikan detak jam. Bahkan Madoka Kaname pun tidak bisa menghentikan detak jam. Tidak. Madoka Kaname menggunakan kutu mereka untuk keuntungannya. Madoka Kaname membuat jam terus berdetak untuknya. (au dimana madoka mereset timeline untuk menyelamatkan homura)","There's a reason clocks are round, and that's so they can go on forever, and ever and ever. Nothing can stop the clocks from ticking. No one can stop the clocks from ticking. Not even Madoka Kaname can stop the clocks from ticking. No. Madoka Kaname uses their ticks to her advantage. Madoka Kaname makes the clocks tick for her. (au where madoka resets the timeline to save homura)","10 Feb 2014","",""],["Cinnamon and Spears","Serie11",2,0,10,"10",17367,80,101,49,0,"140621","Romance/Friendship","[Sayaka M., Kyoko S.] [Madoka K., Homura A.]","Sayaka bekerja di kedai kopi. Kyouko kadang-kadang datang. Sayaka tidak ingin berurusan apa pun dengan gadis berambut merah itu, kecuali fakta kecil bahwa dia mengira dia jatuh cinta padanya.","Sayaka works in a coffee shop. Kyouko comes in sometimes. Sayaka doesn't want anything to do with the red haired girl, except for the not-so-small fact that she thinks she's falling in love with her.","23 Mar 2014","",""],["Sleepover at Homura's Place","BlueDragonIsAwesome",2,0,5,"5",26835,77,91,31,0,"190524","Romance","[Madoka K., Homura A.]","Homura mengajak Madoka menginap di apartemennya dengan harapan bisa lebih dekat dengannya. Apa yang mungkin salah?","Homura invites Madoka to a sleepover at her apartment with the hopes that she can become closer to her. What could possibly go wrong?","10 Des 2018","",""],["Days in a Gilded Cage","HiddenArch",2,0,44,"44",235747,77,92,55,0,"230417","Romance/Hurt/Comfort","[Madoka K., Homura A.] [Sayaka M., Kyoko S.]","Fanfic Madoka Magica Pasca-pemberontakan di mana kita melihat kehidupan sehari-hari Holy Quintet dan teman-temannya. Melihat hubungan yang terjalin, masalah yang muncul dan iblis berusaha melindungi Madoka. Kenangan yang sepertinya kembali, janji-janji yang kini terlupakan, dan Homura yang sangat stabil berusaha menjaga semuanya tetap bersama.","A Madoka Magica Post-rebellion fanfic in which we see the day to day lives of the Holy Quintet and friends. Seeing the relationships that form, the problems that arise and the devil trying to protect Madoka. Memories that seem to come back, promises now forgotten, and a perfectly stable Homura trying to keep everything together.","28 Agu 2022","",""],["保無樂道八夢 (Homura-chan)","Bong Bong Bong",1,1,161,"161",238544,75,69,93,0,"190401","Friendship/Family","[Madoka K., Homura A.] Kyoko S., Nagisa M.","[Pasca Pemberontakan] [Lengkap] Apakah kebahagiaan sejati itu?","[Post-Rebellion] [Complete] What is true happiness?","11 Feb 2017","",""],["Heartache","Shades 0f Dawn",2,0,4,"4",40630,74,103,19,0,"150418","Romance/Drama","[Homura A., Madoka K.] Sayaka M., Kyoko S.","Kalahkan Walpurgisnacht tanpa tertular Madoka. Jaga agar semua orang tetap hidup. Begitulah seharusnya rencana Homura berjalan. Dan sebelum iterasi ke-100, dia akhirnya berhasil. Namun bertualang ke perairan yang tidak diketahui memiliki risiko dan bahaya tersendiri, dan Homura mulai belajar bahwa rantai nasib tidak mudah terombang-ambing. [HomuMado] [PSP Happy Ending AU] [Bisakah kamu memperjuangkan akhir yang bahagia ini?]","Beat Walpurgisnacht without Madoka contracting. Keep everyone else alive. That was how Homura's plan should've gone. And before the 100th iteration, she finally succeeds. But venturing into unknown waters has its own risks and dangers, and Homura begins to learn that the chains of fate are not so easily swayed. [HomuMado][PSP Happy Ending AU][Can you fight for this happy ending?]","16 Jan 2015","",""],["Rhythm and Flow","Gray Voice",2,1,1,"1",4405,73,12,9,0,"120715","Romance","[Sayaka M., Kyoko S.] [Homura A., Madoka K.]","Masih berlama-lama dalam kesedihan karena sakit hati yang baru saja terjadi, Sayaka pergi bersama teman-temannya ke klub malam, berharap menemukan beberapa pilihan baru. Sedikit yang dia tahu dia akan menemukan lebih banyak dari yang dia harapkan... KyouSaya, singkat HomuMado, AU.","Still lingering in the sorrow of a recent heartache, Sayaka goes with her friends to a nightclub, hoping to find some new options. Little does she know she'll find a lot more than she expected... KyouSaya, brief HomuMado, AU.","15 Jul 2012","",""]];
const TOP_IDS: string[] = ["10051543","10265272","12761641","10188793","10222663","9435191","10312936","11353277","10107986","13844783","8588111","11923761","9997579","12658917","10835760","10689954","11396492","9872506","10096761","10209250","13142999","14128512","12360043","10974806","8321424"];
const KICKER = "KATALOG FANFIC · FANFICTION.NET · HOMURA × MADOKA";
const SCAN_TXT = "Dipilih dari 162 fanfic berbahasa Inggris dengan pairing Homura A. × Madoka K. di arsip Puella Magi Madoka Magica (diurutkan dari favorit terbanyak) · minimal 3 chapter · diurutkan dari favorit terbanyak";

const INK = "#221a2e";
const PAPER = "#fdfcff";
const BLUE = "#5b3a8e";
const BLUE_D = "#2e1a47";
const PINK = "#ec5a9c";
const PINK_D = "#c22f74";
const FONT = "'Hiragino Sans', 'Noto Sans JP', 'Noto Sans', system-ui, -apple-system, 'Segoe UI', sans-serif";
const DISPLAY = "'Arial Black', 'Hiragino Sans', 'Noto Sans JP', system-ui, sans-serif";
const SITE: string = "https://www.fanfiction.net/anime/Puella-Magi-Madoka-Magica/?&srt=4&lan=1&r=10&c1=61518&c2=61517&pm=1";
const SITE_LABEL: string = "FanFiction.net · Puella Magi Madoka Magica · Homura A. × Madoka K. · bahasa Inggris";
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
  genre: string; chars: string; syn: string; synEn: string; series: string; warn: string; cat: string; url: string; c: number; hay: string;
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
    url: "", c: h % PALETTE.length, genre: r[12], chars: r[13],
    hay: (r[0] + " " + r[1] + " " + tagNames.join(" ") + " " + rels.join(" ") + " " + r[16]).toLowerCase(),
  };
}
const IDS: string[] = ["10051543","10265272","12761641","10188793","9435191","13844783","12658917","10835760","10209250","13142999","14128512","12360043","10974806","13610645","13725705","8863154","9856003","10619164","9889842","9766708","10326731","13953868","10785246","13994375","12383956","12571027","10528482","10360725","13840442","12422350","9860854","11356323","12338312","11563310","10216780","12464947","10109473","10563735","14598464","11503935","14587274","10477644","13400073","10220274","10222747","13345309","11471873","14593972"];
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
          <div className="bk-dmeta"><b>Penulis:</b> {b.a}</div>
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
          {!orig && b.syn ? <div className="bk-note">Terjemahan mesin dari ringkasan penulis di FanFiction.net.</div> : null}
        </div>
      ) : null}
      {b.rels.length ? (
        <div className="bk-dtags"><div className="bk-lbl">Karakter</div>{b.rels.map((t, i) => <span key={i} className="bk-tag coral">{t}</span>)}</div>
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
      <div className="bk-foot"><span>{b.cht} chapter</span><span className="bk-like">★ {fmtNum(b.kudos)}</span></div>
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

  const list = useMemo(() => {
    const words = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const out = BOOKS.filter((b) =>
      (genre === "" || b.genre.split("/").includes(genre)) &&
      (st < 0 || (st === 1 ? b.done : !b.done)) &&
      words.every((w) => b.hay.includes(w)));
    if (sort === 1) out.sort((a, b) => b.hits - a.hits || b.kudos - a.kudos);
    else if (sort === 2) out.sort((a, b) => b.ch - a.ch || b.kudos - a.kudos);
    else if (sort === 3) out.sort((a, b) => b.words - a.words || b.kudos - a.kudos);
    else if (sort === 4) out.sort((a, b) => b.updKey - a.updKey || b.kudos - a.kudos);
    else out.sort((a, b) => b.kudos - a.kudos);
    return out;
  }, [q, genre, st, sort]);

  useEffect(() => { setShown(BATCH); setSelN(null); }, [q, genre, st, sort]);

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
  const filtered = q.trim() !== "" || genre !== "" || st >= 0;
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
          <select className="bk-select" value={genre} aria-label="Filter genre" onChange={(e: ChangeEvent<HTMLSelectElement>) => setGenre(e.target.value)}>
            <option value="">Semua genre</option>
            {tagOpts.map(([t, c]) => <option key={t} value={t}>{t} ({c})</option>)}
          </select>
          {filtered || sort !== 0 ? <button type="button" className="bk-reset" onClick={() => { setQ(""); setGenre(""); setSt(-1); setSort(0); }}>Atur ulang</button> : null}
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
      <div className="bk-popsub">{items.length} fanfic Homura × Madoka berbahasa Inggris dengan favorit terbanyak di FanFiction.net · ketuk judul untuk melihat detail, atau buka langsung di FanFiction.net</div>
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
        <div className="bk-stat"><b>{fmtNum(INFO.scanned)}</b><small>fanfic HomuMado (Inggris)</small></div>
        <div className="bk-stat"><b>{fmtNum(INFO.complete)}</b><small>selesai</small></div>
        <div className="bk-stat"><b>{fmtNum(INFO.wip)}</b><small>berlanjut</small></div>
      </div>
      <div className="bk-range">Favorit {INFO.kr} · chapter {INFO.cr}<br />{SCAN_TXT}</div>
      <div className="bk-help">
        <b>Cara pakai:</b> gulir ke bawah, buku berikutnya muncul sendiri. Ketuk sebuah buku untuk melihat ringkasan (bahasa Indonesia, dengan tombol <i>Lihat asli</i>), rating, genre, statistik, dan tombol <i>Buka di FanFiction.net ↗</i>. Di atas rak ada pencarian, filter status (Selesai/Berlanjut), filter genre, dan pilihan urutan. Daftar <i>Terpopuler</i> ada di bawah rak.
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
