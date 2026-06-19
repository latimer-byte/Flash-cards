import React from 'react';
import { Award, Flame, User, Search, Home, Moon, Sun, Shield, Sparkles } from 'lucide-react';
import { UserProgress } from '../types';

interface HeaderProps {
  progress: UserProgress;
  onNavigate: (view: 'home' | 'cards' | 'timeline' | 'quiz' | 'leaderboard' | 'admin' | 'museum' | 'chat' | 'relax') => void;
  currentView: string;
  searchTerm: string;
  onSearchChange: (val: string) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export default function Header({
  progress,
  onNavigate,
  currentView,
  searchTerm,
  onSearchChange,
  darkMode,
  onToggleDarkMode,
}: HeaderProps) {
  // Determine current user level based on XP
  const getLevelInfo = (xp: number) => {
    if (xp >= 901) return { title: 'Deriv Legend', levelNum: 5, bg: 'bg-[#FFEE4A] text-black border-2 border-black shadow-[2px_2px_0px_#000000]' };
    if (xp >= 601) return { title: 'Deriv Expert', levelNum: 4, bg: 'bg-[#C084FC] text-black border-2 border-black shadow-[2px_2px_0px_#000000]' };
    if (xp >= 351) return { title: 'Historian', levelNum: 3, bg: 'bg-[#FF444F] text-white border-2 border-black shadow-[2px_2px_0px_#000000]' };
    if (xp >= 151) return { title: 'Explorer', levelNum: 2, bg: 'bg-[#00D2FF] text-black border-2 border-black shadow-[2px_2px_0px_#000000]' };
    return { title: 'New Joiner', levelNum: 1, bg: 'bg-[#E2E8F0] text-black border-2 border-black shadow-[2px_2px_0px_#000000]' };
  };

  const levelInfo = getLevelInfo(progress.xpPoints);

  return (
    <header className="sticky top-0 z-30 w-full bg-[#FFFDF0] dark:bg-[#0F172A] border-b-[4px] border-black shadow-md transition-colors duration-200">
      <div className="max-w-md mx-auto px-4 py-3 flex flex-col gap-2">
        {/* Top brand line */}
        <div className="flex items-center justify-between">
          <button 
            id="btn-brand-home"
            onClick={() => onNavigate('home')} 
            className="flex items-center gap-2 text-left focus:outline-none group"
          >
            {/* Playful Spinning Cartoon Logo */}
            <div className="w-9 h-9 rounded-2xl bg-[#FF444F] border-[3px] border-black flex items-center justify-center text-white font-black text-lg relative overflow-hidden group-hover:rotate-[15deg] transition-transform shadow-[3px_3px_0px_#000000]">
              d
              <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-yellow-300 border-b border-l border-black"></div>
            </div>
            <div>
              <div className="flex items-center gap-1">
                <span className="font-extrabold text-sm text-slate-900 dark:text-white tracking-tight uppercase">deriv</span>
                <span className="text-[8.5px] uppercase font-black text-black bg-[#00D2FF] border border-black px-1.5 rounded rotate-[-2deg]">Fun Hub</span>
              </div>
              <p className="text-[9px] text-[#FF444F] font-black tracking-wider uppercase">🎉 CARTOON PLAYGROUND</p>
            </div>
          </button>

          {/* User Score Stats indicators */}
          <div className="flex items-center gap-1.5">
            {/* XP Bubble */}
            <div 
              onClick={() => onNavigate('leaderboard')}
              className="flex items-center gap-1 px-2 py-1 rounded-xl bg-emerald-300 text-black font-black text-[10px] border-2 border-black shadow-[2px_2px_0px_#000000] cursor-pointer hover:scale-105 transition-transform"
              title="Your super power experience points (XP)!"
            >
              <span>⚡ {progress.xpPoints} XP</span>
            </div>

            {/* Streak pop indicator */}
            <div 
              className="flex items-center gap-1 px-1.5 py-1 rounded-xl bg-orange-300 text-black border-2 border-black shadow-[2px_2px_0px_#000000] font-black text-[10px]"
              title="How many days in a row you learned!"
            >
              <Flame className={`w-3.5 h-3.5 ${progress.currentStreak > 0 ? 'text-red-650 fill-red-500 animate-bounce' : 'text-slate-500'}`} />
              <span>{progress.currentStreak}d</span>
            </div>

            {/* Level Badge */}
            <div 
              onClick={() => onNavigate('leaderboard')}
              className={`flex items-center gap-0.5 px-2 py-1 rounded-xl font-bold text-[10px] cursor-pointer hover:scale-105 transition-transform ${levelInfo.bg}`}
              title={`Level ${levelInfo.levelNum}: ${levelInfo.title}`}
            >
              <Award className="w-3.5 h-3.5 animate-pulse" />
              <span>Lvl.{levelInfo.levelNum}</span>
            </div>
          </div>
        </div>

        {/* Global Search and Navigation Row */}
        <div className="flex items-center gap-2 mt-1">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-black" />
             <input
              id="search-input"
              type="text"
              placeholder="Search history, products..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 rounded-xl text-xs bg-[#FFEE7C]/20 text-black placeholder-zinc-500 font-extrabold border-2 border-black focus:outline-none focus:bg-[#FFEE7C]/40 transition-colors"
            />
            {searchTerm && (
              <button 
                id="btn-clear-search"
                onClick={() => onSearchChange('')} 
                className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-[#FF444F] hover:underline font-black uppercase"
              >
                Reset
              </button>
            )}
          </div>

          {/* Quick direct screens */}
          <div className="flex gap-1.5">
            {/* Quick Cyber Station */}
            <button
              id="btn-decompress-quick"
              onClick={() => onNavigate('relax')}
              className={`p-1.5 rounded-xl border-2 border-black hover:bg-yellow-100 dark:hover:bg-slate-800 transition-all shadow-[2px_2px_0px_#000000] active:translate-y-0.5 active:shadow-0 relative ${currentView === 'relax' ? 'bg-[#FF444F] text-white' : 'bg-white text-[#FF444F]'}`}
              title="Decompress"
            >
              <Sparkles className="w-4 h-4 animate-spin-slow" />
            </button>

            <button
              id="nav-btn-home"
              onClick={() => onNavigate('home')}
              className={`p-1.5 rounded-xl border-2 border-black hover:bg-yellow-100 dark:hover:bg-slate-800 transition-all shadow-[2px_2px_0px_#000000] active:translate-y-0.5 active:shadow-0 ${currentView === 'home' ? 'bg-amber-100' : 'bg-white text-slate-700'}`}
              title="Home Base"
            >
              <Home className="w-4 h-4" />
            </button>
            <button
              id="nav-btn-admin"
              onClick={() => onNavigate('admin')}
              className={`p-1.5 rounded-xl border-2 border-black hover:bg-yellow-100 dark:hover:bg-slate-800 transition-all shadow-[2px_2px_0px_#000000] active:translate-y-0.5 active:shadow-0 ${currentView === 'admin' ? 'bg-amber-100' : 'bg-white text-slate-700'}`}
              title="Admin Panel"
            >
              <Shield className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
