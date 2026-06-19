import React from 'react';
import { 
  Flame, Award, Play, Calendar, Trophy, BarChart2, BookOpen, 
  Map, Sparkles, MessageSquare, ArrowRight, ShieldAlert, Cpu 
} from 'lucide-react';
import { UserProgress } from '../types';

interface DashboardProps {
  progress: UserProgress;
  totalCards: number;
  pastCardsCount: number;
  presentCardsCount: number;
  onNavigate: (view: 'home' | 'cards' | 'timeline' | 'quiz' | 'leaderboard' | 'admin' | 'museum' | 'chat' | 'relax') => void;
  onSelectCategory: (category: 'all' | 'past' | 'present') => void;
}

export default function Dashboard({
  progress,
  totalCards,
  pastCardsCount,
  presentCardsCount,
  onNavigate,
  onSelectCategory,
}: DashboardProps) {
  
  // Progress calculations
  const learnedCount = progress.learnedCardIds.length;
  const learningPercentage = Math.round((learnedCount / totalCards) * 100);

  // Level thresholds
  const getLevelInfo = (xp: number) => {
    if (xp >= 901) return { title: 'Deriv Legend 👑', levelNum: 5, nextLevelXp: null, prevLevelXp: 901 };
    if (xp >= 601) return { title: 'Deriv Expert 🚀', levelNum: 4, nextLevelXp: 901, prevLevelXp: 601 };
    if (xp >= 351) return { title: 'Historian 📖', levelNum: 3, nextLevelXp: 601, prevLevelXp: 351 };
    if (xp >= 151) return { title: 'Explorer 🧭', levelNum: 2, nextLevelXp: 351, prevLevelXp: 151 };
    return { title: 'New Joiner 🌱', levelNum: 1, nextLevelXp: 151, prevLevelXp: 0 };
  };

  const levelInfo = getLevelInfo(progress.xpPoints);
  const xpInCurrentLevel = progress.xpPoints - levelInfo.prevLevelXp;
  const totalXpForNextLevel = levelInfo.nextLevelXp ? (levelInfo.nextLevelXp - levelInfo.prevLevelXp) : 1;
  const levelPercentage = levelInfo.nextLevelXp
    ? Math.min(100, Math.round((xpInCurrentLevel / totalXpForNextLevel) * 100))
    : 100;

  return (
    <div className="flex flex-col gap-6 pb-12 animate-fade-in">
      
      {/* 💥 CARTOON HERO BOARD */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#FFE135] to-[#FFAE00] text-black border-[4px] border-black p-6 rounded-3xl shadow-[5px_5px_0px_#000000] transition-transform hover:rotate-1">
        <div className="absolute top-[-20px] right-[-20px] bg-red-500 text-white font-black px-6 py-6 rounded-full border-4 border-black select-none pointer-events-none transform rotate-[15deg] shadow-[3px_3px_0px_#000000] text-xs leading-none flex flex-col items-center justify-center animate-pulse z-20">
          <span>POP!</span>
          <span className="text-[10px]">TRAIN</span>
        </div>

        <div className="relative z-10 space-y-3">
          <div className="flex items-center gap-1.5">
            <span className="text-[9px] font-black uppercase tracking-wider bg-black text-white px-2.5 py-0.5 rounded-full border border-black shadow-[1.5px_1.5px_0px_#FFE135]">
              🎨 CARTOON THEMED HUB
            </span>
          </div>
          
          <h1 className="text-3xl font-black tracking-tight leading-none mt-1">
            DERIV ADVENTURE!
          </h1>
          <p className="text-xs font-bold text-slate-900 leading-snug">
            Unlock secret artifacts, tackle wacky quizzes, and master Deriv's historical timeline!
          </p>
          
          <div className="pt-2 flex flex-wrap gap-2.5">
            <button
              id="dash-start-learning-btn"
              onClick={() => {
                onSelectCategory('all');
                onNavigate('cards');
              }}
              className="px-4 py-2 bg-red-550 bg-[#FF444F] text-white border-2 border-black rounded-xl font-black text-xs hover:translate-y-[-2px] active:translate-y-[2px] transition-all shadow-[3px_3px_0px_#000000] active:shadow-[1px_1px_0px_#000000] cursor-pointer flex items-center gap-1"
            >
              <Play className="w-3.5 h-3.5 fill-current" /> GO LEARN!
            </button>
            <button 
              id="dash-museum-btn"
              onClick={() => onNavigate('museum')}
              className="px-4 py-2 bg-[#00D2FF] text-black border-2 border-black rounded-xl font-black text-xs hover:translate-y-[-2px] active:translate-y-[2px] transition-all shadow-[3px_3px_0px_#000000] active:shadow-[1px_1px_0px_#000000] cursor-pointer flex items-center gap-1"
            >
              🏛️ MUSEUM
            </button>
          </div>
        </div>
      </div>

      {/* 📊 COMIC LOG BOOK (Progress Tracker) */}
      <div className="bg-white dark:bg-[#1E293B] border-[3px] border-black rounded-3xl p-5 shadow-[4px_4px_0px_#000000]">
        <h3 className="text-[11px] font-black text-black dark:text-yellow-400 uppercase tracking-widest mb-3.5 flex items-center justify-between">
          <span>📝 COMIC LOG BOOK</span>
          <span className="bg-orange-350 bg-orange-200 border border-black px-2 py-0.5 rounded text-[8px] text-black font-black uppercase rotate-3">
            🔥 STREAK: {progress.currentStreak} DAYS!
          </span>
        </h3>

        {/* Playful statistics widgets */}
        <div className="grid grid-cols-3 gap-2 text-center mb-4">
          <div className="p-2.5 bg-[#FFFCE6] dark:bg-slate-850 rounded-xl border-2 border-black shadow-[2px_2px_0px_#000000]">
            <span className="text-[9px] font-extrabold text-stone-600 dark:text-slate-400 uppercase">LEARNED</span>
            <p className="text-lg font-black text-black dark:text-white leading-none mt-1">
              {learnedCount} <span className="text-[10px] text-stone-550 font-medium">/{totalCards}</span>
            </p>
          </div>

          <div className="p-2.5 bg-[#E6F3FF] dark:bg-slate-850 rounded-xl border-2 border-black shadow-[2px_2px_0px_#000000]">
            <span className="text-[9px] font-extrabold text-stone-600 dark:text-slate-400 uppercase">SUPER XP</span>
            <p className="text-lg font-black text-[#FF444F] leading-none mt-1">
              ⚡{progress.xpPoints}
            </p>
          </div>

          <div className="p-2.5 bg-[#E6FFE6] dark:bg-slate-850 rounded-xl border-2 border-black shadow-[2px_2px_0px_#000000]">
            <span className="text-[9px] font-extrabold text-stone-600 dark:text-slate-400 uppercase">TOP QUIZ</span>
            <p className="text-lg font-black text-emerald-600 leading-none mt-1">
              {progress.highestQuizScore}%
            </p>
          </div>
        </div>

        {/* Level bar comic look */}
        <div className="space-y-1.5 pt-1">
          <div className="flex justify-between items-center text-xs">
            <div className="flex items-center gap-1.5">
              <span className="px-2 py-0.5 rounded-lg border border-black bg-yellow-300 text-black font-black text-[9px] uppercase tracking-wider">
                Rank {levelInfo.levelNum}
              </span>
              <span className="font-extrabold text-slate-900 dark:text-slate-100">{levelInfo.title}</span>
            </div>
            {levelInfo.nextLevelXp ? (
              <span className="text-stone-500 text-[10px] font-mono font-bold">
                {progress.xpPoints} / {levelInfo.nextLevelXp} XP 
              </span>
            ) : (
              <span className="text-amber-500 font-black text-[10px] uppercase">⚡ MAX LEVEL!</span>
            )}
          </div>
          
          <div className="h-4.5 w-full bg-[#FFE79A]/20 dark:bg-slate-800 rounded-xl border-2 border-black overflow-hidden relative p-0.5">
            <div 
              style={{ width: `${levelPercentage}%` }} 
              className="h-full bg-gradient-to-r from-[#FF444F] to-[#FFAE00] border border-black rounded-lg transition-all duration-300"
            />
          </div>
        </div>

        {/* Overall Completeness Bar with Cartoon design */}
        <div className="space-y-1 mt-4 pt-3.5 border-t-2 border-dashed border-black">
          <div className="flex justify-between items-center text-xs font-black text-black dark:text-white">
            <span>🌟 ADVENTURE MAP COMPLETION</span>
            <span className="text-[#FF444F] font-black">{learningPercentage}%</span>
          </div>
          <div className="h-4.5 w-full bg-slate-100 dark:bg-slate-800 rounded-xl border-2 border-black p-0.5 overflow-hidden">
            <div 
              style={{ width: `${learningPercentage}%` }} 
              className="h-full bg-[#00D2FF] border border-black rounded-lg transition-all duration-300"
            />
          </div>
        </div>
      </div>

      {/* 🧭 CENTURY AND TIME PERIOD EXPEDITIONS */}
      <div>
        <h3 className="text-xs font-black text-black dark:text-white uppercase tracking-wider mb-3.5 flex items-center justify-between">
          <span>🗺️ CHOOSE YOUR ERA</span>
          <span className="text-[9px] font-black text-slate-500 uppercase">EXPEDITIONS</span>
        </h3>
        
        <div className="grid grid-cols-2 gap-4">
          {/* Section Past */}
          <button
            id="cat-past-btn"
            onClick={() => {
              onSelectCategory('past');
              onNavigate('cards');
            }}
            className="group comic-btn bg-white dark:bg-[#1E293B] min-h-[145px] text-left p-4 relative overflow-hidden cursor-pointer flex flex-col justify-end"
          >
            {/* Background Image decoration */}
            <div className="absolute inset-0 z-0 select-none pointer-events-none">
              <img 
                src="/src/assets/images/founder_jean_yves_1781861341952.jpg" 
                alt="The Past" 
                className="w-full h-full object-cover opacity-15 dark:opacity-20 group-hover:scale-110 transition-transform duration-500" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-white/85 to-transparent dark:from-[#1E293B] dark:via-[#1E293B]/85 dark:to-transparent"></div>
            </div>

            <div className="relative z-10 w-full">
              <div className="p-1.5 rounded-xl border-2 border-black bg-red-100 dark:bg-red-950/40 text-[#FF444F] w-fit mb-3.5">
                <Calendar className="w-4 h-4" />
              </div>
              <h4 className="font-black text-sm text-black dark:text-white flex items-center gap-1">
                The Past
                <ArrowRight className="w-3.5 h-3.5 text-black stroke-[3px] group-hover:translate-x-1 transition-transform" />
              </h4>
              <p className="text-[10px] text-zinc-600 dark:text-zinc-400 mt-1 leading-snug line-clamp-2">
                Launch in 1999, first trade, 2014 Binary rebrand up to 2020.
              </p>
              <span className="inline-block text-[8px] font-black text-white bg-[#FF444F] border border-black px-2 py-0.5 rounded mt-3 uppercase">
                Cards 1–9 ({pastCardsCount} items)
              </span>
            </div>
          </button>

          {/* Section Present */}
          <button
            id="cat-present-btn"
            onClick={() => {
              onSelectCategory('present');
              onNavigate('cards');
            }}
            className="group comic-btn bg-white dark:bg-[#1E293B] min-h-[145px] text-left p-4 relative overflow-hidden cursor-pointer flex flex-col justify-end"
          >
            {/* Background Image decoration */}
            <div className="absolute inset-0 z-0 select-none pointer-events-none">
              <img 
                src="/src/assets/images/world_network_growth_1781863264732.jpg" 
                alt="The Present" 
                className="w-full h-full object-cover opacity-15 dark:opacity-20 group-hover:scale-110 transition-transform duration-500" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-white/85 to-transparent dark:from-[#1E293B] dark:via-[#1E293B]/85 dark:to-transparent"></div>
            </div>

            <div className="relative z-10 w-full">
              <div className="p-1.5 rounded-xl border-2 border-black bg-blue-100 dark:bg-blue-950/40 text-[#00D2FF] w-fit mb-3.5">
                <Cpu className="w-4 h-4" />
              </div>
              <h4 className="font-black text-sm text-black dark:text-white flex items-center gap-1">
                The Present
                <ArrowRight className="w-3.5 h-3.5 text-black stroke-[3px] group-hover:translate-x-1 transition-transform" />
              </h4>
              <p className="text-[10px] text-zinc-600 dark:text-zinc-400 mt-1 leading-snug line-clamp-2">
                National hubs scale, long serving staff, 2026 AI Master Plan.
              </p>
              <span className="inline-block text-[8px] font-black text-black bg-[#FFEE4A] border border-black px-2 py-0.5 rounded mt-3 uppercase">
                Cards 10–15 ({presentCardsCount} items)
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* 🎪 CARTOON BENTO BOARD (Gateways) */}
      <div>
        <h3 className="text-xs font-black text-black dark:text-white uppercase tracking-wider mb-3.5 select-none text-left">
          🎡 AMUSEMENT GATEWAYS
        </h3>
        
        <div className="grid grid-cols-2 gap-3.5">
          {/* Timeline Portal */}
          <button
            id="menu-timeline-btn"
            onClick={() => onNavigate('timeline')}
            className="group comic-btn bg-[#FFEDE0] dark:bg-[#1E253B] flex flex-col justify-between p-3.5 min-h-[135px] cursor-pointer text-left"
          >
            <div className="flex justify-between items-start w-full">
              <div className="p-1.5 rounded-xl border-2 border-black bg-[#FFA05E] text-black">
                <Calendar className="w-4 h-4" />
              </div>
              <span className="text-[7px] font-black uppercase text-white bg-black px-1.5 py-0.5 rounded">
                ROADMAP
              </span>
            </div>
            <div className="pt-2">
              <h5 className="font-black text-xs text-black dark:text-white flex items-center gap-0.5">
                Timeline Map ⏰
              </h5>
              <p className="text-[9.5px] text-stone-600 dark:text-stone-400 mt-0.5 leading-tight line-clamp-1">
                Explore milestones from 1999 onwards!
              </p>
            </div>
          </button>

          {/* Quiz Portal */}
          <button
            id="menu-quiz-btn"
            onClick={() => onNavigate('quiz')}
            className="group comic-btn bg-[#E6FFE6] dark:bg-[#1E2F2E] flex flex-col justify-between p-3.5 min-h-[135px] cursor-pointer text-left"
          >
            <div className="flex justify-between items-start w-full">
              <div className="p-1.5 rounded-xl border-2 border-black bg-[#4ADE80] text-black">
                <Trophy className="w-4 h-4" />
              </div>
              <span className="text-[7px] font-black uppercase text-stone-900 bg-yellow-300 border border-black px-1.5 py-0.5 rounded">
                QUIZ CHAMP
              </span>
            </div>
            <div className="pt-2">
              <h5 className="font-black text-xs text-black dark:text-white">
                Wacky Quiz! 🏆
              </h5>
              <p className="text-[9.5px] text-green-800 dark:text-green-300 mt-0.5 leading-tight line-clamp-1">
                Win real XP stars!
              </p>
            </div>
          </button>

          {/* Leaderboard Portal */}
          <button
            id="menu-leader-btn"
            onClick={() => onNavigate('leaderboard')}
            className="group comic-btn bg-[#F3E8FF] dark:bg-[#201D2F] flex flex-col justify-between p-3.5 min-h-[135px] cursor-pointer text-left"
          >
            <div className="flex justify-between items-start w-full">
              <div className="p-1.5 rounded-xl border-2 border-black bg-[#C084FC] text-black">
                <BarChart2 className="w-4 h-4" />
              </div>
              <span className="text-[7px] font-black uppercase text-white bg-black px-1.5 py-0.5 rounded">
                RANKS
              </span>
            </div>
            <div className="pt-2">
              <h5 className="font-black text-xs text-black dark:text-white">
                Rankings 🌟
              </h5>
              <p className="text-[9.5px] text-purple-800 dark:text-purple-300 mt-0.5 leading-tight line-clamp-1">
                See global champions.
              </p>
            </div>
          </button>

          {/* Museum Portal */}
          <button
            id="menu-museum-btn"
            onClick={() => onNavigate('museum')}
            className="group comic-btn bg-[#E0F2FE] dark:bg-[#1D2B3F] flex flex-col justify-between p-3.5 min-h-[135px] cursor-pointer text-left"
          >
            <div className="flex justify-between items-start w-full">
              <div className="p-1.5 rounded-xl border-2 border-black bg-[#38BDF8] text-black">
                <Map className="w-4 h-4" />
              </div>
              <span className="text-[7px] font-black uppercase text-black bg-white border border-black px-1.5 py-0.5 rounded">
                GIFS
              </span>
            </div>
            <div className="pt-2">
              <h5 className="font-black text-xs text-black dark:text-white">
                Logo Museum 🎨
              </h5>
              <p className="text-[9.5px] text-blue-800 dark:text-blue-300 mt-0.5 leading-tight line-clamp-1">
                See vintage branding evolutions.
              </p>
            </div>
          </button>
        </div>
      </div>

      {/* 🚀 CYBER DECOMPRESSION EXTRA BONUS BANNER */}
      <div 
        id="cyber-relax-banner"
        onClick={() => onNavigate('relax')}
        className="relative overflow-hidden group comic-btn bg-gradient-to-tr from-[#FF5E8E] via-[#FF444F] to-[#8100FF] p-5 text-white cursor-pointer"
      >
        <div className="relative z-10 flex items-start gap-4">
          <div className="p-2.5 rounded-xl border-2 border-black bg-yellow-300 text-black shadow-lg group-hover:scale-110 transition-transform">
            <Sparkles className="w-5 h-5 animate-spin-slow" />
          </div>
          
          <div className="flex-1 space-y-1">
            <div className="flex items-center gap-1.5">
              <span className="text-[8px] uppercase tracking-widest font-black text-black bg-yellow-300 px-2 py-0.5 rounded border border-black">
                ⚡ MATRIX ARCADE
              </span>
              <span className="text-[8px] font-black text-white bg-black px-1.5 rounded animate-bounce">PLAY STARDUST</span>
            </div>
            
            <h4 className="font-black text-sm text-yellow-300 group-hover:text-white mt-1 transition-colors">
              Cyber Decompression Station!
            </h4>
            <p className="text-[10.5px] text-slate-100 leading-snug">
              Boom! Try kinetic **Stardust Synthesizers**, trigger cosmic hums, or slash laggy bugs to feel relaxed!
            </p>
          </div>
        </div>
      </div>

      {/* 🤖 COACH CARD COMIC */}
      <div 
        className="flex group comic-btn bg-[#FFCEED] dark:bg-[#2F1E2A] p-5 gap-4 cursor-pointer text-left" 
        onClick={() => onNavigate('chat')}
      >
        <div className="p-3 bg-[#FF6AC1] border-2 border-black rounded-2xl text-black flex items-center justify-center self-start group-hover:rotate-[-6deg] transition-transform">
          <MessageSquare className="w-6 h-6" />
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <span className="text-[8.5px] uppercase font-black text-black bg-white border border-black px-2 py-0.5 rounded">
              💬 AI ADVISER
            </span>
            <span className="text-[8px] font-black text-emerald-700 bg-emerald-100 border border-emerald-500 px-1.5 rounded">ONLINE</span>
          </div>
          <h4 className="font-black text-xs text-black dark:text-white mt-2">
            Ask the AI Cartoon Coach!
          </h4>
          <p className="text-[10px] text-stone-805 dark:text-stone-300 mt-1 leading-normal">
            Quiz the wise coach about Jean-Yves' master strategy, past renames, or our future!
          </p>
        </div>
      </div>
    </div>
  );
}
