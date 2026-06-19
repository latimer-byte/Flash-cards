import { FlashCard, QuizQuestion, AchievementBadge, DepartmentAnalytic, LeaderboardEntry } from './types';

export const INITIAL_FLASHCARDS: FlashCard[] = [
  {
    id: 1,
    category: 'The Past',
    year: '1999',
    topic: 'Founding',
    question: 'When and why was Deriv founded?',
    answer: 'In 1999, a visionary named Jean-Yves Sireau collaborated with financial mathematicians to develop the world\'s first fixed-odds trading system for retail investors. The company was originally incorporated as Exbet.com Ltd, later renamed Fixed-Odds Group Ltd, then Regent Markets Group Ltd—the legal predecessor to everything Deriv is today.',
    funFact: 'Jean-Yves Sireau remains the ultimate beneficial owner, holding 81.11% of shares in Deriv Group SEZC.',
    keyTakeaways: [
      'Founded by Jean-Yves Sireau in 1999.',
      'Aimed to make financial trading accessible to retail investors.',
      'Created the world\'s first fixed-odds trading system.'
    ],
    iconName: 'Building',
    imageUrl: '/src/assets/images/founder_jean_yves_1781861341952.jpg'
  },
  {
    id: 2,
    category: 'The Past',
    year: '2000',
    topic: 'First Trade',
    question: 'When was the first trade executed on the platform?',
    answer: 'In the year 2000, Regent Markets Group launched its online trading platform, executing the world\'s first binary options commercial trade for retail investors. This pioneering event validated the concept of online fixed-odds financial trading and sparked a multi-decade technology evolution.',
    funFact: 'That first trade kicked off an industry now worth hundreds of billions of dollars globally representing retail digital options.',
    keyTakeaways: [
      'Executed first digital trade in 2000.',
      'Proved that financial options could be accessible over the internet.',
      'Pioneered instant online fixed-odds execution.'
    ],
    iconName: 'TrendingUp',
    imageUrl: '/src/assets/images/first_trade_icon_1781863205337.jpg'
  },
  {
    id: 3,
    category: 'The Past',
    year: '2001',
    topic: 'BetOnMarkets Launch',
    question: 'What was BetOnMarkets.com and why was it significant?',
    answer: 'Launched in 2001, BetOnMarkets.com was the world\'s premiere platform for simple financial betting. It democratized option contracts by stripping away the complex terminology of Wall Street, presenting options simply as "bets" on market direction with fixed risks and defined payouts.',
    funFact: 'BetOnMarkets.com achieved massive popularity in the UK and Asia-Pacific, becoming a household name among retail day traders.',
    keyTakeaways: [
      'Launched in 2001 to simplify option vocabulary.',
      'Made fixed-odds financial betting incredibly popular in the UK and APAC.',
      'Built custom proprietary matching engines in-house.'
    ],
    iconName: 'Rocket',
    imageUrl: '/src/assets/images/betonmarkets_classic_1781861371817.jpg'
  },
  {
    id: 4,
    category: 'The Past',
    year: '2007–2008',
    topic: 'Awards',
    question: 'What major industry awards did the platform win in 2007–2008?',
    answer: 'During this golden period, BetOnMarkets was recognized with prestigious industry awards. It won "Best Fixed-Odds Financial Provider" by Shares Magazine in 2007 and 2008, and "Best Financial Betting Product" from the major financial media, solidifying its premier market status.',
    funFact: 'These awards boosted employee morale and catalyzed institutional partnerships, drawing international business interest.',
    keyTakeaways: [
      'Won Shares Magazine awards in consecutive years: 2007 and 2008.',
      'Recognized for industry-leading product design and risk management.',
      'Solidified BetOnMarkets as a safe, consumer-friendly trading hub.'
    ],
    iconName: 'Trophy',
    imageUrl: '/src/assets/images/award_achievement_1781863221096.jpg'
  },
  {
    id: 5,
    category: 'The Past',
    year: '2014',
    topic: 'Binary.com Rebrand',
    question: 'When and why did the platform rebrand to Binary.com?',
    answer: 'In 2013–2014, the company officially rebranded BetOnMarkets.com to Binary.com. This capital rebrand signalised a strategic transition from "financial betting" to "binary options trading," representing a more mature, professional brand image aligned with international financial standards.',
    funFact: 'The rebrand coincided with reaching the milestone of 1 million active clients worldwide and $2+ Billion in total contracts traded.',
    keyTakeaways: [
      'Transitioned names to Binary.com in 2014.',
      'Positioned the company directly in front of professional options traders.',
      'Expanded core web interfaces into multiple new international languages.'
    ],
    iconName: 'RefreshCw',
    imageUrl: '/src/assets/images/binary_rebrand_1781861403997.jpg'
  },
  {
    id: 6,
    category: 'The Past',
    year: '2015',
    topic: 'MFSA License',
    question: 'What licensing milestone was secured in 2015?',
    answer: 'In 2015, the firm secured an MFSA (Malta Financial Services Authority) licence. This critical regulatory authorization enabled Binary.com to operate and offer investment services throughout the entire European Economic Area (EEA) as a category-3 investment services provider.',
    funFact: 'MFSA regulation is known for its rigorous audits, making Deriv one of the most reliable and transparent operators globally.',
    keyTakeaways: [
      'Obtained the high-standard MFSA category-3 investment license.',
      'Enabled seamless EU-wide scaling of financial trading assets.',
      'Validated and reinforced security, capitalization, and customer protection.'
    ],
    iconName: 'ShieldCheck',
    imageUrl: '/src/assets/images/deriv_headquarters_office_1781861384936.jpg'
  },
  {
    id: 7,
    category: 'The Past',
    year: '2016',
    topic: 'Product Expansion',
    question: 'What major product and platform launches defined 2016?',
    answer: 'In 2016, Binary.com introduced MetaTrader 5 (MT5) integration, allowing users to trade Contracts for Difference (CFDs) alongside options. This was accompanied by WebTrader—a premium customizable trading interface—completing the transition to a full-fledged multi-asset derivatives provider.',
    funFact: 'Adding MT5 paved the way for advanced traders, who could now execute algorithmic indicators and expert advisor bots.',
    keyTakeaways: [
      'Integrated MT5 to offer advanced CFD capabilities.',
      'Launched WebTrader to allow customized panel structures for traders.',
      'Allowed high-leverage forex and commodity trading on robust desktop software.'
    ],
    iconName: 'Zap',
    imageUrl: '/src/assets/images/metatrader_expansion_1781863234337.jpg'
  },
  {
    id: 8,
    category: 'The Past',
    year: '2018–2019',
    topic: 'Global Expansion',
    question: 'How did the global office footprint expand during 2018–2019?',
    answer: 'Between 2018 and 2019, the group spearheaded an unprecedented geographic expansion, opening major physical operations in Paraguay, Rwanda, Cyprus, and Malaysia. This decentralization secured world-class multi-continental engineering, customer support, and compliance personnel.',
    funFact: 'This office expansion set the scene for Deriv\'s current "Follow-the-Sun" global support operations.',
    keyTakeaways: [
      'Expanded global physical presence past traditional Malta and Malaysia offices.',
      'Opened crucial tech hubs in Rwanda and Paraguay.',
      'Tapped into diverse regional talent pools and localized user experiences.'
    ],
    iconName: 'Globe',
    imageUrl: '/src/assets/images/deriv_headquarters_office_1781861384936.jpg'
  },
  {
    id: 9,
    category: 'The Past',
    year: '2020',
    topic: 'Deriv.com Launch',
    question: 'What occurred during the grand transition to Deriv.com in 2020?',
    answer: 'In celebration of 20 years of consecutive operation, the company launched Deriv.com. Introducing modern, sleek trading experiences including DTrader, DBot (no-code drag-and-drop bot builder), and Deriv X, the new brand captured a unified modern trading hub.',
    funFact: 'Deriv.com represents "derivative metrics" highlighting options, CFDs, and synthetic indices under one cohesive tech suite.',
    keyTakeaways: [
      'Transitioned to Deriv.com on the 20th anniversary.',
      'Released DTrader (for options) and DBot (for no-code auto-trading bots).',
      'Completed a total digital overhaul for outstanding mobile usability.'
    ],
    iconName: 'Award',
    imageUrl: '/src/assets/images/deriv_launch_mockup_1781863247756.jpg'
  },
  {
    id: 10,
    category: 'The Present',
    year: 'Today',
    topic: 'Company Growth',
    question: 'What is the scale of Deriv\'s global operation today?',
    answer: 'Deriv has grown to serve over 2.5 million active accounts globally, completing billions of dollars in daily trade volume. The network spans over 1,500 dedicated employees across 20+ global offices including Cyberjaya, Dubai, Asunción, Kigali, Limassol, London, Guernsey, and more.',
    funFact: 'If you lined up all Derivians hand-in-hand, they would span more than 2.5 kilometers of multi-cultural technology expertise!',
    keyTakeaways: [
      'Over 2.5 Million registered active clients.',
      'More than 1,500 expert employees of 50+ nationalities.',
      'Over 20 global physical office locations keeping operations running 24/7.'
    ],
    iconName: 'Users',
    imageUrl: '/src/assets/images/cyberjaya_hq_1781861825246.jpg'
  },
  {
    id: 11,
    category: 'The Present',
    year: 'Leadership',
    topic: 'Leadership',
    question: 'Who are the visionaries directing Deriv\'s progress?',
    answer: 'Founded by the financial pioneer Jean-Yves Sireau, Deriv is led by a diverse executive board. Long-serving senior leaders and tech visionaries direct teams across software architecture, deep liquidity management, global licensing, brand equity, and AI integration.',
    funFact: 'Many executives at Deriv started as junior developers or analysts, showcasing a true internal culture of merit-based growth.',
    keyTakeaways: [
      'Founded by tech pioneer Jean-Yves Sireau.',
      'Driven by a decentralized global executive board.',
      'Strongly promotes intellectual curiosity and merit-based career progression.'
    ],
    iconName: 'UserCheck',
    imageUrl: '/src/assets/images/deriv_management_team_1781861355075.jpg'
  },
  {
    id: 12,
    category: 'The Present',
    year: 'Core Principles',
    topic: 'Mission & Vision',
    question: 'What are the defining Mission and Vision of Deriv?',
    answer: 'Deriv\'s mission is to make trading accessible to anyone, anywhere, through simple, reliable, and transparent digital products. The vision focuses on building an ultra-affordable, highly regulated financial portal that traders trust implicitly, respecting our values: Integrity, Customer-First, Teamwork, and Competence.',
    funFact: 'Deriv\'s core values aren\'t just posters on the wall—they dictate the daily KPIs of every engineering sprint.',
    keyTakeaways: [
      'Mission: Trading access without geographical or economic limits.',
      'Vision: The ultimate globally trusted, decentralized multi-asset portal.',
      'Core Values: Integrity, Customer-First, Teamwork, and Competence.'
    ],
    iconName: 'Compass',
    imageUrl: '/src/assets/images/world_network_growth_1781863264732.jpg'
  },
  {
    id: 13,
    category: 'The Present',
    year: '2026',
    topic: 'AI Master Plan',
    question: 'What is the Deriv AI Master Plan for 2026 and beyond?',
    answer: 'The 2026 AI Master Plan represents Deriv\'s quantum leap into deep intelligence. It encompasses embedding Generative AI assistants in user portals, automating risk-matching heuristics, optimizing internal engineering pipelines, and deploying immediate AI Coach bots for lightning-fast onboarding.',
    funFact: 'You are using parts of the AI Master Plan experience right now inside this History flashcard coach!',
    keyTakeaways: [
      'Core Goal: Full cognitive transformation of client and internal operations.',
      'AI Helpdesk: Instant multi-lingual customer support resolutions.',
      'AI Engineers: Equipping every Derivian with custom smart companion tools.'
    ],
    iconName: 'Cpu',
    imageUrl: '/src/assets/images/deriv_ai_core_1781863277099.jpg'
  },
  {
    id: 14,
    category: 'The Present',
    year: 'Partner Network',
    topic: 'Partner Success',
    question: 'How does Deriv collaborate with partners and affiliates?',
    answer: 'Deriv operates one of the most generous affiliate, IB (Introducing Broker), and API developer ecosystems in the fintech space. Delivering over $100 Million in annual payouts, partners capitalize on robust trackers, customizable tracking campaigns, and dedicated multi-lingual support managers.',
    funFact: 'Some partners have been active with Deriv for over 22 years, building multi-generational businesses relying on Deriv API APIs!',
    keyTakeaways: [
      'Robust affiliate network with over 100,000 active global publishers.',
      'More than $100 Million distributed to partners annually.',
      'Developer-friendly APIs enabling custom white-labeled trading client creations.'
    ],
    iconName: 'Handshake',
    imageUrl: '/src/assets/images/dubai_hub_1781861839475.jpg'
  },
  {
    id: 15,
    category: 'The Present',
    year: 'Culture',
    topic: 'Long-Serving Derivians',
    question: 'Who are the Long-Serving Derivians and why choose them?',
    answer: 'Long-Serving Derivians are employees who have committed 5, 10, or 15+ years of service to the company. They are the standard-bearers of Deriv\'s culture. The company honors them through custom equity programs, luxury anniversary travel awards, and internal historical preservation councils.',
    funFact: 'Several staff members who built original client modules in 2000 are still leading core engineering divisions today!',
    keyTakeaways: [
      'Loyal talent safeguarding institutional history and values.',
      'Celebrated through exclusive career advancement circles and recognition schemes.',
      'Enables strong mentorship for New Joiners to transition smoothly.'
    ],
    iconName: 'Heart',
    imageUrl: '/src/assets/images/tenure_crystal_award_1781863290223.jpg'
  }
];

