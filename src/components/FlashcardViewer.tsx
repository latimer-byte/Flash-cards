import React, { useState } from 'react';
import { 
  ArrowLeft, ArrowRight, RefreshCw, CheckCircle, Flame, 
  BookOpen, Star, HelpCircle, Shield, Award, Sparkles, Lightbulb, Check 
} from 'lucide-react';
import { FlashCard, UserProgress } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface FlashcardViewerProps {
  cards: FlashCard[];
  progress: UserProgress;
  onMarkLearned: (id: number) => void;
  onNavigate: (view: 'home' | 'cards' | 'timeline' | 'quiz' | 'leaderboard' | 'admin' | 'museum' | 'chat' | 'relax') => void;
  selectedCategoryName: 'all' | 'past' | 'present';
}

export default function FlashcardViewer({
  cards,
  progress,
  onMarkLearned,
  onNavigate,
  selectedCategoryName,
}: FlashcardViewerProps) {
  
  // Filter cards by selected category if not 'all'
  const filteredCards = cards.filter(card => {
    if (selectedCategoryName === 'past') return card.category === 'The Past';
    if (selectedCategoryName === 'present') return card.category === 'The Present';
    return true;
  });

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [favorites, setFavorites] = useState<number[]>([]);

  // Safe checks
  if (filteredCards.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center text-black">
        <HelpCircle className="w-12 h-12 text-black mb-2 animate-bounce" />
        <p className="font-black">No cards matching this category.</p>
        <button 
          onClick={() => onNavigate('home')} 
          className="mt-4 px-4 py-2 bg-[#FF444F] text-white rounded-xl border-2 border-black font-black text-xs shadow-[2px_2px_0px_#000000]"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  const currentCard = filteredCards[currentIndex];
  const isLearned = progress.learnedCardIds.includes(currentCard.id);

  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % filteredCards.length);
    }, 150);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + filteredCards.length) % filteredCards.length);
    }, 150);
  };

  const handleToggleFavorite = (id: number) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fid => fid !== id) : [...prev, id]
    );
  };

  // Pre-mapped visual icons or mock illustrations for the topic cards
  const getCategoryIllustration = (topic: string) => {
    switch (topic) {
      case 'Founding':
        return (
          <div className="w-16 h-16 rounded-2xl bg-white border-2 border-black flex items-center justify-center mx-auto shadow-[3px_3px_0px_#000000] mb-5 text-black animate-pulse">
            <BookOpen className="w-8 h-8" />
          </div>
        );
      case 'First Trade':
        return (
          <div className="w-16 h-16 rounded-2xl bg-white border-2 border-black flex items-center justify-center mx-auto shadow-[3px_3px_0px_#000000] mb-5 text-black">
            <Flame className="w-8 h-8 text-orange-500 animate-bounce" />
          </div>
        );
      case 'BetOnMarkets Launch':
        return (
          <div className="w-16 h-16 rounded-2xl bg-white border-2 border-black flex items-center justify-center mx-auto shadow-[3px_3px_0px_#000000] mb-5 text-black">
            <Sparkles className="w-8 h-8 text-[#FF444F]" />
          </div>
        );
      case 'Awards':
        return (
          <div className="w-16 h-16 rounded-2xl bg-white border-2 border-black flex items-center justify-center mx-auto shadow-[3px_3px_0px_#000000] mb-5 text-black">
            <Award className="w-8 h-8 text-yellow-400" />
          </div>
        );
      case 'AI Master Plan':
        return (
          <div className="w-16 h-16 rounded-2xl bg-white border-2 border-black flex items-center justify-center mx-auto shadow-[3px_3px_0px_#000000] mb-5 text-black">
            <RefreshCw className="w-8 h-8 text-[#00D2FF] animate-spin-slow" />
          </div>
        );
      default:
        return (
          <div className="w-16 h-16 rounded-2xl bg-white border-2 border-black flex items-center justify-center mx-auto shadow-[3px_3px_0px_#000000] mb-5 text-black">
            <HelpCircle className="w-8 h-8 text-indigo-400" />
          </div>
        );
    }
  };

  return (
    <div className="flex flex-col gap-5 pb-10 animate-fade-in max-w-sm mx-auto text-black dark:text-white font-sans">
      {/* Top Controller */}
      <div className="flex items-center justify-between">
        <button 
          id="fc-back-home"
          onClick={() => onNavigate('home')}
          className="px-3 py-1 bg-[#00D2FF] text-black border-2 border-black rounded-xl font-black text-xs hover:translate-y-[-1px] transition-transform shadow-[2px_2px_0px_#000000] active:translate-y-[1px] active:shadow-none cursor-pointer flex items-center gap-1"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-black" /> Back General
        </button>
        <span className="text-[10px] uppercase font-black text-black bg-[#FFEEACC] bg-yellow-300 border-2 border-black px-2.5 py-0.5 rounded rotate-1 shadow-[2px_2px_0px_#000000]">
          ERA: {selectedCategoryName.toUpperCase()}
        </span>
      </div>

      {/* Comic styled Progress Line */}
      <div className="space-y-1">
        <div className="flex justify-between items-center text-[10px] font-black text-stone-700 dark:text-stone-300">
          <span>LES CARD {currentIndex + 1} of {filteredCards.length}</span>
          <span className="text-red-500 font-extrabold">{progress.learnedCardIds.length} LEARNED LESSONS ({Math.round(progress.learnedCardIds.length/cards.length*100)}%)</span>
        </div>
        <div className="h-4 w-full bg-slate-100 border-2 border-black rounded-lg p-0.5 overflow-hidden">
          <div 
            style={{ width: `${((currentIndex + 1) / filteredCards.length) * 100}%` }}
            className="h-full bg-gradient-to-r from-[#FF444F] to-[#FFAE00] border border-black rounded-md transition-all duration-200"
          />
        </div>
      </div>

      {/* Flippable Card stage */}
      <div 
        id="flippable-flashcard"
        onClick={() => setIsFlipped(!isFlipped)}
        className="cursor-pointer relative min-h-[430px] w-full perspective-1000 group active:scale-[0.99] transition-all"
        style={{ transformStyle: 'preserve-3d font-sans' }}
      >
        <AnimatePresence mode="wait">
          {!isFlipped ? (
            // FRONT SIDE
            <motion.div
              key="front"
              initial={{ opacity: 0, rotateY: -90 }}
              animate={{ opacity: 1, rotateY: 0 }}
              exit={{ opacity: 0, rotateY: 90 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 bg-gradient-to-br from-[#FFE79A] to-[#FFAE00] text-black border-[4px] border-black rounded-[2rem] p-6 flex flex-col justify-between shadow-[6px_6px_0px_#000000] select-none text-center"
              style={{ backfaceVisibility: 'hidden' }}
            >
              {/* Header inside front card */}
              <div className="flex justify-between items-center">
                <span className="text-[9px] uppercase font-black bg-black text-white px-2 py-0.5 rounded-lg border border-black">
                  Card #{currentCard.id}
                </span>
                
                <button
                  id={`fc-fav-btn-${currentCard.id}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleToggleFavorite(currentCard.id);
                  }}
                  className="p-1.5 rounded-full hover:bg-black/10 text-black"
                >
                  <Star className={`w-4 h-4 ${favorites.includes(currentCard.id) ? 'fill-black text-black' : 'text-stone-805'}`} />
                </button>
              </div>

              {/* Central topic & title */}
              <div className="flex-1 flex flex-col justify-center items-center py-4">
                {getCategoryIllustration(currentCard.topic)}
                
                <span className="text-[10px] uppercase font-black tracking-widest text-[#FF444F] bg-white border border-black px-2.5 py-0.5 rounded-md shadow-[1.5px_1.5px_0px_#000000]">
                  {currentCard.topic}
                </span>
                
                <h3 className="text-xl font-black text-black tracking-tight leading-tight mt-3">
                  {currentCard.question}
                </h3>
              </div>

              {/* Click to flip tip tag */}
              <div className="text-center">
                <p className="text-[9px] font-black uppercase tracking-wider text-black bg-white border border-black px-3 py-1.5 rounded-xl inline-flex items-center gap-1.5 animate-bounce shadow-[2px_2px_0px_#000000]">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin-slow" /> TAP CARD TO REVEAL KEY ANSWER!
                </p>
              </div>
            </motion.div>
          ) : (
            // BACK SIDE
            <motion.div
              key="back"
              initial={{ opacity: 0, rotateY: 90 }}
              animate={{ opacity: 1, rotateY: 0 }}
              exit={{ opacity: 0, rotateY: -90 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 bg-white dark:bg-slate-900 border-[4px] border-black rounded-[2rem] p-5 flex flex-col justify-between shadow-[6px_6px_0px_#000000] overflow-y-auto"
              style={{ backfaceVisibility: 'hidden' }}
            >
              {/* Header inside back card */}
              <div className="flex justify-between items-center border-b-2 border-dashed border-black/30 pb-3">
                <span className="text-[9.5px] font-black text-white bg-black px-2 py-0.5 rounded-lg border border-black dark:border-slate-800">
                  REVEAL FACT
                </span>
                
                <button
                  id="fc-flip-back-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsFlipped(false);
                  }}
                  className="text-[10px] text-[#FF444F] hover:underline font-black flex items-center gap-1 cursor-pointer bg-red-105 border border-black px-1.5 py-0.3 rounded"
                >
                  <RefreshCw className="w-3 h-3" /> See Question
                </button>
              </div>

              {/* Back Content scrollable */}
              <div className="flex-1 py-3 text-left space-y-4">
                <div>
                  <span className="text-[9.5px] uppercase tracking-widest font-black text-[#FF444F] block">📚 THE HISTORIC CORE FACT</span>
                  <p className="text-xs text-slate-900 dark:text-slate-100 mt-1.5 leading-relaxed font-black">
                    {currentCard.answer}
                  </p>
                </div>

                {currentCard.imageUrl && (
                  <div className="w-full h-24 rounded-2xl overflow-hidden border-2 border-black shadow-[2px_2px_0px_#000000] relative group bg-neutral-100 dark:bg-slate-950">
                    <img 
                      src={currentCard.imageUrl} 
                      alt={currentCard.topic} 
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-1.5 left-1.5 bg-black border border-white text-white text-[8px] font-black uppercase px-2 py-0.5 rounded-md tracking-wider">
                      HISTORIC RECORD
                    </div>
                  </div>
                )}

                {/* Fun Fact highlighted colored box */}
                <div className="p-3.5 bg-[#FFEEF1] dark:bg-slate-950 border-2 border-black rounded-2xl shadow-[2px_2px_0px_#000000]">
                  <div className="flex items-center gap-1.5 text-[9.5px] font-black text-[#FF444F] uppercase tracking-widest">
                    <Lightbulb className="w-4 h-4 text-[#FF444F]" />
                    <span>⚡ DID YOU KNOW? (BONUS TRIVIA)</span>
                  </div>
                  <p className="text-[10.5px] text-slate-800 dark:text-slate-300 mt-1 leading-relaxed font-bold">
                    {currentCard.funFact}
                  </p>
                </div>

                {/* Key takeaways bullet points */}
                <div className="space-y-1.5 pt-1">
                  <span className="text-[9.5px] uppercase tracking-widest font-black text-black dark:text-white block border-b border-black/10 pb-1">⚡ EXPERT TAKEAWAYS & LESSONS</span>
                  <ul className="space-y-1.5 pt-1">
                    {currentCard.keyTakeaways.map((takeaway, index) => (
                      <li key={index} className="flex gap-2 text-[10.5px] text-slate-800 dark:text-slate-200 leading-snug font-semibold">
                        <span className="text-red-500 font-extrabold text-xs select-none">•</span>
                        <span>{takeaway}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Status and learned toggle */}
              <div className="border-t-2 border-dashed border-black/30 pt-4 flex items-center justify-between">
                <button
                  id={`fc-learned-btn-${currentCard.id}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onMarkLearned(currentCard.id);
                  }}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-black border-2 border-black hover:translate-y-[-1px] transition-all cursor-pointer ${
                    isLearned 
                      ? 'bg-[#4ADE80] text-black shadow-[2px_2px_0px_#000000]'
                      : 'bg-white text-black hover:bg-yellow-50 shadow-[1px_1px_0px_#000000]'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>{isLearned ? 'LEARNED ✓' : 'MARK LESSON LEARNED'}</span>
                </button>

                {isLearned && (
                  <span className="text-[9px] font-black text-emerald-700 bg-emerald-100 border-2 border-black px-2 py-0.5 rounded-lg animate-bounce">
                    +20 XP !
                  </span>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Comic stack layout layers */}
        <div className="absolute -bottom-2.5 inset-x-6 h-10 bg-[#FFD2E2]/60 border-2 border-black rounded-[1.8rem] -z-10 pointer-events-none opacity-90"></div>
        <div className="absolute -bottom-4.5 inset-x-12 h-10 bg-[#00D2FF]/40 border-2 border-black rounded-[1.8rem] -z-20 pointer-events-none opacity-80 animate-pulse"></div>
      </div>

      {/* Swipe controllers Footer */}
      <div className="flex items-center justify-between gap-4">
        <button
          id="fc-prev-btn"
          onClick={handlePrev}
          className="flex-1 flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-white text-black border-2 border-black font-black text-xs hover:translate-y-[-1px] active:translate-y-[1px] active:shadow-none transition-all cursor-pointer shadow-[3px_3px_0px_#000000]"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> PREVIOUS
        </button>
        <button
          id="fc-next-btn"
          onClick={handleNext}
          className="flex-1 flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-[#FF444F] text-white border-2 border-black font-black text-xs hover:translate-y-[-1px] active:translate-y-[1px] active:shadow-none transition-all cursor-pointer shadow-[3px_3px_0px_#000000]"
        >
          NEXT CARD <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Tips */}
      <p className="text-[10px] text-stone-500 text-center font-bold uppercase tracking-wide">
        💡 TRIVIA TIP: SWIPE OR CLICK ALL 15 FLASHCARDS FOR ULTRA XP POINTS BOOST!
      </p>
    </div>
  );
}
