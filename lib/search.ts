import { FAQS, answerId } from "./faqs.ts";
import { FAQS as FIT_FAQS } from "./fit.ts";
import { featureGroups } from "./features.ts";
import { GUIDES } from "./guides.ts";
import { SOLO_PATH } from "./site.ts";

// The site search. It runs in the visitor's browser over a small list of what the site says,
// so nothing typed is sent anywhere. Loaded only when somebody opens it (components/site-search.tsx).

/** Who is looking: someone using the app, or a trainer. Their own answers come first */
export type Who = "me" | "pro";
export type Entry = {
  kind: "Answer" | "Page" | "Guide" | "In the app";
  title: string;
  text: string;
  href: string;
  /** Other words people use for this */
  words?: string;
  who?: Who;
  /** Shown alone, with no link, screen or suggestion: somebody may need a person, not an app */
  urgent?: true;
};

// What people come for, in their words. Each says what the app does about it, and promises no result
const GOALS: Entry[] = [
  { kind: "Answer", who: "me", title: "I want to lose weight", words: "fat loss slim diet cutting deficit burn belly thinner drop kilos pounds leaner shape", href: SOLO_PATH, text: "Tell FitLens AI your goal and it sets your daily calories, protein, carbs and fat. Log meals with a photo and watch your weight trend, not one weigh-in." },
  { kind: "Answer", who: "me", title: "I want to build muscle", words: "gain bulk bulking stronger strength mass bigger tone toned gains size lift deadlift squat bench press abs six pack arms chest", href: "/workout-app", text: "Pick a ready-made plan and lift one set at a time. FitLens AI keeps every weight, so you know what to beat. Log your meals and see your protein against your target." },
  { kind: "Answer", who: "me", title: "I want to eat more protein", words: "high protein macros enough grams", href: SOLO_PATH, text: "See today's protein against your target, then ask FitLens AI for a dinner that fills the gap." },
  { kind: "Answer", who: "me", title: "I don't know where to start", words: "beginner new begin first time lost confused help start fitness journey motivation motivated lazy consistent habit healthy healthier health tired dieting stuck fail failed gave up quit struggle hard overwhelmed again", href: "/workout-app", text: "Start with one thing: one meal, one walk or one workout. The app asks where you train and picks a plan for you. One logged meal keeps your streak going." },
  { kind: "Answer", who: "me", title: "I'm too busy to track food", words: "barcode scan scanner packet label no time quick fast easy hate counting tedious boring busy logging", href: SOLO_PATH, text: "Take a photo of your plate, type one line, or scan a barcode. FitLens AI does the counting." },
  { kind: "Answer", who: "me", title: "What should I eat tonight?", words: "dinner lunch breakfast recipe meal idea hungry starving cook food suggestions vegetarian vegan", href: SOLO_PATH, text: "Ask FitLens AI. It knows what you ate today, your targets, your diet and the foods you avoid, and suggests a meal with its numbers." },
  { kind: "Answer", who: "me", title: "I have a food allergy", words: "allergic allergies peanut nuts gluten lactose dairy celiac intolerance shellfish egg", href: SOLO_PATH, text: "Tell FitLens AI once and it plans around it. AI can make mistakes, so always check labels and ingredients yourself." },
  { kind: "Answer", who: "me", title: "I have a question about food or training", words: "creatine supplement supplements vitamins fasting keto carbs sugar cardio stretching soreness advice explain why", href: SOLO_PATH, text: "Ask FitLens AI in the app. It answers with your own meals, targets and workouts in mind. This search only knows this website." },
  { kind: "Answer", title: "Does FitLens AI replace a trainer?", words: "replace replaces instead substitute job", href: "/for-clients", text: "No. A trainer writes the plan and checks in. FitLens AI helps with the days in between, and works on its own if you have no trainer." },
  { kind: "Answer", title: "Can I take progress photos?", words: "journey photos picture pictures body transformation before after selfie mirror camera compare", href: "/fit", text: "Not yet. Journey Photos is coming soon. Your photos will be stored on your phone, only for you." },
  { kind: "Answer", who: "pro", title: "I want to coach more clients", words: "grow business scale time save manage organised organized workload roster more", href: "/for-trainers", text: "Your clients log their own meals and workouts, you write each plan once, and a daily list shows who needs you." },
  { kind: "Answer", who: "pro", title: "I want help getting started", words: "email contact me interested sign up signup join register newsletter waitlist waiting list updates onboarding call demo", href: "/#trainers-start", text: "Leave your email and we help you start as a trainer. The app is out, so you can also download it and begin now." },
  { kind: "Answer", who: "pro", title: "My clients stop logging", words: "log food dont wont client quit drift adherence accountability engagement motivate inactive ghosting retention", href: "/for-trainers", text: "FitLens AI shows you who went quiet, with a message ready to send. Nothing goes out without your OK." },
  { kind: "Answer", who: "pro", title: "What should I ask in a weekly check-in?", words: "checkin check in form questionnaire template weekly questions client", href: "/guides/client-check-in-questions", text: "Ten questions to copy, and a three-question version for busy weeks." },
];