export const PRESEEDED_QUIZZES: QuizQuestion[] = [
  {
    id: 'q1',
    type: 'multiple_choice',
    question: 'Who is the founder of Deriv who remains the ultimate beneficial owner today?',
    options: ['Jean-Yves Sireau', 'Satoshi Nakamoto', 'Elon Musk', 'Richard Branson'],
    correctAnswer: 'Jean-Yves Sireau',
    cardId: 1
  },
  {
    id: 'q2',
    type: 'true_false',
    question: 'The first official trade on our system occurred in the year 2005.',
    options: ['True', 'False'],
    correctAnswer: 'False',
    cardId: 2
  },
  {
    id: 'q3',
    type: 'multiple_choice',
    question: 'BetOnMarkets.com simplified traditional options trading by naming them as what?',
    options: ['Short-selling derivatives', 'Fixed-odds financial bets', 'Leveraged CFD listings', 'Perpetual swaps'],
    correctAnswer: 'Fixed-odds financial bets',
    cardId: 3
  },
  {
    id: 'q4',
    type: 'multiple_choice',
    question: 'In what consecutive years did Shares Magazine award BetOnMarkets "Best Fixed-Odds Financial Provider"?',
    options: ['1999–2000', '2005–2006', '2007–2008', '2019–2020'],
    correctAnswer: '2007–2008',
    cardId: 4
  },
  {
    id: 'q5',
    type: 'true_false',
    question: 'Deriv reached the 1 million client milestone around the time BetOnMarkets rebranded to Binary.com.',
    options: ['True', 'False'],
    correctAnswer: 'True',
    cardId: 5
  },
  {
    id: 'q6',
    type: 'multiple_choice',
    question: 'Which regulatory license secured in 2015 unlocked client expansion across the entire Europe zone?',
    options: ['FCA London Broker Badge', 'MFSA Malta Category-3 Licence', 'FinCEN Money Transmitter', 'CIMA Cayman Investment License'],
    correctAnswer: 'MFSA Malta Category-3 Licence',
    cardId: 6
  },
  {
    id: 'q7',
    type: 'multiple_choice',
    question: 'What major electronic trading suite was integrated by Binary.com in 2016 to offer CFD assets?',
    options: ['TradingView Integration', 'MetaTrader 5 (MT5)', 'Bloomberg Terminal', 'cTrader Suite'],
    correctAnswer: 'MetaTrader 5 (MT5)',
    cardId: 7
  },
  {
    id: 'q8',
    type: 'true_false',
    question: 'During 2018–2019, key technical and operations centers were opened in places like Kigali (Rwanda) and Asunción (Paraguay).',
    options: ['True', 'False'],
    correctAnswer: 'True',
    cardId: 8
  },
  {
    id: 'q9',
    type: 'multiple_choice',
    question: 'Which two major products were introduced in 2020 along with the new brand launch of Deriv.com?',
    options: ['DTrader and DBot', 'RegentDesk and Exbet', 'MT4 Client and WebTrader', 'Deriv Crypto and Deriv Prime'],
    correctAnswer: 'DTrader and DBot',
    cardId: 9
  },
  {
    id: 'q10',
    type: 'match_milestone',
    question: 'Match the year 2026 to the correct milestone.',
    options: ['Founded as Exbet.com', 'Transitioned to Deriv.com', 'Secured the MFSA licence', 'Implementation of the AI Master Plan'],
    correctAnswer: 'Implementation of the AI Master Plan',
    cardId: 13
  },
  {
    id: 'q11',
    type: 'timeline_ordering',
    question: 'Order these historic brand and platform names chronological (Oldest to Newest):',
    options: ['Binary.com', 'Exbet.com', 'Deriv.com', 'BetOnMarkets.com'],
    correctAnswer: ['Exbet.com', 'BetOnMarkets.com', 'Binary.com', 'Deriv.com'],
    cardId: 9
  },
  {
    id: 'q12',
    type: 'multiple_choice',
    question: 'What are the four core values that define the internal corporate team culture of Deriv?',
    options: [
      'Speed, Capital, Leverage, Disruption',
      'Integrity, Customer-First, Teamwork, Competence',
      'Efficiency, Autonomy, Scaling, Secrecy',
      'Tradition, Merit, Safety, Globalism'
    ],
    correctAnswer: 'Integrity, Customer-First, Teamwork, Competence',
    cardId: 12
  }
];

