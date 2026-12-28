// সাধারণ ভুল ধরা: প্রতিটি নিয়ম শুধু সেই ভুলটুকু বদলায়, না মিললে কিছু বলে না
const PAST = {go: 'went', eat: 'ate', see: 'saw', buy: 'bought', come: 'came', have: 'had', make: 'made', get: 'got', take: 'took', give: 'gave', tell: 'told', say: 'said', meet: 'met', sleep: 'slept', speak: 'spoke', read: 'read', write: 'wrote', drink: 'drank', work: 'worked', play: 'played', call: 'called', finish: 'finished', cook: 'cooked', walk: 'walked', watch: 'watched', visit: 'visited', stay: 'stayed', learn: 'learned', lose: 'lost', send: 'sent', pay: 'paid'};
const BASE = Object.fromEntries(Object.entries(PAST).map(([a, b]) => [b, a]));
const third = v => ({have: 'has', do: 'does', go: 'goes'})[v] || (/(ch|sh|s|x|z|o)$/.test(v) ? v + 'es' : /[^aeiou]y$/.test(v) ? v.slice(0, -1) + 'ies' : v + 's');
const ing = v => /[^aeiou]e$/.test(v) ? v.slice(0, -1) + 'ing' : /^(swim|run|sit|get|stop)$/.test(v) ? v + v.at(-1) + 'ing' : v + 'ing';
const V = 'go|eat|work|live|like|want|play|read|drink|sleep|speak|come|know|need|love|cook|learn|watch|walk|think|have|get|make|study|help|buy|sell|write|understand|feel';
const PV = Object.keys(PAST).filter(v => v !== 'read').join('|'), PX = Object.values(PAST).filter(v => v !== 'read').join('|');
const R = (s, f, why) => [new RegExp(s, 'i'), f, why];
const FIX = [
  R(`\\bi am agree\\b`, 'I agree', 'agree নিজেই কাজের শব্দ, আগে am বসে না।'),
  R(`\\bi am come from\\b`, 'I come from', 'I am from অথবা I come from, দুটো একসাথে নয়।'),
  R(`\\bi am (${V})\\b(?! (?:shop|book))`, (m, v) => 'I ' + v.toLowerCase(), 'রোজকার কাজের কথায় am লাগে না।'),
  R(`\\b(he|she|it) is (${V})\\b`, (m, p, v) => p + ' ' + third(v.toLowerCase()), 'he, she-এর রোজকার কাজে is নয়, কাজের শেষে s বসে।'),
  R(`(^|[.,!?] |\\b(?:and|but|because|so|that|when|then|father|mother|yes|no|every day),? )(he|she) (${V}|do)\\b`, (m, a, p, v) => a + p + ' ' + third(v.toLowerCase()), 'he, she হলে কাজের শেষে s বা es বসে।'),
  R(`\\bmy (father|mother|brother|sister|wife|husband|son|daughter|friend|teacher|boss) (${V}|do)\\b`, (m, p, v) => 'my ' + p + ' ' + third(v.toLowerCase()), 'একজন মানুষ হলে কাজের শেষে s বা es বসে।'),
  R(`\\b(he|she|it) (?:don'?t|do not)\\b`, (m, p) => p + ' does not', 'he, she, it হলে does not।'),
  R(`\\b(i|you|we|they) (?:doesn'?t|does not)\\b`, (m, p) => p + ' do not', 'I, you, we, they হলে do not।'),
  R(`\\b(does not|doesn't) (goes|eats|works|lives|likes|wants|plays|reads|drinks|speaks|has|knows|needs)\\b`, (m, d, v) => d + ' ' + (v === 'has' ? 'have' : v === 'goes' ? 'go' : v.slice(0, -1)), 'does not-এর পরে কাজের s চলে যায়।'),
  R(`\\b(did not|didn't|did (?:i|you|he|she|we|they)) (${PX})\\b`, (m, d, v) => d + ' ' + BASE[v.toLowerCase()], 'did এলে কাজটা আসল রূপে ফেরে।'),
  R(`\\bi no (like|want|know|understand|have|need|go|eat)\\b`, (m, v) => 'I do not ' + v, 'না বলতে do not লাগে।'),
  R(`\\bi (?:have|has) ((?:\\d+|[a-z]+)(?:[ -][a-z]+)?) years old\\b`, (m, n) => `I am ${n} years old`, 'বয়স বলতে have নয়, am।'),
  R(`\\bmy age is (\\w+(?:[ -](?:one|two|three|four|five|six|seven|eight|nine))?)(?: years?(?: old)?)?`, (m, n) => `I am ${n} years old`, 'সহজ ও স্বাভাবিক হলো I am ... years old.'),
  R(`\\bi (?:is|are)\\b`, 'I am', 'I-এর সাথে সবসময় am।'),
  R(`\\b(he|she|it) (?:are|am)\\b`, (m, p) => p + ' is', 'he, she, it হলে is।'),
  R(`\\b(we|they|you) (?:is|am)\\b`, (m, p) => p + ' are', 'we, they, you হলে are।'),
  R(`\\b(we|they|you) was\\b`, (m, p) => p + ' were', 'we, they, you হলে were।'),
  R(`\\b(i|he|she) were (at|in|sick|busy|tired|late)\\b`, (m, p, x) => p + ' was ' + x, 'I, he, she হলে was।'),
  R(`\\byesterday,? i (${PV})\\b`, (m, v) => 'yesterday I ' + PAST[v.toLowerCase()], 'গতকালের কাজে অতীত রূপ লাগে।'),
  R(`\\bi (${PV})\\b([^.?!]*?)\\b(yesterday|last (?:night|week|month|year)|\\w+ (?:days|years|months) ago)\\b`, (m, v, a, y) => 'I ' + PAST[v.toLowerCase()] + a + y, 'আগের সময়ের কাজে অতীত রূপ লাগে।'),
  R(`\\b(can|cannot|can't|will|should|must|could|would) to (\\w+)`, (m, a, v) => a + ' ' + v, 'can, will, should-এর পরে to বসে না।'),
  R(`\\b(can|will|should|must|could) (goes|eats|works|speaks|plays|reads|cooks|drives|helps|comes)\\b`, (m, a, v) => a + ' ' + (v === 'goes' ? 'go' : v.slice(0, -1)), 'can, will-এর পরে কাজের আসল রূপ, s নয়।'),
  R(`\\bmore (better|cheaper|bigger|older|taller|smaller|easier|faster|younger)\\b`, (m, a) => a, 'er থাকলে আর more লাগে না।'),
  R(`\\bmost (best|biggest|cheapest|oldest|tallest)\\b`, (m, a) => a, 'est থাকলে আর most লাগে না।'),
  R(`\\bsaid me\\b`, 'told me', 'said-এর পর সরাসরি মানুষ বসে না, told me।'),
  R(`\\btold to (me|him|her|us|them)\\b`, (m, p) => 'told ' + p, 'told-এর পরে to লাগে না।'),
  R(`\\bdiscuss about\\b`, 'discuss', 'discuss-এর পরে about বসে না।'),
  R(`\\bmarried with\\b`, 'married to', 'married-এর সাথে to বসে।'),
  R(`\\benjoy to (\\w+)`, (m, v) => 'enjoy ' + ing(v.toLowerCase()), 'enjoy-এর পরে ing বসে।'),
  R(`\\b(?:peoples)\\b`, 'people', 'people এমনিতেই অনেকজন, s লাগে না।'),
  R(`\\bchildrens\\b`, 'children', 'children এমনিতেই অনেকজন।'),
  R(`\\binformations\\b`, 'information', 'information-এ s হয় না।'),
  R(`\\badvices\\b`, 'advice', 'advice-এ s হয় না।'),
  R(`\\bmuch (people|friends|books|cars|things|children|brothers|sisters)\\b`, (m, x) => 'many ' + x, 'গোনা যায় এমন কিছুতে many।'),
  R(`\\bmany (money|water|rice|traffic|information)\\b`, (m, x) => 'a lot of ' + x, 'গোনা যায় না এমন কিছুতে many নয়।'),
  R(`\\bin (saturday|sunday|monday|tuesday|wednesday|thursday|friday)\\b`, (m, d) => 'on ' + d[0].toUpperCase() + d.slice(1).toLowerCase(), 'দিনের আগে on।'),
  R(`\\bat (?:the )?morning\\b`, 'in the morning', 'in the morning, কিন্তু at night।'),
  R(`\\bin night\\b`, 'at night', 'রাতের বেলায় at night।'),
  R(`\\bif it will rain\\b`, 'if it rains', 'if-এর পরে will বসে না।'),
  R(`\\bif (i|you|we|they) will (\\w+)`, (m, p, v) => `if ${p} ${v}`, 'if-এর পরে will বসে না।'),
  R(`\\ba (apple|egg|hour|engineer|office|umbrella|orange|old|honest|interesting|important|easy|english|animal|accident|idea|email|expensive)\\b`, (m, x) => 'an ' + x, 'a, e, i, o, u আওয়াজের আগে an।'),
  R(`\\bi am (student|teacher|driver|farmer|doctor|businessman|freelancer|worker|graduate|shopkeeper)\\b`, (m, x) => 'I am a ' + x, 'পেশার আগে a বা an লাগে।'),
  R(`\\bi am engineer\\b`, 'I am an engineer', 'পেশার আগে a বা an লাগে।'),
  R(`\\b(go|goes|went|going|come|came) to home\\b`, (m, v) => v + ' home', 'home-এর আগে to লাগে না।'),
  R(`\\bsince ((?:one|two|three|four|five|six|ten|many|\\d+) (?:years?|months?|days?|weeks?|hours?))\\b(?! ago)`, (m, x) => 'for ' + x, 'কত সময় বোঝাতে for, কবে থেকে বোঝাতে since।'),
  R(`\\bi am (?:interesting) in\\b`, 'I am interested in', 'নিজের অনুভূতিতে ed, জিনিসের বেলায় ing।'),
  R(`\\bi am (boring|exciting|tiring)\\b`, (m, x) => 'I am ' + x.replace('ing', 'ed'), 'নিজের অনুভূতিতে ed, জিনিসের বেলায় ing।'),
  R(`\\bi want (go|eat|buy|learn|be|work|sleep|speak|visit)\\b`, (m, v) => 'I want to ' + v, 'want-এর পরে কাজ এলে to লাগে।'),
  R(`\\blooking forward to (hear|meet|see|work)\\b`, (m, v) => 'looking forward to ' + ing(v), 'এখানে to-এর পরে ing বসে।')
];
const fixEn = s => {
  let t = s, why = '';
  for (const [re, f, w] of FIX) { const n = t.replace(re, f); if (n.toLowerCase() !== t.toLowerCase()) { t = n; why ||= w; } }
  if (!why) return null;
  return {text: t.trim().replace(/\bi\b/g, 'I').replace(/(^|[.?!] +)([a-z])/g, (m, a, c) => a + c.toUpperCase()), why};
};
