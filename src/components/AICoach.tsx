import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Send, Sparkles, AlertCircle, HelpCircle, User, MessageSquare } from 'lucide-react';
import { ChatMessage, FlashCard } from '../types';

interface AICoachProps {
  cards: FlashCard[];
  onNavigate: (view: 'home' | 'cards' | 'timeline' | 'quiz' | 'leaderboard' | 'admin' | 'museum' | 'chat' | 'relax') => void;
}

export default function AICoach({ cards, onNavigate }: AICoachProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: 'BEEP BOOP! I am your cartoon **Deriv History AI Coach** 🤖. Powered by our 2026 AI Master Plan!\n\nJust type any question about our vintage founders, office hubs, and milestone years, and watch me formulate answers instantly!',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [inputVal, setInputVal] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  // Suggested triggers
  const promptSuggestions = [
    'Who founded Deriv?',
    'When did Binary.com launch?',
    'What is the AI Master Plan?'
  ];

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = async (textToSend?: string) => {
    const rawPrompt = textToSend || inputVal;
    if (!rawPrompt.trim() || isLoading) return;

    if (!textToSend) setInputVal('');

    // User Message
    const userMessage: ChatMessage = {
      id: Math.random().toString(),
      role: 'user',
      content: rawPrompt,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      // POST requests proxying server-side Gemini
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMessage],
          flashcardsContext: cards
        })
      });

      if (!response.ok) {
        throw new Error('API server reported error');
      }

      const responseData = await response.json();
      
      const assistantMessage: ChatMessage = {
        id: Math.random().toString(),
        role: 'assistant',
        content: responseData.content,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, assistantMessage]);

    } catch (error) {
      console.error('Error communicating with backend:', error);
      
      // Fallback response with offline knowledge matching
      let mockReply = "I am currently running in offline mode. Let me check my memory banks! 📦\n\n";
      const query = rawPrompt.toLowerCase();
      
      if (query.includes('who') && (query.includes('founder') || query.includes('found') || query.includes('jean') || query.includes('sireau'))) {
        mockReply += "**Jean-Yves Sireau** founded the predecessor of Deriv (Exbet.com) in **1999** partnering with mathematical engineers to offer the world's premiere fixed-odds financial software. He still holds 81.11% of the group shares!";
      } else if (query.includes('binary.com') || (query.includes('launch') && query.includes('binary'))) {
        mockReply += "Binary.com launched in **2013-2014** as a rebrand from BetOnMarkets.com, providing Options Option systems for over **1 million active day-traders** worldwide!";
      } else if (query.includes('ai master plan') || query.includes('master plan') || query.includes('ai') || query.includes('2026')) {
        mockReply += "The **AI Master Plan for 2026** outlines deep automation: embedding Generative support coaches inside user dashboards, deploying robotic risk metrics, and optimizing developer delivery pipelines.";
      } else {
        mockReply += "I am currently running in offline mode. Please try asking about **'Who founded Deriv?'**, **'Binary.com launch dates'**, or the **'AI Master Plan'**!";
      }

      const assistantMessage: ChatMessage = {
        id: Math.random().toString(),
        role: 'assistant',
        content: mockReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[530px] max-w-sm mx-auto bg-white border-[4px] border-black rounded-[2.5rem] overflow-hidden shadow-[5px_5px_0px_#000000] font-sans text-black transition-colors duration-200">
      {/* Top Controller */}
      <div className="p-3.5 border-b-2 border-black bg-[#FFEEAC] flex justify-between items-center text-black">
        <button 
          id="chat-back-home"
          onClick={() => onNavigate('home')}
          className="px-2.5 py-1 bg-white text-black border-2 border-black rounded-xl font-black text-xs hover:translate-y-[-1px] transition-transform active:translate-y-[1px] cursor-pointer flex items-center gap-1 shadow-[1.5px_1.5px_0px_#000000]"
        >
          <ArrowLeft className="w-3 h-3 text-black" /> Back
        </button>
        
        <div className="text-center">
          <h3 className="text-xs font-black flex items-center gap-1 justify-center text-black">
            <Sparkles className="w-3.5 h-3.5 text-[#FF444F] animate-bounce" />
            <span>AI COACH BOT</span>
          </h3>
          <span className="text-[8px] uppercase tracking-widest font-black bg-[#FF444F] text-white px-1.5 rounded-md border border-black shadow-[1px_1px_0px_#000000]">
            V2026 SPECIAL EDITION
          </span>
        </div>
        
        <div className="w-8"></div> {/* Spacer */}
      </div>

      {/* Messages layout with comic bubble speech elements */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#FFF9ED]">
        {messages.map((m) => {
          const isAssistant = m.role === 'assistant';
          
          return (
            <div key={m.id} className={`flex items-start gap-2 ${isAssistant ? '' : 'flex-row-reverse'}`}>
              {/* Icon avatar */}
              <div className={`w-8 h-8 rounded-xl border-2 border-black flex items-center justify-center flex-shrink-0 text-sm font-black ${
                isAssistant ? 'bg-[#FFEEAA] text-black shadow-[1.5px_1.5px_0px_#000000]' : 'bg-[#FF444F] text-white shadow-[1.5px_1.5px_0px_#000000]'
              }`}>
                {isAssistant ? '🤖' : '👨‍💻'}
              </div>

              {/* Message text card styled as comic dialog bubble */}
              <div className={`max-w-[80%] rounded-2xl border-2 border-black p-3 text-xs leading-relaxed shadow-[2px_2px_0px_#000000] ${
                isAssistant 
                  ? 'bg-white text-black' 
                  : 'bg-[#00D2FF] text-black'
              }`}>
                <div className="white-space-pre-wrap font-bold leading-relaxed text-black">
                  {m.content.split('\n').map((line, lIdx) => (
                    <p key={lIdx} className={lIdx > 0 ? 'mt-1.5' : ''}>
                      {line.split('**').map((part, pIdx) => {
                        if (pIdx % 2 === 1) {
                          return <strong key={pIdx} className="bg-yellow-250 font-black text-black px-0.5 rounded border border-black/10">{part}</strong>;
                        }
                        return part;
                      })}
                    </p>
                  ))}
                </div>
                
                <span className="text-[8.5px] mt-1.5 block font-black text-stone-500 uppercase">
                  {m.timestamp}
                </span>
              </div>
            </div>
          );
        })}

        {/* Loader status */}
        {isLoading && (
          <div className="flex items-start gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-white border-2 border-black text-black flex items-center justify-center animate-spin">
              🍭
            </div>
            <div className="bg-white border-2 border-black rounded-2xl px-3 py-1.5 text-xs text-stone-500 font-bold shadow-[2px_2px_0px_#000000]">
              Thinking comical response details...
            </div>
          </div>
        )}

        <div ref={scrollRef} />
      </div>

      {/* Suggested prompts row */}
      {messages.length === 1 && (
        <div className="p-3 bg-white border-t-2 border-black space-y-1.5">
          <span className="text-[9px] uppercase tracking-wider font-extrabold text-stone-505 block">Try clicking suggestions:</span>
          <div className="flex flex-col gap-1.5">
            {promptSuggestions.map((prompt) => (
              <button
                id={`prompt-suggest-btn-${prompt.replace(/\s+/g, '-').replace(/\?/g, '')}`}
                key={prompt}
                onClick={() => handleSend(prompt)}
                className="w-full text-left p-2.5 rounded-xl bg-[#00D2FF]/20 border-2 border-black text-xs font-black text-black flex justify-between items-center transition-all cursor-pointer hover:bg-[#00D2FF]/30 hover:translate-y-[-1px] shadow-[2.5px_2.5px_0px_#000000] active:translate-y-[1px] active:shadow-none bg-orange-200/20"
              >
                <span>{prompt}</span>
                <span className="text-black font-black">→</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Chat bottom input bar */}
      <form 
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="p-3 border-t-2 border-black bg-white flex gap-2"
      >
        <input
          id="chat-input"
          type="text"
          placeholder="Type cartoon inquiry..."
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          disabled={isLoading}
          className="flex-1 bg-white border-2 border-black text-xs px-3.5 py-2 rounded-xl focus:outline-none focus:bg-yellow-50 text-black font-bold"
        />
        <button
          id="chat-send-btn"
          type="submit"
          disabled={!inputVal.trim() || isLoading}
          className="p-2.5 bg-[#FF444F] text-white border-2 border-black rounded-xl hover:translate-y-[-1px] disabled:opacity-40 transition-all cursor-pointer shadow-[2px_2px_0px_#000000] active:translate-y-[1px] active:shadow-none"
        >
          <Send className="w-3.5 h-3.5 text-white" />
        </button>
      </form>
    </div>
  );
}
