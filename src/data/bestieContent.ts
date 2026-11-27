// ============================================================================
// CUSTOMIZE YOUR BESTIE WEBSITE HERE!
// Edit any text, questions, roasts, or museum polaroids below.
// Visitors can also personalize the bestie's name & polaroids live in the app!
// ============================================================================

export const DEFAULT_BESTIE_NAME = 'Bestie';

export interface QuizOption {
  id: string;
  text: string;
  isCorrect: boolean;
  reaction: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  subtitle: string;
  options: QuizOption[];
}

export const VERIFICATION_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    prompt: 'Whenever we go to Momos Mafia? What do we regularly have there? Which snack?',
    subtitle: 'Question 1 of 5 · Essential Culinary Memory Test',
    options: [
      {
        id: 'a',
        text: 'gravy momos',
        isCorrect: true,
        reaction: 'Correct! Gravy momos at Momos Mafia is an absolute non-negotiable tradition.',
      },
      {
        id: 'b',
        text: 'pizza',
        isCorrect: false,
        reaction: 'Pizza? At Momos Mafia?! Absolute betrayal of our food protocol!',
      },
      {
        id: 'c',
        text: 'French fries',
        isCorrect: false,
        reaction: 'Fries are fine, but not the legendary Momos Mafia specialty.',
      },
      {
        id: 'd',
        text: 'burger',
        isCorrect: false,
        reaction: 'Burger? Who goes to Momos Mafia for burgers?!',
      },
    ],
  },
  {
    id: 'q2',
    prompt: 'Which ice cream does Ayushi like the most?',
    subtitle: 'Question 2 of 5 · Essential Ice Cream Lore',
    options: [
      {
        id: 'a',
        text: 'Coffee bar',
        isCorrect: false,
        reaction: 'Coffee bar is nice, but not the absolute favorite!',
      },
      {
        id: 'b',
        text: 'Froster stick',
        isCorrect: false,
        reaction: 'Froster stick is a classic, but keep guessing!',
      },
      {
        id: 'c',
        text: 'choco pie ice cream',
        isCorrect: false,
        reaction: 'Choco pie ice cream is delicious, but there is one even better!',
      },
      {
        id: 'd',
        text: 'Amul Oreo ice cream',
        isCorrect: true,
        reaction: 'Correct! Amul Oreo ice cream is Ayushi\'s absolute #1 favorite!',
      },
    ],
  },
  {
    id: 'q3',
    prompt: 'Which class will Ayushi bunk for me?',
    subtitle: 'Question 3 of 5 · Ultimate Loyalty Test',
    options: [
      {
        id: 'a',
        text: 'Behavior Science',
        isCorrect: false,
        reaction: 'Behavior Science? Nope, keep guessing!',
      },
      {
        id: 'b',
        text: 'EVS',
        isCorrect: false,
        reaction: 'EVS is tempting, but not the one!',
      },
      {
        id: 'c',
        text: 'GMT Lab',
        isCorrect: true,
        reaction: 'Correct! GMT Lab is 100% getting bunked!',
      },
      {
        id: 'd',
        text: 'French',
        isCorrect: false,
        reaction: 'French? Bonjour, but no!',
      },
    ],
  },
  {
    id: 'q4',
    prompt: 'Which thing does Ayushi not like about me?',
    subtitle: 'Question 4 of 5 · Honest Confession',
    options: [
      {
        id: 'a',
        text: 'smoking',
        isCorrect: true,
        reaction: 'Oof, definitely not a fan of this one!',
      },
      {
        id: 'b',
        text: 'class bunk',
        isCorrect: true,
        reaction: 'Classic habit getting questioned here!',
      },
      {
        id: 'c',
        text: 'yapping',
        isCorrect: true,
        reaction: 'Too much talking?! Guilty as charged.',
      },
    ],
  },
  {
    id: 'q5',
    prompt: 'Which soft drink does Ayushi like the most?',
    subtitle: 'Question 5 of 5 · Beverage Lore',
    options: [
      {
        id: 'a',
        text: 'Diet Coke',
        isCorrect: true,
        reaction: 'Correct! Diet Coke is Ayushi\'s absolute #1 favorite soft drink!',
      },
      {
        id: 'b',
        text: 'Pepsi',
        isCorrect: false,
        reaction: 'Nope! Not Pepsi.',
      },
      {
        id: 'c',
        text: 'Fanta',
        isCorrect: false,
        reaction: 'Not Fanta!',
      },
      {
        id: 'd',
        text: 'Coca-Cola',
        isCorrect: false,
        reaction: 'Regular Coca-Cola? Close, but she prefers Diet Coke!',
      },
      {
        id: 'e',
        text: 'Coke',
        isCorrect: false,
        reaction: 'Too vague! She\'s specifically a Diet Coke fan.',
      },
    ],
  },
];

