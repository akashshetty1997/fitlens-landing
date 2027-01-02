import { SOLO_PATH, SUPPORT_EMAIL } from "./site.ts";

// Every page's questions and answers, in one place: the pages show them, their FAQ schema
// repeats them and the site search answers with them (lib/search.ts).

export type Faq = { q: string; a: string; link?: { href: string; text: string } };

/** Where an answer is on its page */
export const answerId = (q: string) => q.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const FAQS = {
  "/": [
    {
      q: "What is FitLens AI?",
      a: "FitLens AI is an all-in-one fitness app. It keeps your meals, workouts, steps, sleep and weight in one place, and you can use it on your own or with your personal trainer. It isn't related to the other apps called FitLens AI, such as posture or body-scan apps.",
    },
    {
      q: "Can I use FitLens AI without a trainer?",
      a: "Yes. You get daily targets for your goal, meal logging from a photo or a sentence, ready-made workout plans, steps, sleep and weight, and FitLens AI to answer your food and training questions. You can add a trainer later with their code.",
    },
    {
      q: "How much does FitLens AI cost?",
      a: "On your own it's free, with a daily limit on the AI: 10 AI meal logs for now, and a set number of assistant messages. A trainer's clients never pay. Trainers coach up to 5 clients free. Early trainers who were given 10 free clients keep them. Paid plans haven't been announced yet. Coaching more than 5? Email contact@usefitlens.com and we'll add room for more.",
    },
    {
      q: "How accurate is the AI?",
      a: "FitLens AI estimates each meal ingredient by ingredient, and you can fix a food or an amount before you log it. Treat the numbers as good estimates, not medical advice.",
    },
    {
      q: "Where do my steps and sleep come from?",
      a: "From Apple Health on iPhone or Health Connect on Android, if you choose to connect it. FitLens AI only reads them, and your trainer sees them only if you share them.",
    },
    {
      q: "I'm a personal trainer. How does FitLens AI help me coach more clients?",
      a: "Your clients log their meals and workouts themselves, you write each plan once, and a daily list shows who needs you. That time goes back into coaching, or into taking on more clients.",
    },
    {
      q: "Is FitLens AI on iPhone and Android?",
      a: "Yes. FitLens AI is on the App Store for iPhone and on Google Play for Android phones.",
    },
    {
      q: "What happens to my data?",
      a: "It's stored securely, never sold, and never used for advertising. You can delete your account and data at any time from the app.",
    },
  ],
  "/free-app-for-personal-trainers": [
    {
      q: "Is there a free app for personal trainers to track client meals and workouts?",
      a: "Yes. FitLens AI is free for trainers coaching up to 5 clients. Clients log meals with a photo or a typed description and follow your workout plans set by set. It runs on iPhone and Android.",
    },
    {
      q: "I joined early with 10 free clients. Do I keep them?",
      a: "Yes. Early trainers who were given 10 free clients keep them. New trainers currently start with 5.",
    },
    {
      q: "Do my clients pay?",
      a: "No. Clients always use FitLens AI for free.",
    },
    {
      q: "What if I coach more than 5 clients?",
      a: `Email ${SUPPORT_EMAIL} and we'll add room for more. If you need a published price above 5 clients today, another app on this page may suit you better.`,
    },
    {
      q: "Is there a waitlist?",
      a: "No. Download FitLens AI from the App Store or Google Play, create a trainer account and share your trainer code with your clients.",
    },
  ],
  "/workout-plans": [
    {
      q: "Can I add my own exercises?",
      a: "Yes. If an exercise isn't in the library of more than 650, add it with your own name, instructions and photo. Your custom exercises are only visible to you and your clients.",
    },
    {
      q: "Can I record a demo video for an exercise?",
      a: "Yes, or use a video you already have online. Your client sees a Coach's demo button on that exercise during the workout.",
    },
    {
      q: "What happens when I edit a plan a client is already following?",
      a: "Your changes apply from the client's next workout. Workouts they have already logged keep the targets they were done against, so their history stays accurate.",
    },
    {
      q: "Can clients log weights and reps without signal in the gym?",
      a: "Yes. Every set is saved on the phone first and sent when the connection is back, so a dead spot in the gym never loses a set.",
    },
    {
      q: "Do clients have to pay for workouts?",
      a: "No. Clients always use FitLens AI for free, including every workout plan you share with them.",
    },
  ],
  "/meal-plan-app-for-personal-trainers": [
    {
      q: "Is there a free meal plan app for personal trainers?",
      a: "Yes. FitLens AI is free for trainers coaching up to 5 clients, meal plans included. Clients always use it for free, on iPhone and Android.",
    },
    {
      q: "Can I use one meal plan for several clients?",
      a: "Yes. Save the plan once, then choose as many clients as you like. You can take it away from someone later.",
    },
    {
      q: "Can I create custom meal plans for each client?",
      a: "Yes. Use your own foods and portions, set the numbers for each meal, and give the plan to that client only. To make meal planning quicker, copy one day to the rest of the week.",
    },
    {
      q: "Can I turn a PDF meal plan into an editable plan?",
      a: "Yes. Attach a PDF of up to 20 pages to the FitLens AI assistant and it becomes an editable plan. The PDF is deleted once it has been read.",
    },
    {
      q: "Can AI write the meal plan for me?",
      a: "It can write a draft that fits the client's calorie and macro targets and avoids the allergies you have listed. You edit it, and nothing reaches a client until you share it. The numbers are estimates.",
    },
    {
      q: "How do I know if a client follows the plan?",
      a: "Clients log what they ate, with one tap for a planned meal or a photo for anything else. You see each meal next to the targets you set.",
    },
  ],
  "/compare/trainerize-alternative": [
    {
      q: "Is Trainerize free?",
      a: "Trainerize has a permanent free plan for one coaching client, and a 30-day trial with unlimited clients and no credit card. After the trial the account goes back to the free plan. Add-ons are not part of the trial.",
    },
    {
      q: "Is FitLens AI free?",
      a: "Yes, for trainers coaching up to 5 clients. Clients always use FitLens AI for free. Early trainers who were given 10 free clients keep them. Paid plans haven't been announced yet.",
    },
    {
      q: "Does Trainerize have AI meal photo tracking?",
      a: "Yes, through FitMetrics, an add-on for paid plans: $149 a month plus $0.10 per AI action, and analysing a meal photo is one action. Every Trainerize plan includes a photo food journal, which is a visual log without AI estimates.",
    },
    {
      q: "Is FitLens AI on iPhone?",
      a: "Yes. FitLens AI is on the App Store for iPhone and on Google Play for Android. Trainerize is on iPhone, Android and the web.",
    },
    {
      q: "Can FitLens AI take client payments or bookings?",
      a: "No. FitLens AI has no payments, session booking or class scheduling. Trainerize offers those in its Business add-on.",
    },
    {
      q: "Can I move my Trainerize programs to FitLens AI?",
      a: "There is no direct import from Trainerize. If you have a program or meal plan as a PDF, the FitLens AI assistant turns it into an editable plan (up to 20 pages). Clients join with your trainer code.",
    },
    {
      q: "Is FitLens AI cheaper than Trainerize?",
      a: "For up to 5 clients, FitLens AI costs nothing, AI meal photos included. Pricing above 5 clients isn't public yet, so a fair comparison at 20 or 50 clients isn't possible today.",
    },
  ],
  "/macro-calculator": [
    {
      q: "Can I change a client's macros?",
      a: "Yes. Treat the calculator's numbers as a first guess, because two people with the same details can burn different amounts. Watch the weekly average weight, and adjust the calories if it isn't moving as planned.",
    },
    {
      q: "Why does the calculator sometimes take off less than 500 calories?",
      a: "For a smaller or less active person, taking off 500 could go below what the body burns at rest, or below 1,200. The calculator stops before that and tells you.",
    },
    {
      q: "Who should not use the macro calculator?",
      a: "Anyone under 18, pregnant or breastfeeding, or anyone who has had an eating disorder. With a medical condition such as diabetes or kidney disease, ask a doctor or dietitian for the numbers.",
    },
  ],
  "/for-clients": [
    { q: "Do I have to pay?", a: "No. Clients always use FitLens AI for free." },
    {
      q: "What does my trainer see?",
      a: "The meals, workouts and weight you log, and your steps and sleep if you choose to share them from Apple Health or Health Connect.",
    },
    {
      q: "What if I miss a day?",
      a: "Streak Freeze can save your streak automatically, for free. It covers one missed day, then resets after a week.",
    },
    {
      q: "I don't have a trainer. Can I still use it?",
      a: "Yes. You get daily targets, AI meal logging and the FitLens AI help buddy.",
      link: { href: SOLO_PATH, text: "See FitLens AI on its own" },
    },
  ],
  [SOLO_PATH]: [
    { q: "How do I start?", a: "Download FitLens AI, create your account and tell it your goal. Your daily targets are ready straight away." },
    { q: "Is it free?", a: "Yes. With a free account you get up to 10 AI meal logs a day right now, plus a daily number of messages with the assistant. These limits can change." },
    {
      q: "What can I ask FitLens AI?",
      a: "Anything about food and your habits: are you eating enough protein, what to eat tonight, how your week went. It answers with your own meals and targets.",
    },
    {
      q: "Does it work with Apple Health?",
      a: "Yes. Steps and sleep come from Apple Health on iPhone, or Health Connect on Android. FitLens AI only reads them.",
    },
    { q: "Is the AI medical advice?", a: "No. It's a help buddy for food and habits. For anything medical, talk to a doctor." },
  ],
  "/workout-app": [
    { q: "Is it free?", a: "Yes. FitLens AI is free to download and use on your own, on iPhone and Android." },
    {
      q: "Which plan should I pick?",
      a: "The app asks where you train and what you have, then shows one plan. New to the gym? It picks First gym. You can look at every day of a plan before you start it.",
    },
    { q: "Can I work out at home without equipment?", a: "Yes. The At home plan needs nothing but the floor: three days a week, about 20 minutes each." },
    { q: "What if a machine is taken?", a: "Tap Swap and pick a similar exercise. The rest of your workout stays the same." },
    { q: "Does it work without signal in the gym?", a: "Yes. Every set is saved on your phone first and sent when the connection is back." },
    { q: "What if something hurts?", a: "Stop. The plans are general fitness, not medical advice. If you have an injury or a health condition, talk to a doctor before you start." },
  ],
} satisfies Record<string, Faq[]>;
