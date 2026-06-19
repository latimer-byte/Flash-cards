import React, { useState } from 'react';
import { 
  ArrowLeft, Calendar, Award, Compass, MapPin, 
  ChevronRight, ArrowRight, Zap, Target, BookOpen 
} from 'lucide-react';
import { FlashCard } from '../types';

interface TimelineViewProps {
  cards: FlashCard[];
  onNavigate: (view: 'home' | 'cards' | 'timeline' | 'quiz' | 'leaderboard' | 'admin' | 'museum' | 'chat' | 'relax') => void;
  onOpenCard: (cardId: number) => void;
}

interface Milestone {
  year: string;
  title: string;
  description: string;
  cardId: number;
  highlightColor: string;
  icon: string;
}

export default function TimelineView({ 
  cards, 
  onNavigate, 
  onOpenCard 
}: TimelineViewProps) {
  
  const milestones: Milestone[] = [
    { 
      year: '1999', 
      title: 'Founded as Exbet 🐣', 
      description: 'Jean-Yves Sireau establishes the world\'s first fixed-odds trading algorithm.',
      cardId: 1,
      highlightColor: 'bg-[#FF444F]',
      icon: 'Building'
    },
    { 
      year: '2000', 
      title: 'First Online Trade 💰', 
      description: 'The world\'s first commercial retail fixed-odds option trade is executed online.',
      cardId: 2,
      highlightColor: 'bg-[#4ADE80]',
      icon: 'TrendingUp'
    },
    { 
      year: '2001', 
      title: 'BetOnMarkets Launch 🚀', 
      description: 'Pioneering platform simplifies traditional Wall Street options for average users.',
      cardId: 3,
      highlightColor: 'bg-[#00D2FF]',
      icon: 'Rocket'
    },
    { 
      year: '2007–2008', 
      title: 'Shares Magazine Awards 🏆', 
      description: 'Consecutive recognition as the "Best Fixed-Odds Financial Provider" globally.',
      cardId: 4,
      highlightColor: 'bg-[#FFEE4A]',
      icon: 'Trophy'
    },
    { 
      year: '2014', 
      title: 'Binary.com Rebrand 🔄', 
      description: 'Rebranding to Binary.com to support over 1 Million clients and professional operations.',
      cardId: 5,
      highlightColor: 'bg-stone-700',
      icon: 'RefreshCw'
    },
    { 
      year: '2015', 
      title: 'MFSA Regulatory License 📜', 
      description: 'Obtaining European-wide investments permit from the prestigious Malta regulator.',
      cardId: 6,
      highlightColor: 'bg-[#C084FC]',
      icon: 'ShieldCheck'
    },
    { 
      year: '2016', 
      title: 'MT5 & WebTrader Launch ⚡', 
      description: 'Integrating MetaTrader 5 (MT5) for advanced forex and CFD leverage trades.',
      cardId: 7,
      highlightColor: 'bg-[#00D2FF]',
      icon: 'Zap'
    },
    { 
      year: '2018–2019', 
      title: 'Global Office Footprint 🌍', 
      description: 'Opening physical developer operations in Rwanda, Paraguay, Cyprus, and Malaysia.',
      cardId: 8,
      highlightColor: 'bg-pink-400',
      icon: 'Globe'
    },
    { 
      year: '2020', 
      title: 'Deriv.com Transition 🎉', 
      description: 'Overhauling UI and launching brand-new client platforms (DTrader, DBot, Deriv X).',
      cardId: 9,
      highlightColor: 'bg-[#FF444F]',
      icon: 'Award'
    },
    { 
      year: '2026', 
      title: 'AI Master Plan 🤖', 
      description: 'Embedding generative assistants and risk systems to lead standard AI technologies.',
      cardId: 13,
      highlightColor: 'bg-yellow-400',
      icon: 'Cpu'
    }
  ];

  const [selectedMilestone, setSelectedMilestone] = useState<Milestone>(milestones[0]);

  return (
    <div className="flex flex-col gap-5 pb-10 animate-fade-in font-sans text-black dark:text-white">
      {/* Top Controller */}
      <div className="flex items-center justify-between">
        <button 
          id="tl-back-home"
          onClick={() => onNavigate('home')}
          className="px-3 py-1 bg-[#4ADE80] text-black border-2 border-black rounded-xl font-black text-xs hover:translate-y-[-1px] transition-transform shadow-[2px_2px_0px_#000000] active:translate-y-[1px] active:shadow-none cursor-pointer flex items-center gap-1"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-black" /> Back General
        </button>
        <span className="text-[10px] uppercase tracking-widest font-black text-black bg-white dark:bg-slate-900 border-2 border-black px-2 py-0.5 rounded rotate-1 shadow-[2px_2px_0px_#000000]">
          ⏰ MILSTESTONE ROAD
        </span>
      </div>

      {/* Intro */}
      <div className="text-center bg-[#C5F2FF] border-3 border-black p-4 rounded-3xl shadow-[3px_3px_0px_#000000] text-black">
        <h2 className="text-xl font-black uppercase text-black">MILSTONE SAFARI</h2>
        <p className="text-[11px] font-bold text-slate-800 leading-normal">
          Jump along the interactive time path cells to inspect crucial milestones of our history since 1999!
        </p>
      </div>

      {/* HORIZONTAL TIMELINE CELL TRACKER */}
      <div className="relative w-full overflow-x-auto py-5 px-3 bg-[#FFEEF3] dark:bg-slate-900 rounded-3xl border-3 border-black shadow-[4px_4px_0px_#000000]">
        {/* Horizontal background track bar */}
        <div className="absolute left-0 right-0 top-1/2 h-2 bg-black -translate-y-1/2 min-w-[770px]"></div>
        
        <div className="flex justify-between gap-6 items-center min-w-[770px] relative z-10">
          {milestones.map((milestone) => {
            const isSelected = selectedMilestone.year === milestone.year;
            return (
              <button
                id={`milestone-btn-${milestone.year.replace('–', '-')}`}
                key={milestone.year}
                onClick={() => setSelectedMilestone(milestone)}
                className="flex flex-col items-center focus:outline-none transition-all cursor-pointer"
              >
                {/* Milestone Dot cell */}
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-black text-xs transition-transform transform ${
                  isSelected 
                    ? `bg-[#FF444F] text-white scale-110 border-3 border-black shadow-[3px_3px_0px_#000000] rotate-[-6deg]` 
                    : 'bg-white text-black border-2 border-black hover:bg-yellow-100 shadow-[1px_1px_0px_#000000]'
                }`}>
                  {milestone.year.split('–')[0]}
                </div>
                
                {/* Year tag label */}
                <span className={`text-[10px] font-black mt-2 px-2 py-0.5 rounded-lg border border-black shadow-[1px_1px_0px_#000000] ${
                  isSelected ? 'bg-black text-white' : 'bg-[#FFF] text-black'
                }`}>
                  {milestone.year}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* SELECTED MILESTONE DETAIL SHOWCASE CARD */}
      <div className="bg-white dark:bg-[#1E293B] border-[3px] border-black rounded-[2.5rem] p-6 shadow-[5px_5px_0px_#000000] relative overflow-hidden text-black dark:text-white">
        <div className="absolute -right-3 -top-3 bg-yellow-300 text-black font-black border-2 border-black p-2.5 rounded-full rotate-[12deg] text-[9px] select-none pointer-events-none shadow-[2px_2px_0px_#000000]">
          INFO BOOT!
        </div>

        <div className="flex justify-between items-start">
          <span className="px-2.5 py-1 rounded-xl text-[9px] uppercase font-black text-white bg-[#FF444F] border-2 border-black shadow-[2px_2px_0px_#000000]">
            YEAR {selectedMilestone.year}
          </span>
          <span className="text-[10px] font-black uppercase text-black dark:text-yellow-400">🔥 spotlight</span>
        </div>

        <h3 className="text-xl font-black text-black dark:text-white mt-4 tracking-tight uppercase">
          {selectedMilestone.title}
        </h3>

        <p className="text-xs text-slate-800 dark:text-slate-300 mt-2 leading-relaxed font-bold">
          {selectedMilestone.description}
        </p>

        {/* Action to unlock/refer back to flashcard */}
        <div className="mt-5 pt-4 border-t-2 border-dashed border-black flex items-center justify-between gap-2">
          <div className="text-[10px] text-stone-500 font-black">
            Linked card: Card #{selectedMilestone.cardId}
          </div>
          
          <button
            id={`open-linked-card-${selectedMilestone.cardId}`}
            onClick={() => onOpenCard(selectedMilestone.cardId)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#00D2FF] text-black font-black text-xs border-2 border-black hover:translate-y-[-1.5px] shadow-[2.5px_2.5px_0px_#000000] active:translate-y-[1.5px] active:shadow-none transition-all cursor-pointer"
          >
            <span>Read Quiz Card</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Mobile Vertical Road List Tip */}
      <div className="space-y-3">
        <h3 className="text-xs font-black text-black dark:text-white uppercase tracking-wider">
          🚀 FAST TRACK ROAD CEL
        </h3>
        <div className="space-y-2">
          {milestones.slice(0, 5).map((m) => {
            const isSel = selectedMilestone.year === m.year;
            return (
              <div 
                key={m.year}
                onClick={() => setSelectedMilestone(m)}
                className={`p-3 rounded-2xl border-2 border-black flex items-center justify-between cursor-pointer transition-all ${
                  isSel 
                    ? 'bg-[#FFEEAC] text-black shadow-[3px_3px_0px_#000000]' 
                    : 'bg-white text-black hover:bg-neutral-50 shadow-[2px_2px_0px_#000000]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-black text-red-500">{m.year}</span>
                  <span className="text-xs font-black text-black">{m.title}</span>
                </div>
                <ChevronRight className="w-4 h-4 text-black" />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