export interface PolaroidExhibit {
  id: string;
  title: string;
  year: string;
  category: 'Chaos' | 'Cozy' | 'Caffeine';
  image: string;
  frontTag: string;
  caption: string;
  curatorNote: string;
  tapeColor: string;
  tiltDeg: number;
}

export const MUSEUM_EXHIBITS: PolaroidExhibit[] = [
  {
    id: 'exhibit-01',
    title: 'The Emotional Support Iced Drink Summit',
    year: 'Exhibit 01 · Caffeine Wing',
    category: 'Caffeine',
    image: '/src/assets/images/museum_iced_coffee_1795711374378.jpg',
    frontTag: 'Mandatory Daily Fuel',
    caption: 'Spending $8 on iced drinks so we have the mental strength to complain about being tired.',
    curatorNote: 'Status: Clinked glasses for 45 seconds to get the right angle while the ice melted.',
    tapeColor: '#FFD6E8',
    tiltDeg: -2.2,
  },
  {
    id: 'exhibit-02',
    title: 'Highway 101 Unlicensed World Tour',
    year: 'Exhibit 02 · Chaos Wing',
    category: 'Chaos',
    image: '/src/assets/images/museum_car_karaoke_1795711374040.jpg',
    frontTag: 'Zero Vocal Training',
    caption: 'Screaming every high note like we are headlining a stadium instead of looking for parking.',
    curatorNote: 'Witnesses reported two hairbrushes used as microphones and 14 missed highway exits.',
    tapeColor: '#FFF099',
    tiltDeg: 1.8,
  },
  {
    id: 'exhibit-03',
    title: 'The "We Only Need Milk" Grocery Incident',
    year: 'Exhibit 03 · Chaos Wing',
    category: 'Chaos',
    image: '/src/assets/images/museum_grocery_chaos_1795711374189.jpg',
    frontTag: 'Cart Full Of Snacks',
    caption: 'Walked in for one single essential item. Walked out with 9 bags of chips, flowers, and 3 tubs of ice cream.',
    curatorNote: 'Curator note: Still forgot to buy the milk.',
    tapeColor: '#CBEFFF',
    tiltDeg: -1.4,
  },
  {
    id: 'exhibit-04',
    title: '3 AM Blanket Fort Headquarters',
    year: 'Exhibit 04 · Cozy Wing',
    category: 'Cozy',
    image: '/src/assets/images/museum_sleepover_snacks_1795711374880.jpg',
    frontTag: 'Peak Slumber Engineering',
    caption: 'Face masks on, popcorn everywhere, solving everyone else\'s life problems at 3:17 AM.',
    curatorNote: 'Architects later agreed no actual sleep occurred inside this structure.',
    tapeColor: '#E6DEFF',
    tiltDeg: 2.4,
  },
  {
    id: 'exhibit-05',
    title: 'Zero-Plan Photobooth Takeover',
    year: 'Exhibit 05 · Chaos Wing',
    category: 'Chaos',
    image: '/src/assets/images/museum_photobooth_poses_1795711376211.jpg',
    frontTag: '4 Frames, 0 Normal Faces',
    caption: 'Agreed on "one cute normal photo" and then panicked into heart sunglasses when the 3-second timer started.',
    curatorNote: 'All 4 strips are currently taped to a fridge somewhere.',
    tapeColor: '#FFD6E8',
    tiltDeg: -1.9,
  },
  {
    id: 'exhibit-06',
    title: 'Main Character Golden Hour Picnic',
    year: 'Exhibit 06 · Cozy Wing',
    category: 'Cozy',
    image: '/src/assets/images/museum_picnic_sunset_1795711375787.jpg',
    frontTag: 'Certified Core Memory',
    caption: 'Strawberries, iced matcha, wildflowers, and pretending we are in a coming-of-age indie film.',
    curatorNote: 'Bugs were politely asked to leave; only 60% complied.',
    tapeColor: '#CCF5DF',
    tiltDeg: 1.5,
  },
];

