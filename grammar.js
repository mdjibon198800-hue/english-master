// লেখার নিয়ম:  # id|ভাগ|নাম     পরের লাইন ভূমিকা     - শিরোনাম|ব্যাখ্যা|English = বাংলা|...     ? প্রশ্ন|সঠিক|ভুল|ভুল|কারণ
const GRAMMAR = String.raw`
# g-pos|ভিত্তি|Parts of Speech (শব্দের ৮ ভাগ)
ইংরেজির প্রতিটি শব্দ বাক্যে একটা কাজ করে। কাজ অনুযায়ী শব্দ আট রকম।
- Noun (নাম)|মানুষ, জায়গা, জিনিস বা ধারণার নাম।|Rahim lives in Dhaka. = রহিম ঢাকায় থাকে।
- Pronoun (নামের বদলে)|I, you, he, she, it, we, they।|He is my brother. = সে আমার ভাই।
- Verb (কাজ বা অবস্থা)|go, eat, work, is, have। Verb ছাড়া পূর্ণ বাক্য হয় না।|They work here. = তারা এখানে কাজ করে।
- Adjective (নামের গুণ)|Noun কেমন বা কতটা তা বলে।|It is a big house. = এটা একটা বড় বাড়ি।
- Adverb (কাজ কীভাবে, কখন, কোথায়)|অনেক Adverb-এর শেষে ly থাকে।|She speaks slowly. = সে ধীরে কথা বলে।
- Preposition (সম্পর্ক)|in, on, at, from, with।|The phone is on the table. = ফোনটা টেবিলের উপর।
- Conjunction (জোড়া দেয়)|and, but, or, because।|I am tired but happy. = আমি ক্লান্ত কিন্তু খুশি।
- Interjection (হঠাৎ অনুভূতি)|Wow, Oh, Alas।|Wow! It is beautiful. = বাহ! এটা সুন্দর।
? "She sings well." এখানে well কোন Part of Speech?|Adverb|Adjective|Noun|well বলছে কীভাবে গায়, তাই Adverb।
? "He bought a red shirt." এখানে red কী?|Adjective|Verb|Adverb|red শব্দটি shirt (Noun)-এর গুণ বলছে।
? কোনটি Verb?|write|writer|quickly|write মানে লেখা, এটি কাজ বোঝায়।
? "I stayed home because it rained." এখানে because কী?|Conjunction|Preposition|Pronoun|because দুটি বাক্যকে জুড়েছে।
? "They are students." এখানে They কী?|Pronoun|Noun|Adjective|They মানুষের নামের বদলে বসেছে।
# g-sen|ভিত্তি|Sentence (বাক্য গঠন)
বাংলায় বলি "আমি ভাত খাই", ইংরেজিতে ক্রম বদলে যায়: "I eat rice"। কাজটা মাঝখানে আসে।
- মূল ক্রম|Subject + Verb + Object। কে, কী করে, কী।|I eat rice. = আমি ভাত খাই।|She drinks tea. = সে চা খায়।
- Assertive (বর্ণনা)|সাধারণ কথা বলে। হ্যাঁ বা না দুটোই হতে পারে।|He is at home. = সে বাড়িতে আছে।
- Interrogative (প্রশ্ন)|সাহায্যকারী Verb আগে আসে, শেষে ? বসে।|Are you ready? = আপনি কি প্রস্তুত?
- Imperative (আদেশ, অনুরোধ)|Subject (you) উহ্য থাকে, Verb দিয়ে শুরু।|Please sit down. = দয়া করে বসুন।
- Optative (ইচ্ছা, প্রার্থনা)|সাধারণত May দিয়ে শুরু।|May you be happy. = তুমি সুখী হও।
- Exclamatory (আবেগ)|What বা How দিয়ে শুরু হয়, শেষে ! বসে।|What a nice place! = কী সুন্দর জায়গা!
? কোন বাক্যের ক্রম ঠিক?|I read books.|I books read.|Read I books.|ক্রম হলো Subject + Verb + Object।
? "Close the door." কোন ধরনের বাক্য?|Imperative|Assertive|Optative|আদেশ বোঝাচ্ছে, Subject (you) উহ্য।
? "How fast he runs!" কোন ধরনের বাক্য?|Exclamatory|Interrogative|Imperative|বিস্ময় বোঝাচ্ছে, শেষে ! আছে।
? কোনটি ঠিক প্রশ্ন?|Is he a driver?|He is a driver.|A driver he is?|প্রশ্নে is সামনে চলে আসে।
? "May Allah help you." কোন ধরনের বাক্য?|Optative|Imperative|Exclamatory|প্রার্থনা বোঝাচ্ছে।
# g-be|ভিত্তি|am, is, are, have, do
এই ছোট Verb-গুলোই ইংরেজির মেরুদণ্ড। বাংলায় "আমি ছাত্র" বলতে Verb লাগে না, ইংরেজিতে অবশ্যই লাগে।
- am, is, are (হই, আছি)|I am, he/she/it is, you/we/they are।|I am a student. = আমি একজন ছাত্র।|They are busy. = তারা ব্যস্ত।
- was, were (ছিলাম, ছিল)|I/he/she/it was, you/we/they were।|I was at work. = আমি কাজে ছিলাম।
- have, has (আছে, মালিকানা)|I/you/we/they have, he/she/it has।|She has a car. = তার একটা গাড়ি আছে।
- do, does (প্রশ্ন ও না বলতে)|he/she/it-এর সাথে does। does এলে মূল Verb-এ s বসে না।|I do not know. = আমি জানি না।|Does he work here? = সে কি এখানে কাজ করে?
- There is, There are|কোথাও কিছু আছে বোঝাতে।|There is a bank here. = এখানে একটা ব্যাংক আছে।
? I ___ from Bangladesh.|am|is|are|I-এর সাথে সবসময় am।
? She ___ two brothers.|has|have|is|She একজন, তাই has।
? ___ he speak English?|Does|Do|Is|he-এর সাথে does, আর speak সাধারণ Verb।
? They ___ late yesterday.|were|was|are|yesterday মানে অতীত, They-এর সাথে were।
? There ___ many shops here.|are|is|has|shops অনেকগুলো, তাই are।
# g-num|ভিত্তি|Number (একবচন ও বহুবচন)
একটা হলে Singular, একের বেশি হলে Plural।
- সাধারণ নিয়ম|শেষে s বসে।|one book, two books = একটা বই, দুটো বই
- s, ss, sh, ch, x থাকলে|শেষে es বসে।|bus, buses = বাস, বাসগুলো|box, boxes = বাক্স, বাক্সগুলো
- Consonant + y থাকলে|y বদলে ies হয়। Vowel + y হলে শুধু s।|city, cities = শহর, শহরগুলো|boy, boys = ছেলে, ছেলেরা
- f বা fe থাকলে|অনেক শব্দে ves হয়।|knife, knives = ছুরি, ছুরিগুলো
- নিয়মের বাইরে|মুখস্থ রাখতে হয়।|man, men = পুরুষ, পুরুষেরা|child, children = শিশু, শিশুরা|foot, feet = পা, পাগুলো
- গোনা যায় না এমন শব্দ|water, rice, money, information, advice, furniture-এ s বসে না।|I need some information. = আমার কিছু তথ্য দরকার।
? child-এর বহুবচন কোনটি?|children|childs|childrens|এটি নিয়মের বাইরের শব্দ।
? city-এর বহুবচন কোনটি?|cities|citys|cityes|t (Consonant)-এর পরে y, তাই ies।
? He gave me some ___.|advice|advices|an advice|advice গোনা যায় না, তাই s বা an বসে না।
? I bought two ___.|boxes|boxs|box|x-এর পরে es বসে।
? Three ___ are working.|men|mans|man|man-এর বহুবচন men।
# g-gen|ভিত্তি|Gender (লিঙ্গ)
ইংরেজিতে Gender-এর কারণে he, she, it বদলায়। বাংলায় সবার জন্যই "সে"।
- Masculine|পুরুষ বোঝায়, he, his, him বসে।|My father is a driver. He is kind. = আমার বাবা ড্রাইভার। তিনি দয়ালু।
- Feminine|নারী বোঝায়, she, her বসে।|My sister is a nurse. She works hard. = আমার বোন নার্স। সে পরিশ্রম করে।
- Neuter|প্রাণহীন জিনিস, it বসে।|This is my phone. It is new. = এটা আমার ফোন। এটা নতুন।
- Common|নারী পুরুষ দুজনকেই বোঝায়। জানা না থাকলে they বলা যায়।|The teacher is here. = শিক্ষক এখানে।
- জোড়া শব্দ|শব্দ বদলে বা শেষে ess যোগ হয়ে।|brother, sister = ভাই, বোন|actor, actress = অভিনেতা, অভিনেত্রী|husband, wife = স্বামী, স্ত্রী
? husband-এর বিপরীত লিঙ্গ কোনটি?|wife|lady|sister|husband স্বামী, wife স্ত্রী।
? My mother is a doctor. ___ is busy.|She|He|It|mother নারী, তাই She।
? "table" কোন Gender?|Neuter|Common|Masculine|টেবিল প্রাণহীন জিনিস।
? "student" কোন Gender?|Common|Neuter|Feminine|ছাত্র বা ছাত্রী দুজনকেই বোঝায়।
? I like this car. ___ is fast.|It|He|She|গাড়ি জিনিস, তাই It।
# g-per|ভিত্তি|Person ও Pronoun
কে বলছে, কাকে বলছে, কার কথা বলছে, এই তিন দিয়ে Person ঠিক হয়।
- First Person|যে বলছে: I, we।|We are friends. = আমরা বন্ধু।
- Second Person|যাকে বলা হচ্ছে: you। তুমি, আপনি, তোমরা সবই you।|You are right. = আপনি ঠিক বলেছেন।
- Third Person|যার কথা বলা হচ্ছে: he, she, it, they বা যেকোনো নাম।|They are workers. = তারা শ্রমিক।
- Object হলে রূপ বদলায়|I-me, he-him, she-her, we-us, they-them।|Please call me. = আমাকে ফোন করুন।|I know him. = আমি তাকে চিনি।
- মালিকানা|my, your, his, her, our, their-এর পরে Noun বসে। mine, yours, ours একা বসে।|This is my bag. = এটা আমার ব্যাগ।|This bag is mine. = এই ব্যাগটা আমার।
? Please help ___.|me|I|my|Verb-এর পরে Object রূপ, তাই me।
? This is ___ phone.|her|she|hers|phone (Noun)-এর আগে her বসে।
? That car is ___.|ours|our|us|পরে Noun নেই, তাই ours।
? I saw ___ yesterday.|them|they|their|saw-এর Object, তাই them।
? "Karim" কোন Person?|Third Person|First Person|Second Person|যার কথা বলা হচ্ছে সে Third Person।
# g-sva|ভিত্তি|Subject-Verb Agreement
Subject একজন হলে এক রকম Verb, অনেক হলে আরেক রকম।
- he, she, it বা একজন|Present-এ Verb-এর শেষে s বা es।|He works hard. = সে পরিশ্রম করে।
- I, you, we, they বা অনেকে|s বসে না।|They work hard. = তারা পরিশ্রম করে।
- and দিয়ে দুজন|বহুবচন ধরা হয়।|Rahim and Karim are here. = রহিম আর করিম এখানে।
- each, every, everyone, nobody|সবসময় একবচন।|Everyone knows him. = সবাই তাকে চেনে।
- or, either...or, neither...nor|কাছের Subject অনুযায়ী Verb।|Neither he nor his friends are here. = সে বা তার বন্ধুরা কেউ এখানে নেই।
- টাকা, সময়, দূরত্বের মোট পরিমাণ|একবচন।|Ten dollars is enough. = দশ ডলার যথেষ্ট।
? My brother ___ in Dubai.|lives|live|living|brother একজন, তাই s বসবে।
? Every student ___ a book.|has|have|are|every থাকলে একবচন।
? Rina and Mina ___ sisters.|are|is|am|and দিয়ে দুজন, তাই are।
? Neither the boss nor the workers ___ here.|are|is|was|কাছের Subject workers বহুবচন।
? Five kilometers ___ a long way to walk.|is|are|were|মোট দূরত্বকে একটা পরিমাণ ধরা হয়।
# t-map|Tense|Tense পরিচিতি ও মনে রাখার উপায়
Tense মানে কাজের সময়। সময় তিনটি (Present, Past, Future), প্রতিটির চার রূপ, মোট ১২টি।
- Indefinite (Simple)|সাধারণ কাজ: করি, করলাম, করব।|I work. I worked. I will work. = আমি কাজ করি। করেছিলাম। করব।
- Continuous|কাজ চলছে: করছি, করছিলাম, করতে থাকব। be + Verb-ing।|I am working. = আমি কাজ করছি।
- Perfect|কাজ শেষ, ফল আছে: করেছি। have/had + V3।|I have worked. = আমি কাজ করেছি।
- Perfect Continuous|কিছু সময় ধরে চলছে। have been + Verb-ing।|I have been working for two hours. = আমি দুই ঘণ্টা ধরে কাজ করছি।
- কোনটা আগে শিখবেন|কথা বলতে সবচেয়ে বেশি লাগে Present Simple, Present Continuous, Past Simple, Future Simple আর Present Perfect। আগে এই পাঁচটা শক্ত করুন।
? "আমি খাচ্ছি" কোন Tense?|Present Continuous|Present Indefinite|Present Perfect|কাজ এখন চলছে।
? "আমি খেয়েছি" কোন Tense?|Present Perfect|Past Continuous|Future Indefinite|কাজ শেষ, ফল বর্তমান।
? "আমি যাব" কোন Tense?|Future Indefinite|Present Indefinite|Past Perfect|ভবিষ্যতের সাধারণ কাজ।
? মোট Tense কয়টি?|১২টি|৩টি|৮টি|৩ সময় গুণ ৪ রূপ।
? "আমি দুই ঘণ্টা ধরে পড়ছি" কোন Tense?|Present Perfect Continuous|Present Continuous|Present Perfect|"ধরে" মানে আগে শুরু হয়ে এখনো চলছে।
# t-prs|Tense|Present Indefinite (Simple)
অভ্যাস, নিয়মিত কাজ আর চিরসত্য। বাংলায় শেষে থাকে: করি, করে, যাই, যায়।
- গঠন|Subject + V1। he/she/it হলে V1 + s/es।|I go to work every day. = আমি প্রতিদিন কাজে যাই।|She cooks rice. = সে ভাত রান্না করে।
- না বলতে|do not বা does not + V1।|He does not smoke. = সে ধূমপান করে না।
- প্রশ্ন|Do বা Does + Subject + V1?|Do you like tea? = আপনি কি চা পছন্দ করেন?
- চেনার শব্দ|always, usually, often, sometimes, never, every day।|The sun rises in the east. = সূর্য পূর্ব দিকে ওঠে।
? He ___ to school every day.|goes|go|is go|he-এর সাথে goes।
? I ___ not eat meat.|do|does|am|I-এর সাথে do not।
? ___ she work here?|Does|Do|Is|she-এর সাথে Does।
? Water ___ at 100 degrees Celsius.|boils|boil|is boil|চিরসত্য এবং Water একবচন।
? She does not ___ coffee.|drink|drinks|drinking|does not-এর পরে মূল Verb-এ s বসে না।
# t-prc|Tense|Present Continuous
এই মুহূর্তে কাজ চলছে। বাংলায়: করছি, করছে, যাচ্ছি।
- গঠন|am/is/are + Verb-ing।|I am waiting for you. = আমি আপনার জন্য অপেক্ষা করছি।
- না বলতে|am/is/are + not + Verb-ing।|He is not sleeping. = সে ঘুমাচ্ছে না।
- প্রশ্ন|Am/Is/Are + Subject + Verb-ing?|Are you listening? = আপনি কি শুনছেন?
- কাছের পরিকল্পনা|ঠিক করা আছে এমন কাজেও ব্যবহার হয়।|I am flying tomorrow. = কাল আমার ফ্লাইট।
- যেসব Verb-এ ing সাধারণত হয় না|know, want, like, need, understand, believe।|I want water. = আমি পানি চাই।
? She ___ now.|is cooking|cooks|cooked|now আছে, কাজ চলছে।
? I ___ what you mean.|understand|am understanding|understanding|understand-এ সাধারণত ing হয় না।
? They are ___ football.|playing|play|played|are-এর পরে Verb-ing।
? ___ you coming today?|Are|Do|Is|you-এর সাথে Are, কারণ coming আছে।
? Look! It ___.|is raining|rains|rained|Look মানে এখনই ঘটছে।
# t-prp|Tense|Present Perfect
কাজ শেষ, কিন্তু ফল এখনো আছে। বাংলায়: করেছি, খেয়েছে, গিয়েছি।
- গঠন|have/has + V3।|I have finished the work. = আমি কাজটা শেষ করেছি।
- না বলতে|have/has + not + V3।|She has not called me. = সে আমাকে ফোন করেনি।
- প্রশ্ন|Have/Has + Subject + V3?|Have you eaten? = আপনি কি খেয়েছেন?
- চেনার শব্দ|just, already, yet, ever, never, since, for।|I have lived here for five years. = আমি পাঁচ বছর ধরে এখানে আছি।
- সাবধান|yesterday, last week, in 2020 থাকলে Present Perfect হয় না, Past হয়।|I saw him yesterday. = আমি তাকে গতকাল দেখেছি।
? I ___ my key.|have lost|have lose|has lost|have + V3, lose-এর V3 lost।
? He has ___ gone.|already|yesterday|tomorrow|already Present Perfect-এর শব্দ।
? She ___ here since 2020.|has worked|have worked|is work|She-এর সাথে has।
? I ___ him yesterday.|met|have met|has met|yesterday থাকলে Past Indefinite।
? Have you ever ___ to China?|been|be|went|have-এর পরে V3, be-এর V3 been।
# t-ppc|Tense|Present Perfect Continuous
আগে শুরু হয়ে এখনো চলছে, সময় উল্লেখ থাকে। বাংলায়: ধরে করছি, থেকে করছে।
- গঠন|have/has been + Verb-ing + since/for।|I have been waiting for an hour. = আমি এক ঘণ্টা ধরে অপেক্ষা করছি।
- since|নির্দিষ্ট শুরুর সময়: since Monday, since 2020।|He has been working since morning. = সে সকাল থেকে কাজ করছে।
- for|মোট সময়: for two days, for ten years।|It has been raining for two days. = দুই দিন ধরে বৃষ্টি হচ্ছে।
- প্রশ্ন|Have/Has + Subject + been + Verb-ing?|How long have you been learning English? = আপনি কত দিন ধরে ইংরেজি শিখছেন?
? I have been living here ___ ten years.|for|since|from|ten years মোট সময়, তাই for।
? She has been sleeping ___ 9 o'clock.|since|for|at|9 o'clock শুরুর সময়, তাই since।
? He ___ been working all day.|has|have|is|He-এর সাথে has।
? They have been ___ since morning.|playing|played|play|been-এর পরে Verb-ing।
? "আমি তিন দিন ধরে জ্বরে ভুগছি" কোনটি?|I have been suffering from fever for three days.|I am suffering from fever since three days.|I suffer from fever for three days.|"ধরে" থাকলে have been + ing + for।
# t-pas|Tense|Past Indefinite (Simple)
অতীতে কাজ শেষ, সময় জানা। বাংলায়: করলাম, করেছিলাম, গিয়েছিল।
- গঠন|Subject + V2।|I went to the market. = আমি বাজারে গিয়েছিলাম।
- না বলতে|did not + V1।|He did not come. = সে আসেনি।
- প্রশ্ন|Did + Subject + V1?|Did you see him? = আপনি কি তাকে দেখেছেন?
- চেনার শব্দ|yesterday, last week, two days ago, in 2020।|She called me yesterday. = সে গতকাল আমাকে ফোন করেছিল।
- অতীতের অভ্যাস|used to + V1।|I used to live in Sylhet. = আমি আগে সিলেটে থাকতাম।
? I ___ to Dhaka last week.|went|go|gone|last week মানে অতীত, go-এর V2 went।
? He did not ___ me.|call|called|calls|did-এর পরে V1 বসে।
? ___ you finish the job?|Did|Do you|Were|finish V1, অতীতের প্রশ্নে Did।
? She ___ a phone two days ago.|bought|buy|has bought|ago থাকলে V2।
? I ___ smoke, but I stopped.|used to|use to|am used|আগে অভ্যাস ছিল: used to।
# t-pac|Tense|Past Continuous
অতীতে কোনো মুহূর্তে কাজ চলছিল। বাংলায়: করছিলাম, যাচ্ছিল।
- গঠন|was/were + Verb-ing।|I was sleeping. = আমি ঘুমাচ্ছিলাম।
- দুটি কাজ একসাথে|চলমান কাজে Past Continuous, হঠাৎ কাজে Past Indefinite।|I was eating when he called. = আমি খাচ্ছিলাম, তখন সে ফোন করল।
- while|দুটো কাজ পাশাপাশি চলছিল।|She was cooking while I was cleaning. = সে রান্না করছিল আর আমি পরিষ্কার করছিলাম।
- না ও প্রশ্ন|was/were not + ing, Was/Were + Subject + ing?|Were you working last night? = আপনি কি গত রাতে কাজ করছিলেন?
? They ___ playing at 5 pm yesterday.|were|was|are|They-এর সাথে were।
? I was driving when the phone ___.|rang|rings|was ring|হঠাৎ কাজ, তাই Past Indefinite।
? What ___ you doing?|were|was|did|you-এর সাথে were, পরে doing।
? He ___ TV when I came.|was watching|watches|is watching|আমি আসার সময় কাজ চলছিল।
? She was ___ a letter.|writing|wrote|write|was-এর পরে Verb-ing।
# t-pap|Tense|Past Perfect
অতীতের দুটি কাজের মধ্যে যেটা আগে হয়েছে। বাংলায়: আগেই করেছিলাম।
- গঠন|had + V3।|The train had left. = ট্রেন ছেড়ে গিয়েছিল।
- before|before-এর আগের কাজে had + V3।|The patient had died before the doctor came. = ডাক্তার আসার আগে রোগী মারা গিয়েছিল।
- after|after-এর পরের কাজে had + V3।|I slept after I had eaten. = খাওয়ার পরে আমি ঘুমালাম।
- না ও প্রশ্ন|had not + V3, Had + Subject + V3?|I had not seen him before. = আমি তাকে আগে দেখিনি।
? The bus ___ before I reached.|had left|has left|leaves|বাস আগে ছেড়েছে, তাই had + V3।
? He went home after he ___ the work.|had finished|has finished|finishes|কাজ শেষ হয়েছে আগে।
? I had never ___ snow before that day.|seen|saw|see|had-এর পরে V3।
? অতীতের দুই কাজের মধ্যে had + V3 বসে কোনটিতে?|যেটা আগে হয়েছে|যেটা পরে হয়েছে|দুটোতেই|আগের কাজটি Past Perfect।
? She ___ not eaten when I called.|had|has|did|অতীতের আগের অবস্থা, eaten V3।
# t-pcc|Tense|Past Perfect Continuous
অতীতের এক সময় পর্যন্ত কিছুক্ষণ ধরে কাজ চলছিল। কথায় কম লাগে, পরীক্ষায় বেশি আসে।
- গঠন|had been + Verb-ing + since/for।|He had been working for five hours. = সে পাঁচ ঘণ্টা ধরে কাজ করছিল।
- দুটি কাজের সাথে|আগে থেকে চলা কাজে had been + ing।|I had been waiting for an hour when he came. = সে আসার সময় আমি এক ঘণ্টা ধরে অপেক্ষা করছিলাম।
- না ও প্রশ্ন|had not been + ing, Had + Subject + been + ing?|Had you been living there long? = আপনি কি সেখানে অনেক দিন ধরে থাকছিলেন?
? I ___ waiting for two hours when he came.|had been|have been|was been|অতীতের আগে থেকে চলছিল।
? She had been ___ since morning.|cooking|cooked|cook|been-এর পরে Verb-ing।
? They had been playing ___ an hour before it rained.|for|since|from|an hour মোট সময়।
? Past Perfect Continuous-এর গঠন কোনটি?|had been + Verb-ing|have been + Verb-ing|was + Verb-ing|had been + ing + for/since।
# t-fut|Tense|Future Indefinite (Simple)
ভবিষ্যতে কাজ হবে। বাংলায়: করব, যাবে।
- গঠন|will + V1।|I will call you. = আমি আপনাকে ফোন করব।
- না বলতে|will not (won't) + V1।|She will not come. = সে আসবে না।
- প্রশ্ন|Will + Subject + V1?|Will you help me? = আপনি কি আমাকে সাহায্য করবেন?
- going to (আগে থেকে ঠিক করা)|am/is/are going to + V1।|I am going to buy a house. = আমি একটা বাড়ি কিনতে যাচ্ছি।
? He will ___ tomorrow.|come|comes|coming|will-এর পরে সবসময় V1।
? I ___ going to start a business.|am|will|do|গঠন am + going to।
? She ___ not agree.|will|does going|is|agree V1, তাই will not।
? ___ you be there?|Will|Are|Do|পরে be আছে, তাই Will।
? ভবিষ্যতের কথা কোনটি?|I will send it tonight.|I sent it.|I send it daily.|will + V1 ভবিষ্যৎ।
# t-fuc|Tense|Future Continuous
ভবিষ্যতের কোনো মুহূর্তে কাজ চলতে থাকবে। বাংলায়: করতে থাকব।
- গঠন|will be + Verb-ing।|I will be working at 9 pm. = রাত ৯টায় আমি কাজ করতে থাকব।
- ভদ্রভাবে পরিকল্পনা জানতে|সরাসরি জিজ্ঞাসার চেয়ে নরম শোনায়।|Will you be using the car today? = আজ কি আপনি গাড়িটা ব্যবহার করবেন?
- না বলতে|will not be + Verb-ing।|He will not be coming. = সে আসছে না।
? This time tomorrow I will be ___.|flying|fly|flew|will be-এর পরে Verb-ing।
? She ___ sleeping at midnight.|will be|will|is be|গঠন will be + ing।
? They will ___ waiting for you.|be|are|been|will-এর পরে be।
? "আমি তখন পড়তে থাকব" কোনটি?|I will be reading then.|I will read been.|I am reading then.|চলতে থাকবে, তাই will be reading।
# t-fup|Tense|Future Perfect
ভবিষ্যতের কোনো সময়ের আগেই কাজ শেষ হয়ে যাবে। বাংলায়: করে ফেলব।
- গঠন|will have + V3।|I will have finished by Friday. = শুক্রবারের মধ্যে আমি শেষ করে ফেলব।
- by|সময়সীমা বোঝাতে by বসে।|She will have left by 5. = সে ৫টার মধ্যে চলে যাবে।
- না বলতে|will not have + V3।|They will not have arrived by then. = ততক্ষণে তারা পৌঁছাবে না।
? I will have ___ the work by Sunday.|done|do|did|will have-এর পরে V3।
? He will have left ___ 6 pm.|by|since|for|সময়সীমার জন্য by।
? They ___ have reached by noon.|will|has|are|গঠন will have + V3।
? Subject he হলে কোনটি ঠিক?|He will have gone.|He will has gone.|He wills have gone.|will-এর পরে সবসময় have।
# t-fpc|Tense|Future Perfect Continuous
ভবিষ্যতের এক সময় পর্যন্ত কতদিন ধরে কাজ চলবে। খুব কম ব্যবহার হয়।
- গঠন|will have been + Verb-ing + for।|By June, I will have been working here for ten years. = জুনে আমার এখানে কাজের দশ বছর হবে।
- কখন লাগে|"অমুক সময়ে এত দিন হবে" বলতে।|By 8 pm, she will have been studying for four hours. = রাত ৮টায় তার চার ঘণ্টা পড়া হবে।
? By next year, I will have been ___ here for five years.|living|lived|live|been-এর পরে Verb-ing।
? He will ___ been working for ten hours.|have|has|had|will-এর পরে have।
? গঠন কোনটি?|will have been + Verb-ing|will be + Verb-ing|will have + V3|been + ing থাকলে Perfect Continuous।
# g-v3|Verb|Verb-এর তিন রূপ ও ing
V1 এখন, V2 অতীত, V3 have/had/passive-এর সাথে বসে। নিয়মিত Verb-এ ed বসে, বাকিগুলো মনে রাখতে হয়।
- নিয়মিত (Regular)|V2 আর V3-তে ed।|work, worked, worked = কাজ করা|call, called, called = ডাকা, ফোন করা
- তিনটাই এক|বদলায় না।|cut, cut, cut = কাটা|put, put, put = রাখা|cost, cost, cost = দাম হওয়া
- V2 আর V3 এক|সবচেয়ে বেশি এই দল।|buy, bought, bought = কেনা|bring, brought, brought = আনা|make, made, made = বানানো|send, sent, sent = পাঠানো|pay, paid, paid = টাকা দেওয়া|find, found, found = খুঁজে পাওয়া|tell, told, told = বলা|leave, left, left = ছেড়ে যাওয়া|lose, lost, lost = হারানো|sell, sold, sold = বিক্রি করা|think, thought, thought = ভাবা|understand, understood, understood = বোঝা
- তিনটাই আলাদা|এগুলো বেশি ভুল হয়।|go, went, gone = যাওয়া|do, did, done = করা|eat, ate, eaten = খাওয়া|see, saw, seen = দেখা|give, gave, given = দেওয়া|take, took, taken = নেওয়া|write, wrote, written = লেখা|speak, spoke, spoken = কথা বলা|break, broke, broken = ভাঙা|know, knew, known = জানা|drive, drove, driven = চালানো|begin, began, begun = শুরু করা|drink, drank, drunk = পান করা|choose, chose, chosen = বাছাই করা
- V1 আর V3 এক|মাত্র কয়েকটি।|come, came, come = আসা|become, became, become = হওয়া|run, ran, run = দৌড়ানো
- ing যোগ করা|শেষে e থাকলে সাধারণত উঠে যায়, ছোট শব্দে শেষ অক্ষর দুবার হয়।|make, making = বানাচ্ছে|run, running = দৌড়াচ্ছে
? go-এর V3 কোনটি?|gone|went|goed|go, went, gone।
? buy-এর V2 কোনটি?|bought|buyed|brought|bought কেনা, brought আনা।
? I have ___ the letter.|written|wrote|write|have-এর পরে V3।
? He ___ the glass yesterday.|broke|broken|break|yesterday থাকলে V2।
? make-এর ing রূপ কোনটি?|making|makeing|makking|শেষের e উঠে যায়।
? cut-এর V2 কোনটি?|cut|cutted|cuted|cut বদলায় না।
# g-art|শব্দের ব্যবহার|Article: a, an, the
বাংলায় Article নেই, তাই আমরা প্রায়ই এটা ভুলে যাই। গোনা যায় এমন একটা জিনিসের আগে a, an বা the লাগে।
- a|যেকোনো একটা, উচ্চারণ Consonant ধ্বনি দিয়ে শুরু।|I need a pen. = আমার একটা কলম দরকার।|He studies at a university. = সে একটা বিশ্ববিদ্যালয়ে পড়ে।
- an|উচ্চারণ Vowel ধ্বনি দিয়ে শুরু।|She ate an apple. = সে একটা আপেল খেল।|Wait an hour. = এক ঘণ্টা অপেক্ষা করুন।
- অক্ষর নয়, ধ্বনি দেখুন|hour-এ h উচ্চারণ হয় না, তাই an। university শুরু হয় "ইউ" ধ্বনিতে, তাই a।|He is an honest man. = সে একজন সৎ মানুষ।
- the|নির্দিষ্ট, যেটা দুজনেই জানি। পৃথিবীতে একটাই আছে এমন জিনিসেও।|Open the door. = দরজাটা খুলুন।|The sun is hot. = সূর্য গরম।
- the লাগে যেখানে|নদী, সাগর, সর্বোচ্চ তুলনা (best), first, second।|He is the best worker. = সে সবচেয়ে ভালো কর্মী।
- Article লাগে না|মানুষ, শহর ও বেশিরভাগ দেশের নাম, ভাষা, খাবারের বেলা, সাধারণ বহুবচন।|I live in Bangladesh. = আমি বাংলাদেশে থাকি।|She speaks English. = সে ইংরেজি বলে।
? He is ___ engineer.|an|a|the|engineer Vowel ধ্বনিতে শুরু।
? I waited for ___ hour.|an|a|the|hour-এর h উচ্চারণ হয় না।
? She goes to ___ university.|a|an|কিছু না|"ইউ" ধ্বনি Consonant-এর মতো।
? ___ moon is bright tonight.|The|A|An|চাঁদ একটাই।
? He lives in ___ Dhaka.|কিছু বসবে না|the|a|শহরের নামের আগে Article বসে না।
? This is ___ best phone in the shop.|the|a|an|সর্বোচ্চ তুলনায় the।
# g-pre|শব্দের ব্যবহার|Preposition: in, on, at ও অন্যান্য
সময়, জায়গা আর সম্পর্ক বোঝায়। in বড়, on মাঝারি, at নির্দিষ্ট, এভাবে মনে রাখুন।
- সময়: in|মাস, বছর, সকাল, বিকেল।|I came in 2020. = আমি ২০২০ সালে এসেছি।|Call me in the morning. = সকালে ফোন করুন।
- সময়: on|দিন ও তারিখ।|The meeting is on Monday. = মিটিং সোমবারে।
- সময়: at|ঘড়ির সময়, night।|Come at 5 o'clock. = ৫টায় আসুন।
- জায়গা: in, on, at|ভেতরে in, উপরে on, নির্দিষ্ট স্থানে at।|He is in the room. = সে রুমের ভেতরে।|I am at the bus stop. = আমি বাস স্টপে।
- to, from, by, with|দিকে, থেকে, মাধ্যমে, সাথে।|I go to work by bus. = আমি বাসে কাজে যাই।|Come with me. = আমার সাথে আসুন।
- between, among|দুজনের মাঝে between, অনেকের মাঝে among।|Sit between us. = আমাদের দুজনের মাঝে বসুন।
- জোড়া বেঁধে বসে|good at, afraid of, depend on, wait for, listen to, interested in, married to।|I am good at cooking. = আমি রান্নায় ভালো।|It depends on you. = এটা আপনার উপর নির্ভর করে।
? The office opens ___ 9 am.|at|on|in|ঘড়ির সময়ে at।
? I was born ___ 1998.|in|on|at|বছরের আগে in।
? We are closed ___ Friday.|on|in|at|দিনের আগে on।
? Please wait ___ me.|for|to|at|wait for একসাথে বসে।
? He is good ___ English.|at|in|on|good at একসাথে বসে।
? Share it ___ the ten workers.|among|between|by|দশজন, দুইয়ের বেশি, তাই among।
# g-con|শব্দের ব্যবহার|Conjunction (বাক্য জোড়া)
ছোট ছোট বাক্য জুড়তে পারলে কথা স্বাভাবিক শোনায়।
- and, but, or, so|এবং, কিন্তু, অথবা, তাই।|I was sick, so I stayed home. = আমি অসুস্থ ছিলাম, তাই বাড়িতে ছিলাম।
- because, although|কারণ, যদিও। although থাকলে but বসে না।|Although he is poor, he is happy. = যদিও সে গরিব, সে সুখী।
- if, unless|যদি, যদি না। unless-এর ভেতরে not বসে না।|Unless you hurry, you will be late. = তাড়াতাড়ি না করলে দেরি হবে।
- when, while, until|যখন, চলাকালে, যতক্ষণ না।|Wait until I come. = আমি না আসা পর্যন্ত অপেক্ষা করুন।
- who, which, that|যে, যেটা।|The man who called is my boss. = যিনি ফোন করেছিলেন তিনি আমার বস।
? I like tea ___ I do not like coffee.|but|so|because|দুটো বিপরীত কথা, তাই but।
? He was late ___ the bus was late.|because|so|although|দেরির কারণ বলছে।
? ___ it was raining, he went out.|Although|Because|So|বৃষ্টি সত্ত্বেও গেছে, তাই Although।
? You will fail ___ you study.|unless|if|because|না পড়লে ফেল করবে: unless।
? The phone ___ I bought is good.|that|who|what|জিনিসের জন্য that বা which।
# g-mod|শব্দের ব্যবহার|Modal: can, could, should, must, may
এগুলোর পরে সবসময় V1 বসে, s, ed বা to বসে না।
- can (পারি), could (পারতাম, ভদ্র অনুরোধ)|সামর্থ্য ও অনুরোধ।|I can drive. = আমি গাড়ি চালাতে পারি।|Could you help me? = একটু সাহায্য করবেন?
- may, might (হতে পারে, অনুমতি)|সম্ভাবনা ও ভদ্র অনুমতি।|May I come in? = ভেতরে আসতে পারি?|It might rain. = বৃষ্টি হতে পারে।
- should (উচিত)|পরামর্শ।|You should see a doctor. = আপনার ডাক্তার দেখানো উচিত।
- must, have to (অবশ্যই)|বাধ্যবাধকতা। he-এর সাথে has to।|You must wear a helmet. = আপনাকে হেলমেট পরতেই হবে।
- must not আর do not have to|প্রথমটা নিষেধ, পরেরটা দরকার নেই।|You must not smoke here. = এখানে ধূমপান নিষেধ।|You do not have to come. = আপনার আসার দরকার নেই।
- would like (ভদ্রভাবে চাওয়া)|I want-এর চেয়ে ভদ্র।|I would like some water. = আমি একটু পানি চাই।
? He can ___ English.|speak|speaks|to speak|Modal-এর পরে V1।
? You ___ rest. You look tired.|should|can to|would|পরামর্শে should।
? ___ I use your phone?|May|Must|Should to|অনুমতি চাইতে May।
? You ___ enter. It is dangerous.|must not|do not have to|may|নিষেধ বোঝাতে must not।
? She ___ to work tomorrow.|has|have|must|she-এর সাথে has to।
# g-qn|বাক্য বদল|Question ও Negative
প্রশ্ন আর "না" বলতে পারলেই বেশিরভাগ কথাবার্তা চালানো যায়।
- be বা Modal থাকলে|সেটাই সামনে আসে।|You are ready. Are you ready? = আপনি প্রস্তুত। আপনি কি প্রস্তুত?
- সাধারণ Verb থাকলে|Do, Does, Did আনতে হয়।|You like fish. Do you like fish? = আপনি মাছ পছন্দ করেন। করেন কি?
- WH প্রশ্ন|WH + সাহায্যকারী Verb + Subject + মূল Verb।|Where do you live? = আপনি কোথায় থাকেন?|What did he say? = সে কী বলল?
- WH শব্দ|what কী, who কে, where কোথায়, when কখন, why কেন, how কীভাবে, which কোনটা, whose কার।|Why are you late? = দেরি কেন?
- how দিয়ে|how much (গোনা যায় না, দাম), how many (গোনা যায়), how long, how far, how often।|How many people are there? = কয়জন মানুষ আছে?
- না বলতে|সাহায্যকারী Verb-এর পরে not।|I cannot go. = আমি যেতে পারব না।|He did not pay. = সে টাকা দেয়নি।
? Where ___ you live?|do|are|does|live সাধারণ Verb, you-এর সাথে do।
? What did she ___?|say|said|says|did-এর পরে V1।
? How ___ water do you need?|much|many|long|পানি গোনা যায় না।
? He ___ like fish.|does not|do not|is not|he-এর সাথে does not।
? ___ is that man? He is my uncle.|Who|What|Where|মানুষ সম্পর্কে Who।
# g-act|বাক্য বদল|Voice ১: Active ও Passive
কে করল সেটা বড় হলে Active, কী হলো সেটা বড় হলে Passive।
- বদলানোর নিয়ম|Object সামনে আসে, be Verb + V3 বসে, শেষে by + কর্তা।|He eats rice. → Rice is eaten by him. = সে ভাত খায়। ভাত তার দ্বারা খাওয়া হয়।
- Present|Simple: am/is/are + V3। Continuous: is being + V3। Perfect: has been + V3।|She is making tea. → Tea is being made by her. = সে চা বানাচ্ছে।|I have done it. → It has been done by me. = আমি এটা করেছি।
- Past|Simple: was/were + V3। Continuous: was being + V3। Perfect: had been + V3।|He broke the glass. → The glass was broken by him. = সে গ্লাসটা ভেঙেছে।
- Future ও Modal|will be + V3, can be + V3।|They will pay you. → You will be paid by them. = তারা আপনাকে টাকা দেবে।
- by না বললেও চলে|কে করেছে জানা না থাকলে বা দরকার না হলে।|My money was stolen. = আমার টাকা চুরি হয়েছে।
? "I write a letter." এর Passive কোনটি?|A letter is written by me.|A letter was written by me.|A letter is writing by me.|Present Simple, তাই is + V3।
? "He opened the door." এর Passive কোনটি?|The door was opened by him.|The door is opened by him.|The door opened by him.|Past Simple, তাই was + V3।
? The work ___ tomorrow.|will be done|will do|will been done|will be + V3।
? "They are building a house." এর Passive কোনটি?|A house is being built by them.|A house is built by them.|A house has been built by them.|Continuous, তাই is being + V3।
? The car ___ been repaired.|has|is|was|Perfect Passive: has been + V3।
# g-pas2|বাক্য বদল|Voice ২: প্রশ্ন, আদেশ ও বিশেষ নিয়ম
সাধারণ বাক্য বদলানো শিখেছেন, এবার প্রশ্ন আর আদেশ বদলানো শিখুন।
- আদেশ|Let + Object + be + V3।|Do the work. → Let the work be done. = কাজটা করো।
- প্রশ্ন: Do, Did|be Verb সামনে আসে।|Did he call you? → Were you called by him? = সে কি আপনাকে ফোন করেছিল?
- WH প্রশ্ন|WH শব্দ আগে থাকে। Who হয়ে যায় By whom।|Who wrote this? → By whom was this written? = এটা কে লিখেছে?
- দুটি Object|মানুষ বা জিনিস, যেকোনোটি সামনে আনা যায়।|He gave me a book. → I was given a book by him. = সে আমাকে একটা বই দিল।
- by-এর বদলে|known to, interested in, surprised at, covered with, satisfied with।|He is known to me. = সে আমার চেনা।
? "Open the window." এর Passive কোনটি?|Let the window be opened.|The window is opened.|Let the window opened.|আদেশ: Let + Object + be + V3।
? "Who broke it?" এর Passive কোনটি?|By whom was it broken?|Who was it broken?|By who it was broken?|Who বদলে By whom, পরে was।
? He is known ___ everyone.|to|by|with|known to একসাথে বসে।
? "Does she like it?" এর Passive কোনটি?|Is it liked by her?|Does it liked by her?|Was it liked by her?|Present Simple, তাই Is + V3।
? The road is covered ___ snow.|with|to|at|covered with একসাথে বসে।
# g-nar|বাক্য বদল|Narration ১: Direct ও Indirect
কারও কথা হুবহু বললে Direct, নিজের ভাষায় বললে Indirect।
- গঠন|উদ্ধৃতি চিহ্ন উঠে that বসে, Person আর Tense বদলায়।|He said, "I am tired." → He said that he was tired. = সে বলল সে ক্লান্ত।
- Tense এক ধাপ পেছায়|am/is-was, do-did, will-would, can-could, have-had, V2-had V3।|She said, "I will come." → She said that she would come. = সে বলল সে আসবে।
- say to হয় tell|said to me হয়ে যায় told me।|He said to me, "I can help." → He told me that he could help. = সে আমাকে বলল সে সাহায্য করতে পারে।
- সময় ও জায়গা|now-then, today-that day, tomorrow-the next day, yesterday-the previous day, here-there, this-that।|He said, "I am here now." → He said that he was there then. = সে বলল সে তখন সেখানে ছিল।
- Tense বদলায় না|চিরসত্য হলে, বা says (বর্তমান) থাকলে।|He says, "I am ill." → He says that he is ill. = সে বলে সে অসুস্থ।
? He said, "I am busy." Indirect কোনটি?|He said that he was busy.|He said that I am busy.|He said that he is being busy.|I হয় he, am হয় was।
? Indirect-এ will হয়ে যায় কোনটি?|would|shall|will be|এক ধাপ পেছায়।
? She said to me, "I know him." Indirect কোনটি?|She told me that she knew him.|She said me that she knows him.|She told me that I knew him.|said to হয় told, know হয় knew।
? Indirect-এ tomorrow হয়ে যায় কোনটি?|the next day|that day|yesterday|আগামীকাল হয় পরের দিন।
? The teacher said, "The earth is round." Indirect কোনটি?|The teacher said that the earth is round.|The teacher said that the earth was being round.|The teacher told the earth round.|চিরসত্যে Tense বদলায় না।
# g-nar2|বাক্য বদল|Narration ২: প্রশ্ন, আদেশ ও আবেগ
বাক্যের ধরন অনুযায়ী said বদলে asked, ordered, requested হয়।
- হ্যাঁ বা না প্রশ্ন|asked + if/whether, পরে সাধারণ বাক্যের ক্রম।|He said to me, "Are you ready?" → He asked me if I was ready. = সে জিজ্ঞেস করল আমি প্রস্তুত কি না।
- WH প্রশ্ন|asked + WH শব্দ, if বসে না।|She said, "Where do you live?" → She asked where I lived. = সে জিজ্ঞেস করল আমি কোথায় থাকি।
- আদেশ ও অনুরোধ|ordered/requested/told + to + V1।|He said to me, "Please sit." → He requested me to sit. = সে আমাকে বসতে অনুরোধ করল।
- নিষেধ|not to + V1।|He said to me, "Do not go." → He told me not to go. = সে আমাকে যেতে মানা করল।
- আবেগ|exclaimed with joy বা sorrow that।|He said, "Hurrah! We have won." → He exclaimed with joy that they had won. = সে আনন্দে বলে উঠল তারা জিতেছে।
? He said to me, "Do you smoke?" Indirect কোনটি?|He asked me if I smoked.|He asked me that I smoke.|He asked me do I smoke.|হ্যাঁ/না প্রশ্নে if বসে।
? She asked me where ___.|I lived|did I live|do I live|Indirect-এ সাধারণ ক্রম।
? The boss told us ___ late.|not to be|do not be|to not being|নিষেধে not to + V1।
? He requested me ___ him.|to help|help|helping to|requested + to + V1।
? Indirect প্রশ্নের শেষে কী বসে?|ফুল স্টপ (.)|প্রশ্ন চিহ্ন (?)|বিস্ময় চিহ্ন (!)|এটি আর সরাসরি প্রশ্ন থাকে না।
# g-deg|বাক্য বদল|Degree (তুলনা)
সমান, বেশি, সবচেয়ে বেশি, এই তিন ধাপে তুলনা।
- Positive (সমান)|as + Adjective + as।|He is as tall as me. = সে আমার সমান লম্বা।
- Comparative (দুইয়ের মধ্যে বেশি)|ছোট শব্দে er, বড় শব্দে more, পরে than।|This is cheaper than that. = এটা ওটার চেয়ে সস্তা।|English is more useful than I thought. = ইংরেজি যা ভেবেছিলাম তার চেয়ে বেশি কাজের।
- Superlative (সবচেয়ে বেশি)|the + est বা the most।|He is the tallest boy here. = সে এখানে সবচেয়ে লম্বা ছেলে।
- নিয়মের বাইরে|good, better, best; bad, worse, worst; many/much, more, most; little, less, least।|My English is better now. = আমার ইংরেজি এখন আগের চেয়ে ভালো।
- রূপ বদল|অর্থ ঠিক রেখে তিন রূপে বলা যায়।|He is the best worker. No other worker is as good as him. = সে সবচেয়ে ভালো কর্মী। তার মতো ভালো কেউ নেই।
? This phone is ___ than mine.|better|gooder|best|good-এর Comparative হলো better।
? She is the ___ girl in the class.|tallest|taller|most tall|the আছে, একজনই সবার উপরে।
? Dhaka is ___ than Sylhet.|bigger|more bigger|biggest|more আর er একসাথে বসে না।
? He is as strong ___ his brother.|as|than|so|as...as জোড়া।
? This is the ___ expensive shop.|most|more|much|expensive বড় শব্দ, সর্বোচ্চে most।
# g-if|বাক্য বদল|Conditional (যদি)
"যদি এমন হয়, তাহলে এমন হবে।" চারটি ধরন।
- Zero (সবসময় সত্য)|If + Present, Present।|If you heat ice, it melts. = বরফ গরম করলে গলে।
- First (সম্ভব)|If + Present, will + V1।|If it rains, I will stay home. = বৃষ্টি হলে আমি বাড়িতে থাকব।
- Second (কল্পনা)|If + Past, would + V1। be হলে were।|If I were rich, I would help them. = আমি ধনী হলে তাদের সাহায্য করতাম।
- Third (অতীতে হয়নি)|If + had + V3, would have + V3।|If I had studied, I would have passed. = পড়াশোনা করলে পাস করতাম।
- সাবধান|if-এর অংশে will বসে না।|If he comes, tell me. = সে এলে আমাকে বলবেন।
? If you work hard, you ___ succeed.|will|would|had|First Conditional: will + V1।
? If I ___ you, I would go.|were|am|will be|কল্পনা, তাই were।
? If he had come, I ___ him.|would have seen|will see|would see|Third Conditional।
? If it ___ tomorrow, we will not go.|rains|will rain|rained|if-এর অংশে will বসে না।
? If I had money, I ___ a car.|would buy|will buy|would have bought|Second Conditional: would + V1।
# g-rfv|বাক্য বদল|Right Form of Verbs
পরীক্ষায় নম্বর আর কথায় শুদ্ধতা, দুটোই এই নিয়মগুলোতে।
- to-এর পরে|সাধারণত V1।|I want to learn. = আমি শিখতে চাই।
- to-এর পরে ing (ব্যতিক্রম)|look forward to, be used to, with a view to।|I look forward to meeting you. = আপনার সাথে দেখা করার অপেক্ষায় আছি।
- Preposition-এর পরে|Verb-ing।|Thank you for helping me. = সাহায্য করার জন্য ধন্যবাদ।
- enjoy, finish, stop, avoid, mind|পরে Verb-ing।|I enjoy cooking. = আমি রান্না করতে ভালোবাসি।
- had better, would rather, let, make|পরে V1, to বসে না।|Let me go. = আমাকে যেতে দিন।|You had better leave. = আপনার চলে যাওয়াই ভালো।
- It is time, I wish|পরে Past রূপ।|It is time we left. = আমাদের যাওয়ার সময় হয়েছে।|I wish I knew. = আমি যদি জানতাম।
- Verb-কে Subject বানালে|Verb-ing।|Smoking is harmful. = ধূমপান ক্ষতিকর।
? I look forward to ___ from you.|hearing|hear|heard|look forward to-এর পরে ing।
? He made me ___.|laugh|to laugh|laughing|make-এর পরে V1।
? She is good at ___.|singing|sing|sang|Preposition at-এর পরে ing।
? I enjoy ___ with people.|talking|to talk|talk|enjoy-এর পরে ing।
? I want ___ a job.|to get|getting|get|want-এর পরে to + V1।
? You had better ___ now.|go|to go|going|had better-এর পরে V1।
# g-tra|বাক্য বদল|Transformation (অর্থ ঠিক রেখে বদল)
একই কথা নানা ভাবে বলতে পারলে কোথাও আটকাবেন না।
- Affirmative থেকে Negative|only হয় none but বা nothing but, must হয় cannot but, বিপরীত শব্দ + not।|He is honest. He is not dishonest. = সে সৎ। সে অসৎ নয়।|I must go. I cannot but go. = আমাকে যেতেই হবে।
- Assertive থেকে Interrogative|হ্যাঁ কথায় প্রশ্নে n't, না কথায় সাধারণ প্রশ্ন।|Everyone loves peace. Who does not love peace? = সবাই শান্তি ভালোবাসে।
- Exclamatory থেকে Assertive|very বা great বসে।|What a nice bird! It is a very nice bird. = কী সুন্দর পাখি!
- too...to|so...that...cannot দিয়ে বদলায়।|He is too weak to walk. He is so weak that he cannot walk. = সে এত দুর্বল যে হাঁটতে পারে না।
- Simple, Complex, Compound|যথাক্রমে Phrase, Clause আর and/but।|In spite of being poor, he is honest. = গরিব হলেও সে সৎ।|Though he is poor, he is honest. = যদিও সে গরিব, সে সৎ।|He is poor but honest. = সে গরিব কিন্তু সৎ।
? "He is too tired to work." এর সমান অর্থ কোনটি?|He is so tired that he cannot work.|He is so tired that he can work.|He is tired but works.|too...to মানে না পারা।
? "Only Allah can help us." এর Negative কোনটি?|None but Allah can help us.|Allah cannot help us.|Nothing but Allah help us.|only (ব্যক্তি) হয় None but।
? "How beautiful it is!" এর Assertive কোনটি?|It is very beautiful.|Is it beautiful?|It is not beautiful.|How-এর জায়গায় very।
? "Though he is old, he is strong." এর Compound কোনটি?|He is old but strong.|He is too old to be strong.|In spite of being old, he is strong.|Compound-এ but দিয়ে জোড়ে।
? "He is not a bad man." এর Affirmative কোনটি?|He is a good man.|He is a bad man.|Is he a good man?|not bad মানে good।
# g-tag|বাক্য বদল|Tag Question (তাই না?)
কথার শেষে "তাই না?" বলা। কথাবার্তায় খুব চলে।
- হ্যাঁ বাক্যে না Tag|সাহায্যকারী Verb + n't + Pronoun।|You are from Dhaka, aren't you? = আপনি ঢাকা থেকে, তাই না?
- না বাক্যে হ্যাঁ Tag|not ছাড়া।|He is not coming, is he? = সে আসছে না, তাই না?
- সাধারণ Verb|do, does, did দিয়ে।|She works here, doesn't she? = সে এখানে কাজ করে, তাই না?
- বিশেষ Tag|I am-এ aren't I, Let us-এ shall we, আদেশে will you।|Let's go, shall we? = চলুন যাই, কেমন?
- Everyone, Nobody|Pronoun হয় they। Nobody না-বাচক, তাই Tag হ্যাঁ।|Nobody came, did they? = কেউ আসেনি, তাই না?
? It is cold, ___?|isn't it|is it|doesn't it|হ্যাঁ বাক্যে না Tag।
? You don't smoke, ___?|do you|don't you|are you|না বাক্যে হ্যাঁ Tag।
? He called you, ___?|didn't he|doesn't he|did he|called অতীত, তাই didn't।
? Let's start, ___?|shall we|will you|don't we|Let's-এর Tag shall we।
? I am right, ___?|aren't I|am not I|isn't I|I am-এর বিশেষ Tag।
# g-pun|শুদ্ধ লেখা|Punctuation ও Capital Letter
লেখা শুদ্ধ দেখাতে এই কয়েকটা নিয়মই যথেষ্ট।
- বড় হাতের অক্ষর|বাক্যের শুরু, নাম, দেশ, ভাষা, দিন, মাস আর I সবসময়।|I met Karim on Monday. = সোমবার করিমের সাথে দেখা হলো।
- Full stop ও প্রশ্ন চিহ্ন|বাক্য শেষে . আর প্রশ্নের শেষে ?|Where are you? = আপনি কোথায়?
- Comma|তালিকা, Yes/No-র পরে, আর if/when অংশ আগে এলে।|I need rice, oil, and salt. = আমার চাল, তেল আর লবণ লাগবে।
- Apostrophe|মালিকানা ('s) ও সংক্ষেপ (don't)।|This is Rahim's bag. = এটা রহিমের ব্যাগ।
- its ও it's|its মানে এটার, it's মানে it is।|It's late. = দেরি হয়ে গেছে।
? কোনটি শুদ্ধ?|I live in Dhaka.|i live in dhaka.|I live in dhaka.|I এবং শহরের নাম বড় হাতের।
? ___ raining outside.|It's|Its|Its'|It is-এর সংক্ষেপ It's।
? This is my ___ car. (একজন ভাই)|brother's|brothers|brothers's|একজনের মালিকানায় 's।
? কোনটি শুদ্ধ?|She speaks English.|She speaks english.|she speaks English.|ভাষার নাম ও বাক্যের শুরু বড় হাতের।
# g-err|শুদ্ধ লেখা|বাংলাদেশিদের সাধারণ ভুল
বাংলা থেকে সরাসরি অনুবাদ করতে গিয়ে এই ভুলগুলো হয়। এগুলো ঠিক করলেই অনেক এগিয়ে যাবেন।
- be Verb বাদ পড়া|"আমি খুশি" মানে I happy নয়।|I am happy. = আমি খুশি।
- agree-এর আগে am|agree নিজেই Verb।|I agree with you. = আমি আপনার সাথে একমত।
- discuss about নয়|discuss-এর পরে about বসে না।|Let's discuss the price. = চলুন দাম নিয়ে আলোচনা করি।
- married with নয়|married to হয়।|She is married to a doctor. = তার স্বামী ডাক্তার।
- did-এর পরে V2 নয়|did থাকলে V1।|I did not go. = আমি যাইনি।
- He-এর সাথে s ভুলে যাওয়া|he, she, it হলে s।|He likes tea. = সে চা পছন্দ করে।
- since আর for গুলিয়ে ফেলা|শুরুর সময়ে since, মোট সময়ে for।|I have been here for two years. = আমি দুই বছর ধরে এখানে।
- more better নয়|better নিজেই "আরও ভালো"।|This is better. = এটা আরও ভালো।
? কোনটি শুদ্ধ?|I agree with you.|I am agree with you.|I agreeing you.|agree-এর আগে am বসে না।
? কোনটি শুদ্ধ?|We discussed the plan.|We discussed about the plan.|We discuss on the plan.|discuss-এর পরে about বসে না।
? কোনটি শুদ্ধ?|I did not see him.|I did not saw him.|I not see him.|did-এর পরে V1।
? কোনটি শুদ্ধ?|She is married to him.|She is married with him.|She married with him.|married to হয়।
? কোনটি শুদ্ধ?|He has two children.|He have two childs.|He has two childrens.|He-এর সাথে has, child-এর বহুবচন children।
? কোনটি শুদ্ধ?|This one is better.|This one is more better.|This one is more good.|more আর better একসাথে নয়।
`.trim().split(/\n(?=# )/).map(b => {
  const L = b.split('\n'), [id, part, name] = L[0].slice(2).split('|');
  return {id, part, name, intro: L[1],
    r: L.slice(2).filter(x => x[0] === '-').map(x => { const [t, d, ...ex] = x.slice(2).split('|'); return {t, d: d || '', ex: ex.map(e => { const k = e.lastIndexOf(' = '); return [e.slice(0, k), e.slice(k + 3)]; })}; }),
    q: L.filter(x => x[0] === '?').map(x => x.slice(2).split('|'))};
});
