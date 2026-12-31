export type FeatureGroup = { title: string; features: { name: string; body: string }[] };

// Every feature in the app today, grouped. The home page lists and counts them, and the site search finds them.
export const featureGroups: FeatureGroup[] = [
  {
    title: "Meals",
    features: [
      { name: "Photo meal logging", body: "Snap a plate; FitLens AI estimates calories and macros." },
      { name: "Describe a meal", body: "Type what you ate in one sentence instead." },
      { name: "Daily targets", body: "Calories, protein, carbs and fat, from your goal or your trainer." },
      { name: "Meal plans", body: "From FitLens AI or your trainer, around what you eat." },
      { name: "Water tracking", body: "Daily water against a goal, in a tap." },
    ],
  },
  {
    title: "Workouts",
    features: [
      { name: "Ready-made plans", body: "At home, dumbbells, first gym and more. Pick one and start." },
      { name: "Guided workouts", body: "One set at a time, with your weight and reps." },
      { name: "Rest and set timers", body: "A rest countdown and a timer for every set." },
      { name: "Exercise swaps", body: "Swap for a similar exercise when a machine is taken." },
      { name: "650+ exercises", body: "Search by muscle or equipment, with illustrations." },
      { name: "Workout history", body: "Every session, set by set." },
    ],
  },
  {
    title: "Body and habits",
    features: [
      { name: "Steps", body: "From Apple Health or Health Connect, by hour, week and month." },
      { name: "Sleep", body: "Last night and your usual, from your phone's health app." },
      { name: "Weight trends", body: "Weigh-ins and trends, not just today's number." },
      { name: "Streaks", body: "One logged meal keeps it going. Streak Freeze covers a missed day." },
      { name: "Journey and medals", body: "Your milestones and records, kept in one place." },
      { name: "Weekly and monthly recaps", body: "What you did, without the guilt." },
    ],
  },
  {
    title: "Together",
    features: [
      { name: "Direct chat", body: "One-to-one messages between trainer and client." },
      { name: "Share meals in chat", body: "Send a meal straight into the conversation." },
      { name: "Shared tasks and habits", body: "To-dos either side can add, ticked off in the app or chat." },
      { name: "Private squads", body: "A group feed for a trainer's clients." },
      { name: "Leaderboard", body: "Friendly competition inside your squad." },
      { name: "Reactions and comments", body: "Cheer each other on." },
      { name: "Reminders and notifications", body: "Nudges to log, plus alerts you choose." },
    ],
  },
  {
    title: "For trainers",
    features: [
      { name: "FitLens AI assistant", body: "Ask how a client's week went, or get a plan draft you edit and assign." },
      { name: "PDF plan import", body: "Turn a PDF program or meal plan into an editable plan." },
      { name: "Daily attention queue", body: "Clients who stop logging or miss targets, ranked by urgency." },
      { name: "Client snapshots", body: "Adherence, weight trend, targets and notes on one screen." },
      { name: "Meal review", body: "Check each meal's photo and macros, correct them, then verify." },
      { name: "Workout plan builder", body: "Sets, reps, weight and rest, with your own exercises too." },
      { name: "Your demo videos", body: "Record a demo or paste a YouTube or Vimeo link." },
      { name: "Templates and duplicates", body: "Start from a template or copy a plan you wrote." },
      { name: "Coaching style and rules", body: "Set how strict alerts are and what counts as off track." },
      { name: "Workout analytics", body: "Who's training consistently and how their strength is moving." },
      { name: "Private client notes", body: "Notes only you can see, kept with each client." },
      { name: "Trainer code", body: "Clients join your roster with one code." },
    ],
  },
  {
    title: "Account and privacy",
    features: [
      { name: "Sign in with Apple or Google", body: "Or email and password." },
      { name: "Dark mode", body: "Light or dark, like the rest of your phone." },
      { name: "Report and block", body: "Built in for chat and squads." },
      { name: "Shake to report a problem", body: "Send us a note and screenshot from any screen." },
      { name: "Delete your account", body: "Any time, from the app." },
      { name: "No ads", body: "Data is never sold or used for advertising." },
    ],
  },
];