export interface RoastItem {
  id: number;
  text: string;
  heatLabel: string;
  emoji: string;
}

export const ROAST_LIST: RoastItem[] = [
  {
    id: 1,
    text: 'You treat "I\'m 5 minutes away" like a creative writing prompt rather than a measurement of time.',
    heatLabel: 'Mild & True',
    emoji: '⏰',
  },
  {
    id: 2,
    text: 'Your browser has 48 tabs open right now, three of them are playing mystery music, and you refuse to close a single one.',
    heatLabel: 'Browser Crime',
    emoji: '💻',
  },
  {
    id: 3,
    text: 'You will calmly ignore a 2-word text for 18 hours and then send a 7-minute voice note that starts with "Okay so don\'t get mad—"',
    heatLabel: 'Podcast Host',
    emoji: '🎙️',
  },
  {
    id: 4,
    text: 'You buy an $8 iced matcha as a "little treat" for surviving the exact minor inconvenience you created 10 minutes ago.',
    heatLabel: 'CFO Of Treats',
    emoji: '🧋',
  },
  {
    id: 5,
    text: 'Your camera roll is 12% selfies, 8% aesthetic sunsets, and 80% unhinged screenshots you swore you\'d delete.',
    heatLabel: 'Storage Full',
    emoji: '📸',
  },
  {
    id: 6,
    text: 'You say "I\'m saving money this month" and then immediately get hypnotized by a cute ceramic mug with a frog on it.',
    heatLabel: 'Impulse Legend',
    emoji: '🐸',
  },
  {
    id: 7,
    text: 'You give the most brilliant, therapist-level life advice to everyone else while your own sleep schedule looks like a crypto chart.',
    heatLabel: '3 AM Philosopher',
    emoji: '🌙',
  },
  {
    id: 8,
    text: 'Every time you say "Wait, remind me to tell you something," we both know that memory is gone until next Tuesday.',
    heatLabel: 'Goldfish Brain',
    emoji: '🐟',
  },
  {
    id: 9,
    text: 'You put "drink water" on your to-do list just so you can feel the rush of crossing something off.',
    heatLabel: 'Productivity Icon',
    emoji: '✅',
  },
  {
    id: 10,
    text: 'You take 45 minutes to pick a restaurant and then order the exact same chicken tenders you ordered in 2019.',
    heatLabel: 'Culinary Explorer',
    emoji: '🍟',
  },
  {
    id: 11,
    text: 'Your phone battery stays at 4% purely out of stubbornness and adrenaline.',
    heatLabel: 'Living On Edge',
    emoji: '🪫',
  },
  {
    id: 12,
    text: 'You say "I\'m literally not even dramatic" right before recounting a mild grocery store interaction like it\'s a Christopher Nolan film.',
    heatLabel: 'Oscar Worthy',
    emoji: '🎬',
  },
  {
    id: 13,
    text: 'You carry three lip balms in your bag at all times and still somehow lose all three inside your own pocket.',
    heatLabel: 'Magic Trick',
    emoji: '💄',
  },
  {
    id: 14,
    text: 'Your "quick 15-minute power nap" is legally classified as a seasonal hibernation.',
    heatLabel: 'Sleep Champion',
    emoji: '🛌',
  },
  {
    id: 15,
    text: 'You will hike 4 miles for an iced coffee but complain like a Victorian ghost if you have to carry groceries up one flight of stairs.',
    heatLabel: 'Selective Cardio',
    emoji: '🪜',
  },
  {
    id: 16,
    text: 'Half of your vocabulary consists of "no wait," "hear me out," and "okay that\'s actually hilarious."',
    heatLabel: 'Signature Catchphrase',
    emoji: '🗣️',
  },
  {
    id: 17,
    text: 'You watch a 30-second recipe video, buy zero ingredients, and proudly tell yourself "I could totally make that."',
    heatLabel: 'Master Chef',
    emoji: '👩‍🍳',
  },
  {
    id: 18,
    text: 'You still whisper "thank you" to automated customer service robots just in case they remember who was polite.',
    heatLabel: 'Future Survivor',
    emoji: '🤖',
  },
];

