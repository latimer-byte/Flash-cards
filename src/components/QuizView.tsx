import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowLeft, Trophy, Clock, CheckCircle2, XCircle, 
  RefreshCw, Award, Play, ChevronRight, HelpCircle, Sparkles, Check, Share2 
} from 'lucide-react';
import { QuizQuestion, UserProgress } from '../types';

interface QuizViewProps {
  questions: QuizQuestion[];
  progress: UserProgress;
  onQuizCompleted: (scorePercentage: number, xpEarned: number) => void;
  onNavigate: (view: 'home' | 'cards' | 'timeline' | 'quiz' | 'leaderboard' | 'admin' | 'museum' | 'chat' | 'relax') => void;
}

export default function QuizView({
  questions,
  progress,
  onQuizCompleted,
  onNavigate,
}: QuizViewProps) {
  
  const QUIZ_LENGTH = 5;
  const [sessionQuestions, setSessionQuestions] = useState<QuizQuestion[]>([]);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<string | string[]>('');
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [correctAnswersCount, setCorrectAnswersCount] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isQuizComplete, setIsQuizComplete] = useState(false);
  
  // Timer states
  const [elapsedTime, setElapsedTime] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // States for matching or ordering games
  const [orderedList, setOrderedList] = useState<string[]>([]);

  // Initialize session questions randomly
  const startNewQuiz = () => {
    // Shuffle the available questions and take 5
    const shuffled = [...questions].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, Math.min(shuffled.length, QUIZ_LENGTH));
    setSessionQuestions(selected);
    setCurrentQIndex(0);
    setSelectedAnswers('');
    setIsAnswerSubmitted(false);
    setCorrectAnswersCount(0);
    setElapsedTime(0);
    setIsQuizComplete(false);
    setIsPlaying(true);
    setOrderedList([]);
    
    // Start interval
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setElapsedTime((prev) => prev + 1);
    }, 1000);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const currentQuestion = sessionQuestions[currentQIndex];

  // Initialize chronological ordering pool if it's timeline_ordering
  useEffect(() => {
    if (currentQuestion && currentQuestion.type === 'timeline_ordering' && currentQuestion.options) {
      setOrderedList([...currentQuestion.options].sort(() => 0.5 - Math.random()));
    } else {
      setOrderedList([]);
    }
  }, [currentQuestion]);

  if (!isPlaying && !isQuizComplete) {
    return (
      <div className="flex flex-col gap-5 py-4 pb-10 text-center max-w-sm mx-auto animate-fade-in font-sans text-black dark:text-white">
        <div className="w-20 h-20 rounded-3xl bg-yellow-300 border-4 border-black text-black mx-auto flex items-center justify-center shadow-[4px_4px_0px_#000000] rotate-[-4deg] animate-bounce">
          <Trophy className="w-9 h-9" />
        </div>
        
        <div>
          <h2 className="text-3xl font-black text-black dark:text-white uppercase tracking-tight">WACKY TRIVIA!</h2>
          <p className="text-xs font-bold text-slate-700 dark:text-slate-350 mt-1.5 leading-relaxed">
            Smash incorrect theories, drag timeline rows, and prove who reigns as the supreme history master!
          </p>
        </div>

        {/* Requirements and Rewards Widget */}
        <div className="p-5 bg-white border-3 border-black rounded-[2rem] text-left space-y-3.5 shadow-[4px_4px_0px_#000000] text-black">
          <h4 className="text-xs font-black text-[#FF444F] uppercase tracking-widest">🏆 REWARD SCHEME</h4>
          <ul className="text-xs font-bold space-y-2.5">
            <li className="flex gap-2">
              <span className="text-[#00D2FF] font-black">🔥</span>
              <span>Each session delivers {QUIZ_LENGTH} interactive random questions.</span>
            </li>
            <li className="flex gap-2">
              <span className="text-[#00D2FF] font-black">⚡</span>
              <span>Earn <span className="bg-emerald-300 px-1 border border-black rounded">+25 XP</span> per correct response.</span>
            </li>
            <li className="flex gap-2">
              <span className="text-[#00D2FF] font-black">💎</span>
              <span>Flawless 100% scores unlock massive double level speed bonuses!</span>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-3 pt-2">
          <button
            id="start-quiz-btn"
            onClick={startNewQuiz}
            className="w-full py-3.5 bg-[#FF444F] text-white border-2 border-black rounded-2xl font-black text-xs tracking-wider uppercase transition-all shadow-[4px_4px_0px_#000000] active:translate-y-1 active:shadow-none cursor-pointer hover:scale-[1.01]"
          >
            🏁 START QUIZ SHOWDOWN!
          </button>
          
          <button
            id="quiz-back-home"
            onClick={() => onNavigate('home')}
            className="w-full py-3 bg-[#00D2FF] text-black border-2 border-black rounded-2xl font-black text-xs hover:translate-y-[-2px] hover:shadow-[3px_3px_0px_#000000] active:translate-y-[2px] transition-all cursor-pointer shadow-[2px_2px_0px_#000000]"
          >
            🏠 Back Dashboard
          </button>
        </div>
      </div>
    );
  }

  // Answer validation
  const checkAnswer = () => {
    setIsAnswerSubmitted(true);
    let isCorrect = false;

    if (currentQuestion.type === 'timeline_ordering') {
      const isChronCorrect = JSON.stringify(orderedList) === JSON.stringify(currentQuestion.correctAnswer);
      isCorrect = isChronCorrect;
    } else {
      isCorrect = selectedAnswers === currentQuestion.correctAnswer;
    }

    if (isCorrect) {
      setCorrectAnswersCount((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    setSelectedAnswers('');
    setIsAnswerSubmitted(false);

    if (currentQIndex + 1 < sessionQuestions.length) {
      setCurrentQIndex((prev) => prev + 1);
    } else {
      // Quiz Finished!
      if (timerRef.current) clearInterval(timerRef.current);
      
      const scorePct = Math.round((correctAnswersCount / sessionQuestions.length) * 15 + 25);
      const baseXp = correctAnswersCount * 25;
      const speedBonus = elapsedTime < 30 ? 50 : 0;
      const totalXpEarned = baseXp + (correctAnswersCount === sessionQuestions.length ? 50 : 0) + speedBonus;

      onQuizCompleted(scorePct, totalXpEarned);
      setIsQuizComplete(true);
      setIsPlaying(false);
    }
  };

  const shiftOrder = (currentIndex: number, direction: 'up' | 'down') => {
    if (isAnswerSubmitted) return;
    const newList = [...orderedList];
    const targetIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
    if (targetIndex >= 0 && targetIndex < newList.length) {
      const temp = newList[currentIndex];
      newList[currentIndex] = newList[targetIndex];
      newList[targetIndex] = temp;
      setOrderedList(newList);
    }
  };

  if (isQuizComplete) {
    const accuracy = Math.round((correctAnswersCount / QUIZ_LENGTH) * 100);
    const xpPointsAwarded = correctAnswersCount * 25 + (accuracy === 100 ? 50 : 0);
    
    return (
      <div className="flex flex-col gap-5 py-4 pb-10 animate-fade-in max-w-sm mx-auto font-sans text-black dark:text-white">
        <div className="text-center bg-yellow-300 border-3 border-black p-4 rounded-3xl shadow-[3px_3px_0px_#000000] text-black">
          <Award className="w-12 h-12 text-[#FF444F] mx-auto animate-bounce" />
          <h2 className="text-2xl font-black uppercase mt-1">SHOWDOWN OVER!</h2>
          <p className="text-xs font-extrabold text-stone-700">Comical High Five! Check out your score specs below.</p>
        </div>

        {/* Score metrics bento block */}
        <div className="grid grid-cols-2 gap-3.5">
          <div className="p-4 bg-white border-2 border-black rounded-2xl text-center shadow-[3px_3px_0px_#000000] text-black">
            <span className="text-[9px] text-[#FF444F] uppercase font-black tracking-widest">Accuracy</span>
            <p className="text-2xl font-black mt-1">{accuracy}%</p>
            <p className="text-[9.5px] text-stone-500 font-extrabold uppercase">{correctAnswersCount} / {QUIZ_LENGTH} correct</p>
          </div>

          <div className="p-4 bg-white border-2 border-black rounded-2xl text-center shadow-[3px_3px_0px_#000000] text-black">
            <span className="text-[9px] text-stone-500 uppercase font-black tracking-widest">Time Pacing</span>
            <p className="text-2xl font-black mt-1 flex items-center justify-center gap-1">
              <Clock className="w-4 h-4 text-black" />
              <span>{elapsedTime}s</span>
            </p>
            <p className="text-[9.5px] text-stone-500 font-extrabold uppercase">{elapsedTime < 30 ? '🔥 SUPER SPEED!' : 'NICELY DONE!'}</p>
          </div>
        </div>

        {/* XP Progress status card */}
        <div className="p-4 bg-emerald-200 border-2 border-black rounded-2xl flex items-center justify-between text-black shadow-[3px_3px_0px_#000000]">
          <div>
            <h4 className="text-xs font-black uppercase text-emerald-800">LEVEL BOOST! ⚡</h4>
            <p className="text-[10px] text-stone-800 font-bold">Successfully synced with high score multipliers.</p>
          </div>
          <span className="px-3 py-1 bg-[#4ADE80] border border-black text-black font-black text-xs rounded-xl">
            +{xpPointsAwarded} XP
          </span>
        </div>

        {/* DIGITAL CERTIFICATE COMIC STYLE */}
        <div className="p-5 rounded-[2.5rem] bg-[#FFEEF1] border-[4px] border-black text-center relative shadow-[6px_6px_0px_#000000] text-black">
          <div className="absolute top-2 left-2 right-2 bottom-2 border border-black/10 pointer-events-none rounded-[1.8rem]"></div>
          
          <span className="text-[9px] uppercase font-black text-[#FF444F] tracking-widest block mb-1">
            📜 CERTIFICATE OF MASTERS
          </span>
          <h3 className="text-sm font-black uppercase tracking-tight">
            Deriv History Expert
          </h3>
          <p className="text-[9px] text-slate-500 font-bold">Approved by Cartoon Board of Education</p>
          
          <p className="text-md font-black text-[#FF444F] tracking-tight my-2 uppercase">
            {correctAnswersCount === 5 ? '🏆 FLawless Genius' : '🎖️ Certified Scholar'}
          </p>

          <p className="text-[10px] text-slate-700 px-2 leading-relaxed font-bold">
            Awarded for demonstrating a solid understanding of historic epochs with <b>{accuracy}%</b> correctness under <b>{elapsedTime}</b> seconds.
          </p>

          <div className="mt-4 flex items-center justify-between border-t-2 border-dashed border-black/30 pt-3 text-[8.5px] font-bold text-stone-605">
            <div className="text-left">
              <span className="block font-mono text-stone-500">SIGNATURE APPROVED</span>
              <span>CARTOON HQ</span>
            </div>
            <div className="text-right">
              <span className="block font-mono text-stone-500">STAMP ON</span>
              <span>{new Date().toLocaleDateString()}</span>
            </div>
          </div>
        </div>

        {/* Actions button list */}
        <div className="flex flex-col gap-2.5">
          <button
            id="quiz-retry-btn"
            onClick={startNewQuiz}
            className="w-full py-3.5 bg-[#FF444F] text-white border-2 border-black rounded-xl font-black text-xs uppercase hover:translate-y-[-1px] transition-transform shadow-[3px_3px_0px_#000000] flex items-center justify-center gap-1 cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" /> RETAKE SCIENTIFIC TEST!
          </button>
          
          <button
            id="quiz-results-back-home"
            onClick={() => onNavigate('home')}
            className="w-full py-3 bg-white text-black border-2 border-black rounded-xl font-black text-xs hover:bg-[#FFEECE] transition-colors cursor-pointer text-center"
          >
            Back Home General
          </button>
        </div>
      </div>
    );
  }

  const questionNumber = currentQIndex + 1;
  const isLastQuestion = questionNumber === sessionQuestions.length;

  return (
    <div className="flex flex-col gap-5 py-4 pb-10 max-w-sm mx-auto animate-fade-in text-black dark:text-white font-sans">
      {/* Header index status */}
      <div className="flex justify-between items-center text-xs">
        <button 
          id="quiz-quit-btn"
          onClick={() => {
            if (confirm('Are you sure you want to quit the quiz? Current progress will be lost.')) {
              if (timerRef.current) clearInterval(timerRef.current);
              setIsPlaying(false);
            }
          }}
          className="px-2 py-0.5 border border-black rounded bg-white text-black text-[9px] font-black uppercase hover:bg-red-100"
        >
          Quit Test
        </button>
        <span className="font-black uppercase text-stone-700 dark:text-stone-300">
          CARD {questionNumber} / {QUIZ_LENGTH}
        </span>
        <span className="flex items-center gap-1 font-black text-black bg-[#FFEEAC] border-2 border-black px-2 py-0.5 rounded-lg text-[10px] shadow-[1px_1px_0px_#000000]">
          <Clock className="w-3.5 h-3.5 animate-pulse" />
          <span>{elapsedTime}s</span>
        </span>
      </div>

      {/* Comic progress bar */}
      <div className="h-4.5 w-full bg-slate-100 border-2 border-black rounded-xl p-0.5 overflow-hidden">
        <div 
          style={{ width: `${(questionNumber / QUIZ_LENGTH) * 100}%` }}
          className="h-full bg-gradient-to-r from-[#FF444F] to-[#FFAE00] border border-black rounded-lg transition-all duration-200"
        />
      </div>

      {/* QUESTION DISPLAYER CARD */}
      <div className="bg-white border-2 border-black rounded-3xl p-5 shadow-[4px_4px_0px_#000000] text-black">
        <div className="inline-block text-[8px] font-black text-white bg-black px-2 py-0.5 rounded uppercase tracking-wider mb-2 rotate-[-1deg]">
          {currentQuestion.type === 'timeline_ordering' ? '⚡ REORDER GAME' : '🚀 TRIVIA CELL'}
        </div>

        <h3 className="font-black text-sm text-black leading-snug mb-5">
          {currentQuestion.question}
        </h3>

        {/* ANSWERS CONTAINER */}
        <div className="space-y-2.5">
          {/* Multiple choice or true_false */}
          {(currentQuestion.type === 'multiple_choice' || currentQuestion.type === 'true_false' || currentQuestion.type === 'match_milestone') && 
            currentQuestion.options?.map((option) => {
              const isSelected = selectedAnswers === option;
              const isCorrectOpt = option === currentQuestion.correctAnswer;
              
              let optionStyle = 'border-black bg-neutral-150 hover:bg-[#FFE79A]/20';
              if (isSelected && !isAnswerSubmitted) {
                optionStyle = 'bg-[#FFEE4A] ring-2 ring-black font-black';
              }
              if (isAnswerSubmitted) {
                if (isCorrectOpt) {
                  optionStyle = 'bg-[#4ADE80] border-2 border-black ring-2 ring-black font-black';
                } else if (isSelected && !isCorrectOpt) {
                  optionStyle = 'bg-[#FF444F] text-white border-2 border-black ring-2 ring-black font-black';
                } else {
                  optionStyle = 'opacity-40 bg-slate-50';
                }
              }

              return (
                <button
                  id={`opt-btn-${option.replace(/\s+/g, '-').replace(/[^a-zA-Z0-9-]/g, '')}`}
                  key={option}
                  onClick={() => {
                    if (isAnswerSubmitted) return;
                    setSelectedAnswers(option);
                  }}
                  disabled={isAnswerSubmitted}
                  className={`w-full p-3 text-left rounded-2xl border-2 text-xs leading-relaxed transition-all flex items-center justify-between cursor-pointer ${optionStyle}`}
                >
                  <span className="font-extrabold">{option}</span>
                  {isAnswerSubmitted && isCorrectOpt && <CheckCircle2 className="w-4.5 h-4.5 text-black flex-shrink-0 fill-[#4ADE80]" />}
                  {isAnswerSubmitted && isSelected && !isCorrectOpt && <XCircle className="w-4.5 h-4.5 text-black flex-shrink-0 fill-[#FF444F]" />}
                </button>
              );
            })
          }

          {/* Timeline ordering sorting logic */}
          {currentQuestion.type === 'timeline_ordering' && (
            <div className="space-y-2">
              <p className="text-[10px] text-stone-500 font-bold mb-2">
                Use the ▲ and ▼ buttons to re-order components chronologically (oldest top, newest bottom).
              </p>
              
              <div className="space-y-1.5">
                {orderedList.map((item, index) => {
                  let statusStyle = 'border-black bg-[#E6F3FF]';
                  if (isAnswerSubmitted) {
                    const ansArray = currentQuestion.correctAnswer as string[];
                    const isPerfectMatch = ansArray[index] === item;
                    if (isPerfectMatch) {
                      statusStyle = 'bg-[#4ADE80] border-2 border-black';
                    } else {
                      statusStyle = 'bg-[#FF444F] text-white border-2 border-black';
                    }
                  }

                  return (
                    <div 
                      key={item}
                      className={`p-2 rounded-xl border-2 text-xs flex justify-between items-center ${statusStyle}`}
                    >
                      <div className="flex items-center gap-2 text-black">
                        <span className="font-mono text-[9px] font-black text-black bg-white border border-black px-1.5 py-0.2 rounded">
                          SLOT {index + 1}
                        </span>
                        <span className="font-black">{item}</span>
                      </div>
                      
                      {!isAnswerSubmitted && (
                        <div className="flex gap-1" onClick={(e) => e.stopPropagation()}>
                          <button
                            id={`shift-up-btn-${index}`}
                            onClick={() => shiftOrder(index, 'up')}
                            disabled={index === 0}
                            className="p-1 text-black font-black bg-white border border-black rounded hover:bg-slate-200 disabled:opacity-30"
                          >
                            ▲
                          </button>
                          <button
                            id={`shift-down-btn-${index}`}
                            onClick={() => shiftOrder(index, 'down')}
                            disabled={index === orderedList.length - 1}
                            className="p-1 text-black font-black bg-white border border-black rounded hover:bg-slate-200 disabled:opacity-30"
                          >
                            ▼
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Validation banners comically styled */}
      {isAnswerSubmitted && (
        <div className={`p-4 rounded-3xl border-3 border-black flex items-start gap-3 animate-cartoon-pop text-black ${
          (currentQuestion.type === 'timeline_ordering' 
            ? JSON.stringify(orderedList) === JSON.stringify(currentQuestion.correctAnswer)
            : selectedAnswers === currentQuestion.correctAnswer)
            ? 'bg-[#E0FFE0]'
            : 'bg-[#FFEEED]'
        }`}>
          <div>
            {(currentQuestion.type === 'timeline_ordering' 
              ? JSON.stringify(orderedList) === JSON.stringify(currentQuestion.correctAnswer)
              : selectedAnswers === currentQuestion.correctAnswer) ? (
              <span className="text-xl">🎉</span>
            ) : (
              <span className="text-xl">💔</span>
            )}
          </div>
          <div>
            <h4 className="text-xs font-black uppercase tracking-tight">
              {(currentQuestion.type === 'timeline_ordering' 
                ? JSON.stringify(orderedList) === JSON.stringify(currentQuestion.correctAnswer)
                : selectedAnswers === currentQuestion.correctAnswer) ? '💥 SLAMMED IT! CORRECT!' : '💔 OOPS! UNLUCKY!'}
            </h4>
            <p className="text-[11px] font-bold mt-1 text-stone-800">
              {(currentQuestion.type === 'timeline_ordering' 
                ? `Correct alignment: ${ (currentQuestion.correctAnswer as string[]).join(' → ') }`
                : `Answer is: ${currentQuestion.correctAnswer}`)}
            </p>
          </div>
        </div>
      )}

      {/* Bottom controllers */}
      <div>
        {!isAnswerSubmitted ? (
          <button
            id="quiz-submit-btn"
            onClick={checkAnswer}
            disabled={
              currentQuestion.type === 'timeline_ordering' 
                ? false 
                : !selectedAnswers
            }
            className="w-full py-3 bg-[#FF444F] text-white border-2 border-black rounded-xl font-black text-xs hover:translate-y-[-1px] shadow-[4px_4px_0px_#000000] active:translate-y-[1px] active:shadow-none transition-all cursor-pointer text-center"
          >
            CONFIRM ANSWER!
          </button>
        ) : (
          <button
            id="quiz-next-btn"
            onClick={handleNextQuestion}
            className="w-full py-3 bg-white text-black border-2 border-black rounded-xl font-black text-xs hover:bg-[#FFEECE] flex items-center justify-center gap-1 cursor-pointer text-center shadow-[3px_3px_0px_#000000]"
          >
            <span>{isLastQuestion ? 'SUBMIT TEST & CALCULATE XP 🌟' : 'NEXT CHALLENGE ROAD 👉'}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
