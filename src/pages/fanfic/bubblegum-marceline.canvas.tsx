import { Page, useState, useEffect, useMemo, useRef, type ChangeEvent } from "grok/canvas";

type Src = {
  id: string; rank: number; N: number; words: number; ch: number; cht: string; done: boolean;
  rating: string; date: string; dk: number; summary: string; author: string;
  kudos?: number; hits?: number; bm?: number; cm?: number; warns?: string;
  favs?: number; follows?: number; reviews?: number; genre?: string; pub?: string; rels?: string[];
};
type Item = { ti: string; au: string; score: number; a: Src | null; f: Src | null; syn: string };

const TITLE = "Rak Fanfic Bubblegum × Marceline (Yuri)";
const PAIR = "Bubblegum × Marceline";
const SUB = "56 fanfic yuri/GL Bubblegum × Marceline · AO3 + FanFiction.net · bahasa Inggris · ringkasan dalam bahasa Indonesia";
const ITEMS: Item[] = [{"ti": "So we all are growing young", "au": "CherryIce", "score": 100.0, "a": {"id": "300055", "rank": 1, "N": 20, "words": 3432, "ch": 1, "cht": "1/1", "done": true, "rating": "General Audiences", "date": "22 Des 2011", "dk": 20111222, "summary": "Marceline may be a thousand years old, but Princess Bubblegum has been eighteen for a very long time.", "author": "CherryIce", "kudos": 3916, "hits": 66828, "bm": 592, "cm": 72, "warns": "Tidak ada peringatan", "rels": ["Marceline/Princess Bubblegum"]}, "f": null, "syn": "Marceline mungkin berusia seribu tahun, tetapi Putri Bubblegum telah berusia delapan belas tahun dalam waktu yang sangat lama."}, {"ti": "Pray For The Preacher's Daughter", "au": "ArcaFeretory", "score": 100.0, "a": null, "f": {"id": "10050291", "rank": 1, "N": 50, "words": 247711, "ch": 80, "cht": "80", "done": true, "rating": "M", "date": "13 Des 2015", "dk": 20151213, "pub": "25 Jan 2014", "summary": "\"I can be a saint if you want me to, but I will make a sinner out of you. I'm innocent outside, but I'm about to blow your mind. I'm a little good, a little bad, the best and worst you've ever had. You can see my halo or my horns, so be warned.\" - AU, high school. Also, a warning: This is quite possibly the slowest burning story you will ever read.", "author": "ArcaFeretory", "favs": 1152, "follows": 1001, "reviews": 1195, "genre": "Romance/Drama", "rels": ["[Marceline A., Princess B. Bubblegum]"]}, "syn": "\"Aku bisa menjadi orang suci jika kamu mau, tapi aku akan membuatmu menjadi orang berdosa. Aku tidak bersalah di luar, tapi aku akan meledakkan pikiranmu. Aku sedikit baik, sedikit buruk, yang terbaik dan terburuk yang pernah kamu alami. Kamu bisa melihat lingkaran cahaya atau tandukku, jadi berhati-hatilah.\" - AU, SMA. Juga, peringatan: Ini mungkin adalah cerita paling lambat yang pernah Anda baca."}, {"ti": "A Love Like War", "au": "orphan_account", "score": 98.0, "a": {"id": "4123887", "rank": 5, "N": 20, "words": 433715, "ch": 100, "cht": "100/100", "done": true, "rating": "Teen And Up Audiences", "date": "28 Okt 2016", "dk": 20161028, "summary": "Bonnibel moves from New York to a small town in Minnesota. Upon arrival, she makes new friends, and one person in particular will turn her life around completely. (this is on ff.net but i wanted to put it up on here, too)", "author": "orphan_account", "kudos": 2243, "hits": 79897, "bm": 281, "cm": 421, "warns": "Penulis memilih tidak memakai peringatan", "rels": ["Princess Bubblegum/Marceline"]}, "f": {"id": "10765042", "rank": 2, "N": 50, "words": 463119, "ch": 100, "cht": "100", "done": true, "rating": "T", "date": "29 Okt 2016", "dk": 20161029, "pub": "18 Okt 2014", "summary": "Bonnibel moves from New York to a small town in Minnesota. Upon arrival, she makes new friends, and one person in particular will turn her life around completely. Bubbline HSAU.", "author": "we4retheincrowd", "favs": 629, "follows": 571, "reviews": 1102, "genre": "Hurt/Comfort/Romance", "rels": ["[Marceline A., Princess B. Bubblegum]"]}, "syn": "Bonnibel pindah dari New York ke kota kecil di Minnesota. Setibanya di sana, dia mendapat teman baru, dan satu orang khususnya akan mengubah hidupnya sepenuhnya. (ini ada di ff.net tapi saya ingin memasangnya di sini juga)"}, {"ti": "Apples After Midnight", "au": "Xekstrin", "score": 96.0, "a": null, "f": {"id": "7444408", "rank": 3, "N": 50, "words": 19204, "ch": 4, "cht": "4", "done": true, "rating": "M", "date": "10 Nov 2011", "dk": 20111110, "pub": "8 Okt 2011", "summary": "Marceline tries to patch things up with Bubblegum; it doesn't go down exactly as planned. Many sexy/wacky hi-jinks ensue.", "author": "Xekstrin", "favs": 453, "follows": 196, "reviews": 93, "genre": "Romance/Humor", "rels": ["[Marceline A., Princess B. Bubblegum]"]}, "syn": "Marceline mencoba memperbaiki keadaan dengan Bubblegum; itu tidak berjalan persis seperti yang direncanakan. Banyak pesta pora yang seksi/aneh terjadi."}, {"ti": "Escort", "au": "breeeliss", "score": 94.0, "a": {"id": "3953635", "rank": 3, "N": 20, "words": 21058, "ch": 4, "cht": "4/4", "done": true, "rating": "Explicit", "date": "3 Agu 2015", "dk": 20150803, "summary": "Bonnibel just wanted someone from campus security to walk her home after studying in the library late at night. She didn't expect Marceline, a young female security guard who was rude, infuriating, improper...and absolutely flippin' gorgeous. Bubbline AU.", "author": "breeeliss", "kudos": 3030, "hits": 62229, "bm": 437, "cm": 92, "warns": "Tidak ada peringatan", "rels": ["Princess Bubblegum/Marceline"]}, "f": {"id": "10927702", "rank": 4, "N": 50, "words": 21925, "ch": 4, "cht": "4", "done": true, "rating": "M", "date": "3 Agu 2015", "dk": 20150803, "pub": "29 Des 2014", "summary": "Bonnibel just wanted someone from campus security to walk her home after studying in the library late at night. She didn't expect Marceline, a young female security guard who was rude, infuriating, improper...and absolutely flippin' gorgeous. Bubbline AU.", "author": "breeeliss", "favs": 372, "follows": 232, "reviews": 92, "genre": "Romance/Humor", "rels": ["[Marceline A., Princess B. Bubblegum]"]}, "syn": "Bonnibel hanya ingin seseorang dari keamanan kampus mengantarnya pulang setelah belajar di perpustakaan pada larut malam. Dia tidak menyangka Marceline, seorang penjaga keamanan wanita muda yang kasar, menyebalkan, tidak pantas...dan benar-benar cantik. Bubbline AU."}, {"ti": "You and Me", "au": "deathbybunny", "score": 92.0, "a": null, "f": {"id": "7436111", "rank": 5, "N": 50, "words": 5265, "ch": 1, "cht": "1", "done": true, "rating": "M", "date": "4 Okt 2011", "dk": 20111004, "pub": "4 Okt 2011", "summary": "A peek into The Vampire Queen and Princess Bubblegum's past and the aftermath of the episode \"What Was Missing?\". WARNING YURI. MarcelinexBubblegum", "author": "deathbybunny", "favs": 316, "follows": 54, "reviews": 49, "genre": "Romance/Drama", "rels": ["[Princess B. Bubblegum, Marceline A.]"]}, "syn": "Mengintip masa lalu Ratu Vampir dan Putri Bubblegum dan setelah episode \"What Was Missing?\". PERINGATAN YURI. MarcelinexBubblegum"}, {"ti": "College Town Love - A Bubbline FanFic", "au": "AshleyHimura", "score": 90.0, "a": null, "f": {"id": "9841003", "rank": 6, "N": 50, "words": 89549, "ch": 23, "cht": "23", "done": true, "rating": "M", "date": "19 Agu 2015", "dk": 20150819, "pub": "12 Nov 2013", "summary": "Bonnibel Buchman is a junior in college at Heron University. She's one of the smartest students on campus and has plenty of friends, both old and new. But when some of those friends trick her into coming to a singles night at a local bar, she has a chance encounter in the form of a tall rocker girl with long, wild black hair. [Rated M]", "author": "AshleyHimura", "favs": 310, "follows": 335, "reviews": 152, "genre": "Romance/Friendship", "rels": ["[Princess B. Bubblegum, Marceline A.]"]}, "syn": "Bonnibel Buchman adalah mahasiswa junior di Universitas Heron. Dia salah satu mahasiswa terpintar di kampus dan memiliki banyak teman, baik lama maupun baru. Namun ketika beberapa temannya menipunya untuk datang ke acara malam lajang di bar setempat, dia berkesempatan bertemu dengan wujud seorang gadis rocker jangkung dengan rambut hitam panjang dan liar. [Dinilai M]"}, {"ti": "La Vie En Rose", "au": "Plesiosaur", "score": 88.0, "a": null, "f": {"id": "11647387", "rank": 7, "N": 50, "words": 104797, "ch": 22, "cht": "22", "done": true, "rating": "M", "date": "2 Mar 2016", "dk": 20160302, "pub": "3 Des 2015", "summary": "Real World Bubbline AU. In the most vibrant city on Earth two women literally stumble into each other and strike up an unlikely friendship. Socially awkward Bonnibel wants to get to know the mysterious and reclusive Marceline better but there's some dark secret the other girl is keeping, something about her past, her family and especially her father. Rated M for sex and violence.", "author": "Plesiosaur", "favs": 265, "follows": 159, "reviews": 85, "genre": "Drama/Romance", "rels": ["[Princess B. Bubblegum, Marceline A.]"]}, "syn": "Dunia Nyata Bubbline AU. Di kota paling ramai di dunia, dua wanita benar-benar bertemu satu sama lain dan menjalin persahabatan yang tidak terduga. Bonnibel yang canggung secara sosial ingin lebih mengenal Marceline yang misterius dan tertutup, tetapi ada rahasia kelam yang disimpan gadis lain, sesuatu tentang masa lalunya, keluarganya, dan terutama ayahnya. Nilai M untuk seks dan kekerasan."}, {"ti": "Are We All We Are?", "au": "GamerFTW", "score": 86.0, "a": null, "f": {"id": "9155966", "rank": 8, "N": 50, "words": 37641, "ch": 17, "cht": "17", "done": false, "rating": "M", "date": "26 Jun 2015", "dk": 20150626, "pub": "1 Apr 2013", "summary": "High school AU. How does the arrival of twins Marceline and Marshall Lee effect the lives of the teenagers of Ooo? Friendships will be made and hearts will be broken because that's basically what happens in high school. Rated M for... you know why! Pairings: Bubbline, Marshall Lee/Fionna, Finn/FP, Jake/Lady", "author": "GamerFTW", "favs": 241, "follows": 382, "reviews": 139, "genre": "Friendship/Romance", "rels": ["[Princess B. Bubblegum, Marceline A.]"]}, "syn": "SMA AU. Bagaimana kedatangan si kembar Marceline dan Marshall Lee mempengaruhi kehidupan remaja Ooo? Persahabatan akan terjalin dan hati akan hancur karena pada dasarnya itulah yang terjadi di sekolah menengah. Dinilai M untuk... Anda tahu alasannya! Pasangan: Bubbline, Marshall Lee/Fionna, Finn/FP, Jake/Wanita"}, {"ti": "Anonymous", "au": "harrowhark", "score": 85.0, "a": {"id": "5245415", "rank": 4, "N": 20, "words": 252854, "ch": 71, "cht": "71/73", "done": false, "rating": "Mature", "date": "24 Jul 2021", "dk": 20210724, "summary": "When her uncle announces that she has to move to a different continent, Bonnie isn't happy at all. She doesn't like the new house, or the town, or the school. The only thing that makes it slightly better is a person that she doesn't even know the name of.", "author": "harrowhark", "kudos": 2277, "hits": 81197, "bm": 293, "cm": 740, "warns": "Kekerasan grafis", "rels": ["Princess Bubblegum/Marceline"]}, "f": {"id": "11623713", "rank": 12, "N": 50, "words": 264690, "ch": 71, "cht": "71", "done": false, "rating": "M", "date": "25 Jul 2021", "dk": 20210725, "pub": "20 Nov 2015", "summary": "When her uncle announces that she has to move to a different continent, Bonnie isn't happy at all. She doesn't like the new house, or the town, or the school. The only thing that makes it slightly better is a person she doesn't even know the name of. (Bubbline. Incredibly slow burning high school AU.)", "author": "we4retheincrowd", "favs": 215, "follows": 287, "reviews": 355, "genre": "Romance/Angst", "rels": ["[Princess B. Bubblegum, Marceline A.]"]}, "syn": "Saat pamannya mengumumkan bahwa dia harus pindah ke benua lain, Bonnie tidak senang sama sekali. Dia tidak menyukai rumah barunya, atau kotanya, atau sekolahnya. Satu-satunya hal yang membuatnya sedikit lebih baik adalah seseorang yang dia bahkan tidak tahu namanya."}, {"ti": "A Thing About You", "au": "ArcaFeretory", "score": 84.0, "a": null, "f": {"id": "9666736", "rank": 9, "N": 50, "words": 116036, "ch": 28, "cht": "28", "done": true, "rating": "K", "date": "30 Des 2013", "dk": 20131230, "pub": "7 Sep 2013", "summary": "\"What a beautiful mess, One part angel, one part perfect, one part a wreck, The kind of flood you'll never forget\" - I did a thing. I've been meaning to put this idea down for a while, so here we go. AU - PS, I suck at updates and stuff. And now I've started using lyrics as descriptions here too. Wonderful.", "author": "ArcaFeretory", "favs": 240, "follows": 127, "reviews": 85, "genre": "Romance", "rels": ["[Princess B. Bubblegum, Marceline A.]"]}, "syn": "\"Betapa indahnya kekacauan, Satu bagian malaikat, satu bagian sempurna, satu bagian lagi bangkai kapal, Jenis banjir yang tidak akan pernah kau lupakan\" - Aku melakukan sesuatu. Saya sudah lama ingin menghentikan ide ini, jadi ini dia. AU - PS, saya payah dalam pembaruan dan sebagainya. Dan sekarang saya sudah mulai menggunakan lirik sebagai deskripsi di sini juga. Luar biasa."}, {"ti": "Haunted", "au": "deathbybunny", "score": 82.0, "a": null, "f": {"id": "8725463", "rank": 10, "N": 50, "words": 25917, "ch": 5, "cht": "5", "done": true, "rating": "T", "date": "7 Mar 2013", "dk": 20130307, "pub": "22 Nov 2012", "summary": "AU. An abandoned house haunts the neighborhood that Bonnibel and her friends live in. On a night they dared explore it, she catches a glimpse of something in that house. Will she give into her curiosity and explore it again or will the house remain steeped in mystery? MarcelinexPrincessBubblegum", "author": "deathbybunny", "favs": 226, "follows": 95, "reviews": 81, "genre": "Supernatural/Romance", "rels": ["[Princess B. Bubblegum, Marceline A.]"]}, "syn": "AU. Sebuah rumah kosong menghantui lingkungan tempat tinggal Bonnibel dan teman-temannya. Pada suatu malam mereka berani menjelajahinya, dia melihat sekilas sesuatu di rumah itu. Akankah dia menyerah pada rasa penasarannya dan menjelajahinya lagi atau akankah rumahnya tetap penuh misteri? MarcelinexPrincessBubblegum"}, {"ti": "A Moment", "au": "deathbybunny", "score": 80.0, "a": null, "f": {"id": "8588188", "rank": 11, "N": 50, "words": 13458, "ch": 1, "cht": "1", "done": true, "rating": "T", "date": "7 Okt 2012", "dk": 20121007, "pub": "7 Okt 2012", "summary": "Marceline had an eternity to spend without really knowing what it meant. Then she met the one person whom she wanted to spend more than just a moment with. MarcelinexPrincessBubblegum.", "author": "deathbybunny", "favs": 219, "follows": 49, "reviews": 73, "genre": "Romance", "rels": ["[Princess B. Bubblegum, Marceline A.]"]}, "syn": "Marceline memiliki waktu yang sangat lama untuk dihabiskan tanpa benar-benar mengetahui apa artinya. Kemudian dia bertemu dengan satu-satunya orang yang ingin dia habiskan lebih dari sekedar momen bersamanya. MarcelinexPrincessBubblegum."}, {"ti": "Unattainable", "au": "harrowhark", "score": 76.0, "a": {"id": "4893283", "rank": 10, "N": 20, "words": 23515, "ch": 8, "cht": "8/8", "done": true, "rating": "Teen And Up Audiences", "date": "17 Nov 2015", "dk": 20151117, "summary": "Bonnibel, a high school science teacher, has a very unprofessional crush on one of her colleagues.", "author": "harrowhark", "kudos": 1923, "hits": 31038, "bm": 223, "cm": 61, "warns": "Tidak ada peringatan", "rels": ["Princess Bubblegum/Marceline"]}, "f": {"id": "11531994", "rank": 13, "N": 50, "words": 25149, "ch": 8, "cht": "8", "done": true, "rating": "T", "date": "17 Nov 2015", "dk": 20151117, "pub": "29 Sep 2015", "summary": "Bonnibel, a high school science teacher, has a very unprofessional crush on one of her colleagues.", "author": "we4retheincrowd", "favs": 209, "follows": 138, "reviews": 85, "genre": "Romance/Friendship", "rels": ["[Marceline A., Princess B. Bubblegum]"]}, "syn": "Bonnibel, seorang guru sains sekolah menengah, menyukai salah satu rekannya dengan sangat tidak profesional."}, {"ti": "Double Sugar, Extra Whip", "au": "amphitrite", "score": 75.0, "a": {"id": "3410930", "rank": 6, "N": 20, "words": 4067, "ch": 1, "cht": "1/1", "done": true, "rating": "Teen And Up Audiences", "date": "22 Feb 2015", "dk": 20150222, "summary": "Marceline has been serving coffee to sleepy, ungrateful college students for two years by the time she meets Bonnibel.", "author": "amphitrite", "kudos": 2145, "hits": 15728, "bm": 259, "cm": 37, "warns": "Tidak ada peringatan", "rels": ["Princess Bubblegum/Marceline"]}, "f": null, "syn": "Marceline telah menyajikan kopi kepada mahasiswa yang mengantuk dan tidak tahu berterima kasih selama dua tahun pada saat dia bertemu Bonnibel."}, {"ti": "A Friend In A High Place", "au": "Go Away Haley", "score": 74.0, "a": null, "f": {"id": "8769564", "rank": 14, "N": 50, "words": 49514, "ch": 19, "cht": "19", "done": false, "rating": "T", "date": "3 Sep 2013", "dk": 20130903, "pub": "6 Des 2012", "summary": "Sometimes, all you need is a little push into the right direction. [Bubbline, Marblegum, MxPB] {Totally and completely; AU} (Includes OCs that might grow on you)", "author": "Go Away Haley", "favs": 203, "follows": 241, "reviews": 354, "genre": "Hurt/Comfort/Friendship", "rels": ["[Princess B. Bubblegum, Marceline A.]"]}, "syn": "Terkadang, yang Anda perlukan hanyalah sedikit dorongan ke arah yang benar. [Bubbline, Marblegum, MxPB] {Sepenuhnya dan lengkap; AU} (Termasuk OC yang mungkin berkembang pada Anda)"}, {"ti": "The Problems with Telepathy", "au": "ArcaFeretory", "score": 72.0, "a": null, "f": {"id": "11021261", "rank": 15, "N": 50, "words": 3009, "ch": 1, "cht": "1", "done": true, "rating": "T", "date": "4 Feb 2015", "dk": 20150204, "pub": "4 Feb 2015", "summary": "\"At first, it was just whispers in the back of her head; maybe a stray word or two from a broken string of thoughts. Nothing more.\" I just really like super-powers, okay?", "author": "ArcaFeretory", "favs": 199, "follows": 44, "reviews": 35, "genre": "Romance", "rels": ["[Marceline A., Princess B. Bubblegum]"]}, "syn": "\"Awalnya, itu hanya bisikan di belakang kepalanya; mungkin satu atau dua kata yang menyimpang dari rangkaian pemikiran yang terputus. Tidak lebih.\" Saya sangat menyukai kekuatan super, oke?"}, {"ti": "Within a Week", "au": "sunbreaksdown", "score": 70.0, "a": {"id": "370490", "rank": 7, "N": 20, "words": 4698, "ch": 1, "cht": "1/1", "done": true, "rating": "General Audiences", "date": "28 Mar 2012", "dk": 20120328, "summary": "A brainlord like Bonnie? You'd be bored with her in a week.", "author": "sunbreaksdown", "kudos": 2129, "hits": 32568, "bm": 222, "cm": 15, "warns": "Tidak ada peringatan", "rels": ["Marceline/Princess Bubblegum"]}, "f": null, "syn": "Seorang pemikir seperti Bonnie? Anda akan bosan dengannya dalam seminggu."}, {"ti": "Hard Time", "au": "Strickens", "score": 70.0, "a": null, "f": {"id": "9142796", "rank": 16, "N": 50, "words": 49467, "ch": 7, "cht": "7", "done": false, "rating": "T", "date": "29 Jul 2014", "dk": 20140729, "pub": "28 Mar 2013", "summary": "AU. Marceline is imprisoned. While there, she finds herself falling for a strawberry blonde guard by the name of Bonnibel Bubblegum. Can they beat the odds and keep their affair a secret?", "author": "Strickens", "favs": 191, "follows": 242, "reviews": 63, "genre": "Romance/Crime", "rels": ["[Princess B. Bubblegum, Marceline A.]", "[Fionna, Cake]"]}, "syn": "AU. Marceline dipenjara. Saat berada di sana, dia mendapati dirinya jatuh cinta pada penjaga pirang stroberi bernama Bonnibel Bubblegum. Bisakah mereka mengatasi rintangan dan merahasiakan perselingkuhan mereka?"}, {"ti": "Ensnared", "au": "Xekstrin", "score": 66.0, "a": null, "f": {"id": "7554581", "rank": 18, "N": 50, "words": 3978, "ch": 1, "cht": "1", "done": true, "rating": "M", "date": "16 Nov 2011", "dk": 20111116, "pub": "16 Nov 2011", "summary": "Marceline can't go to the beach, so Bonnibel thinks they have just enough time for a quickie before they part ways. Things quickly escalate, as they often do. Blood & Tentacles, you've been warned.", "author": "Xekstrin", "favs": 186, "follows": 36, "reviews": 24, "genre": "Romance/Humor", "rels": ["[Marceline A., Princess B. Bubblegum]"]}, "syn": "Marceline tidak bisa pergi ke pantai, jadi Bonnibel berpikir mereka punya cukup waktu untuk melakukan quickie sebelum berpisah. Segalanya meningkat dengan cepat, seperti yang sering terjadi. Darah & Tentakel, Anda telah diperingatkan."}, {"ti": "The Suitor", "au": "harrowhark", "score": 65.0, "a": {"id": "5416466", "rank": 8, "N": 20, "words": 1817, "ch": 1, "cht": "1/1", "done": true, "rating": "General Audiences", "date": "13 Des 2015", "dk": 20151213, "summary": "Being back in power? Princess Bubblegum likes that. Just not when Peppermint Butler starts talking about suitors. (Bubbline, canon, post-stakes.)", "author": "harrowhark", "kudos": 2049, "hits": 15955, "bm": 156, "cm": 22, "warns": "Tidak ada peringatan", "rels": ["Princess Bubblegum/Marceline"]}, "f": {"id": "11664913", "rank": 34, "N": 50, "words": 1918, "ch": 1, "cht": "1", "done": true, "rating": "K+", "date": "13 Des 2015", "dk": 20151213, "pub": "13 Des 2015", "summary": "Being back in power? Princess Bubblegum likes that. Just not when Peppermint Butler starts talking about suitors. (Bubbline. Canon, post-stakes.)", "author": "we4retheincrowd", "favs": 103, "follows": 31, "reviews": 15, "genre": "Romance", "rels": ["[Princess B. Bubblegum, Marceline A.]"]}, "syn": "Kembali berkuasa? Putri Bubblegum menyukainya. Hanya saja tidak ketika Peppermint Butler mulai berbicara tentang pelamar. (Bubbline, kanon, pasak pasak.)"}, {"ti": "40 Weeks", "au": "Plesiosaur", "score": 64.0, "a": null, "f": {"id": "11856117", "rank": 19, "N": 50, "words": 221770, "ch": 40, "cht": "40", "done": true, "rating": "T", "date": "29 Mar 2017", "dk": 20170329, "pub": "23 Mar 2016", "summary": "Real World Bubbline AU. Forty weeks can make a life and completely change others. Long family fic. Complete!", "author": "Plesiosaur", "favs": 170, "follows": 131, "reviews": 126, "genre": "Family/Drama", "rels": ["[Princess B. Bubblegum, Marceline A.]"]}, "syn": "Dunia Nyata Bubbline AU. Empat puluh minggu dapat mengubah hidup dan mengubah orang lain sepenuhnya. Fiksi keluarga panjang. Menyelesaikan!"}, {"ti": "Danger In the Dark", "au": "Xekstrin", "score": 62.0, "a": null, "f": {"id": "7509384", "rank": 20, "N": 50, "words": 5017, "ch": 1, "cht": "1", "done": true, "rating": "M", "date": "31 Okt 2011", "dk": 20111031, "pub": "31 Okt 2011", "summary": "A midnight picnic. A girl alone in the woods. A hungry vampire. It's a potent combination.", "author": "Xekstrin", "favs": 162, "follows": 36, "reviews": 31, "genre": "Romance/Supernatural", "rels": ["[Marceline A., Princess B. Bubblegum]"]}, "syn": "Piknik tengah malam. Seorang gadis sendirian di hutan. Vampir yang lapar. Ini adalah kombinasi yang ampuh."}, {"ti": "Vampirenip", "au": "Backne", "score": 60.0, "a": {"id": "633780", "rank": 9, "N": 20, "words": 3204, "ch": 1, "cht": "1/1", "done": true, "rating": "Explicit", "date": "11 Jan 2013", "dk": 20130111, "summary": "Marceline ventures into the lab while Bubblegum is busy with a new experiment that happens to have a rather unique effect on her vampiric friend... PWP", "author": "Backne", "kudos": 1960, "hits": 46727, "bm": 122, "cm": 23, "warns": "Tidak ada peringatan", "rels": ["Marceline/Princess Bubblegum"]}, "f": null, "syn": "Marceline berkelana ke lab sementara Bubblegum sibuk dengan eksperimen baru yang kebetulan memiliki efek unik pada teman vampirnya... PWP"}, {"ti": "Foundlings", "au": "Plesiosaur", "score": 60.0, "a": null, "f": {"id": "11406338", "rank": 21, "N": 50, "words": 125217, "ch": 25, "cht": "25", "done": true, "rating": "M", "date": "6 Nov 2015", "dk": 20151106, "pub": "26 Jul 2015", "summary": "What if Joshua and Margaret hadn't found baby Finn that day? What if someone else had happened across him instead? Coincidence? Someone is messing with time in Ooo again and now everything is different, there's a shadowy threat stalking the land and no obvious heroes to save the day. Heavily AU, now complete!", "author": "Plesiosaur", "favs": 161, "follows": 95, "reviews": 38, "genre": "Adventure/Romance", "rels": ["[Princess B. Bubblegum, Marceline A.]"]}, "syn": "Bagaimana jika Joshua dan Margaret tidak menemukan bayi Finn hari itu? Bagaimana jika ada orang lain yang kebetulan bertemu dengannya? Kebetulan? Seseorang kembali mengacaukan waktu di Ooo dan sekarang segalanya berbeda, ada ancaman tersembunyi yang mengintai dan tidak ada pahlawan nyata yang bisa menyelamatkan hari itu. AU yang berat, kini lengkap!"}, {"ti": "Educational", "au": "abadeerly", "score": 58.0, "a": null, "f": {"id": "12679229", "rank": 22, "N": 50, "words": 87595, "ch": 21, "cht": "21", "done": true, "rating": "M", "date": "4 Jun 2020", "dk": 20200604, "pub": "7 Okt 2017", "summary": "'They glanced up as Marceline walked past them, eyeing her leather jacket and combat boots respectively as if they were going to jump off her body and bite their heads off. She wished.' [Bubbline Highschool AU] Rated M for language, smut, violence and other nsfw themes.", "author": "abadeerly", "favs": 143, "follows": 160, "reviews": 66, "genre": "Romance/Friendship", "rels": ["[Marceline A., Princess B. Bubblegum]"]}, "syn": "'Mereka mendongak saat Marceline berjalan melewati mereka, masing-masing mengamati jaket kulit dan sepatu bot tempurnya seolah-olah mereka akan melompat dari tubuhnya dan menggigit kepala mereka. Dia berharap.' [Bubbline Highschool AU] Nilai M untuk bahasa, smut, kekerasan dan tema nsfw lainnya."}, {"ti": "Opposites Attract", "au": "lvlicro", "score": 56.0, "a": null, "f": {"id": "10428440", "rank": 23, "N": 50, "words": 44178, "ch": 21, "cht": "21", "done": false, "rating": "M", "date": "26 Jun 2022", "dk": 20220626, "pub": "8 Jun 2014", "summary": "From meeting in the coffee shop to going crazy rock concerts, everything about their relationship was just, well, cliche. That isn't such a bad thing when your relationship is nothing but perfect, but what happens when a so called \"bad feeling\" gets in the way of Bonnibel's true feelings?", "author": "lvlicro", "favs": 138, "follows": 202, "reviews": 61, "genre": "Romance/Humor", "rels": ["[Princess B. Bubblegum, Marceline A.]"]}, "syn": "Dari pertemuan di kedai kopi hingga konser rock yang menggila, segala hal tentang hubungan mereka memang klise. Itu bukanlah hal yang buruk jika hubungan Anda hanyalah sempurna, tapi apa yang terjadi jika apa yang disebut \"perasaan buruk\" menghalangi perasaan Bonnibel yang sebenarnya?"}, {"ti": "Adjustment Period", "au": "breeeliss", "score": 54.0, "a": {"id": "5783482", "rank": 18, "N": 20, "words": 9082, "ch": 1, "cht": "1/1", "done": true, "rating": "Mature", "date": "22 Jan 2016", "dk": 20160122, "summary": "“All the good parts go away,” Marceline explained. “Being kind, being forgiving, being human...it doesn’t come naturally to you. It disappears. And then you have whatever’s left.” Bubbline.", "author": "breeeliss", "kudos": 1212, "hits": 15784, "bm": 189, "cm": 26, "warns": "Penulis memilih tidak memakai peringatan", "rels": ["Princess Bubblegum/Marceline"]}, "f": {"id": "11746184", "rank": 24, "N": 50, "words": 9468, "ch": 1, "cht": "1", "done": true, "rating": "M", "date": "22 Jan 2016", "dk": 20160122, "pub": "22 Jan 2016", "summary": "\"All the good parts go away,\" Marceline explained. \"Being kind, being forgiving, being human...it doesn't come naturally to you. It disappears. And then you have whatever's left.\" Bubbline.", "author": "breeeliss", "favs": 133, "follows": 39, "reviews": 17, "genre": "Romance/Angst", "rels": ["[Marceline A., Princess B. Bubblegum]"]}, "syn": "“Semua bagian yang bagus akan hilang,” jelas Marceline. \"Bersikap baik hati, pemaaf, menjadi manusia... itu tidak datang secara alami kepada Anda. Itu akan hilang. Dan kemudian Anda memiliki apa pun yang tersisa.\" Bubbline."}, {"ti": "I can be better", "au": "Turtler-Pomf", "score": 52.0, "a": null, "f": {"id": "10599387", "rank": 25, "N": 50, "words": 85221, "ch": 39, "cht": "39", "done": false, "rating": "T", "date": "22 Feb 2017", "dk": 20170222, "pub": "7 Agu 2014", "summary": "Marceline is a typical slacker with low grades and a hopeless future, but can she change when her best friend Bubblegum begins to lose hope for their friendship? And what if it takes Bubblegum to fall into the arms of another for Marceline to realise her feelings at all? MarcelinexBubblegum, Highschool AU and rated T just in case.", "author": "Turtler-Pomf", "favs": 129, "follows": 176, "reviews": 114, "genre": "Hurt/Comfort/Romance", "rels": ["[Marceline A., Princess B. Bubblegum]"]}, "syn": "Marceline adalah tipikal pemalas dengan nilai rendah dan masa depan tanpa harapan, tapi bisakah dia berubah ketika sahabatnya Bubblegum mulai kehilangan harapan untuk persahabatan mereka? Dan bagaimana jika Bubblegum harus jatuh ke pelukan orang lain agar Marceline menyadari perasaannya? MarcelinexBubblegum, SMA AU dan diberi nilai T untuk berjaga-jaga."}, {"ti": "On All Fours", "au": "abadeerly", "score": 50.0, "a": {"id": "21687319", "rank": 11, "N": 20, "words": 18993, "ch": 12, "cht": "12/?", "done": false, "rating": "Explicit", "date": "8 Jul 2023", "dk": 20230708, "summary": "Marceline moves to her local college after being homeschooled for most of her life. While there, she learns that there's much more to be taught than just the core subjects, and Bonnibel's going to help her study.", "author": "abadeerly", "kudos": 1682, "hits": 56154, "bm": 144, "cm": 201, "warns": "Tidak ada peringatan", "rels": ["Princess Bubblegum/Marceline"]}, "f": null, "syn": "Marceline pindah ke perguruan tinggi setempat setelah menjalani homeschooling hampir sepanjang hidupnya. Saat berada di sana, dia belajar bahwa ada banyak hal yang harus diajarkan selain mata pelajaran inti, dan Bonnibel akan membantu studinya."}, {"ti": "You and Me: Side Stories", "au": "deathbybunny", "score": 50.0, "a": null, "f": {"id": "7452460", "rank": 26, "N": 50, "words": 17598, "ch": 8, "cht": "8", "done": false, "rating": "M", "date": "26 Jun 2013", "dk": 20130626, "pub": "10 Okt 2011", "summary": "One shots taking place in the You and Me universe. Stories will be during different periods of Marceline and Bubblegum's relationship. Enjoy.", "author": "deathbybunny", "favs": 128, "follows": 129, "reviews": 50, "genre": "Romance/Friendship", "rels": ["[Princess B. Bubblegum, Marceline A.]"]}, "syn": "Satu pengambilan gambar terjadi di alam semesta You and Me. Cerita akan terjadi selama periode yang berbeda dalam hubungan Marceline dan Bubblegum. Menikmati."}, {"ti": "The Queen and the Rocker", "au": "Kynita Vetnar", "score": 46.0, "a": null, "f": {"id": "7492622", "rank": 28, "N": 50, "words": 14293, "ch": 11, "cht": "11", "done": false, "rating": "M", "date": "24 Jun 2014", "dk": 20140624, "pub": "25 Okt 2011", "summary": "Realism. down at the Candy K. high school the senior prom is coming up. Bonnibel Bubblegum is in line to be Prom Queen but is it acceptable for the Prom Queen to be in love with the Carefree Rocker girl at the school? Bubbleline. Its M get over it!", "author": "Kynita Vetnar", "favs": 124, "follows": 178, "reviews": 92, "genre": "Romance/Drama", "rels": ["[Marceline A., Princess B. Bubblegum]"]}, "syn": "Realisme. di sekolah menengah Candy K. pesta prom senior akan segera tiba. Bonnibel Bubblegum akan menjadi Ratu Prom tetapi apakah Ratu Prom dapat jatuh cinta dengan gadis Rocker Riang di sekolah? Bubbleline. Ini M, lupakan saja!"}, {"ti": "Heartstrings", "au": "Stonestrewn", "score": 45.0, "a": {"id": "258142", "rank": 12, "N": 20, "words": 3391, "ch": 1, "cht": "1/1", "done": true, "rating": "General Audiences", "date": "28 Sep 2011", "dk": 20110928, "summary": "If you kiss a vampire, do the fangs get in the way? Scientific queries such as this interest you.", "author": "Stonestrewn", "kudos": 1618, "hits": 37419, "bm": 161, "cm": 65, "warns": "Tidak ada peringatan", "rels": ["Marceline/Princess Bubblegum"]}, "f": null, "syn": "Jika Anda mencium vampir, apakah taringnya menghalangi? Pertanyaan ilmiah seperti ini menarik minat Anda."}, {"ti": "Glandular Fever", "au": "ArcaFeretory", "score": 44.0, "a": null, "f": {"id": "10273252", "rank": 29, "N": 50, "words": 3955, "ch": 1, "cht": "1", "done": true, "rating": "T", "date": "16 Apr 2014", "dk": 20140416, "pub": "16 Apr 2014", "summary": "\"Then the question that ruined her day was asked.\" - AU. In which I bundled all the awkward situations I could into a oneshot... and then made them worse.", "author": "ArcaFeretory", "favs": 124, "follows": 17, "reviews": 13, "genre": "Romance", "rels": ["[Princess B. Bubblegum, Marceline A.]"]}, "syn": "\"Kemudian pertanyaan yang merusak harinya pun terlontar.\" - AU. Di mana saya menggabungkan semua situasi canggung yang saya bisa ke dalam one-shot... dan kemudian memperburuknya."}, {"ti": "Butterflies", "au": "lyncolnlemons", "score": 42.0, "a": null, "f": {"id": "10063695", "rank": 30, "N": 50, "words": 29713, "ch": 20, "cht": "20", "done": true, "rating": "T", "date": "27 Mei 2014", "dk": 20140527, "pub": "29 Jan 2014", "summary": "Those bright green eyes met Bonnie's blue ones. At the sudden eye contact Bonnie's stomach was filled with an odd sensation that she had never experienced before. She felt warm despite the cold air that had just been let in, and she felt like the breath had been knocked out of her... (This is the first fanfiction I've ever written. Or story... Oh, and I don't own anything.)", "author": "lyncolnlemons", "favs": 113, "follows": 89, "reviews": 66, "genre": "Romance", "rels": ["[Marceline A., Princess B. Bubblegum]"]}, "syn": "Mata hijau terang itu bertemu dengan mata biru Bonnie. Saat kontak mata tiba-tiba, perut Bonnie dipenuhi sensasi aneh yang belum pernah dia alami sebelumnya. Dia merasa hangat meskipun udara dingin baru saja masuk, dan dia merasa seperti nafasnya telah hilang... (Ini adalah fanfiksi pertama yang pernah aku tulis. Atau cerita... Oh, dan aku tidak memiliki apa pun.)"}, {"ti": "Rehearsal", "au": "CountingWithTurkeys", "score": 40.0, "a": null, "f": {"id": "12642256", "rank": 31, "N": 50, "words": 319721, "ch": 26, "cht": "26", "done": true, "rating": "M", "date": "11 Feb 2018", "dk": 20180211, "pub": "6 Sep 2017", "summary": "The first time she put on her father's amulet it warped her body. The second time she puts on her father's amulet it will shatter her mind.", "author": "CountingWithTurkeys", "favs": 112, "follows": 88, "reviews": 124, "genre": "Horror/Romance", "rels": ["[Marceline A., Princess B. Bubblegum]"]}, "syn": "Pertama kali dia memakai jimat ayahnya, itu membuat tubuhnya bengkok. Kali kedua dia memakai jimat ayahnya, pikirannya akan hancur."}, {"ti": "Another Day", "au": "Plesiosaur", "score": 38.0, "a": null, "f": {"id": "12023690", "rank": 32, "N": 50, "words": 26513, "ch": 5, "cht": "5", "done": true, "rating": "M", "date": "13 Agu 2016", "dk": 20160813, "pub": "29 Jun 2016", "summary": "Real World Bubbline request fic. St Luke's Psychiatric Hospital isn't the sort of place anyone could expect to find love, but maybe sometimes things need to get really dark before you can see the light. And perhaps life is worth living after all, perhaps you don't need to be normal so long as you're happy. VERY strong trigger warnings for suicide and mental health.", "author": "Plesiosaur", "favs": 105, "follows": 61, "reviews": 38, "genre": "Angst/Romance", "rels": ["[Princess B. Bubblegum, Marceline A.]"]}, "syn": "Fiksi permintaan Bubbline Dunia Nyata. Rumah Sakit Jiwa St Luke bukanlah tempat yang diharapkan oleh siapa pun untuk menemukan cinta, tapi mungkin terkadang keadaan harus menjadi sangat gelap sebelum Anda dapat melihat cahaya. Dan mungkin hidup memang layak untuk dijalani, mungkin Anda tidak perlu menjadi normal selama Anda bahagia. SANGAT kuat memicu peringatan untuk bunuh diri dan kesehatan mental."}, {"ti": "This Could Be The Start Of Something", "au": "Plesiosaur", "score": 36.0, "a": null, "f": {"id": "11839979", "rank": 33, "N": 50, "words": 8769, "ch": 2, "cht": "2", "done": true, "rating": "T", "date": "14 Mar 2016", "dk": 20160314, "pub": "14 Mar 2016", "summary": "Real World Bubbline AU. It's all Jake's fault, like always. All Marceline wanted to do was gate crash some fancy graduation ball at the hotel next door and score a couple of free drinks. But when the opportunity arises to be a hero and save a beautiful damsel in distress she just can't help herself. Teaser tiny fic for a longer story to follow.", "author": "Plesiosaur", "favs": 104, "follows": 45, "reviews": 12, "genre": "Romance", "rels": ["[Princess B. Bubblegum, Marceline A.]"]}, "syn": "Dunia Nyata Bubbline AU. Itu semua salah Jake, seperti biasanya. Yang ingin dilakukan Marceline hanyalah mengadakan pesta kelulusan mewah di hotel sebelah dan mendapatkan beberapa minuman gratis. Namun ketika ada kesempatan untuk menjadi pahlawan dan menyelamatkan gadis cantik yang sedang kesusahan, dia tidak bisa menahan diri. Fic kecil teaser untuk cerita yang lebih panjang menyusul."}, {"ti": "Stay", "au": "Plesiosaur", "score": 32.0, "a": null, "f": {"id": "11685767", "rank": 35, "N": 50, "words": 3342, "ch": 1, "cht": "1", "done": true, "rating": "K+", "date": "24 Des 2015", "dk": 20151224, "pub": "24 Des 2015", "summary": "Bubbline challenge fic. Post-Stakes cuteness. When Marceline turns up in Bonnibel's lab in the middle of the night she seems different, ever so slightly. But some things will always stay.", "author": "Plesiosaur", "favs": 102, "follows": 26, "reviews": 13, "genre": "Romance", "rels": ["[Princess B. Bubblegum, Marceline A.]"]}, "syn": "Fiksi tantangan Bubbline. Kelucuan Pasca Taruhan. Saat Marceline muncul di lab Bonnibel di tengah malam, dia terlihat sedikit berbeda. Namun ada beberapa hal yang akan selalu ada."}, {"ti": "Surviving High School", "au": "superzombiedestroyer123", "score": 30.0, "a": null, "f": {"id": "10393177", "rank": 36, "N": 50, "words": 19312, "ch": 13, "cht": "13", "done": false, "rating": "T", "date": "24 Feb 2015", "dk": 20150224, "pub": "31 Mei 2014", "summary": "AU. Marceline moves to a new high school, where she manages to piss of the 'Princess' of the school on the first day. Will they stay enemies? Or will they start to feel something other than hate?", "author": "superzombiedestroyer123", "favs": 101, "follows": 150, "reviews": 70, "genre": "Romance/Drama", "rels": ["[Marceline A., Princess B. Bubblegum]"]}, "syn": "AU. Marceline pindah ke sekolah menengah baru, di mana dia berhasil membuat marah 'Putri' sekolah tersebut pada hari pertama. Akankah mereka tetap menjadi musuh? Atau akankah mereka mulai merasakan sesuatu selain kebencian?"}, {"ti": "Let The Music Begin", "au": "ArcaFeretory", "score": 26.0, "a": null, "f": {"id": "9791808", "rank": 38, "N": 50, "words": 32467, "ch": 11, "cht": "11", "done": true, "rating": "K", "date": "21 Jan 2015", "dk": 20150121, "pub": "25 Okt 2013", "summary": "Songs are awesome. Each chapter is a stand alone one shot based on a song I happen to have listened to when stuck by the sword of inspiration. It hurts sometimes you know. Chapter 11 - \"There'd been a knife in her gut, twisting with every mention of his name for so long.\"", "author": "ArcaFeretory", "favs": 95, "follows": 58, "reviews": 60, "genre": "Romance", "rels": ["[Princess B. Bubblegum, Marceline A.]"]}, "syn": "Lagu-lagunya luar biasa. Setiap bab adalah one-shot yang berdiri sendiri berdasarkan lagu yang kebetulan saya dengarkan ketika terjebak oleh pedang inspirasi. Terkadang menyakitkan lho. Bab 11 - \"Ada pisau di perutnya, terpelintir setiap kali namanya disebutkan.\""}, {"ti": "Keep Quiet", "au": "bonnibelsrockshirt", "score": 25.0, "a": {"id": "9466469", "rank": 16, "N": 20, "words": 1840, "ch": 1, "cht": "1/1", "done": true, "rating": "Explicit", "date": "26 Jan 2017", "dk": 20170126, "summary": "Yet another Bubbline smut.", "author": "bonnibelsrockshirt", "kudos": 1297, "hits": 29732, "bm": 87, "cm": 15, "warns": "Penulis memilih tidak memakai peringatan", "rels": ["Bubbline - Relationship", "Princess Bubblegum/Marceline"]}, "f": null, "syn": "Satu lagi Bubbline smut."}, {"ti": "I Won't Give Up", "au": "CalmMango", "score": 24.0, "a": null, "f": {"id": "10360837", "rank": 39, "N": 50, "words": 2369, "ch": 1, "cht": "1", "done": true, "rating": "M", "date": "19 Mei 2014", "dk": 20140519, "pub": "19 Mei 2014", "summary": "AU. Marceline decides that at her bands largest concert, with more than 150,000 people, she's going to serenade her girlfriend, Bonnibel, for their anniversary. Can she pull it off? Heck yeah, it's Marceline we're talking about here! Is fluff, but lots of smut near end.(nosebleeds) Oh well. Rated M for.. smexi scene at the end. One shot. Futa!Marceline just cause I felt like it :3", "author": "CalmMango", "favs": 94, "follows": 34, "reviews": 15, "genre": "Romance", "rels": ["[Marceline A., Princess B. Bubblegum]"]}, "syn": "AU. Marceline memutuskan bahwa di konser terbesar bandnya, yang dihadiri lebih dari 150.000 orang, dia akan menyanyikan lagu untuk pacarnya, Bonnibel, untuk ulang tahun mereka. Bisakah dia melakukannya? Ya, itu Marceline yang sedang kita bicarakan di sini! Apakah fluff, tapi banyak smut yang hampir habis. (mimisan) Oh baiklah. Dinilai M untuk.. adegan smexi di akhir. one-shot. Futa!Marceline hanya karena aku menyukainya :3"}, {"ti": "The Koffee Kingdom", "au": "FrillyHell", "score": 22.0, "a": null, "f": {"id": "11496088", "rank": 40, "N": 50, "words": 24281, "ch": 10, "cht": "10", "done": false, "rating": "M", "date": "11 Jun 2016", "dk": 20160611, "pub": "9 Sep 2015", "summary": "Bubbline (Marceline the Vampire Queen/Princess Bubblegum) College! AU in which Bonnibel is a barista at the coffee shop that Marceline's band plays at. Slow burn with eventual smut.", "author": "FrillyHell", "favs": 93, "follows": 132, "reviews": 64, "genre": "Romance/Angst", "rels": ["[Marceline A., Princess B. Bubblegum]"]}, "syn": "Bubbline (Marceline Ratu Vampir/Putri Bubblegum) Perguruan Tinggi! AU di mana Bonnibel adalah barista di kedai kopi tempat band Marceline bermain. Pembakaran lambat dengan akhirnya smut."}, {"ti": "Cultural Relations", "au": "sunbreaksdown", "score": 20.0, "a": {"id": "259570", "rank": 17, "N": 20, "words": 7887, "ch": 1, "cht": "1/1", "done": true, "rating": "General Audiences", "date": "1 Okt 2011", "dk": 20111001, "summary": "What exactly is a Princess doing in a vampire's cave, anyway?", "author": "sunbreaksdown", "kudos": 1226, "hits": 21130, "bm": 125, "cm": 11, "warns": "Tidak ada peringatan", "rels": ["Marceline/Princess Bubblegum"]}, "f": null, "syn": "Sebenarnya apa yang dilakukan seorang Putri di gua vampir?"}, {"ti": "Already Been Chewed", "au": "MysticalStrawberry", "score": 20.0, "a": null, "f": {"id": "9185802", "rank": 41, "N": 50, "words": 14886, "ch": 7, "cht": "7", "done": true, "rating": "M", "date": "16 Jul 2013", "dk": 20130716, "pub": "9 Apr 2013", "summary": "Bubblegum finds herself in increasingly awkward situations with Marceline, until finally one situation Marceline pushes her into pushes her over the edge, and she's forced to recall whatever made them stop being friends in the first place. Bubblegum x Marceline, ABCshipping, maturesituations within.", "author": "MysticalStrawberry", "favs": 93, "follows": 96, "reviews": 23, "genre": "Romance/Humor", "rels": ["[Princess B. Bubblegum, Marceline A.]"]}, "syn": "Bubblegum menemukan dirinya dalam situasi yang semakin canggung dengan Marceline, sampai akhirnya satu situasi yang mendorong Marceline mendorongnya ke tepi jurang, dan dia terpaksa mengingat apa pun yang membuat mereka berhenti berteman. Bubblegum x Marceline, pengiriman ABC, situasi matang di dalam."}, {"ti": "Opening Act", "au": "CountingWithTurkeys", "score": 18.0, "a": null, "f": {"id": "12942783", "rank": 42, "N": 50, "words": 348801, "ch": 26, "cht": "26", "done": false, "rating": "M", "date": "30 Okt 2024", "dk": 20241030, "pub": "21 Mei 2018", "summary": "Redemption and recovery may come at a steep cost, but the Rehearsal is over and it's time for Bonnibel and Marceline to decide if the price is one they're willing to pay.", "author": "CountingWithTurkeys", "favs": 90, "follows": 82, "reviews": 125, "genre": "Romance/Angst", "rels": ["[Marceline A., Princess B. Bubblegum]"]}, "syn": "Penebusan dan pemulihan mungkin memerlukan biaya yang mahal, namun Latihan telah selesai dan inilah waktunya bagi Bonnibel dan Marceline untuk memutuskan apakah harga tersebut sesuai dengan harga yang bersedia mereka bayarkan."}, {"ti": "Experiments With Girls", "au": "Plesiosaur", "score": 16.0, "a": null, "f": {"id": "11982129", "rank": 43, "N": 50, "words": 14913, "ch": 3, "cht": "3", "done": true, "rating": "M", "date": "13 Jun 2016", "dk": 20160613, "pub": "5 Jun 2016", "summary": "Bubbline Real World challenge fic. An accident in the lab turns an experiment in neuroscience from Nobel Prize winning to straight up Twilight Zone. Bonnie might have accidentally broken the laws of physics and Marceline is not impressed. Without any way of reversing the effects they're pretty much stuck until they can figure out how to fix things. *Warnings for smut and sex*", "author": "Plesiosaur", "favs": 89, "follows": 40, "reviews": 21, "genre": "Romance/Sci-Fi", "rels": ["[Princess B. Bubblegum, Marceline A.]"]}, "syn": "Bubbline tantangan dunia nyata fic. Kecelakaan di laboratorium mengubah eksperimen ilmu saraf dari pemenang Hadiah Nobel menjadi Twilight Zone. Bonnie mungkin secara tidak sengaja melanggar hukum fisika dan Marceline tidak terkesan. Tanpa ada cara untuk membalikkan efeknya, mereka akan terjebak sampai mereka dapat menemukan cara untuk memperbaikinya. *Peringatan untuk smut dan seks*"}, {"ti": "Love is Love unless its True Love(Bubbline)", "au": "Kyra-Senpai", "score": 14.0, "a": null, "f": {"id": "11001145", "rank": 44, "N": 50, "words": 134889, "ch": 45, "cht": "45", "done": false, "rating": "M", "date": "11 Nov 2015", "dk": 20151111, "pub": "27 Jan 2015", "summary": "AU/AT What happened to Ooo? What were the events leading up to its destruction? What would happen if a certain Vampire took it upon herself to try and change things, all for the sake of one precious person. What starts out innocent, quickly evolves into something beyond what the original scope of this project was when I first started. Come, enjoy this ride with me. -Kyra", "author": "Kyra-Senpai", "favs": 88, "follows": 107, "reviews": 43, "genre": "Romance/Friendship", "rels": ["[Marceline A., Princess B. Bubblegum]"]}, "syn": "AU/AT Apa yang terjadi dengan Ooo? Peristiwa apa saja yang menyebabkan kehancurannya? Apa yang akan terjadi jika seorang Vampir mengambil inisiatif untuk mencoba dan mengubah keadaan, semua demi satu orang yang berharga. Apa yang awalnya tidak berbahaya, dengan cepat berkembang menjadi sesuatu yang melampaui cakupan awal proyek ini ketika saya pertama kali memulainya. Ayo, nikmati perjalanan ini bersamaku. -Kira"}, {"ti": "Wake Up Calls", "au": "harrowhark", "score": 10.0, "a": {"id": "4211406", "rank": 19, "N": 20, "words": 1137, "ch": 1, "cht": "1/1", "done": true, "rating": "General Audiences", "date": "26 Jun 2015", "dk": 20150626, "summary": "Bonnie keeps having to wake up a cute girl in her Biology class.", "author": "harrowhark", "kudos": 1143, "hits": 8970, "bm": 78, "cm": 12, "warns": "Penulis memilih tidak memakai peringatan", "rels": ["Princess Bubblegum/Marceline"]}, "f": null, "syn": "Bonnie terus-menerus harus membangunkan seorang gadis cantik di kelas Biologinya."}, {"ti": "First and Last", "au": "Plesiosaur", "score": 10.0, "a": null, "f": {"id": "12074171", "rank": 46, "N": 50, "words": 16439, "ch": 3, "cht": "3", "done": true, "rating": "T", "date": "5 Agu 2016", "dk": 20160805, "pub": "29 Jul 2016", "summary": "Real world Bubbline request fic. Bonnie only went to her high school reunion for the slim chance that Marceline would be there but after eighteen years of silence she doesn't hold out much hope. Perhaps second chances aren't as rare as she thinks and a first love might also be the last.", "author": "Plesiosaur", "favs": 86, "follows": 43, "reviews": 26, "genre": "Romance/Family", "rels": ["[Marceline A., Princess B. Bubblegum]"]}, "syn": "Fiksi permintaan Bubbline dunia nyata. Bonnie hanya menghadiri reuni sekolah menengahnya karena kecil kemungkinannya Marceline akan hadir di sana, tetapi setelah delapan belas tahun diam, dia tidak menaruh banyak harapan. Mungkin kesempatan kedua tidak sesering yang dia pikirkan dan cinta pertama mungkin juga menjadi yang terakhir."}, {"ti": "Immortals", "au": "justcallmefaye", "score": 8.0, "a": null, "f": {"id": "11261931", "rank": 47, "N": 50, "words": 24198, "ch": 3, "cht": "3", "done": true, "rating": "T", "date": "21 Mei 2015", "dk": 20150521, "pub": "21 Mei 2015", "summary": "AUish. [As it turns out, Marceline and Bonnibel have more history than all of Ooo, and in the beginning, Marceline still had a moral code, and Bonnibel still had a heart. But a thousand years is a long time, and nothing lasts forever.]", "author": "justcallmefaye", "favs": 86, "follows": 20, "reviews": 22, "genre": "Romance/Tragedy", "rels": ["[Marceline A., Princess B. Bubblegum]"]}, "syn": "Aduh. [Ternyata Marceline dan Bonnibel memiliki lebih banyak sejarah daripada semua Ooo, dan pada awalnya Marceline masih memiliki kode moral, dan Bonnibel masih memiliki hati. Tapi seribu tahun adalah waktu yang lama, dan tidak ada yang bertahan selamanya.]"}, {"ti": "Cat got your tongue?", "au": "Trashibesensei", "score": 6.0, "a": null, "f": {"id": "12853835", "rank": 48, "N": 50, "words": 9247, "ch": 1, "cht": "1", "done": true, "rating": "M", "date": "1 Mar 2018", "dk": 20180301, "pub": "1 Mar 2018", "summary": "Bonnibel has mixed feelings about her annoying-but-equally-as-hot punk rock neighbor, whereas Marceline makes sure to avoid crossing paths with the prissy biology student from across the hall as best as she could. Their cats, though, seem to have entirely different plans than their owners.", "author": "Trashibesensei", "favs": 85, "follows": 19, "reviews": 8, "genre": "Humor/Romance", "rels": ["[Marceline A., Princess B. Bubblegum]"]}, "syn": "Bonnibel memiliki perasaan campur aduk terhadap tetangganya yang punk rock yang menyebalkan namun sama seksinya, sedangkan Marceline berusaha sebisa mungkin untuk menghindari pertemuan dengan siswa biologi cantik dari seberang aula. Namun, kucing mereka tampaknya mempunyai rencana yang sangat berbeda dengan pemiliknya."}, {"ti": "Stripped", "au": "Asharyn", "score": 5.0, "a": {"id": "2719100", "rank": 20, "N": 20, "words": 14708, "ch": 3, "cht": "3/3", "done": true, "rating": "Explicit", "date": "4 Des 2014", "dk": 20141204, "summary": "Bonnibel Bubblegum is the CEO of a company when she meets Marceline, a stripper at a local strip club.", "author": "Asharyn", "kudos": 1140, "hits": 19319, "bm": 112, "cm": 38, "warns": "Tidak ada peringatan", "rels": ["Princess Bubblegum/Marceline"]}, "f": null, "syn": "Bonnibel Bubblegum adalah CEO sebuah perusahaan ketika dia bertemu Marceline, seorang penari telanjang di klub tari telanjang setempat."}, {"ti": "Remember, Purely Business", "au": "SnowyZoe", "score": 4.0, "a": null, "f": {"id": "11960627", "rank": 49, "N": 50, "words": 38263, "ch": 11, "cht": "11", "done": false, "rating": "T", "date": "23 Okt 2016", "dk": 20161023, "pub": "23 Mei 2016", "summary": "19 year-old Bonnibel, struggling with memory loss, finally lands a job as an intern at Nighto Incorporated. She's surprised to meet someone her own age there already high up the corporate ladder. But, there's something eerily familiar about the black-haired girl. Eventually Bubbline. AU, where only Abadeers have powers. T for now. [Being Re-written]", "author": "SnowyZoe", "favs": 83, "follows": 117, "reviews": 81, "genre": "Romance/Drama", "rels": ["[Princess B. Bubblegum, Marceline A.]"]}, "syn": "Bonnibel yang berusia 19 tahun, berjuang dengan kehilangan ingatan, akhirnya mendapatkan pekerjaan magang di Nighto Incorporated. Dia terkejut bertemu seseorang seusianya yang sudah menduduki jabatan tinggi di perusahaan. Tapi, ada sesuatu yang familiar dari gadis berambut hitam itu. Akhirnya Bubbline. AU, dimana hanya Abadeer yang mempunyai kekuatan. T untuk saat ini. [Sedang ditulis ulang]"}, {"ti": "Suspect Behaviour", "au": "ArcaFeretory", "score": 2.0, "a": null, "f": {"id": "10461935", "rank": 50, "N": 50, "words": 3688, "ch": 1, "cht": "1", "done": true, "rating": "T", "date": "18 Jun 2014", "dk": 20140618, "pub": "18 Jun 2014", "summary": "\"No. There wouldn't be anything dubious going on here. No sir. Not with Bonnie involved.\" - AU.", "author": "ArcaFeretory", "favs": 81, "follows": 17, "reviews": 15, "genre": "Drama", "rels": ["[Marceline A., Princess B. Bubblegum]"]}, "syn": "\"Tidak. Tidak akan ada sesuatu yang meragukan yang terjadi di sini. Tidak, Sir. Tidak ada keterlibatan Bonnie.\" - AU."}];
const NOTE_SRC = "Daftar AO3 yang dipakai: halaman 1 (urut kudos); daftar FanFiction.net: 2 halaman teratas (urut favorit).";
const TOP_N = 25;
const ACCENT = "#d6539b";
const ACCENT_D = "#8a2a61";
const ACCENT_L = "#fbe0ef";
const ACCENT2 = "#7a5cc4";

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