export type ArchetypeKey = 'oracle' | 'novelist' | 'ceo' | 'gremlin';

export interface PersonalityQuestion {
  id: string;
  question: string;
  options: {
    text: string;
    trait: ArchetypeKey;
  }[];
}

export const PERSONALITY_QUESTIONS: PersonalityQuestion[] = [
  {
    id: 'p1',
    question: 'It is 11:42 PM on a Tuesday. What are you currently doing?',
    options: [
      { text: 'Re-reading old memes and laughing way too hard in the dark', trait: 'gremlin' },
      { text: 'Recording a 5-minute voice note recap with dramatic sound effects', trait: 'novelist' },
      { text: 'Planning an entire vacation itinerary we probably won\'t take until 2029', trait: 'ceo' },
      { text: 'Staring at the ceiling pondering life while sipping cold water', trait: 'oracle' },
    ],
  },
  {
    id: 'p2',
    question: 'Pick your signature side-quest snack:',
    options: [
      { text: 'An aggressively large iced coffee + whatever pastry looks shiny', trait: 'oracle' },
      { text: 'Spicy chips eaten directly out of the bag like a raccoon', trait: 'gremlin' },
      { text: 'A suspiciously aesthetic charcuterie box from the corner shop', trait: 'ceo' },
      { text: 'Curly fries shared in the car while debriefing everything', trait: 'novelist' },
    ],
  },
  {
    id: 'p3',
    question: 'Your bestie asks: "Should I buy this slightly overpriced cute thing?" You say:',
    options: [
      { text: '"Obviously yes, money comes back, joy is priceless."', trait: 'ceo' },
      { text: '"Hold on let me give you a 12-point pros and cons presentation."', trait: 'novelist' },
      { text: '"Put it in the basket before I put it in mine too."', trait: 'gremlin' },
      { text: '"Wait, does it match your aura? Actually yes, get two."', trait: 'oracle' },
    ],
  },
  {
    id: 'p4',
    question: 'Which superpower would you realistically misuse first?',
    options: [
      { text: 'Teleportation — strictly so I can still arrive 10 minutes late', trait: 'ceo' },
      { text: 'Mind reading — purely for uninterrupted gossip accuracy', trait: 'novelist' },
      { text: 'Invisibility — sneaking snacks into every movie theater on Earth', trait: 'gremlin' },
      { text: 'Time pause — taking a 4-hour nap during a 15-minute break', trait: 'oracle' },
    ],
  },
  {
    id: 'p5',
    question: 'What is your official role in our friendship duo?',
    options: [
      { text: 'Chief Chaos Coordinator & Meme Archivist', trait: 'gremlin' },
      { text: 'Executive Director of Plans & Impulse Spending', trait: 'ceo' },
      { text: 'Lead Podcaster & Dramatic Storyteller', trait: 'novelist' },
      { text: 'Mystic Iced-Coffee Oracle & Emotional Support', trait: 'oracle' },
    ],
  },
];

export interface PersonalityResult {
  key: ArchetypeKey;
  title: string;
  badgeColor: string;
  emoji: string;
  tagline: string;
  description: string;
  superpower: string;
  fatalFlaw: string;
  officialSnack: string;
}

