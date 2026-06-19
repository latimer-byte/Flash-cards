export interface FlashCard {
  id: number;
  category: 'The Past' | 'The Present';
  year: string;
  topic: string;
  question: string;
  answer: string;
  funFact: string;
  keyTakeaways: string[];
  imageUrl?: string;
  iconName: string;
}

export interface QuizQuestion {
  id: string;
  type: 'multiple_choice' | 'true_false' | 'match_milestone' | 'timeline_ordering';
  question: string;
  options?: string[]; // for multiple_choice or timeline ordering
  correctAnswer: string | string[]; // Single string for mc/tf or ordered array for timeline
  cardId?: number; // Related card
}

export interface UserProgress {
  learnedCardIds: number[];
  currentStreak: number;
  lastActiveDate: string | null;
  xpPoints: number;
  completedQuizzesCount: number;
  highestQuizScore: number;
  unlockedBadges: string[]; // Badge names
  historyUnlocked: boolean;
}

export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  iconName: string;
  xpRequired?: number;
  cardsRequired?: number;
  colorClass: string;
}

export interface DepartmentAnalytic {
  department: string;
  learnersCount: number;
  completionRate: number; // 0 - 100
  averageScore: number; // 0 - 100
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  department: string;
  xp: number;
  level: string;
  isCurrentUser?: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}
