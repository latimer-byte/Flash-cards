import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import FlashcardViewer from './components/FlashcardViewer';
import TimelineView from './components/TimelineView';
import QuizView from './components/QuizView';
import LeaderboardView from './components/LeaderboardView';
import AdminPanel from './components/AdminPanel';
import MuseumMode from './components/MuseumMode';
import AICoach from './components/AICoach';
import CyberRelaxArcade from './components/CyberRelaxArcade';

import { 
  INITIAL_FLASHCARDS, 
  PRESEEDED_QUIZZES, 
  ACHIEVEMENT_BADGES, 
  INITIAL_ANALYTICS, 
  MOCK_LEADERBOARD 
} from './data';
import { 
  FlashCard, 
  QuizQuestion, 
  UserProgress, 
  AchievementBadge, 
  LeaderboardEntry 
} from './types';

import { 
  CheckCircle, Star, Sparkles, Award, Play, AlertCircle, HelpCircle, 
  Calendar, Award as BadgeIcon, Lightbulb, UserCheck, Trash, Flame 
} from 'lucide-react';

export default function App() {
  
  // Theme State
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('deriv_dark_mode');
    return saved === 'true';
  });

  // Current view of mobile app
  const [activeView, setActiveView] = useState<'home' | 'cards' | 'timeline' | 'quiz' | 'leaderboard' | 'admin' | 'museum' | 'chat' | 'relax'>('home');
  const [selectedCategoryName, setSelectedCategoryName] = useState<'all' | 'past' | 'present'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Editable lists (stored in localStorage)
  const [cards, setCards] = useState<FlashCard[]>(() => {
    const saved = localStorage.getItem('deriv_flashcards_list');
    return saved ? JSON.parse(saved) : INITIAL_FLASHCARDS;
  });

  const [quizzes, setQuizzes] = useState<QuizQuestion[]>(() => {
    const saved = localStorage.getItem('deriv_quizzes_list');
    return saved ? JSON.parse(saved) : PRESEEDED_QUIZZES;
  });

  const [analytics, setAnalytics] = useState(() => {
    const saved = localStorage.getItem('deriv_analytics_stats');
    return saved ? JSON.parse(saved) : INITIAL_ANALYTICS;
  });

  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(() => {
    const saved = localStorage.getItem('deriv_leaderboard_list');
    return saved ? JSON.parse(saved) : MOCK_LEADERBOARD;
  });

  // User Onboarding Progress State
  const [progress, setProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem('deriv_onboarding_progress');
    if (saved) return JSON.parse(saved);

    // Initial progress with Streak incremented for today
    return {
      learnedCardIds: [],
      currentStreak: 1, // Start with a 1-day streak!
      lastActiveDate: new Date().toDateString(),
      xpPoints: 100, // Preseed 100 XP so they start on Level 1 (New Joiner)
      completedQuizzesCount: 0,
      highestQuizScore: 0,
      unlockedBadges: [],
      historyUnlocked: true
    };
  });

  // Apply dark mode class to document
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('deriv_dark_mode', String(darkMode));
  }, [darkMode]);

  // Sync edits to localStorage
  useEffect(() => {
    localStorage.setItem('deriv_flashcards_list', JSON.stringify(cards));
  }, [cards]);

  useEffect(() => {
    localStorage.setItem('deriv_quizzes_list', JSON.stringify(quizzes));
  }, [quizzes]);

  useEffect(() => {
    localStorage.setItem('deriv_onboarding_progress', JSON.stringify(progress));
  }, [progress]);

  // Handle Marking Current Flash Card as Learned
  const handleMarkLearned = (cardId: number) => {
    setProgress((prev) => {
      const isAlreadyLearned = prev.learnedCardIds.includes(cardId);
      let list = [...prev.learnedCardIds];
      let addedXp = 0;

      if (isAlreadyLearned) {
        // Toggle/Remove Learned
        list = list.filter(id => id !== cardId);
      } else {
        // Freshly learned
        list.push(cardId);
        addedXp = 20; // +20 XP per learned card!
      }

      const updatedXp = Math.max(0, prev.xpPoints + addedXp);
      const badges = [...prev.unlockedBadges];

      // Check Badges trigger conditions
      // badge 1: History Explorer (learned 5 cards)
      if (list.length >= 5 && !badges.includes('explorer')) {
        badges.push('explorer');
      }
      // badge 2: Deriv Historian (learned all 15 cards)
      if (list.length >= cards.length && !badges.includes('historian')) {
        badges.push('historian');
      }
      // badge 3: Deriv Expert (earned 500 XP)
      if (updatedXp >= 500 && !badges.includes('expert')) {
        badges.push('expert');
      }

      return {
        ...prev,
        learnedCardIds: list,
        xpPoints: updatedXp,
        unlockedBadges: badges
      };
    });
  };

  // Handle Quiz Completed Metrics
  const handleQuizCompleted = (scorePercentage: number, xpEarned: number) => {
    setProgress((prev) => {
      const updatedXp = prev.xpPoints + xpEarned;
      const badges = [...prev.unlockedBadges];

      if (updatedXp >= 500 && !badges.includes('expert')) {
        badges.push('expert');
      }
      
      // Let's unlock Legend if perfect score
      if (scorePercentage === 100 && !badges.includes('legend')) {
        badges.push('legend');
      }

      return {
        ...prev,
        completedQuizzesCount: prev.completedQuizzesCount + 1,
        highestQuizScore: Math.max(prev.highestQuizScore, scorePercentage),
        xpPoints: updatedXp,
        unlockedBadges: badges
      };
    });

    // Dynamically update analytics stats slightly based on completion to represent active operations!
    setAnalytics((prev: any) => {
      const newLearners = prev.totalLearners + 1;
      const computedCompletion = Math.min(100, Math.round(((prev.completionRate * prev.totalLearners) + scorePercentage) / newLearners));
      const computedAverage = Math.min(100, Math.round(((prev.averageQuizScore * prev.totalLearners) + scorePercentage) / newLearners));
      
      const updatedAnalytics = {
        ...prev,
        totalLearners: newLearners,
        completionRate: computedCompletion,
        averageQuizScore: computedAverage
      };
      
      localStorage.setItem('deriv_analytics_stats', JSON.stringify(updatedAnalytics));
      return updatedAnalytics;
    });
  };

  // Admin Card Modifications
  const handleAddCard = (newCard: Omit<FlashCard, 'id'>) => {
    setCards((prev) => {
      const nextId = prev.length > 0 ? Math.max(...prev.map(c => c.id)) + 1 : 1;
      return [...prev, { ...newCard, id: nextId }];
    });
  };

  const handleEditCard = (editedCard: FlashCard) => {
    setCards((prev) => prev.map(c => c.id === editedCard.id ? editedCard : c));
  };

  const handleDeleteCard = (id: number) => {
    setCards((prev) => prev.filter(c => c.id !== id));
    // Clear in learned
    setProgress((prev) => ({
      ...prev,
      learnedCardIds: prev.learnedCardIds.filter(cid => cid !== id)
    }));
  };

  // Admin Quiz Modifications
  const handleAddQuiz = (newQuiz: Omit<QuizQuestion, 'id'>) => {
    setQuizzes((prev) => {
      const nextId = 'q' + (prev.length + 1);
      return [...prev, { ...newQuiz, id: nextId }];
    });
  };

  // Handle Timeline Milestone Click to open card Directly!
  const handleOpenCardDirectly = (cardId: number) => {
    // Find absolute index of card containing the id
    const foundIdx = cards.findIndex(c => c.id === cardId);
    if (foundIdx !== -1) {
      // Toggle to past or present category if card belongs to either to avoid filtered zero mismatch
      const card = cards[foundIdx];
      if (card.category === 'The Past') setSelectedCategoryName('past');
      else setSelectedCategoryName('present');
      
      setActiveView('cards');
    } else {
      alert(`Flashcard #${cardId} was not found in the catalog context.`);
    }
  };

  // --------------------------------------------------------------------------
  // REAL-TIME SEARCH RESULT RENDERING BLOCK
  // --------------------------------------------------------------------------
  const getFilteredCardsBySearch = () => {
    if (!searchTerm.trim()) return [];
    const term = searchTerm.toLowerCase();
    return cards.filter(card => 
      card.year.toLowerCase().includes(term) ||
      card.topic.toLowerCase().includes(term) ||
      card.question.toLowerCase().includes(term) ||
      card.answer.toLowerCase().includes(term) ||
      card.keyTakeaways.some(t => t.toLowerCase().includes(term)) ||
      (card.funFact && card.funFact.toLowerCase().includes(term))
    );
  };

  const searchResults = getFilteredCardsBySearch();

  // Reset/Reset Streak utility to help testing
  const triggerStreakTest = () => {
    setProgress(prev => {
      const newStreak = prev.currentStreak + 1;
      alert(`Streak incremented to ${newStreak} days! Keep learning!`);
      return { ...prev, currentStreak: newStreak };
    });
  };

  const pastCardsCount = cards.filter(c => c.category === 'The Past').length;
  const presentCardsCount = cards.filter(c => c.category === 'The Present').length;

  return (
    <div className="min-h-screen bg-[#FFDE4D] dark:bg-[#1E1B4B] bg-[radial-gradient(#000000_1px,transparent_1px)] bg-[size:16px_16px] flex flex-col items-center justify-start md:py-8 font-sans transition-colors duration-200 relative overflow-x-hidden md:overflow-visible">
      
      {/* Playful Floating Comic Speech Bubbles / stickers in background */}
      <div className="absolute top-8 left-12 bg-white border-4 border-black px-4 py-2 rounded-2xl shadow-[4px_4px_0px_#000000] rotate-[-6deg] hidden lg:block select-none pointer-events-none font-black text-xs text-black animate-bounce">
        🎈 POW! FUN EDITION!
      </div>
      <div className="absolute bottom-16 right-16 bg-[#00D2FF] border-4 border-black px-4 py-2 rounded-2xl shadow-[4px_4px_0px_#000000] rotate-[8deg] hidden lg:block select-none pointer-events-none font-black text-xs text-black">
        🌟 100% COOL TRAINERS!
      </div>

      {/* Outer comic frame matching premium App presentation */}
      <div 
        id="applet-viewport"
        className="w-full max-w-sm bg-[#FFFDF0] dark:bg-[#0F172A] md:rounded-[36px] min-h-screen md:min-h-[820px] flex flex-col relative border-[5px] border-black dark:border-black shadow-[10px_10px_0px_#000000] transition-colors duration-200 overflow-hidden"
      >
        {/* Playful Cartoon Accent Elements inside */}
        <div className="absolute top-1/2 left-1/4 w-36 h-36 bg-[#FFE135]/15 rounded-full blur-2xl pointer-events-none z-0"></div>
        <div className="absolute -bottom-8 -right-8 w-44 h-44 bg-[#FF444F]/10 rounded-full blur-3xl pointer-events-none z-0"></div>

        {/* Comic phone notch */}
        <div className="hidden md:block absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-xl z-50"></div>

        {/* Global sticky Header */}
        <Header 
          progress={progress}
          onNavigate={(view) => {
            setActiveView(view);
            setSearchTerm(''); // Clear search on navigation direct
          }}
          currentView={activeView}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode(!darkMode)}
        />

        {/* Core Screen Scroll Container */}
        <main className="flex-1 overflow-y-auto px-4 py-5 space-y-6">
          
          {/* SEARCH RESULTS BOARD POPUP (if search is active) */}
          {searchTerm.trim() !== '' ? (
            <div className="space-y-4 animate-fade-in">
              <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-800">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  Search Results: <b className="text-red-500">{searchResults.length}</b> matches
                </span>
                <button 
                  id="btn-close-search"
                  onClick={() => setSearchTerm('')}
                  className="text-[10px] text-red-500 hover:underline font-bold"
                >
                  Close Results
                </button>
              </div>

              {searchResults.length > 0 ? (
                <div className="space-y-3">
                  {searchResults.map((card) => (
                    <div 
                      key={card.id} 
                      onClick={() => {
                        handleOpenCardDirectly(card.id);
                        setSearchTerm('');
                      }}
                      className="p-3.5 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 hover:bg-red-50/20 hover:border-red-300 dark:bg-slate-950 dark:hover:bg-slate-900 cursor-pointer text-left transition-all"
                    >
                      <div className="flex justify-between items-[center]">
                        <span className="text-[9px] uppercase font-bold text-red-500 font-mono">
                          Card #{card.id} • {card.year}
                        </span>
                        <span className="text-[8px] bg-slate-200 dark:bg-slate-800 px-1 py-0.2 rounded font-black text-slate-500 capitalize">
                          {card.category}
                        </span>
                      </div>
                      <h4 className="font-extrabold text-xs text-slate-800 dark:text-white mt-1.5 leading-snug">
                        {card.topic}
                      </h4>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 lines-clamp-2">
                        Q: "{card.question}"
                      </p>
                      
                      <div className="text-[10px] text-emerald-500 font-bold mt-2.5 flex items-center justify-end gap-1">
                        <span>Open & Flip</span>
                        <span>→</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10">
                  <p className="text-xs text-slate-400">No flashcards matched your query.</p>
                  <p className="text-[10px] text-slate-400 mt-1">Try typing a year (e.g. "1999"), a topic (e.g. "BetOnMarkets"), or executive ("Sireau").</p>
                </div>
              )}
            </div>
          ) : (
            // STANDARD SWITCH VIEW ROUTER
            <>
              {activeView === 'home' && (
                <Dashboard 
                  progress={progress}
                  totalCards={cards.length}
                  pastCardsCount={pastCardsCount}
                  presentCardsCount={presentCardsCount}
                  onNavigate={setActiveView}
                  onSelectCategory={setSelectedCategoryName}
                />
              )}

              {activeView === 'cards' && (
                <FlashcardViewer 
                  cards={cards}
                  progress={progress}
                  onMarkLearned={handleMarkLearned}
                  onNavigate={setActiveView}
                  selectedCategoryName={selectedCategoryName}
                />
              )}

              {activeView === 'timeline' && (
                <TimelineView 
                  cards={cards}
                  onNavigate={setActiveView}
                  onOpenCard={handleOpenCardDirectly}
                />
              )}

              {activeView === 'quiz' && (
                <QuizView 
                  questions={quizzes}
                  progress={progress}
                  onQuizCompleted={handleQuizCompleted}
                  onNavigate={setActiveView}
                />
              )}

              {activeView === 'leaderboard' && (
                <LeaderboardView 
                  entries={leaderboard}
                  progress={progress}
                  onNavigate={setActiveView}
                />
              )}

              {activeView === 'admin' && (
                <AdminPanel 
                  cards={cards}
                  onAddCard={handleAddCard}
                  onEditCard={handleEditCard}
                  onDeleteCard={handleDeleteCard}
                  quizzes={quizzes}
                  onAddQuiz={handleAddQuiz}
                  onNavigate={setActiveView}
                  analytics={analytics}
                />
              )}

              {activeView === 'museum' && (
                <MuseumMode 
                  onNavigate={setActiveView}
                />
              )}

              {activeView === 'chat' && (
                <AICoach 
                  cards={cards}
                  onNavigate={setActiveView}
                />
              )}

              {activeView === 'relax' && (
                <CyberRelaxArcade 
                  onNavigate={setActiveView}
                  userXp={progress.xpPoints}
                  addXp={(amount) => {
                    setProgress(prev => {
                      const updatedXp = prev.xpPoints + amount;
                      const badges = [...prev.unlockedBadges];
                      if (updatedXp >= 500 && !badges.includes('expert')) {
                        badges.push('expert');
                      }
                      return {
                        ...prev,
                        xpPoints: updatedXp,
                        unlockedBadges: badges
                      };
                    });
                  }}
                />
              )}
            </>
          )}

        </main>

        {/* Quick Testing helper floating widgets (Visible bottom on desktop mock) */}
        <div className="p-3 bg-slate-50 dark:bg-slate-950/60 border-t border-slate-100 dark:border-slate-800 text-[10px] text-center flex justify-between items-center gap-2">
          <div className="flex gap-2">
            <button
              id="test-streak-btn"
              onClick={triggerStreakTest}
              className="p-1 scale-95 hover:opacity-90 bg-orange-100 dark:bg-orange-950 text-orange-500 rounded font-black text-[9px] flex items-center gap-0.5"
              title="Simulate daily retention log-in to increase streak"
            >
              <Flame className="w-3 h-3 text-orange-500 fill-orange-500" /> +1 Day Streak
            </button>

            <button
              id="test-reset-btn"
              onClick={() => {
                if (confirm('Reset default training metrics, levels, streak status, and custom admin cards?')) {
                  localStorage.removeItem('deriv_onboarding_progress');
                  localStorage.removeItem('deriv_flashcards_list');
                  localStorage.removeItem('deriv_quizzes_list');
                  localStorage.removeItem('deriv_analytics_stats');
                  window.location.reload();
                }
              }}
              className="px-1 py-0.5 scale-95 border hover:bg-slate-100 text-slate-400 dark:hover:bg-slate-800 rounded font-bold"
              title="Restores preseeded cards and 0 progress"
            >
              Reset Data
            </button>
          </div>
          
          <span className="font-mono text-slate-400">
            latimer@deriv.com
          </span>
        </div>
      </div>
    </div>
  );
}