export const PERSONALITY_RESULTS: Record<ArchetypeKey, PersonalityResult> = {
  oracle: {
    key: 'oracle',
    title: 'The Chaotic Iced-Coffee Oracle',
    badgeColor: '#CBEFFF',
    emoji: '🔮',
    tagline: '90% intuition, 10% espresso, 100% right about everything eventually.',
    description:
      'You somehow predict every plot twist three weeks before it happens, give life-changing advice while holding an iced beverage, and mysteriously disappear for naps.',
    superpower: 'Spotting red flags from 4 miles away.',
    fatalFlaw: 'Refuses to drink hot coffee even in a blizzard.',
    officialSnack: 'Iced oat matcha + almond croissant',
  },
  novelist: {
    key: 'novelist',
    title: 'The 2 AM Voice-Note Novelist',
    badgeColor: '#FFD6E8',
    emoji: '🎙️',
    tagline: 'Turns a 30-second errand into a gripping 4-part documentary series.',
    description:
      'Every story comes with accents, backstory, cinematic pacing, and at least three "WAIT I FORGOT THE BEST PART" interruptions. A true national treasure.',
    superpower: 'Making grocery trips sound like heist movies.',
    fatalFlaw: 'Starts every story at the year 2016 for "context."',
    officialSnack: 'Drive-thru curly fries + extra sauce',
  },
  ceo: {
    key: 'ceo',
    title: 'The Impulse-Target-Run CEO',
    badgeColor: '#FFF099',
    emoji: '🛍️',
    tagline: 'Has a Google Sheet for vacations and zero self-control near cute stationery.',
    description:
      'You are the mastermind keeping the friendship calendar alive, the first to say "let\'s make an aesthetic moodboard," and the reason we own matching fuzzy socks.',
    superpower: 'Turning "let\'s hang out" into an unforgettable itinerary.',
    fatalFlaw: 'Enters any store for toothpaste and exits with throw pillows.',
    officialSnack: 'Sparkling strawberry lemonade + mini cupcakes',
  },
  gremlin: {
    key: 'gremlin',
    title: 'The Certified Cozy Chaos Gremlin',
    badgeColor: '#E6DEFF',
    emoji: '🦝',
    tagline: 'Powered by unhinged memes, loyalty, and midnight snack raids.',
    description:
      'You make every silent room burst into tears of laughter, hoard the funniest reaction screenshots on the planet, and fiercely defend your favorite people.',
    superpower: 'Instant mood repair within 15 seconds of arriving.',
    fatalFlaw: 'Cannot keep a straight face during serious moments.',
    officialSnack: 'Spicy kettle chips + sour gummy worms',
  },
};

export interface SurpriseNote {
  title: string;
  body: string;
  emoji: string;
  accent: string;
}

export const RANDOM_SURPRISES: SurpriseNote[] = [
  {
    title: 'Official Bestie Weather Forecast',
    body: '100% chance of iconic outfits, unnecessary snacks, and laughing at something nobody else finds funny.',
    emoji: '🌤️',
    accent: '#CBEFFF',
  },
  {
    title: 'Breaking Friendship Bulletin',
    body: 'Scientists have confirmed you are officially cooler than 99.9% of the population. The remaining 0.1% is also you on a good hair day.',
    emoji: '📰',
    accent: '#FFF099',
  },
  {
    title: 'Emergency Compliment Drop',
    body: 'Quick reminder that you make literally every boring day feel like a sitcom episode worth rewatching.',
    emoji: '💖',
    accent: '#FFD6E8',
  },
  {
    title: 'Secret Dare Unlock',
    body: 'Take a screenshot of whatever page you are on right now and send it to your bestie with zero explanation.',
    emoji: '🎯',
    accent: '#E6DEFF',
  },
  {
    title: 'Cosmic Snack Coupon',
    body: 'Redeemable for 1 (one) emergency iced beverage or dramatic car sing-along at a time of your choosing. No expiration date.',
    emoji: '🎟️',
    accent: '#CCF5DF',
  },
];

export const ROUTE_TRANSITION_LABELS: Record<string, string> = {
  '/': 'Returning to the Nosy Zone...',
  '/verify': 'Booting up the Bestie Lie Detector...',
  '/museum': 'Opening the Friendship Museum Velvet Ropes...',
  '/roasts': 'Preheating the Mild Roast Oven...',
  '/personality': 'Scanning Certified Bestie Brainwaves...',
  '/secret': 'Unlocking the Top-Secret Vault...',
};