// Looked for before anything else, as whole words and phrases: "hurt" and "kill myself", never "apple health" or "I hate counting"
const CRISIS: Entry = { kind: "Answer", urgent: true, title: "Please talk to someone now", href: "", text: "If you or someone you know might be in danger, call your local emergency number or a crisis line now, or tell someone you trust. Nobody has to handle this alone." };
const HEALTH: Entry = { kind: "Answer", urgent: true, title: "This needs a person, not an app", href: "", text: "FitLens AI is not medical help. If something hurts, or food, weight or your body worries you, please talk to a doctor or someone you trust. In an emergency, call your local emergency number." };
const SELF = "(my ?self|him ?self|her ?self|them ?sel(f|ves))";
const CRISIS_SAID = [
  /\b(suicid|sucid|suicd|suisid)\w*/, /\bself ?(harm|injur)\w*/, /\b(unalive|kys)\b/, /\boverdos\w*\b(?! on (protein|creatine))/, /\bhow many pills\b/,
  new RegExp(`\\b(kill|hurt|harm|cut|hang)(s|ing|ting)? ${SELF}\\b`), new RegExp(`\\bstarv(e|es|ing) ${SELF} to death\\b`),
  /\b(cut|cuts|cutting) (my|his|her|their) (arm|wrist|leg|thigh)s?\b(?! (fat|day|days|workouts?)\b)/,
  /\b(wants? to|wanted to|wanna|wish i could|ready to|(pills?|ways?|how) to) (just )?(die|be dead|disappear)\b/, /\bwish(es)? \w+ (was|were) dead\b/,
  /\bbetter off (dead|without me)\b/, /\b(nobody|no ?one) (would|will|d) (even )?(miss|notice)\b/,
  /\b(end|ends|ending) (it all|(my|his|her|their) (own )?life)\b/, /\b(take|takes|taking) (my|his|her|their) own life\b|\b(take|taking) my life$/,
  /\b(give|giving|gave|given) up on (my )?life\b/, /\bcant go on( (any ?more|like this|living))?$/, /\bjump(ing)? (off|from) (a|the) (bridge|building|roof)\b/,
  /\b(dont|do not|doesnt|no reason to|not) (want to |wanna )?(live|be alive|exist|be here) ?(any ?more)?$/, /\b(dont|do not|not|never) (want to |wanna )?wake up( (any ?more|again|tomorrow))?$/, /\b(isnt|not) worth living\b/,
];
const HEALTH_SAID = [
  /\b(doctor|medical|medication|medicine|meds|injur(y|ies|ed)|pain|pains|hurt|hurts|hurting|aches?|pregnan(t|cy)|breast ?feeding|diabet(es|ic)|dizzy|dizziness|faint(ed|ing)?|cant breathe|blood pressure|ozempic|wegovy|mounjaro|steroids?)\b/,
  /\bheart (attack|disease|condition|problem)s?\b/, /\bpanic attacks?\b/, /\b(lost|missed|missing|no) (my )?periods?\b/,
  /\bsick\b(?! of)/, /\b(depress(ed|ion)|anxiety)\b/, /(?<!apple )\bhealth (question|problem|issue|condition|advice)s?\b/,
  /\b(disorder(s|ed)?|anorexi[ac]|bulimi[ac]|orthorexi[ac]|ed recovery|binge\w*|binging|purg(e|ing)|laxatives?|vomit\w*)\b/, /\b(throw|throwing|threw) up\b/, new RegExp(`\\bstarv(e|es|ing) ${SELF}\\b`),
  /\b(hate|hates|hating) (my ?self|my (body|weight|looks|stomach|belly)|how i look)\b/, /\b(afraid|scared) (to eat|of (eating|food))\b/,
  // "stop eating" with nothing or only a time after it: "stop eating sugar" is an everyday question
  /\b(cant|cannot) stop eating\b/, /\b(stop|stopped|not|havent|hasnt) (eating|eaten)( (food|anything|completely|altogether|at all))?( ((for|in) (\w+ ){0,3}(hours?|days?|weeks?|months?)|all (day|week)|since \w+|today))?$/,
  // 100 to 799 calories a whole day is too little to answer with a target. "1,500" arrives as "1 500"
  /^(?!.*\b(burn\w*|deficit|less|fewer|more|extra)\b).*(?<!\d )\b[1-7]\d\d (k?cals?|calories?) (a |per |every )?(day|daily)\b/,
];
/** A few of the words people misspell when it matters */
const HEALTH_WORDS = ["pregnant", "pregnancy", "diabetes", "anorexia", "bulimia", "depressed", "depression", "disorder", "injury"];
function urgent(words: string[]): Entry | undefined {
  const said = words.join(" ");
  if (CRISIS_SAID.some((phrase) => phrase.test(said))) return CRISIS;
  if (HEALTH_SAID.some((phrase) => phrase.test(said)) || words.some((word) => word.length > 5 && HEALTH_WORDS.some((w) => almost(word, w)))) return HEALTH;
}

