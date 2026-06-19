import React from 'react';
import { ArrowLeft, Award, Flame, Trophy, Search, Sparkles, User, Medal } from 'lucide-react';
import { LeaderboardEntry, UserProgress } from '../types';

interface LeaderboardViewProps {
  entries: LeaderboardEntry[];
  progress: UserProgress;
  onNavigate: (view: 'home' | 'cards' | 'timeline' | 'quiz' | 'leaderboard' | 'admin' | 'museum' | 'chat' | 'relax') => void;
}

export default function LeaderboardView({
  entries,
  progress,
  onNavigate,
}: LeaderboardViewProps) {
  
  // Assemble full top list including user in the appropriate rank
  const getLevelName = (xp: number) => {
    if (xp >= 901) return 'Deriv Legend 👑';
    if (xp >= 601) return 'Deriv Expert 🚀';
    if (xp >= 351) return 'Historian 📖';
    if (xp >= 151) return 'Explorer 🧭';
    return 'New Joiner 🌱';
  };

  // Add current active user
  const currentUserEntry: LeaderboardEntry = {
    rank: 0, 
    name: 'You (latimer@deriv.com)', 
    department: 'Technology', 
    xp: progress.xpPoints,
    level: getLevelName(progress.xpPoints),
    isCurrentUser: true
  };

  const combinedEntries = [...entries];
  
  // Find where the user fits
  const userRankIndex = combinedEntries.findIndex(e => e.xp <= currentUserEntry.xp);
  let finalRank = combinedEntries.length + 1;
  if (userRankIndex !== -1) {
    currentUserEntry.rank = userRankIndex + 1;
    combinedEntries.splice(userRankIndex, 0, currentUserEntry);
    // Adjust lower ranks
    for (let i = userRankIndex + 1; i < combinedEntries.length; i++) {
      combinedEntries[i].rank = i + 1;
    }
  } else {
    currentUserEntry.rank = combinedEntries.length + 1;
    combinedEntries.push(currentUserEntry);
  }

  return (
    <div className="flex flex-col gap-5 pb-10 animate-fade-in max-w-sm mx-auto font-sans text-black dark:text-white">
      {/* Top Controller */}
      <div className="flex items-center justify-between">
        <button 
          id="lb-back-home"
          onClick={() => onNavigate('home')}
          className="px-3 py-1 bg-[#00D2FF] text-black border-2 border-black rounded-xl font-black text-xs hover:translate-y-[-1px] transition-transform shadow-[2px_2px_0px_#000000] active:translate-y-[1px] active:shadow-none cursor-pointer flex items-center gap-1"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-black" /> Back General
        </button>
        <span className="text-[10px] uppercase tracking-widest font-black text-stone-600 dark:text-yellow-400 bg-white dark:bg-slate-900 border-2 border-black px-2 py-0.5 rounded rotate-1 shadow-[2px_2px_0px_#000000]">
          🏆 HALL OF CHAMPIONS
        </span>
      </div>

      {/* Intro Banner */}
      <div className="text-center bg-[#FFE5AA] border-4 border-black p-4 rounded-3xl shadow-[4px_4px_0px_#000000] text-black">
        <Medal className="w-12 h-12 text-[#FF444F] mx-auto animate-bounce" />
        <h2 className="text-2xl font-black uppercase tracking-tight mt-1.5 text-black">
          SQUAD RANKINGS
        </h2>
        <p className="text-[11px] font-bold text-stone-800 leading-normal">
          Check out the global Deriv Hall of Fame! Earn score bonuses in Quizzes and activities to reach Level 5!
        </p>
      </div>

      {/* Podium spotlight for top 3 in cartoon neon styles */}
      <div className="grid grid-cols-3 items-end gap-1.5 pt-4 pb-2 border-b-4 border-dashed border-black">
        {/* Rank 2 (Silver) */}
        {combinedEntries[1] && (
          <div className="flex flex-col items-center p-3 bg-white border-2 border-black rounded-t-2xl shadow-[2px_2px_0px_#000000] text-black">
            <span className="text-xs font-black px-1.5 py-0.2 bg-slate-200 border border-black rounded-full rotate-[-5deg]">#2</span>
            <div className="w-8 h-8 rounded-full bg-slate-100 border-2 border-black flex items-center justify-center font-black text-slate-800 text-xs mt-1 shadow-sm">
              {combinedEntries[1].name.substring(0,2).toUpperCase()}
            </div>
            <p className="text-[10.5px] font-black truncate w-full text-center mt-1 text-black">{combinedEntries[1].name.split(' ')[0]}</p>
            <span className="text-[9.5px] font-black text-blue-600">{combinedEntries[1].xp} XP</span>
          </div>
        )}

        {/* Rank 1 Podium Gold */}
        {combinedEntries[0] && (
          <div className="flex flex-col items-center p-3.5 bg-[#FFF275] border-[3px] border-black rounded-t-[2rem] relative shadow-[4px_4px_0px_#000000] text-black">
            <div className="absolute -top-3.5 bg-[#FF444F] text-white border-2 border-black px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-wider shadow-sm animate-bounce">
              👑 PRIME
            </div>
            <span className="text-sm font-black text-black">#1</span>
            <div className="w-10 h-10 rounded-full bg-white border-2 border-black flex items-center justify-center font-black text-orange-600 text-sm shadow-inner">
              {combinedEntries[0].name.substring(0,2).toUpperCase()}
            </div>
            <p className="text-xs font-black truncate w-full text-center mt-1.5 text-black">{combinedEntries[0].name.split(' ')[0]}</p>
            <span className="text-[10px] font-black text-[#FF444F]">{combinedEntries[0].xp} XP</span>
          </div>
        )}

        {/* Rank 3 (Bronze) */}
        {combinedEntries[2] && (
          <div className="flex flex-col items-center p-3 bg-white border-2 border-black rounded-t-2xl shadow-[2px_2px_0px_#000000] text-black">
            <span className="text-xs font-black px-1.5 py-0.2 bg-orange-200 border border-black rounded-full rotate-[6deg]">#3</span>
            <div className="w-8 h-8 rounded-full bg-orange-100 border-2 border-black flex items-center justify-center font-black text-amber-900 text-xs mt-1 shadow-sm">
              {combinedEntries[2].name.substring(0,2).toUpperCase()}
            </div>
            <p className="text-[10.5px] font-black truncate w-full text-center mt-1 text-black">{combinedEntries[2].name.split(' ')[0]}</p>
            <span className="text-[9.5px] font-black text-emerald-600">{combinedEntries[2].xp} XP</span>
          </div>
        )}
      </div>

      {/* Full ranking list scrolling deck with cartoon neon borders */}
      <div className="space-y-3">
        {combinedEntries.map((entry) => {
          const isUser = entry.isCurrentUser;
          
          return (
            <div
              id={`leader-entry-rank-${entry.rank}`}
              key={entry.rank + '-' + entry.name}
              className={`p-3.5 rounded-2xl flex items-center justify-between border-2 border-black transition-all ${
                isUser 
                  ? 'bg-[#FFEEAC] text-black shadow-[4px_4px_0px_#000000] scale-[1.01]' 
                  : 'bg-white text-black shadow-[3px_3px_0px_#000000]'
              }`}
            >
              <div className="flex items-center gap-3">
                {/* Position num */}
                <span className={`font-mono text-xs font-black w-6 text-center ${
                  entry.rank === 1 ? 'text-amber-500 text-sm' :
                  entry.rank === 2 ? 'text-slate-500' :
                  entry.rank === 3 ? 'text-amber-800' :
                  'text-slate-700'
                }`}>
                  #{entry.rank}
                </span>

                {/* Profile icon */}
                <div className={`w-8.5 h-8.5 rounded-xl border-2 border-black flex items-center justify-center text-xs font-black ${
                  isUser ? 'bg-[#FF444F] text-white shadow-inner' : 'bg-stone-100 text-[#00D2FF]'
                }`}>
                  {isUser ? <User className="w-4 h-4" /> : entry.name.charAt(0).toUpperCase()}
                </div>

                {/* Details */}
                <div>
                  <h4 className={`text-xs font-black leading-none ${isUser ? 'text-red-500 font-black' : 'text-slate-900'}`}>
                    {entry.name}
                  </h4>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="text-[9px] text-stone-500 font-extrabold uppercase tracking-tight">{entry.department}</span>
                    <span className="text-[8.5px] bg-[#00D2FF]/20 border border-black/4 w-fit px-1.5 py-0.1 rounded-md font-black">
                      {entry.level}
                    </span>
                  </div>
                </div>
              </div>

              {/* Total score badge */}
              <div className="text-right flex flex-col items-end">
                <span className="text-xs font-black text-slate-900">{entry.xp} XP</span>
                {isUser && (
                  <span className="text-[7.5px] uppercase font-black text-red-500 animate-pulse bg-red-100 px-1 rounded border border-red-200">
                    SQUAD ACTIVE
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