export const ACHIEVEMENT_BADGES: AchievementBadge[] = [
  {
    id: 'explorer',
    title: 'History Explorer',
    description: 'Learn and flip 5 distinct official flashcards.',
    iconName: 'Compass',
    cardsRequired: 5,
    colorClass: 'from-amber-400 to-orange-500 text-white'
  },
  {
    id: 'historian',
    title: 'Deriv Historian',
    description: 'Mark all 15 history flashcards as fully learned.',
    iconName: 'BookOpen',
    cardsRequired: 15,
    colorClass: 'from-red-500 to-pink-600 text-white'
  },
  {
    id: 'expert',
    title: 'Deriv Expert',
    description: 'Earn over 500 total XP points inside the application.',
    iconName: 'Award',
    xpRequired: 500,
    colorClass: 'from-blue-500 to-indigo-600 text-white'
  },
  {
    id: 'legend',
    title: 'Deriv Legend',
    description: 'Achieve a 100% score on the Quiz challenge in less than 30 seconds.',
    iconName: 'Zap',
    colorClass: 'from-yellow-400 via-amber-500 to-orange-600 text-white'
  }
];

export const MOCK_LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, name: 'Jean-Yves Sireau', department: 'Executive Board', xp: 1250, level: 'Deriv Legend' },
  { rank: 2, name: 'Serghei M.', department: 'Development', xp: 950, level: 'Deriv Expert' },
  { rank: 3, name: 'Elena K.', department: 'Customer Support', xp: 820, level: 'Deriv Expert' },
  { rank: 4, name: 'Raj Kumar', department: 'Compliance', xp: 710, level: 'Deriv Expert' },
  { rank: 5, name: 'Yuki S.', department: 'Development', xp: 680, level: 'Deriv Expert' },
  { rank: 6, name: 'Fatoumata D.', department: 'HR & Communications', xp: 590, level: 'Historian' },
  { rank: 7, name: 'Alejandro G.', department: 'Marketing', xp: 510, level: 'Historian' },
  { rank: 8, name: 'Thando N.', department: 'Product Operations', xp: 440, level: 'Explorer' }
];