const PAGES: Entry[] = [
  { kind: "Page", who: "me", title: "FitLens AI for you", words: "calorie counter calories macros nutrition tracker photo food scanner solo alone own myfitnesspal mfp FitLens AI", href: SOLO_PATH, text: "Count calories and protein from a photo, with targets for your goal." },
  { kind: "Page", who: "me", title: "Workout app", words: "exercise gym home training routine program dumbbell plan fitness", href: "/workout-app", text: "Ready-made plans for home, dumbbells or the gym." },
  { kind: "Page", who: "me", title: "For clients", words: "my trainer code join invited client", href: "/for-clients", text: "What you get when your trainer sends you a code." },
  { kind: "Page", title: "FIT: streaks, milestones and recaps", words: "medals awards badges streak freeze journey recap milestones motivation", href: "/fit", text: "How everyday logging turns into progress you can see." },
  { kind: "Page", who: "pro", title: "FitLens AI for Trainers", words: "coach coaching personal trainer pt software client management dashboard nutrition tracking", href: "/for-trainers", text: "See what clients eat and who needs you today." },
  { kind: "Page", who: "pro", title: "Meal plans for clients", words: "meal plan nutrition plan diet plan builder template", href: "/meal-plan-app-for-personal-trainers", text: "Write a plan once and share it with every client it suits." },
  { kind: "Page", who: "pro", title: "Workout plans for clients", words: "program builder workout plan programming exercise library", href: "/workout-plans", text: "Build plans from 650+ exercises and see every set." },
  { kind: "Page", who: "pro", title: "AI assistant for trainers", words: "artificial intelligence chatgpt assistant draft pdf import automate", href: "/ai-for-personal-trainers", text: "It drafts plans and answers questions about clients. You approve." },
  { kind: "Page", who: "pro", title: "Free app for personal trainers", words: "free plan pricing price cost compare software cheap", href: "/free-app-for-personal-trainers", text: "What is free for up to 5 clients, next to five other apps." },
  { kind: "Page", who: "pro", title: "Trainerize alternative", words: "abc trainerize truecoach everfit pt distinction versus vs compare comparison switch competitor", href: "/compare/trainerize-alternative", text: "FitLens AI and Trainerize, side by side." },
  { kind: "Page", title: "Macro calculator", words: "tdee bmr macros calories protein carbs fat deficit maintenance targets calculate work out", href: "/macro-calculator", text: "Daily calories, protein, carbs and fat, ready to copy for a client." },
  { kind: "Page", title: "Get the app", words: "download install iphone android app store google play ios apk", href: "/#get-app", text: "On the App Store and Google Play." },
  { kind: "Page", title: "Contact and support", words: "interested newsletter updates question ask contact email help support bug problem broken not working talk human feedback password login", href: "/support", text: "Write to the FitLens AI team." },
  { kind: "Page", title: "Delete your account", words: "remove cancel close erase data account unsubscribe", href: "/delete-account", text: "In the app, or by email." },
  { kind: "Page", title: "Privacy Policy", words: "privacy data gdpr share sell personal information security safe", href: "/privacy-policy", text: "What FitLens AI keeps, and why." },
  { kind: "Page", title: "Terms of Service", words: "terms legal conditions rules agreement age old kids child", href: "/terms", text: "The terms for using FitLens AI." },
];

const soloPages = [SOLO_PATH, "/workout-app", "/for-clients"];
const proPages = ["/macro-calculator", "/free-app-for-personal-trainers", "/workout-plans", "/meal-plan-app-for-personal-trainers", "/compare/trainerize-alternative"];
const whoOf = (path: string): Who | undefined => (soloPages.includes(path) ? "me" : proPages.includes(path) ? "pro" : undefined);

