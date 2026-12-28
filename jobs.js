// চাকরির বিভাগ
const JOBS = {
skills: [
['ইংরেজি ও কথা বলা','ইন্টারভিউ, ইমেইল, বিদেশি ক্লায়েন্ট, সব জায়গায় লাগে।','এই অ্যাপের ৩ মাসের কোর্স রোজ ৪৫ মিনিট।','ইংরেজিতে ২ মিনিট নিজের পরিচয় দিতে পারা।'],
['কম্পিউটার: Excel, Word, PowerPoint','অফিসের প্রায় সব কাজের হিসাব আর রিপোর্ট এগুলোতে হয়।','YouTube-এ Excel বাংলা টিউটোরিয়াল দেখে রোজ ৩০ মিনিট হাতে করুন।','SUM, IF, VLOOKUP, Pivot Table দিয়ে একটা বিক্রির রিপোর্ট বানানো।'],
['সমস্যা সমাধান','কোম্পানি এমন মানুষ চায় যে সমস্যা নিয়ে এলে সাথে সমাধানও আনে।','ছোট সমস্যা লিখুন: কী হয়েছে, কেন হয়েছে, কী করা যায়।','নিজের জীবনের ৩টা সমস্যা ও সমাধানের গল্প তৈরি রাখা।'],
['দলে কাজ করা','একা ভালো কাজ করলেও দলে না পারলে টিকে থাকা কঠিন।','ক্লাব, স্বেচ্ছাসেবা বা গ্রুপের কাজে দায়িত্ব নিন।','দলে আপনার ভূমিকা কী ছিল তা এক মিনিটে বলতে পারা।'],
['ইমেইল ও রিপোর্ট লেখা','ভুল বা অগোছালো ইমেইলে কোম্পানির ক্ষতি হয়।','নিচের তৈরি ইমেইলগুলো নিজের মতো বদলে লিখুন।','৫ লাইনে একটা পরিষ্কার কাজের ইমেইল।'],
['সময় ও দায়িত্ব','সময়মতো কাজ দেওয়াকে সবচেয়ে বেশি দাম দেওয়া হয়।','Google Calendar-এ কাজ লিখে রাখুন, আগের রাতে পরদিনের ৩টা কাজ ঠিক করুন।','টানা ৩০ দিন তালিকা মেনে চলা।'],
['AI টুল ব্যবহার','লেখা, হিসাব, গবেষণা অনেক দ্রুত হয়।','AI দিয়ে খসড়া বানান, তারপর নিজে যাচাই করুন। কোম্পানির গোপন তথ্য দেবেন না।','AI-এর উত্তরের ভুল ধরতে পারা।'],
['নিজের পেশার সফটওয়্যার','একই ডিগ্রির মধ্যে যার টুল জানা, সে এগিয়ে থাকে।','নিচে পেশা ধরে তালিকা আছে, একটা দিয়ে শুরু করুন।','একটা নমুনা কাজ, যা ইন্টারভিউতে দেখানো যায়।']
],
cv: [
['এক থেকে দুই পাতা','নতুন হলে এক পাতাই যথেষ্ট। ফন্ট পরিষ্কার, PDF করে পাঠান।'],
['উপরে নাম ও যোগাযোগ','নাম, ফোন, ইমেইল, এলাকা। ইমেইল ঠিকানা নাম দিয়ে রাখুন, মজার নাম নয়।'],
['২-৩ লাইনের পরিচয়','Civil engineering graduate with six months of site experience. Good at AutoCAD and quantity estimation.'],
['কাজ লিখুন ফলসহ','শুধু "Sales work" নয়: Served 40 customers a day and increased monthly sales by 15%. সংখ্যা অবশ্যই সত্যি হতে হবে।'],
['অভিজ্ঞতা না থাকলে','ইন্টার্নশিপ, থিসিস, প্রজেক্ট, স্বেচ্ছাসেবা, টিউশনি লিখুন।'],
['চাকরি অনুযায়ী বদলান','বিজ্ঞপ্তিতে যে দক্ষতা চেয়েছে, আপনার থাকলে সেটা উপরে আনুন।'],
['যা দেবেন না','মিথ্যা অভিজ্ঞতা, বানান ভুল, ধর্ম বা ওজনের মতো অপ্রয়োজনীয় তথ্য (বিজ্ঞপ্তিতে না চাইলে)।']
],
q: [
['Tell me about yourself.','নিজের সম্পর্কে বলুন।','I am Rahim from Cumilla. I completed my BBA last year. I did a three month internship in sales, and I am looking for a job where I can learn and grow.','এখন, আগে, কেন এখানে: এই ক্রমে ১ মিনিট। পারিবারিক ইতিহাস নয়।'],
['Why do you want to work here?','এখানে কেন কাজ করতে চান?','Your company is growing, and my skills match this position. I want to build my career here.','আগের দিন কোম্পানির ওয়েবসাইট দেখে একটা সত্যি কথা যোগ করুন।'],
['What are your strengths?','আপনার শক্তি কী?','I learn quickly and I finish my work on time. During my internship I completed every report before the deadline.','শক্তির সাথে একটা প্রমাণ দিন।'],
['What is your weakness?','আপনার দুর্বলতা কী?','I used to be nervous in presentations. Now I practise speaking every day, and I am improving.','আসল কিন্তু কাজ আটকায় না এমন কিছু, সাথে কীভাবে ঠিক করছেন।'],
['Why should we hire you?','আপনাকে কেন নেব?','I have the skills you need, I am ready to learn, and I take responsibility for my work.','বিজ্ঞপ্তির ২টা চাহিদার সাথে নিজের মিল দেখান।'],
['Why did you leave your last job?','আগের চাকরি কেন ছাড়লেন?','I learned a lot there, but now I want bigger responsibility.','আগের বস বা কোম্পানির বদনাম করবেন না।'],
['You have no experience. How will you do this job?','অভিজ্ঞতা নেই, কাজ করবেন কীভাবে?','I am new, but I did two projects on this topic. I learn fast and I follow instructions carefully.','প্রজেক্ট বা কোর্সের কথা বলুন।'],
['Where do you see yourself in five years?','পাঁচ বছর পরে নিজেকে কোথায় দেখেন?','I want to become an expert in this field and lead a small team.','এই কোম্পানির ভেতরেই উন্নতির কথা বলুন।'],
['Tell me about a problem you solved.','একটা সমস্যা সমাধানের কথা বলুন।','Our group project was late because one member was sick. I divided the work again and we finished on time.','অবস্থা, দায়িত্ব, কী করলেন, ফল: এই চার ধাপ।'],
['Tell me about a mistake you made.','একটা ভুলের কথা বলুন।','Once I sent the wrong file to a client. I said sorry, sent the right one, and now I always check twice.','ভুল স্বীকার করে শিক্ষাটা বলুন।'],
['How do you work under pressure?','চাপে কীভাবে কাজ করেন?','I make a list, do the most important work first, and tell my manager early if there is a problem.','সত্যি উদাহরণ থাকলে দিন।'],
['Can you work in a team?','দলে কাজ করতে পারেন?','Yes. I listen to others, share information and help when someone is busy.','দলে আপনার কাজটা কী ছিল বলুন।'],
['What do you know about our company?','আমাদের কোম্পানি সম্পর্কে কী জানেন?','I know that you make garments for European buyers and you have three factories.','আন্দাজে বলবেন না, আগে পড়ে যান।'],
['What is your expected salary?','কত বেতন চান?','I have checked the market for this position. I expect between twenty five and thirty thousand taka, but I am open to discussion.','আগে বাজারের বেতন জেনে একটা সীমা বলুন।'],
['When can you join?','কবে যোগ দিতে পারবেন?','I can join next week. If you need me earlier, I will try.','চাকরিতে থাকলে নোটিশের সময়টা বলুন।'],
['Can you work overtime or travel?','বাড়তি সময় বা বাইরে গিয়ে কাজ করতে পারবেন?','Yes, when it is necessary. Please let me know the schedule in advance.','না পারলে ভদ্রভাবে কারণ বলুন, মিথ্যা হ্যাঁ নয়।'],
['How good is your English?','আপনার ইংরেজি কেমন?','I can write emails and talk to clients. I practise every day to improve.','উত্তরটাই আপনার পরীক্ষা, তাই ধীরে পরিষ্কার বলুন।'],
['Do you have any questions for us?','আমাদের কিছু জিজ্ঞেস করবেন?','Yes. What will be my main responsibility in the first three months?','"না" বলবেন না। প্রথমেই বেতন বা ছুটির প্রশ্নও নয়।']
],
prof: [
{id:'civil',n:'সিভিল ইঞ্জিনিয়ার',k:['AutoCAD','ETABS বা SAP2000','BOQ ও এস্টিমেট (Excel)','সাইট সুপারভিশন','BNBC সম্পর্কে ধারণা'],q:[
['What is the difference between one way and two way slab?','লম্বা দিক ভাগ ছোট দিক ২-এর বেশি হলে one way, ২ বা কম হলে two way। One way-তে ভার মূলত ছোট দিকে যায়।'],
['Why do we do a slump test?','তাজা কংক্রিট কতটা নরম (workability) তা দেখতে। পানি বেশি হলে slump বাড়ে, শক্তি কমে।'],
['Why is curing important?','সিমেন্টের বিক্রিয়ার জন্য পানি লাগে। সাধারণত অন্তত ৭ দিন ভেজা রাখা হয়, ২৮ দিনের শক্তিকে মান ধরা হয়।'],
['What is clear cover?','রডের বাইরের পাশ থেকে কংক্রিটের বাইরের পাশ পর্যন্ত দূরত্ব। মরিচা আর আগুন থেকে রডকে বাঁচায়।'],
['Why do we use steel in concrete?','কংক্রিট চাপ ভালো নেয়, টান নিতে দুর্বল। রড সেই টান নেয়।'],
['What will you check before casting a slab?','শাটারিং ও সাপোর্ট, রডের মাপ ও দূরত্ব, কভার ব্লক, লেভেল, বিদ্যুৎ ও পানির লাইন, পরিষ্কার আছে কি না।'],
['What will you do if the cube test fails?','আগে নমুনা ও পরীক্ষা ঠিক ছিল কি না দেখব, সিনিয়রকে জানাব, দরকারে rebound hammer বা core test। নিজে থেকে লুকাব না।']]},
{id:'eee',n:'ইলেকট্রিক্যাল ইঞ্জিনিয়ার',k:['AutoCAD Electrical','সাবস্টেশন ও সুইচগিয়ার','PLC-এর ভিত্তি','লোড হিসাব','নিরাপত্তা নিয়ম'],q:[
['What is the difference between MCB and MCCB?','MCB ছোট কারেন্টের জন্য (সাধারণত ১০০A পর্যন্ত), সেটিং স্থির। MCCB বড় কারেন্টের, অনেকটায় সেটিং বদলানো যায়।'],
['Why do we use earthing?','লিকেজ কারেন্ট মাটিতে পাঠিয়ে মানুষকে শক থেকে বাঁচাতে এবং ব্রেকার ট্রিপ করাতে।'],
['What is power factor? How do you improve it?','কাজে লাগা পাওয়ার ভাগ মোট পাওয়ার (kW/kVA)। ক্যাপাসিটর ব্যাংক বা PFI প্যানেল দিয়ে বাড়ানো হয়।'],
['Why does a transformer not work on DC?','DC-তে ফ্লাক্স বদলায় না, তাই সেকেন্ডারিতে ভোল্টেজ তৈরি হয় না, উল্টো প্রাইমারি গরম হয়ে পুড়তে পারে।'],
['What is star delta starting?','শুরুতে মোটর star-এ চালিয়ে কারেন্ট কমানো হয়, গতি এলে delta-তে যায়।'],
['What do you do before working on a panel?','লাইন বন্ধ, লক ও ট্যাগ, টেস্টার দিয়ে মাপা, গ্লাভস, অনুমতি। তারপর কাজ।']]},
{id:'mech',n:'মেকানিক্যাল ইঞ্জিনিয়ার',k:['SolidWorks বা AutoCAD','মেইনটেন্যান্স প্ল্যানিং','বয়লার, কম্প্রেসর, HVAC','উৎপাদন ও মান নিয়ন্ত্রণ'],q:[
['What is preventive maintenance?','নষ্ট হওয়ার আগেই সময় ধরে তেল, পরিষ্কার, যন্ত্রাংশ বদল। এতে হঠাৎ বন্ধ হওয়া কমে।'],
['What is the difference between two stroke and four stroke engines?','Two stroke-এ ক্র্যাংকের এক ঘোরায় এক পাওয়ার, four stroke-এ দুই ঘোরায় এক। Four stroke তেল কম খায়।'],
['What is cavitation?','পাম্পে চাপ কমে পানির বুদবুদ হয় ও ফাটে, এতে ইমপেলার ক্ষয় হয়। সাকশনের চাপ ঠিক রাখতে হয়।'],
['A machine stops suddenly. What do you do?','আগে নিরাপদে বন্ধ, তারপর বিদ্যুৎ, সেন্সর, যান্ত্রিক দিক একে একে দেখা। মূল কারণ লিখে রাখা।'],
['What is a safety valve in a boiler?','চাপ সীমার বেশি হলে নিজে খুলে বাষ্প ছেড়ে দেয়, যাতে বয়লার না ফাটে।']]},
{id:'it',n:'সফটওয়্যার ও আইটি',k:['একটা ভাষা ভালোভাবে (JavaScript, Python বা Java)','Git ও GitHub','SQL','২-৩টা নিজের প্রজেক্ট','সমস্যা সমাধানের অনুশীলন'],q:[
['Explain a project you built.','কী সমস্যা, কী টুল, আপনার নিজের অংশ, কঠিন জায়গা, ফল। কোড খুলে দেখাতে তৈরি থাকুন।'],
['What is the difference between GET and POST?','GET তথ্য আনে, ঠিকানায় ডাটা দেখা যায়। POST তথ্য পাঠায়, body-তে থাকে।'],
['What is a primary key and a foreign key?','Primary key প্রতিটি সারিকে আলাদা করে চেনায়। Foreign key অন্য টেবিলের primary key-কে নির্দেশ করে।'],
['What is OOP?','কোডকে object-এ সাজানো। চার ভিত্তি: encapsulation, inheritance, polymorphism, abstraction।'],
['How do you find a bug?','আগে ভুলটা আবার ঘটাই, ছোট অংশে ভাগ করি, log দেখি, ঠিক করে আবার পরীক্ষা করি।'],
['What do you do when you are stuck?','৩০ মিনিট নিজে চেষ্টা, ডকুমেন্ট ও সার্চ, তারপর কী কী করেছি জানিয়ে সিনিয়রকে জিজ্ঞেস।']]},
{id:'acc',n:'হিসাব ও ব্যাংক',k:['Excel (Pivot, VLOOKUP)','Tally বা অন্য হিসাবের সফটওয়্যার','VAT ও Tax-এর ভিত্তি','দ্রুত ও নির্ভুল টাইপ'],q:[
['What is the accounting equation?','সম্পদ = দায় + মালিকানা স্বত্ব (Assets = Liabilities + Equity)।'],
['What is the difference between cash flow and profit?','লাভ কাগজের হিসাব, cash flow হাতে আসা-যাওয়া টাকা। লাভ থাকলেও টাকার টান হতে পারে।'],
['What is a bank reconciliation?','নিজের ক্যাশ বই আর ব্যাংক স্টেটমেন্ট মিলিয়ে পার্থক্যের কারণ বের করা।'],
['What is depreciation?','সম্পদের দাম তার ব্যবহারকাল জুড়ে ধীরে ধীরে খরচ হিসেবে দেখানো।'],
['What is KYC?','Know Your Customer: গ্রাহকের পরিচয় ও টাকার উৎস যাচাই, যাতে জালিয়াতি ও অর্থ পাচার ঠেকানো যায়।'],
['You find a mismatch of 5,000 taka. What do you do?','আগে এন্ট্রি আবার মেলাব, না মিললে লিখিতভাবে জানাব। নিজের পকেট থেকে মিলিয়ে লুকাব না।']]},
{id:'sales',n:'সেলস ও মার্কেটিং',k:['কথা বলা ও শোনা','Facebook ও Google বিজ্ঞাপনের ভিত্তি','Excel রিপোর্ট','কাস্টমারের তথ্য রাখা (CRM)'],q:[
['Sell me this pen.','আগে প্রশ্ন করুন: কলম কী কাজে লাগে? প্রয়োজন জেনে সেই সুবিধাটাই বলুন, শেষে অর্ডার চান।'],
['How do you handle an angry customer?','শুনব, দুঃখ প্রকাশ করব, সমাধান ও সময় বলব, পরে খোঁজ নেব।'],
['A customer says the price is high. What do you say?','দাম নয়, মান ও লাভ বোঝাব। ছোট প্যাকেজ বা অন্য বিকল্প দেব।'],
['How will you reach your monthly target?','টার্গেটকে দিনে ভাগ করব, পুরোনো গ্রাহককে আগে ফোন, রোজ হিসাব রাখব।'],
['What is a marketing funnel?','মানুষ জানে, আগ্রহী হয়, কেনে, আবার আসে। প্রতি ধাপে আলাদা বার্তা লাগে।']]},
{id:'garments',n:'গার্মেন্টস মার্চেন্ডাইজার',k:['ইংরেজি ইমেইল','Costing ও consumption','TNA ক্যালেন্ডার','কাপড় ও সেলাইয়ের ধারণা'],q:[
['What does a merchandiser do?','ক্রেতার অর্ডার থেকে শিপমেন্ট পর্যন্ত সবার মধ্যে যোগাযোগ: স্যাম্পল, দাম, কাপড়, উৎপাদন, সময়।'],
['What is TNA?','Time and Action: কোন কাজ কবে শেষ হবে তার ক্যালেন্ডার।'],
['What is included in the FOB price?','কাপড়, এক্সেসরিজ, CM, ওয়াশ বা প্রিন্ট, টেস্ট, বন্দর পর্যন্ত খরচ ও লাভ।'],
['What is AQL?','Acceptable Quality Limit: নমুনা দেখে কতগুলো ত্রুটি পর্যন্ত চালান মেনে নেওয়া হবে।'],
['The fabric is late by five days. What do you do?','সাথে সাথে ক্রেতা ও প্ল্যানিংকে জানাব, নতুন তারিখ ও বিকল্প পরিকল্পনা দেব। চেপে রাখব না।']]},
{id:'hr',n:'HR ও অ্যাডমিন',k:['শ্রম আইনের ভিত্তি','Excel ও হাজিরা','ভদ্র যোগাযোগ','গোপনীয়তা রক্ষা'],q:[
['What are the steps of recruitment?','চাহিদা, বিজ্ঞপ্তি, CV বাছাই, পরীক্ষা ও ইন্টারভিউ, যাচাই, অফার, যোগদান।'],
['Two workers are fighting. What do you do?','আলাদা করে দুজনের কথা শুনব, তথ্য যাচাই করব, নিয়ম মেনে ব্যবস্থা নেব, লিখে রাখব।'],
['How do you keep employee information safe?','সীমিত লোকের হাতে, পাসওয়ার্ড দিয়ে, অনুমতি ছাড়া কাউকে দেব না।'],
['How will you reduce absence?','কারণ খুঁজব, হাজিরার তথ্য দেখব, সুপারভাইজারের সাথে কথা বলে সমাধান করব।']]},
{id:'cs',n:'কাস্টমার সার্ভিস ও কল সেন্টার',k:['পরিষ্কার উচ্চারণ','ধৈর্য','দ্রুত টাইপ','কম্পিউটার'],q:[
['A customer is shouting at you. What do you do?','শান্ত থাকব, শেষ পর্যন্ত শুনব, সমস্যাটা নিজের ভাষায় বলে মেলাব, সমাধান দেব।'],
['You do not know the answer. What do you say?','Please give me a moment, I will check and call you back. আন্দাজে উত্তর নয়।'],
['Can you work on night shifts?','সত্যি যা পারবেন তাই বলুন, যাতায়াতের প্রশ্ন থাকলে জিজ্ঞেস করুন।'],
['What is good customer service?','দ্রুত, ভদ্র, সঠিক তথ্য এবং কথা দিলে রাখা।']]},
{id:'teach',n:'শিক্ষকতা',k:['বিষয়ের জ্ঞান','সহজ করে বোঝানো','ক্লাস সামলানো','PowerPoint'],q:[
['Teach us one topic for five minutes.','আগেই একটা ছোট টপিক তৈরি রাখুন: প্রশ্ন দিয়ে শুরু, উদাহরণ, শেষে যাচাই।'],
['How do you help a weak student?','কোথায় আটকাচ্ছে খুঁজব, ছোট ধাপে বোঝাব, একটু পারলেই উৎসাহ দেব।'],
['Students are not listening. What do you do?','চিৎকার নয়, প্রশ্ন বা কাজে যুক্ত করব, বসার জায়গা বদলাব।'],
['Why do you want to teach?','সত্যি কারণ ও ছোট একটা অভিজ্ঞতা বলুন, যেমন টিউশনি।']]}
],
mail: [
['চাকরির আবেদন','Subject: Application for the position of [Position]\n\nDear Sir or Madam,\n\nI am writing to apply for the position of [Position]. I completed my [Degree] from [University] in [Year]. I have experience in [Skill or work].\n\nPlease find my CV attached. I would be glad to have an interview at your convenient time.\n\nBest regards,\n[Your name]\n[Phone number]'],
['ইন্টারভিউয়ের পর ধন্যবাদ','Subject: Thank you for the interview\n\nDear [Name],\n\nThank you for your time today. I enjoyed learning about the [Position] role, and I am very interested in joining your team.\n\nPlease let me know if you need anything else from me.\n\nBest regards,\n[Your name]'],
['ফল জানতে চাওয়া','Subject: Follow-up on my interview\n\nDear [Name],\n\nI had an interview for the [Position] role on [Date]. I would like to know if there is any update.\n\nThank you for your time.\n\nBest regards,\n[Your name]'],
['অফার গ্রহণ','Subject: Acceptance of job offer\n\nDear [Name],\n\nThank you for offering me the position of [Position]. I am happy to accept the offer. I will join on [Date].\n\nPlease let me know which documents I should bring.\n\nBest regards,\n[Your name]'],
['ছুটির আবেদন','Subject: Leave request for [Date]\n\nDear [Name],\n\nI would like to request leave on [Date] because [Reason]. I will finish my urgent work before that.\n\nThank you for your consideration.\n\nBest regards,\n[Your name]']
],
day: ['কোম্পানি কী করে তা পড়ে গেছি','CV-এর ২ কপি, সনদ, ছবি, NID গুছিয়েছি','জায়গাটা আগে দেখে নিয়েছি, ২০ মিনিট আগে পৌঁছাব','পরিষ্কার, সাদামাটা পোশাক','নিজের পরিচয় ১ মিনিটে মুখে বলে নিয়েছি','ফোন সাইলেন্ট','জিজ্ঞেস করার জন্য ২টা প্রশ্ন তৈরি'],
warn: 'চাকরি দেওয়ার নামে আগে টাকা চাইলে সতর্ক হন। আসল কোম্পানি সাধারণত চাকরির জন্য টাকা নেয় না।'
};
