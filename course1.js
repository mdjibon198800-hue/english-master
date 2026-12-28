// ৩ মাসের কোর্স। @ দিনের নাম | কোন পাঠের কোন ধাপ   w শব্দ=অর্থ   r নিয়ম (সূত্র|ব্যাখ্যা)   s বাংলা|ইংরেজি   q প্রশ্ন|বাংলা|নমুনা উত্তর
// দিন ১০, ২০, ৩০ ... পরীক্ষার দিন, তাই প্রতি ১০ দিনে ৯টি পাঠ
const COURSE = [String.raw`
@ আমি কে|greet 0
w I=আমি;you=আপনি, তুমি;name=নাম;my=আমার;your=আপনার;student=ছাত্র, শিক্ষার্থী;teacher=শিক্ষক;happy=খুশি
r I am ... = আমি ...|ইংরেজিতে "আমি ছাত্র" বলতে মাঝে am লাগে। বাংলায় এটা বলি না, তাই সবাই ভুলে যায়। I am a student.
s আমি একজন ছাত্র।|I am a student.
s আমি খুশি।|I am happy.
s আমার নাম করিম।|My name is Karim.
s আপনি একজন শিক্ষক।|You are a teacher.
s আমি বাংলাদেশ থেকে এসেছি।|I am from Bangladesh.
q What is your name?|আপনার নাম কী?|My name is Rahim.
q How are you?|আপনি কেমন আছেন?|I am fine, thank you.
q Where are you from?|আপনি কোথা থেকে এসেছেন?|I am from Bangladesh.
q Are you a student?|আপনি কি ছাত্র?|Yes, I am a student.
@ সে, তারা, আমরা|greet 1
w he=সে (ছেলে);she=সে (মেয়ে);we=আমরা;they=তারা;friend=বন্ধু;brother=ভাই;sister=বোন;good=ভালো
r he / she + is, we / they + are|একজন হলে is, একের বেশি হলে are। He is my brother. They are my friends.
s সে আমার ভাই।|He is my brother.
s সে আমার বোন।|She is my sister.
s আমরা বন্ধু।|We are friends.
s তারা ভালো মানুষ।|They are good people.
s আমার বন্ধু অসুস্থ।|My friend is sick.
q Who is your best friend?|আপনার সবচেয়ে ভালো বন্ধু কে?|My best friend is Karim.
q Is he a student?|সে কি ছাত্র?|No, he is a driver.
q Is your friend nice?|আপনার বন্ধু কি ভালো?|Yes, he is very nice.
q Are you brothers?|আপনারা কি ভাই?|No, we are friends.
@ এটা কী, ওটা কী|greet 2
w this=এটা;that=ওটা;book=বই;phone=ফোন;bag=ব্যাগ;water=পানি;pen=কলম;key=চাবি
r This is a ... / That is a ...|কাছের জিনিস this, দূরের জিনিস that। একটা জিনিস হলে আগে a বসে। a, e, i, o, u আওয়াজে শুরু হলে an: an egg.
s এটা একটা বই।|This is a book.
s ওটা আমার ফোন।|That is my phone.
s এটা কি আপনার ব্যাগ?|Is this your bag?
s ওটা একটা আপেল।|That is an apple.
s এটা আমার চাবি নয়।|This is not my key.
q What is this?|এটা কী?|This is a phone.
q Is this your phone?|এটা কি আপনার ফোন?|Yes, this is my phone.
q What is in your bag?|আপনার ব্যাগে কী আছে?|There is a book in my bag.
q What color is your phone?|আপনার ফোনের রং কী?|My phone is black.
@ না বলা|greet 3
w not=না, নয়;tired=ক্লান্ত;hungry=ক্ষুধার্ত;busy=ব্যস্ত;ready=তৈরি;sick=অসুস্থ;late=দেরি;sad=দুঃখিত
r am / is / are + not|না বোঝাতে শুধু not বসান। I am not tired. She is not late.
s আমি ক্লান্ত নই।|I am not tired.
s সে ব্যস্ত নয়।|He is not busy.
s আমরা তৈরি নই।|We are not ready.
s আপনার দেরি হয়নি।|You are not late.
s আমি ক্ষুধার্ত, কিন্তু অসুস্থ নই।|I am hungry but I am not sick.
q Are you tired?|আপনি কি ক্লান্ত?|No, I am not tired.
q Are you hungry now?|এখন কি খিদে পেয়েছে?|Yes, I am hungry.
q Are you busy today?|আজ কি আপনি ব্যস্ত?|No, I am not busy today.
q Is your teacher angry?|আপনার শিক্ষক কি রেগে আছেন?|No, he is not angry.
@ আমার আছে|greet 4
w have=আছে;has=আছে (তার);car=গাড়ি;house=বাড়ি;job=চাকরি;money=টাকা;time=সময়;child=শিশু
r I / you / we / they + have, he / she + has|কিছু থাকা বোঝাতে have। একজন অন্য মানুষ হলে has। I have a phone. She has a car.
s আমার একটা ফোন আছে।|I have a phone.
s তার একটা গাড়ি আছে।|He has a car.
s আমাদের সময় আছে।|We have time.
s তার দুই সন্তান আছে।|She has two children.
s আমার টাকা নেই।|I do not have money.
q Do you have a phone?|আপনার কি ফোন আছে?|Yes, I have a phone.
q How many brothers do you have?|আপনার কয়জন ভাই আছে?|I have two brothers.
q Do you have a car?|আপনার কি গাড়ি আছে?|No, I do not have a car.
q Do you have a job?|আপনার কি চাকরি আছে?|Yes, I have a job.
@ সংখ্যা ও বয়স|greet 5
w one=এক;two=দুই;ten=দশ;twenty=বিশ;hundred=একশ;year=বছর;old=বয়স্ক, পুরোনো;number=সংখ্যা, নম্বর
r I am ... years old|বয়স বলতে have নয়, am লাগে। I am twenty years old.
s আমার বয়স বিশ বছর।|I am twenty years old.
s তার বয়স কত?|How old is he?
s আমার দশটা বই আছে।|I have ten books.
s এটা একশ টাকা।|This is one hundred taka.
s আমার ফোন নম্বরটা নিন।|Take my phone number.
q How old are you?|আপনার বয়স কত?|I am twenty five years old.
q How old is your father?|আপনার বাবার বয়স কত?|My father is sixty years old.
q How many people are in your family?|আপনার পরিবারে কয়জন?|There are five people in my family.
q What is your phone number?|আপনার ফোন নম্বর কত?|My phone number is zero one seven.
@ আমার পরিবার|greet 6
w father=বাবা;mother=মা;wife=স্ত্রী;husband=স্বামী;son=ছেলে;daughter=মেয়ে;family=পরিবার;love=ভালোবাসা
r my, your, his, her, our, their|কার জিনিস তা আগে বসে। his = তার (ছেলে), her = তার (মেয়ে)। This is her father.
s এটা আমার পরিবার।|This is my family.
s তার বাবা একজন কৃষক।|His father is a farmer.
s তার মেয়ে ছোট।|Her daughter is small.
s আমাদের বাড়ি ঢাকায়।|Our house is in Dhaka.
s আমি আমার মাকে ভালোবাসি।|I love my mother.
q Tell me about your family.|আপনার পরিবার সম্পর্কে বলুন।|I have a small family. I love my family.
q What does your father do?|আপনার বাবা কী করেন?|My father is a farmer.
q Are you married?|আপনি কি বিবাহিত?|Yes, I am married.
q Where does your family live?|আপনার পরিবার কোথায় থাকে?|My family lives in Bangladesh.
@ রোজকার কাজ|daily 0
w go=যাওয়া;eat=খাওয়া;drink=পান করা;work=কাজ করা;sleep=ঘুমানো;live=বাস করা;read=পড়া;speak=কথা বলা
r I / you / we / they + কাজ|রোজ যা করি তা সোজা বলি, am লাগবে না। I eat rice. ভুল: I am eat rice.
s আমি ভাত খাই।|I eat rice.
s আমি ঢাকায় থাকি।|I live in Dhaka.
s আমরা প্রতিদিন কাজ করি।|We work every day.
s তারা বাংলা বলে।|They speak Bangla.
s আমি রাতে বই পড়ি।|I read books at night.
q Where do you live?|আপনি কোথায় থাকেন?|I live in Dhaka.
q What do you eat in the morning?|সকালে কী খান?|I eat bread and eggs.
q What languages do you speak?|আপনি কোন কোন ভাষা বলেন?|I speak Bangla and a little English.
q Do you work every day?|আপনি কি রোজ কাজ করেন?|Yes, I work every day.
@ সে যখন কাজ করে|daily 1
w goes=যায়;likes=পছন্দ করে;wants=চায়;every=প্রতি;day=দিন;morning=সকাল;night=রাত;always=সবসময়
r he / she + কাজ + s|একজন অন্য মানুষ হলে কাজের শেষে s বা es। He works. She goes. He like নয়, He likes.
s সে প্রতিদিন কাজ করে।|He works every day.
s সে স্কুলে যায়।|She goes to school.
s আমার ভাই চা পছন্দ করে।|My brother likes tea.
s সে সবসময় দেরি করে।|He is always late.
s আমার মা ভোরে ওঠেন।|My mother gets up early.
q What does your brother do?|আপনার ভাই কী করে?|My brother works in a shop.
q What does your mother like?|আপনার মা কী পছন্দ করেন?|My mother likes tea.
q When does your father get up?|আপনার বাবা কখন ওঠেন?|He gets up at six.
q Who cooks at your home?|আপনার বাড়িতে কে রান্না করে?|My mother cooks every day.
@ আমি করি না|stuck 0
w meat=মাংস;fish=মাছ;tea=চা;coffee=কফি;smoke=ধূমপান করা;know=জানা;understand=বোঝা;like=পছন্দ করা
r do not / does not + কাজ|I, you, we, they হলে do not। he, she হলে does not, তখন কাজের s চলে যায়। He does not eat fish.
s আমি কফি খাই না।|I do not drink coffee.
s সে মাছ খায় না।|He does not eat fish.
s আমরা জানি না।|We do not know.
s সে ধূমপান করে না।|She does not smoke.
s আমি বুঝি না।|I do not understand.
q Do you drink coffee?|আপনি কি কফি খান?|No, I do not drink coffee.
q What food do you not like?|কোন খাবার পছন্দ করেন না?|I do not like fish.
q Do you smoke?|আপনি কি ধূমপান করেন?|No, I do not smoke.
q Does your friend speak English?|আপনার বন্ধু কি ইংরেজি বলে?|He does not speak English well.
@ প্রশ্ন করা: Do, Does|stuck 1
w need=দরকার হওয়া;help=সাহায্য;rice=ভাত;market=বাজার;office=অফিস;often=প্রায়ই;play=খেলা;watch=দেখা
r Do / Does + কে + কাজ?|প্রশ্ন করতে শুরুতে Do বা Does বসান। Do you need help? Does he play cricket?
s আপনার কি সাহায্য লাগবে?|Do you need help?
s সে কি ক্রিকেট খেলে?|Does he play cricket?
s আপনি কি টিভি দেখেন?|Do you watch TV?
s তারা কি এখানে থাকে?|Do they live here?
s সে কি অফিসে যায়?|Does she go to the office?
q Do you play cricket?|আপনি কি ক্রিকেট খেলেন?|Yes, I play cricket on Friday.
q Do you watch TV?|আপনি কি টিভি দেখেন?|Yes, I watch TV at night.
q Do you often go to the market?|আপনি কি প্রায়ই বাজারে যান?|Yes, I go to the market every week.
q Do you like your job?|আপনার কি কাজটা ভালো লাগে?|Yes, I like my job.
@ কী, কোথায়, কখন, কেন|stuck 2
w what=কী;where=কোথায়;when=কখন;why=কেন;who=কে;how=কীভাবে, কেমন;because=কারণ;answer=উত্তর
r প্রশ্নশব্দ + do / does / is / are + কে|প্রশ্নশব্দ সবার আগে। Where do you live? What is your name? Why উত্তরে because.
s আপনি কোথায় কাজ করেন?|Where do you work?
s আপনি কখন ঘুমান?|When do you sleep?
s সে কেন দুঃখিত?|Why is he sad?
s আপনি কী চান?|What do you want?
s আমি খুশি, কারণ আজ ছুটি।|I am happy because today is a holiday.
q Where do you work?|আপনি কোথায় কাজ করেন?|I work in an office.
q When do you go to bed?|কখন ঘুমাতে যান?|I go to bed at eleven.
q Why do you learn English?|কেন ইংরেজি শিখছেন?|I learn English because I need a good job.
q Who do you live with?|কার সাথে থাকেন?|I live with my family.
@ সময় বলা|stuck 3
w clock=ঘড়ি;hour=ঘণ্টা;minute=মিনিট;today=আজ;tomorrow=আগামীকাল;early=তাড়াতাড়ি;half=অর্ধেক;now=এখন
r at + সময়, on + দিন, in + সকাল / মাস|at seven, on Friday, in the morning। শুধু রাতে at night.
s এখন কয়টা বাজে?|What time is it now?
s এখন সাড়ে আটটা।|It is half past eight.
s আমি সাতটায় উঠি।|I get up at seven.
s শুক্রবার আমার ছুটি।|I have a holiday on Friday.
s আমি সকালে হাঁটি।|I walk in the morning.
q What time do you get up?|কয়টায় ওঠেন?|I get up at seven.
q What time is it now?|এখন কয়টা বাজে?|It is ten now.
q What do you do on Friday?|শুক্রবার কী করেন?|I stay at home on Friday.
q When do you eat dinner?|রাতের খাবার কখন খান?|I eat dinner at nine.
@ একটা আর অনেকগুলো|stuck 4
w man=পুরুষ;men=পুরুষেরা;woman=মহিলা;women=মহিলারা;people=মানুষজন;children=শিশুরা;many=অনেক (গোনা যায়);much=অনেক (গোনা যায় না)
r একের বেশি হলে s: book, books|কিছু শব্দ পুরো বদলায়: man-men, child-children, person-people। water, money, rice-এ s হয় না। many books, much water.
s আমার তিনটা বই আছে।|I have three books.
s এখানে অনেক মানুষ।|There are many people here.
s শিশুরা খেলছে।|The children are playing.
s আমার বেশি টাকা নেই।|I do not have much money.
s দুজন পুরুষ বাইরে আছে।|Two men are outside.
q How many friends do you have?|আপনার কয়জন বন্ধু?|I have many friends.
q How many books do you have?|আপনার কয়টা বই আছে?|I have ten books.
q How much water do you drink?|কতটা পানি খান?|I drink eight glasses of water.
q Are there many people in your village?|আপনার গ্রামে কি অনেক মানুষ?|Yes, there are many people in my village.
@ আছে, নেই|stuck 5
w room=ঘর;table=টেবিল;chair=চেয়ার;window=জানালা;door=দরজা;kitchen=রান্নাঘর;near=কাছে;behind=পেছনে
r There is ... / There are ...|কোথাও কিছু আছে বোঝাতে। একটা হলে is, অনেক হলে are। There is a table in the room.
s ঘরে একটা টেবিল আছে।|There is a table in the room.
s এখানে দুটো চেয়ার আছে।|There are two chairs here.
s কাছে কোনো দোকান নেই।|There is no shop nearby.
s এখানে কি টয়লেট আছে?|Is there a toilet here?
s চাবিটা দরজার পেছনে।|The key is behind the door.
q What is in your room?|আপনার ঘরে কী আছে?|There is a bed and a table in my room.
q How many rooms are there in your house?|আপনার বাড়িতে কয়টা ঘর?|There are four rooms in my house.
q Is there a market near your house?|বাড়ির কাছে কি বাজার আছে?|Yes, there is a market near my house.
q Is there a school in your village?|গ্রামে কি স্কুল আছে?|Yes, there is one school.
@ জায়গা বোঝানো|stuck 6
w in=ভেতরে;on=উপরে;under=নিচে;between=মাঝখানে;next=পাশে;front=সামনে;box=বাক্স;bed=বিছানা
r in, on, under, next to, in front of|in = ভেতরে, on = গায়ে লেগে উপরে, under = নিচে, next to = পাশে। The book is on the table.
s বইটা টেবিলের উপরে।|The book is on the table.
s টাকাটা ব্যাগের ভেতরে।|The money is in the bag.
s জুতা বিছানার নিচে।|The shoes are under the bed.
s ব্যাংকটা বাজারের পাশে।|The bank is next to the market.
s সে আমার সামনে দাঁড়িয়ে।|He is standing in front of me.
q Where is your phone now?|আপনার ফোন এখন কোথায়?|My phone is in my hand.
q What is on your table?|টেবিলের উপরে কী আছে?|There is a book on my table.
q Where is your house?|আপনার বাড়ি কোথায়?|My house is next to the mosque.
q Where do you keep your money?|টাকা কোথায় রাখেন?|I keep my money in the bank.
@ কেমন: বড়, ছোট|daily 2
w big=বড়;small=ছোট;hot=গরম;cold=ঠান্ডা;new=নতুন;beautiful=সুন্দর;easy=সহজ;difficult=কঠিন
r গুণ + জিনিস, অথবা is + গুণ|a big house অথবা The house is big। বাংলার মতোই গুণটা আগে।
s এটা একটা বড় বাড়ি।|This is a big house.
s পানিটা ঠান্ডা।|The water is cold.
s ইংরেজি কঠিন নয়।|English is not difficult.
s তার একটা নতুন গাড়ি আছে।|He has a new car.
s আমার গ্রাম খুব সুন্দর।|My village is very beautiful.
q Is your house big?|আপনার বাড়ি কি বড়?|No, my house is small.
q Is English easy for you?|ইংরেজি কি আপনার কাছে সহজ?|It is a little difficult, but I like it.
q What is your village like?|আপনার গ্রাম কেমন?|My village is very beautiful.
q How is the weather today?|আজ আবহাওয়া কেমন?|It is hot today.
@ আমি পারি|daily 3
w can=পারা;swim=সাঁতার কাটা;drive=গাড়ি চালানো;cook=রান্না করা;write=লেখা;run=দৌড়ানো;sing=গান গাওয়া;fast=দ্রুত
r can + কাজ, cannot + কাজ|can-এর পর কাজের আসল রূপ, s বা to বসে না। She can swim. ভুল: She can swims.
s আমি গাড়ি চালাতে পারি।|I can drive a car.
s সে রান্না করতে পারে না।|He cannot cook.
s আপনি কি ইংরেজি বলতে পারেন?|Can you speak English?
s সে দ্রুত দৌড়াতে পারে।|She can run fast.
s আমরা কাল আসতে পারি।|We can come tomorrow.
q What can you do well?|আপনি কী ভালো পারেন?|I can cook well.
q Can you drive a car?|গাড়ি চালাতে পারেন?|No, I cannot drive a car.
q Can you swim?|সাঁতার পারেন?|Yes, I can swim.
q Can you cook?|রান্না পারেন?|Yes, I can cook rice and fish.
@ এখন যা করছি|daily 4
w doing=করছি;eating=খাচ্ছি;going=যাচ্ছি;working=কাজ করছি;learning=শিখছি;waiting=অপেক্ষা করছি;talking=কথা বলছি;raining=বৃষ্টি হচ্ছে
r am / is / are + কাজ + ing|ঠিক এই মুহূর্তে যা চলছে। I am eating। রোজকার কাজ হলে I eat.
s আমি এখন খাচ্ছি।|I am eating now.
s সে কাজ করছে।|He is working.
s বৃষ্টি হচ্ছে।|It is raining.
s আমি আপনার জন্য অপেক্ষা করছি।|I am waiting for you.
s আপনি কী করছেন?|What are you doing?
q What are you doing now?|এখন কী করছেন?|I am learning English now.
q Is it raining now?|এখন কি বৃষ্টি হচ্ছে?|No, it is not raining.
q What is your family doing now?|আপনার পরিবার এখন কী করছে?|My mother is cooking and my father is working.
q Who are you talking to?|কার সাথে কথা বলছেন?|I am talking to my teacher.
@ আমি চাই, আমার লাগবে|daily 5
w want=চাওয়া;buy=কেনা;learn=শেখা;rest=বিশ্রাম;ticket=টিকিট;doctor=ডাক্তার;shirt=শার্ট;something=কিছু একটা
r want / need + to + কাজ|কিছু করতে চাইলে to লাগে। I want to go. জিনিস চাইলে to লাগে না: I want water.
s আমি বাড়ি যেতে চাই।|I want to go home.
s আমার একজন ডাক্তার দরকার।|I need a doctor.
s সে একটা শার্ট কিনতে চায়।|He wants to buy a shirt.
s আমার বিশ্রাম নেওয়া দরকার।|I need to rest.
s আমি ইংরেজি শিখতে চাই।|I want to learn English.
q What do you want to buy?|কী কিনতে চান?|I want to buy a new phone.
q What do you want to be?|কী হতে চান?|I want to be an engineer.
q Do you need to rest?|বিশ্রাম দরকার?|Yes, I need to rest a little.
q Where do you want to go?|কোথায় যেতে চান?|I want to go to Cox's Bazar.
@ অনুরোধ আর আদেশ|daily 6
w please=দয়া করে;open=খোলা;close=বন্ধ করা;give=দেওয়া;come=আসা;sit=বসা;stop=থামা;listen=শোনা
r কাজ দিয়ে শুরু, না হলে Do not|আদেশ বা অনুরোধে সরাসরি কাজ বলি। Open the door. Please sit. Do not touch it.
s দয়া করে বসুন।|Please sit down.
s জানালাটা খুলুন।|Open the window.
s আমাকে একটু পানি দিন।|Please give me some water.
s এখানে থামবেন না।|Do not stop here.
s আমার কথা শুনুন।|Listen to me.
q How do you ask for water?|পানি কীভাবে চাইবেন?|Please give me some water.
q How do you ask someone to sit?|কাউকে বসতে কীভাবে বলবেন?|Please sit down.
q How do you ask a driver to stop?|চালককে থামতে কীভাবে বলবেন?|Please stop here.
q How do you ask someone to speak slowly?|আস্তে বলতে কীভাবে বলবেন?|Please speak slowly.
@ গতকাল কোথায় ছিলেন|shop 0
w was=ছিলাম, ছিল;were=ছিলেন, ছিল (অনেকে);yesterday=গতকাল;ago=আগে;last=গত;week=সপ্তাহ;month=মাস;alone=একা
r I / he / she + was, you / we / they + were|am, is-এর গত রূপ was; are-এর গত রূপ were। I was at home yesterday.
s আমি গতকাল বাড়িতে ছিলাম।|I was at home yesterday.
s আপনি কোথায় ছিলেন?|Where were you?
s তারা একা ছিল।|They were alone.
s সে গত সপ্তাহে অসুস্থ ছিল।|She was sick last week.
s আমি ব্যস্ত ছিলাম না।|I was not busy.
q Where were you yesterday?|গতকাল কোথায় ছিলেন?|I was at home yesterday.
q Were you busy last week?|গত সপ্তাহে ব্যস্ত ছিলেন?|Yes, I was very busy.
q How was your day?|দিনটা কেমন ছিল?|My day was good.
q Were you a good student?|আপনি কি ভালো ছাত্র ছিলেন?|Yes, I was a good student.
@ গতকাল যা করেছি|shop 1
w worked=কাজ করেছিলাম;played=খেলেছিলাম;called=ফোন করেছিলাম;watched=দেখেছিলাম;cooked=রান্না করেছিলাম;walked=হেঁটেছিলাম;wanted=চেয়েছিলাম;finished=শেষ করেছিলাম
r কাজ + ed|শেষ হয়ে যাওয়া কাজে ed বসে, সবার জন্য একই। I worked. She worked. They worked.
s আমি গতকাল কাজ করেছি।|I worked yesterday.
s সে আমাকে ফোন করেছিল।|He called me.
s আমরা ক্রিকেট খেলেছি।|We played cricket.
s মা রান্না করেছিলেন।|My mother cooked.
s আমি কাজটা শেষ করেছি।|I finished the work.
q Did you work yesterday?|গতকাল কাজ করেছেন?|Yes, I worked yesterday.
q What did you watch last night?|গত রাতে কী দেখেছেন?|I watched a cricket match.
q Who called you today?|আজ কে ফোন করেছিল?|My mother called me.
q What did you cook?|কী রান্না করেছেন?|I cooked rice and chicken.
@ বদলে যাওয়া কাজ|shop 2
w went=গিয়েছিলাম;ate=খেয়েছিলাম;came=এসেছিল;saw=দেখেছিলাম;bought=কিনেছিলাম;had=ছিল;made=বানিয়েছিলাম;got=পেয়েছিলাম
r go-went, eat-ate, see-saw, buy-bought|সব কাজে ed হয় না। বেশি ব্যবহৃতগুলো পুরো বদলায়, এগুলো মুখস্থ করতে হবে।
s আমি বাজারে গিয়েছিলাম।|I went to the market.
s আমরা ভাত খেয়েছি।|We ate rice.
s সে একটা ফোন কিনেছে।|He bought a phone.
s আমি তাকে দেখেছি।|I saw him.
s তারা গতকাল এসেছিল।|They came yesterday.
q Where did you go yesterday?|গতকাল কোথায় গিয়েছিলেন?|I went to the market.
q What did you eat today?|আজ কী খেয়েছেন?|I ate rice and fish.
q What did you buy last week?|গত সপ্তাহে কী কিনেছেন?|I bought a new shirt.
q Who did you see today?|আজ কাকে দেখেছেন?|I saw my friend.
@ গতকালের প্রশ্ন ও না|shop 3
w did=করেছিল (প্রশ্নে);send=পাঠানো;meet=দেখা করা;pay=টাকা দেওয়া;forget=ভুলে যাওয়া;lunch=দুপুরের খাবার;dinner=রাতের খাবার;message=মেসেজ
r Did + কে + কাজ? / did not + কাজ|did এলে কাজটা আসল রূপে ফেরে। Did you go? I did not go. ভুল: I did not went.
s আপনি কি খেয়েছেন?|Did you eat?
s আমি যাইনি।|I did not go.
s সে টাকা দেয়নি।|He did not pay.
s আপনি কি মেসেজ পাঠিয়েছেন?|Did you send the message?
s আমি ভুলে যাইনি।|I did not forget.
q Did you eat lunch?|দুপুরে খেয়েছেন?|Yes, I ate lunch at two.
q Did you meet your friend?|বন্ধুর সাথে দেখা হয়েছে?|No, I did not meet him.
q What did you do last Friday?|গত শুক্রবার কী করেছেন?|I stayed at home and slept.
q Did you sleep well?|ঘুম ভালো হয়েছে?|Yes, I slept well.
@ আগামীকাল যা করব|shop 4
w will=করব, হবে;soon=শীঘ্রই;later=পরে;visit=বেড়াতে যাওয়া;start=শুরু করা;maybe=হয়তো;call=ফোন করা;plan=পরিকল্পনা
r will + কাজ / am going to + কাজ|এখনই ঠিক করলে will: I will call you. আগে থেকে পরিকল্পনা থাকলে going to: I am going to visit my uncle.
s আমি কাল আপনাকে ফোন করব।|I will call you tomorrow.
s আমি চাচার বাড়ি বেড়াতে যাব।|I am going to visit my uncle.
s সে পরে আসবে।|He will come later.
s আমি দেরি করব না।|I will not be late.
s আপনি কখন শুরু করবেন?|When will you start?
q What will you do tomorrow?|কাল কী করবেন?|I will go to work tomorrow.
q Where will you go next Friday?|আগামী শুক্রবার কোথায় যাবেন?|I will visit my uncle.
q What are you going to eat tonight?|আজ রাতে কী খাবেন?|I am going to eat rice and fish.
q Will you call me tomorrow?|কাল আমাকে ফোন করবেন?|Yes, I will call you tomorrow.
@ নিজের পরিচয়, এক মিনিট|shop 5
w hobby=শখ;village=গ্রাম;city=শহর;born=জন্ম হওয়া;grow=বড় হওয়া;dream=স্বপ্ন;favorite=প্রিয়;spend=কাটানো, খরচ করা
r নাম, কোথা থেকে, কী করি, পরিবার, শখ, স্বপ্ন|এই ছয়টা কথা পরপর বললেই এক মিনিটের পরিচয় হয়ে যায়।
s আমার জন্ম কুমিল্লায়।|I was born in Cumilla.
s আমার শখ বই পড়া।|My hobby is reading books.
s আমি গ্রামে বড় হয়েছি।|I grew up in a village.
s অবসরে আমি ক্রিকেট দেখি।|I watch cricket in my free time.
s আমার স্বপ্ন নিজের একটা ব্যবসা।|My dream is to have my own business.
q Please introduce yourself.|নিজের পরিচয় দিন।|My name is Rahim. I am from Bangladesh. I work in an office.
q Where were you born?|আপনার জন্ম কোথায়?|I was born in Cumilla.
q What is your hobby?|আপনার শখ কী?|My hobby is reading books.
q What is your dream?|আপনার স্বপ্ন কী?|My dream is to have my own business.
`];