export const ENTRIES: Entry[] = [
  ...GOALS,
  ...PAGES,
  // The solo page first: its short answers win a draw
  ...([SOLO_PATH, ...Object.keys(FAQS).filter((path) => path !== SOLO_PATH), "/fit"] as (keyof typeof FAQS | "/fit")[]).flatMap((path) =>
    (path === "/fit" ? FIT_FAQS : FAQS[path]).map(({ q, a }): Entry => ({ kind: "Answer", title: q, text: a, href: `${path}#${answerId(q)}`, who: whoOf(path) })),
  ),
  ...GUIDES.map((g): Entry => ({ kind: "Guide", title: g.title, text: g.description, href: `/guides/${g.slug}`, who: "pro" })),
  ...featureGroups.flatMap((group) =>
    group.features.map((f): Entry => ({ kind: "In the app", title: f.name, text: f.body, href: "/#features", who: group.title === "For trainers" ? "pro" : undefined })),
  ),
];

// The app screen beside an answer: the answer's own, or its page's. No picture where none belongs
const SCREENS: Record<string, string> = {
  "I want to lose weight": "calories", "Does it work with Apple Health?": "steps", "I want to build muscle": "bench-press", "I want to eat more protein": "protein",
  "I don't know where to start": "all-plans", "I'm too busy to track food": "scan-barcode", "What should I eat tonight?": "dinner-idea",
  "I have a food allergy": "ai", "I have a question about food or training": "ask-protein", "Can I take progress photos?": "photos-hint2",
  "I want to coach more clients": "t-dash", "My clients stop logging": "t-jobs", "What should I ask in a weekly check-in?": "chat",
  "Can AI write the meal plan for me?": "t-plan", "Can I work out at home without equipment?": "all-plans",
  "Photo meal logging": "meal", "Describe a meal": "type-a-meal", "Meal plans": "calendar", "Water tracking": "water", "Ready-made plans": "all-plans",
  "Guided workouts": "goblet", "Rest and set timers": "rest-timer", "Workout history": "workout-log", Steps: "steps", Sleep: "sleep", "Weight trends": "weigh-in",
  Streaks: "my-streak", "Journey and medals": "awards", "Weekly and monthly recaps": "recap", "Direct chat": "chat", "Private squads": "squad-feed", Leaderboard: "leaderboard",
  "FitLens AI assistant": "t-ai", "Daily attention queue": "t-dash", "Client snapshots": "t-client", "Meal review": "t-review", "Workout plan builder": "t-build",
  "Your demo videos": "t-video", "Workout analytics": "t-training",
};
const PAGE_SCREENS: Record<string, string> = {
  "/": "home", [SOLO_PATH]: "calories", "/workout-app": "plan-day", "/for-clients": "my-trainer", "/fit": "journey", "/for-trainers": "t-clients",
  "/meal-plan-app-for-personal-trainers": "t-plans", "/workout-plans": "t-build", "/ai-for-personal-trainers": "t-ai", "/free-app-for-personal-trainers": "t-client", "/compare/trainerize-alternative": "t-analytics",
  "/guides/client-check-in-questions": "chat", "/guides/track-client-nutrition": "t-meals", "/guides/ai-calorie-counter-accuracy": "meal", "/guides/food-diary-vs-photo-logging": "timeline",
};
export function screenOf(entry: Entry): string | undefined {
  const name = SCREENS[entry.title] ?? (entry.kind === "In the app" ? undefined : PAGE_SCREENS[entry.href.split("#")[0]]);
  return name && `${name}-u`;
}

/** What to offer before anything is typed, and after an answer */
export const IDEAS: Record<Who, string[]> = {
  me: ["I want to lose weight", "I want to build muscle", "What should I eat tonight?", "I don't know where to start", "Is it free?"],
  pro: ["I want to coach more clients", "My clients stop logging", "Can AI write the meal plan for me?", "What should I ask in a weekly check-in?", "Do my clients pay?"],
};

const fold = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f'\u2019]/g, "");
const wordsOf = (s: string) => fold(s).split(/[^a-z0-9]+/).filter(Boolean);

// Words that say nothing about what somebody wants
const FILLER = new Set("a an the i im is it its am are was be been do does did done to of for on in at by with and or but my me you your we our can could would should will want wanna need like get got have has how what whats when where which who why there this that these those please about any some if so just really use using app lens ai while very also after tell show find help make thing things im ive id dont cant am being into from much many every".split(" "));
const [BRAND] = wordsOf("FitLens AI");
FILLER.add(BRAND);