export const INITIAL_ANALYTICS = {
  totalLearners: 1248,
  completionRate: 84.5,
  mostDifficultCards: [
    { id: 6, code: 'MFSA License (2015)', errorRate: 38 },
    { id: 13, code: 'AI Master Plan (2026)', errorRate: 31 },
    { id: 4, code: 'Industry Awards (2007-2008)', errorRate: 25 }
  ],
  averageQuizScore: 82,
  departmentParticipation: [
    { department: 'Development', learnersCount: 420, completionRate: 91, averageScore: 86 },
    { department: 'Customer Support', learnersCount: 310, completionRate: 85, averageScore: 80 },
    { department: 'Marketing', learnersCount: 180, completionRate: 78, averageScore: 78 },
    { department: 'HR & Communications', learnersCount: 95, completionRate: 98, averageScore: 92 },
    { department: 'Compliance & Risk', learnersCount: 140, completionRate: 88, averageScore: 85 },
    { department: 'Product Operations', learnersCount: 103, completionRate: 81, averageScore: 81 }
  ]
};

export const MUSEUM_YESTERDAY_LOGOS = [
  {
    year: '1999',
    name: 'Exbet.com',
    description: 'An early mathematical trading platform where retail clients could make fixed-odds predictions.',
    logoStyle: 'border-2 border-slate-300 px-3 py-1 bg-slate-50 font-bold text-slate-800'
  },
  {
    year: '2001',
    name: 'BetOnMarkets.com',
    description: 'Featuring the iconic blue and orange layout making complex derivatives feel safe and familiar.',
    logoStyle: 'border-2 border-orange-400 px-3 py-1 bg-blue-900 font-extrabold text-orange-400 italic'
  },
  {
    year: '2014',
    name: 'Binary.com',
    description: 'A modern, structural brand focusing on options mathematical clarity and professional API trading.',
    logoStyle: 'border-2 border-slate-700 px-3 py-1 bg-slate-900 font-bold text-white tracking-widest'
  },
  {
    year: '2020',
    name: 'Deriv.com',
    description: 'The current brand embodying a smooth, bold, multi-regulated multi-asset technology powerhouse.',
    logoStyle: 'border-2 border-red-500 px-3 py-1 bg-red-500 text-white font-extrabold italic'
  }
];
