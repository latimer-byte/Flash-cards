import React, { useState } from 'react';
import { 
  ArrowLeft, Plus, Edit, Trash, BarChart, ShieldAlert, Check, 
  HelpCircle, Settings, Users, Percent, HelpCircle as QuestionMarkIcon, ChevronRight
} from 'lucide-react';
import { FlashCard, QuizQuestion, DepartmentAnalytic } from '../types';

interface AdminPanelProps {
  cards: FlashCard[];
  onAddCard: (card: Omit<FlashCard, 'id'>) => void;
  onEditCard: (card: FlashCard) => void;
  onDeleteCard: (id: number) => void;
  quizzes: QuizQuestion[];
  onAddQuiz: (quiz: Omit<QuizQuestion, 'id'>) => void;
  onNavigate: (view: 'home' | 'cards' | 'timeline' | 'quiz' | 'leaderboard' | 'admin' | 'museum' | 'chat' | 'relax') => void;
  analytics: {
    totalLearners: number;
    completionRate: number;
    mostDifficultCards: Array<{ id: number; code: string; errorRate: number }>;
    averageQuizScore: number;
    departmentParticipation: DepartmentAnalytic[];
  };
}

export default function AdminPanel({
  cards,
  onAddCard,
  onEditCard,
  onDeleteCard,
  quizzes,
  onAddQuiz,
  onNavigate,
  analytics,
}: AdminPanelProps) {
  
  const [activeTab, setActiveTab] = useState<'analytics' | 'cards' | 'quizzes'>('analytics');
  
  // Create Card Form State
  const [isAddingCard, setIsAddingCard] = useState(false);
  const [selectedEditCard, setSelectedEditCard] = useState<FlashCard | null>(null);
  
  const [cardYear, setCardYear] = useState('');
  const [cardCategory, setCardCategory] = useState<'The Past' | 'The Present'>('The Past');
  const [cardTopic, setCardTopic] = useState('');
  const [cardQuestion, setCardQuestion] = useState('');
  const [cardAnswer, setCardAnswer] = useState('');
  const [cardFunFact, setCardFunFact] = useState('');
  const [cardTakeaway1, setCardTakeaway1] = useState('');
  const [cardTakeaway2, setCardTakeaway2] = useState('');
  const [cardTakeaway3, setCardTakeaway3] = useState('');
  const [cardImageUrl, setCardImageUrl] = useState('');

  // Create Quiz Form State
  const [isAddingQuiz, setIsAddingQuiz] = useState(false);
  const [quizQuestion, setQuizQuestion] = useState('');
  const [quizType, setQuizType] = useState<'multiple_choice' | 'true_false'>('multiple_choice');
  const [quizOpt1, setQuizOpt1] = useState('');
  const [quizOpt2, setQuizOpt2] = useState('');
  const [quizOpt3, setQuizOpt3] = useState('');
  const [quizOpt4, setQuizOpt4] = useState('');
  const [quizCorrect, setQuizCorrect] = useState('');

  const resetCardForm = () => {
    setCardYear('');
    setCardCategory('The Past');
    setCardTopic('');
    setCardQuestion('');
    setCardAnswer('');
    setCardFunFact('');
    setCardTakeaway1('');
    setCardTakeaway2('');
    setCardTakeaway3('');
    setCardImageUrl('');
    setSelectedEditCard(null);
    setIsAddingCard(false);
  };

  const handleSaveCard = (e: React.FormEvent) => {
    e.preventDefault();
    const takeaways = [cardTakeaway1, cardTakeaway2, cardTakeaway3].filter(t => t.trim() !== '');
    
    if (selectedEditCard) {
      onEditCard({
        ...selectedEditCard,
        year: cardYear,
        category: cardCategory,
        topic: cardTopic,
        question: cardQuestion,
        answer: cardAnswer,
        funFact: cardFunFact,
        keyTakeaways: takeaways,
        imageUrl: cardImageUrl || undefined
      });
      alert('Flashcard updated successfully!');
    } else {
      onAddCard({
        year: cardYear,
        category: cardCategory,
        topic: cardTopic,
        question: cardQuestion,
        answer: cardAnswer,
        funFact: cardFunFact,
        keyTakeaways: takeaways,
        iconName: 'Sparkles',
        imageUrl: cardImageUrl || undefined
      });
      alert('New flashcard added successfully!');
    }
    resetCardForm();
  };

  const handleStartEdit = (card: FlashCard) => {
    setSelectedEditCard(card);
    setCardYear(card.year);
    setCardCategory(card.category);
    setCardTopic(card.topic);
    setCardQuestion(card.question);
    setCardAnswer(card.answer);
    setCardFunFact(card.funFact);
    setCardTakeaway1(card.keyTakeaways[0] || '');
    setCardTakeaway2(card.keyTakeaways[1] || '');
    setCardTakeaway3(card.keyTakeaways[2] || '');
    setCardImageUrl(card.imageUrl || '');
    setIsAddingCard(true);
  };

  const handleSaveQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    const opts = quizType === 'true_false' ? ['True', 'False'] : [quizOpt1, quizOpt2, quizOpt3, quizOpt4].filter(o => o.trim() !== '');
    
    onAddQuiz({
      type: quizType,
      question: quizQuestion,
      options: opts,
      correctAnswer: quizCorrect,
    });

    alert('New Quiz Question created successfully!');
    setQuizQuestion('');
    setQuizType('multiple_choice');
    setQuizOpt1('');
    setQuizOpt2('');
    setQuizOpt3('');
    setQuizOpt4('');
    setQuizCorrect('');
    setIsAddingQuiz(false);
  };

  return (
    <div className="flex flex-col gap-5 pb-10 animate-fade-in max-w-sm mx-auto font-sans text-black dark:text-white">
      {/* Top Controller */}
      <div className="flex items-center justify-between">
        <button 
          id="admin-back-home"
          onClick={() => onNavigate('home')}
          className="px-3 py-1 bg-[#4ADE80] text-black border-2 border-black rounded-xl font-black text-xs hover:translate-y-[-1px] transition-transform shadow-[2px_2px_0px_#000000] active:translate-y-[1px] active:shadow-none cursor-pointer flex items-center gap-1"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-black" /> Back General
        </button>
        <span className="text-[10px] uppercase tracking-widest font-black text-black bg-[#FF444F] text-white border-2 border-black px-2.5 py-0.5 rounded rotate-1 shadow-[2px_2px_0px_#000000]">
          ⚙️ CONTROL SYSTEM
        </span>
      </div>

      {/* Intro */}
      <div className="text-center bg-[#C5F2FF] border-3 border-black p-4 rounded-3xl shadow-[3px_3px_0px_#000000] text-black">
        <h2 className="text-2xl font-black uppercase text-black">ADMIN CABINET</h2>
        <p className="text-xs font-bold text-slate-800">
          Curate flashcard collections, add custom game quiz nodes, and evaluate department performance.
        </p>
      </div>

      {/* Tab selectors with heavy border styles */}
      <div className="grid grid-cols-3 bg-white border-2 border-black p-1 rounded-2xl shadow-[3px_3px_0px_#000000] text-black">
        <button
          id="tab-btn-analytics"
          onClick={() => { setActiveTab('analytics'); setIsAddingCard(false); setIsAddingQuiz(false); }}
          className={`py-2 text-[10px] font-black rounded-xl transition-all cursor-pointer ${activeTab === 'analytics' ? 'bg-[#FF444F] text-white border border-black shadow-[1px_1px_0px_#000000]' : 'text-stone-700'}`}
        >
          ANALYTICS
        </button>
        <button
          id="tab-btn-cards"
          onClick={() => { setActiveTab('cards'); setIsAddingCard(false); setIsAddingQuiz(false); }}
          className={`py-2 text-[10px] font-black rounded-xl transition-all cursor-pointer ${activeTab === 'cards' ? 'bg-[#FFEE4A] text-black border border-black shadow-[1px_1px_0px_#000000]' : 'text-stone-700'}`}
        >
          CARDS
        </button>
        <button
          id="tab-btn-quizzes"
          onClick={() => { setActiveTab('quizzes'); setIsAddingCard(false); setIsAddingQuiz(false); }}
          className={`py-2 text-[10px] font-black rounded-xl transition-all cursor-pointer ${activeTab === 'quizzes' ? 'bg-[#00D2FF] text-black border border-black shadow-[1px_1px_0px_#000000]' : 'text-stone-700'}`}
        >
          QUIZZES
        </button>
      </div>

      {/* ANALYTICS TAB CONTENT */}
      {activeTab === 'analytics' && (
        <div className="space-y-5 animate-fade-in">
          {/* Main indicators stats row */}
          <div className="grid grid-cols-3 gap-2">
            <div className="p-3 bg-white border-2 border-black rounded-2xl text-center shadow-[2px_2px_0px_#000000] text-black">
              <Users className="w-5 h-5 mx-auto text-emerald-600 mb-1" />
              <span className="text-[8px] uppercase font-black text-stone-500 block">Staff count</span>
              <p className="text-xs font-black mt-0.5">{analytics.totalLearners}</p>
            </div>

            <div className="p-3 bg-white border-2 border-black rounded-2xl text-center shadow-[2px_2px_0px_#000000] text-black">
              <Percent className="w-5 h-5 mx-auto text-indigo-500 mb-1" />
              <span className="text-[8px] uppercase font-black text-stone-500 block">Finished</span>
              <p className="text-xs font-black mt-0.5 text-indigo-700">{analytics.completionRate}%</p>
            </div>

            <div className="p-3 bg-white border-2 border-black rounded-2xl text-center shadow-[2px_2px_0px_#000000] text-black">
              <BarChart className="w-5 h-5 mx-auto text-red-500 mb-1" />
              <span className="text-[8px] uppercase font-black text-stone-500 block">Avg Correct</span>
              <p className="text-xs font-black mt-0.5 text-red-500">{analytics.averageQuizScore}%</p>
            </div>
          </div>

          {/* Department breakdown */}
          <div className="p-5 border-3 border-black rounded-[2.5rem] bg-white text-black space-y-4 shadow-[4px_4px_0px_#000000]">
            <h4 className="text-xs font-black uppercase text-red-500 border-b border-black/10 pb-1">
              DEPARTMENT STANDING MATRIX
            </h4>
            
            <div className="space-y-3.5">
              {analytics.departmentParticipation.map((dept) => (
                <div key={dept.department} className="space-y-1">
                  <div className="flex justify-between items-center text-[10px] font-black text-[#FF444F]">
                    <span>{dept.department} ({dept.learnersCount} developers)</span>
                    <span>{dept.completionRate}% Done</span>
                  </div>
                  <div className="h-4 w-full bg-slate-50 border-2 border-black rounded-lg p-0.5 overflow-hidden">
                    <div 
                      style={{ width: `${dept.completionRate}%` }}
                      className="h-full bg-gradient-to-r from-red-500 to-yellow-400 border border-black rounded-md"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Warning risks board */}
          <div className="p-4 border-2 border-black bg-white rounded-2xl shadow-[3px_3px_0px_#000000] text-black space-y-2.5">
            <h4 className="text-xs font-black text-[#FF444F] uppercase">
              ⚠️ HIGH ERROR RATE RISK CARD
            </h4>
            <p className="text-[10px] font-bold text-stone-505">Determined programmatically from historic test submissions.</p>
            
            <div className="space-y-2 pt-1">
              {analytics.mostDifficultCards.map((card, idx) => (
                <div key={card.id} className="flex justify-between items-center p-2 rounded-xl bg-orange-50 border border-black text-black text-[11px] font-bold">
                  <span>
                    #{idx+1}. Card #{card.id}: {card.code}
                  </span>
                  <span className="font-mono text-[9px] font-black text-red-500 bg-red-100 border border-red-350 px-1.5 py-0.2 rounded-lg">
                    {card.errorRate}% Errors
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* CARDS TAB CONTENT */}
      {activeTab === 'cards' && (
        <div className="space-y-4 animate-fade-in">
          {!isAddingCard ? (
            <>
              <button
                id="btn-trigger-add-card"
                onClick={() => setIsAddingCard(true)}
                className="w-full py-2.5 bg-[#4ADE80] text-black border-2 border-black rounded-2xl font-black text-xs hover:translate-y-[-1px] transition-transform shadow-[3px_3px_0px_#000000] active:translate-y-[1px] active:shadow-none cursor-pointer flex items-center justify-center gap-1"
              >
                <Plus className="w-4 h-4 text-black" /> Add New Flashcard
              </button>

              <div className="space-y-2.5">
                {cards.map((card) => (
                  <div key={card.id} className="p-3 bg-white border-2 border-black rounded-2xl flex items-center justify-between text-black shadow-[2px_2px_0px_#000000]">
                    <div className="max-w-[70%]">
                      <span className="text-[9px] uppercase font-black text-red-500">
                        CARD #{card.id} • {card.year}
                      </span>
                      <h4 className="font-black text-xs text-black truncate">
                        {card.topic}
                      </h4>
                      <p className="text-[10px] text-stone-500 font-bold truncate">{card.question}</p>
                    </div>

                    <div className="flex gap-1">
                      <button
                        id={`edit-card-btn-${card.id}`}
                        onClick={() => handleStartEdit(card)}
                        className="p-1 px-2.5 bg-[#00D2FF]/20 border border-black rounded-xl text-black hover:bg-[#00D2FF]"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      
                      <button
                        id={`delete-card-btn-${card.id}`}
                        onClick={() => {
                          if (confirm(`Are you sure you want to delete Card #${card.id}? This will also reset progress for learners.`)) {
                            onDeleteCard(card.id);
                          }
                        }}
                        className="p-1 px-2.5 bg-red-105 border border-black rounded-xl text-[#FF444F] hover:bg-[#FF444F]/20"
                      >
                        <Trash className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <form onSubmit={handleSaveCard} className="bg-white border-2 border-black rounded-3xl p-4 text-black space-y-3 shadow-[4px_4px_0px_#000000]">
              <h3 className="text-sm font-black text-black border-b border-black/10 pb-1.5 uppercase">
                {selectedEditCard ? '🔧 EDIT FLASHCARD' : '🐣 CREATE NEW FLASHCARD'}
              </h3>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[9.5px] font-black text-stone-500 block uppercase">Year</label>
                  <input 
                    type="text" 
                    value={cardYear} 
                    onChange={e => setCardYear(e.target.value)} 
                    placeholder="e.g. 1999" 
                    required
                    className="w-full text-xs p-2 border-2 border-black rounded-xl focus:bg-yellow-50 outline-none font-bold"
                  />
                </div>
                <div>
                  <label className="text-[9.5px] font-black text-stone-500 block uppercase">Category</label>
                  <select 
                    value={cardCategory} 
                    onChange={e => setCardCategory(e.target.value as 'The Past' | 'The Present')}
                    className="w-full text-xs p-2 border-2 border-black rounded-xl focus:bg-yellow-50 outline-none font-black"
                  >
                    <option value="The Past">The Past</option>
                    <option value="The Present">The Present</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[9.5px] font-black text-stone-500 block uppercase">Topic Title</label>
                <input 
                  type="text" 
                  value={cardTopic} 
                  onChange={e => setCardTopic(e.target.value)} 
                  placeholder="e.g. Golden Rule" 
                  required
                  className="w-full text-xs p-2 border-2 border-black rounded-xl bg-white focus:bg-yellow-50 outline-none font-bold"
                />
              </div>

              <div>
                <label className="text-[9.5px] font-black text-[#FF444F] block uppercase">Front Question Prompt</label>
                <input 
                  type="text" 
                  value={cardQuestion} 
                  onChange={e => setCardQuestion(e.target.value)} 
                  placeholder="e.g. What year did Deriv rebrand?" 
                  required
                  className="w-full text-xs p-2 border-2 border-black rounded-xl bg-white focus:bg-yellow-50 outline-none font-bold"
                />
              </div>

              <div>
                <label className="text-[9.5px] font-black text-stone-500 block uppercase">Back Long Answer Fact</label>
                <textarea 
                  value={cardAnswer} 
                  onChange={e => setCardAnswer(e.target.value)} 
                  placeholder="Insert core corporate detail fact..." 
                  required
                  rows={2}
                  className="w-full text-xs p-2 border-2 border-black rounded-xl bg-white focus:bg-yellow-50 outline-none font-bold"
                />
              </div>

              <div>
                <label className="text-[9.5px] font-black text-stone-50s block uppercase">Fun Context Bonus Trivia</label>
                <input 
                  type="text" 
                  value={cardFunFact} 
                  onChange={e => setCardFunFact(e.target.value)} 
                  placeholder="e.g. CEO did this on an airplane!" 
                  className="w-full text-xs p-2 border-2 border-black rounded-xl bg-white focus:bg-yellow-50 outline-none font-bold"
                />
              </div>

              <div>
                <label className="text-[9.5px] font-black text-stone-500 block uppercase">Key takeaways (Bullet points 1 to 3)</label>
                <input 
                  type="text" 
                  value={cardTakeaway1} 
                  onChange={e => setCardTakeaway1(e.target.value)} 
                  placeholder="Bullet 1 key lesson" 
                  required
                  className="w-full text-xs p-2 border-2 border-black rounded-xl bg-white mb-1 focus:bg-yellow-50 outline-none font-bold"
                />
                <input 
                  type="text" 
                  value={cardTakeaway2} 
                  onChange={e => setCardTakeaway2(e.target.value)} 
                  placeholder="Bullet 2 key lesson" 
                  className="w-full text-xs p-2 border-2 border-black rounded-xl bg-white mb-1 focus:bg-yellow-50 outline-none font-bold"
                />
                <input 
                  type="text" 
                  value={cardTakeaway3} 
                  onChange={e => setCardTakeaway3(e.target.value)} 
                  placeholder="Bullet 3 key lesson" 
                  className="w-full text-xs p-2 border-2 border-black rounded-xl bg-white focus:bg-yellow-50 outline-none font-bold"
                />
              </div>

              <div>
                <label className="text-[9.5px] font-black text-stone-500 block uppercase">Illustration (Optional URL)</label>
                <input 
                  type="text" 
                  value={cardImageUrl} 
                  onChange={e => setCardImageUrl(e.target.value)} 
                  placeholder="e.g. /src/assets/images/cyberjaya..." 
                  className="w-full text-xs p-2 border-2 border-black rounded-xl bg-white focus:bg-yellow-50 outline-none font-bold"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-[#4ADE80] text-black border-2 border-black rounded-xl font-black text-xs hover:translate-y-[-1px] shadow-[2px_2px_0px_#000000] active:translate-y-[1px] cursor-pointer"
                >
                  SAVE RECORD
                </button>
                <button
                  type="button"
                  onClick={resetCardForm}
                  className="py-2.5 px-4 bg-white text-black border-2 border-black rounded-xl font-black text-xs hover:bg-[#FFEECE] cursor-pointer"
                >
                  CANCEL
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      {/* QUIZZES TAB CONTENT */}
      {activeTab === 'quizzes' && (
        <div className="space-y-4 animate-fade-in text-black">
          {!isAddingQuiz ? (
            <>
              <button
                id="btn-trigger-add-quiz"
                onClick={() => setIsAddingQuiz(true)}
                className="w-full py-2.5 bg-[#00D2FF] text-black border-2 border-black rounded-2xl font-black text-xs hover:translate-y-[-1px] transition-transform shadow-[3px_3px_0px_#000000] active:translate-y-[1px] active:shadow-none cursor-pointer flex items-center justify-center gap-1"
              >
                <Plus className="w-4 h-4 text-black" /> Add Trivia Question
              </button>

              <div className="space-y-2.5">
                {quizzes.map((quiz, qIdx) => (
                  <div key={quiz.id || qIdx} className="p-3 bg-white border-2 border-black rounded-2xl text-black shadow-[2px_2px_0px_#000000]">
                    <span className="text-[9px] uppercase font-black text-[#FF444F]">
                      QUESTION NODE #{qIdx+1} • {quiz.type.replace('_',' ')}
                    </span>
                    <h4 className="font-extrabold text-xs mt-0.5 text-black">
                      {quiz.question}
                    </h4>
                    <p className="text-[10px] text-emerald-600 font-extrabold mt-1">Correct Ans: {String(quiz.correctAnswer)}</p>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <form onSubmit={handleSaveQuiz} className="bg-white border-2 border-black rounded-3xl p-4 text-black space-y-3 shadow-[4px_4px_0px_#000000]">
              <h3 className="text-sm font-black text-black border-b border-black/10 pb-1.5 uppercase">
                ⚙️ CREATE NEW TRIVIA CHALLENGE
              </h3>

              <div>
                <label className="text-[9.5px] font-black text-stone-500 block uppercase">Question Prompt Text</label>
                <input 
                  type="text" 
                  value={quizQuestion} 
                  onChange={e => setQuizQuestion(e.target.value)} 
                  placeholder="e.g. Which island houses Valletta Licencing?" 
                  required
                  className="w-full text-xs p-2 border-2 border-black rounded-xl bg-white focus:bg-yellow-50 outline-none font-bold"
                />
              </div>

              <div>
                <label className="text-[9.5px] font-black text-stone-500 block uppercase">Interaction Type</label>
                <select 
                  value={quizType} 
                  onChange={e => setQuizType(e.target.value as 'multiple_choice' | 'true_false')}
                  className="w-full text-xs p-2 border-2 border-black rounded-xl bg-white focus:bg-yellow-50 outline-none font-black"
                >
                  <option value="multiple_choice">Multiple Choice (4 Options)</option>
                  <option value="true_false">True / False</option>
                </select>
              </div>

              {quizType === 'multiple_choice' ? (
                <div className="space-y-1.5 pt-1">
                  <label className="text-[9.5px] font-black text-stone-550 block uppercase">Write Choice Options</label>
                  <input 
                    type="text" 
                    value={quizOpt1} 
                    onChange={e => setQuizOpt1(e.target.value)} 
                    placeholder="Option A" 
                    required
                    className="w-full text-xs p-2 border-2 border-black rounded-xl bg-white focus:bg-yellow-50 outline-none font-bold"
                  />
                  <input 
                    type="text" 
                    value={quizOpt2} 
                    onChange={e => setQuizOpt2(e.target.value)} 
                    placeholder="Option B" 
                    required
                    className="w-full text-xs p-2 border-2 border-black rounded-xl bg-white focus:bg-yellow-50 outline-none font-bold"
                  />
                  <input 
                    type="text" 
                    value={quizOpt3} 
                    onChange={e => setQuizOpt3(e.target.value)} 
                    placeholder="Option C" 
                    className="w-full text-xs p-2 border-2 border-black rounded-xl bg-white focus:bg-yellow-50 outline-none font-bold"
                  />
                  <input 
                    type="text" 
                    value={quizOpt4} 
                    onChange={e => setQuizOpt4(e.target.value)} 
                    placeholder="Option D" 
                    className="w-full text-xs p-2 border-2 border-black rounded-xl bg-white focus:bg-yellow-50 outline-none font-bold"
                  />
                </div>
              ) : null}

              <div>
                <label className="text-[9.5px] font-black text-[#FF444F] block uppercase">Correct Answer Value (Case Sensitive Match)</label>
                <input 
                  type="text" 
                  value={quizCorrect} 
                  onChange={e => setQuizCorrect(e.target.value)} 
                  placeholder={quizType === 'true_false' ? 'True or False' : 'Write EXACT string from Options list...'} 
                  required
                  className="w-full text-xs p-2 border-2 border-black rounded-xl bg-white focus:bg-yellow-50 outline-none font-bold"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-[#4ADE80] text-black border-2 border-black rounded-xl font-black text-xs hover:translate-y-[-1px] shadow-[2px_2px_0px_#000000] active:translate-y-[1px] cursor-pointer"
                >
                  SAVE TRIVIA CHALLENGE
                </button>
                <button
                  type="button"
                  onClick={() => setIsAddingQuiz(false)}
                  className="py-2.5 px-4 bg-white text-black border-2 border-black rounded-xl font-black text-xs hover:bg-[#FFEECE] cursor-pointer"
                >
                  CANCEL
                </button>
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