// One meaning, many words
const SAME = [
  "price pricing cost costs pay paid payment fee money charge subscription expensive cheap free",
  "phone iphone ios apple android samsung google",
  "delete remove cancel erase close",
  "workout workouts exercise exercises training train gym lift lifting",
  "meal meals food eat eating ate diet nutrition",
  "coach trainer pt",
  "accurate accuracy precise correct wrong right trust",
  "private privacy secure security safe data",
  "client clients customer customers",
  "weight weigh scale kg kilos pounds lbs",
  "offline signal internet wifi connection",
  "steps walk walking walks run running",
].map((line) => line.split(" "));

// The one answer to these words, wherever else they appear
const THE_ANSWER: Record<string, string> = { "How much does FitLens AI cost?": "price prices pricing cost costs subscription expensive money refund refunds", "I want help getting started": "email contact interested", "Is it free?": "limit limits limited unlimited" };

/** One letter wrong, missing, extra or swapped */
function almost(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 1 || a[0] !== b[0]) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  const [x, y] = [a.slice(i), b.slice(i)];
  return x.slice(1) === y.slice(1) || x === y.slice(1) || x.slice(1) === y || (x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2));
}

type Indexed = { entry: Entry; title: string[]; words: string[]; text: string[] };
const INDEX: Indexed[] = ENTRIES.map((entry) => ({ entry, title: wordsOf(entry.title).filter((w) => w !== BRAND), words: wordsOf(entry.words ?? ""), text: wordsOf(entry.text) }));

/** How well one word fits a list of words: the word itself, its beginning, or a typing mistake */
function fits(word: string, list: string[]) {
  let best = 0;
  for (const w of list) {
    if (w === word) return 1;
    if (word.length >= 3 && w.startsWith(word)) best = Math.max(best, 0.8);
    else if (w.length >= 4 && word.startsWith(w) && word.length - w.length <= 2) best = Math.max(best, 0.7);
    else if (word.length >= 5 && almost(word, w)) best = Math.max(best, 0.6);
  }
  return best;
}

export function search(query: string, who: Who = "me", limit = 6): Entry[] {
  const all = wordsOf(query);
  const meant = all.filter((w) => !FILLER.has(w));
  const asked = meant.length ? meant : all;
  if (!asked.length || query.trim().length < 2) return [];
  const person = urgent(all);
  if (person) return [person];
  const exact = all.join(" ");

  let found = INDEX.map(({ entry, title, words, text }) => {
    let score = 0, matched = 0, best = 0;
    for (const word of asked) {
      const alike = SAME.filter((group) => group.includes(word)).flat();
      const s = Math.max(
        THE_ANSWER[entry.title]?.split(" ").includes(word) ? 8 : 0,
        5 * fits(word, title),
        4 * fits(word, words),
        1.5 * fits(word, text),
        alike.some((w) => title.includes(w)) ? 3 : 0,
        alike.some((w) => words.includes(w)) ? 2 : 0,
      );
      if (s) matched++;
      best = Math.max(best, s);
      score += s;
    }
    // One word is often the name of a page
    if (asked.length === 1 && entry.kind === "Page" && fits(asked[0], title)) score *= 2.5;
    // A long sentence needs one clear word, a short search most of its words
    const share = matched / asked.length;
    if (share < 0.5 && !(asked.length > 2 && best >= 4)) return { entry, score: 0 };
    score *= Math.sqrt(share);
    if (title.join(" ") === exact) score += 20;
    if (entry.kind === "Answer") score *= 1.25;
    if (entry.kind === "In the app") score *= 0.8;
    if (entry.who) score *= entry.who === who ? 1.3 : 0.7;
    return { entry, score };
  })
    .filter((r) => r.score >= 2)
    .sort((a, b) => b.score - a.score);

  // Trainer pages stay out of the way of somebody who is not asking about trainers
  if (who === "me" && !all.some((w) => /^(train(er|ers|erize)|coach|coaching|clients?|pt)$/.test(w))) {
    const own = found.filter((r) => r.entry.who !== "pro");
    if (own.length) found = own;
  }
  const top = found[0]?.score ?? 0;
  // The same question is on several pages: keep the one for this visitor
  const seen = new Set<string>();
  return found
    .filter(({ entry, score }) => score >= top * 0.35 && !seen.has(entry.title) && seen.add(entry.title))
    .slice(0, limit)
    .map((r) => r.entry);
}

const PRO_PAGES = ["/for-trainers", "/ai-for-personal-trainers", "/guides", ...proPages];
export const whoReads = (path: string): Who => (PRO_PAGES.some((p) => path === p || path.startsWith(`${p}/`)) ? "pro" : "me");
