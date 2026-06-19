import React, { useState } from 'react';
import { ArrowLeft, Landmark, Image, MapPin, Globe, Award, Sparkles, Navigation } from 'lucide-react';
import { MUSEUM_YESTERDAY_LOGOS } from '../data';

interface MuseumModeProps {
  onNavigate: (view: 'home' | 'cards' | 'timeline' | 'quiz' | 'leaderboard' | 'admin' | 'museum' | 'chat' | 'relax') => void;
}

export default function MuseumMode({ onNavigate }: MuseumModeProps) {
  const [selectedLogoIndex, setSelectedLogoIndex] = useState(0);

  const keyOffices = [
    { 
      country: 'Cyberjaya, Malaysia', 
      role: 'Main Tech & Operations Headquarters', 
      count: '450+ employees',
      imageUrl: '/src/assets/images/cyberjaya_hq_1781861825246.jpg'
    },
    { 
      country: 'Dubai, UAE', 
      role: 'Global Compliance & Marketing Hub', 
      count: '120+ employees',
      imageUrl: '/src/assets/images/dubai_hub_1781861839475.jpg'
    },
    { 
      country: 'Valletta, Malta', 
      role: 'European Licensed Entity', 
      count: '85+ employees',
      imageUrl: '/src/assets/images/malta_entity_1781861854249.jpg'
    },
    { 
      country: 'Asunción, Paraguay', 
      role: 'South American Technical Support', 
      count: '65+ staff',
      imageUrl: '/src/assets/images/paraguay_office_1781861866800.jpg'
    },
    { 
      country: 'Kigali, Rwanda', 
      role: 'East African Engineering Unit', 
      count: '55+ developers',
      imageUrl: '/src/assets/images/rwanda_tech_1781861880427.jpg'
    },
    { 
      country: 'Limassol, Cyprus', 
      role: 'Middle East CFD & MT5 Liquidities', 
      count: '40+ experts',
      imageUrl: '/src/assets/images/cyprus_liquidity_1781861893513.jpg'
    }
  ];

  const productEvolutions = [
    { name: 'Fixed-Odds Engine 🚂', date: '2000', detail: 'The original patented calculation program for instant payout trades.' },
    { name: 'BetOnMarkets Web options 🎈', date: '2001', detail: 'Simplified jargon, allowing retail clients to click "Up" or "Down".' },
    { name: 'Binary.com Advanced WS APIs 🧬', date: '2011', detail: 'Enabling developer communities to create programmatic bots.' },
    { name: 'DTrader & DBot Hubs ⚔️', date: '2020', detail: 'Intuitive modern interfaces with a neat drag-and-drop auto-bot designer.' },
    { name: 'GenAI Helpdesk Client 🤖', date: '2026', detail: 'Instant personalized assistant integrated into user chatrooms.' }
  ];

  const buttonColors = ["bg-[#4ADE80]", "bg-[#FF444F]", "bg-[#0FF]", "bg-[#FFAE00]"];

  return (
    <div className="flex flex-col gap-5 pb-10 animate-fade-in max-w-sm mx-auto font-sans text-black dark:text-white">
      {/* Top Controller */}
      <div className="flex items-center justify-between">
        <button 
          id="museum-back-home"
          onClick={() => onNavigate('home')}
          className="px-3 py-1 bg-[#4ADE80] text-black border-2 border-black rounded-xl font-black text-xs hover:translate-y-[-1px] transition-transform shadow-[2px_2px_0px_#000000] active:translate-y-[1px] active:shadow-none cursor-pointer flex items-center gap-1"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-black" /> Back General
        </button>
        <span className="text-[10px] uppercase tracking-widest font-black text-black bg-white dark:bg-slate-900 border-2 border-black px-2.5 py-0.5 rounded rotate-1 shadow-[2px_2px_0px_#000000]">
          🏛️ EXHIBIT HALL
        </span>
      </div>

      {/* Intro */}
      <div className="text-center bg-[#FFE8BC] border-3 border-black p-4 rounded-3xl shadow-[3px_3px_0px_#000000] text-black">
        <Landmark className="w-11 h-11 text-[#FF444F] mx-auto animate-bounce" />
        <h2 className="text-2xl font-black uppercase mt-1">HERITAGE EXHIBIT!</h2>
        <p className="text-xs font-bold text-stone-700">Explore vintage logos, global office grid statistics, and historical product code evolutions!</p>
      </div>

      {/* LOGOS THROUGH THE YEARS VINTAGE COMIC SLIDER */}
      <div className="p-5 border-3 border-black rounded-[2.5rem] bg-white text-black space-y-4 shadow-[5px_5px_0px_#000000]">
        <h4 className="text-xs font-black uppercase tracking-wider text-[#FF444F] border-b border-black/10 pb-1.5">🎨 BRAND LOGO EVOLUTION</h4>
        
        {/* Active display slot of early logo */}
        <div className="h-32 rounded-2xl flex flex-col justify-center items-center bg-[#FFFCE8] border-2 border-dashed border-black text-center p-4 relative overflow-hidden shadow-[2px_2px_0px_#000000]">
          <span className="absolute top-1.5 right-2 bg-black text-white text-[7.5px] font-black uppercase px-1.5 py-0.2 rounded">
            VINTAGE RECORD
          </span>
          
          <div className={`${MUSEUM_YESTERDAY_LOGOS[selectedLogoIndex].logoStyle} scale-110 mb-2 font-black text-lg`}>
            {MUSEUM_YESTERDAY_LOGOS[selectedLogoIndex].name}
          </div>
          <span className="text-[10px] uppercase font-black text-red-500">
            YEAR {MUSEUM_YESTERDAY_LOGOS[selectedLogoIndex].year}
          </span>
          <p className="text-[10px] text-stone-700 mt-1.5 max-w-[95%] leading-normal font-bold">
            {MUSEUM_YESTERDAY_LOGOS[selectedLogoIndex].description}
          </p>
        </div>

        {/* Sliders selectors with different comic neon button designs */}
        <div className="grid grid-cols-4 gap-2">
          {MUSEUM_YESTERDAY_LOGOS.map((logo, idx) => {
            const isSel = selectedLogoIndex === idx;
            const customBg = buttonColors[idx % buttonColors.length];
            return (
              <button
                id={`logo-history-btn-${logo.year}`}
                key={logo.year}
                onClick={() => setSelectedLogoIndex(idx)}
                className={`py-2 rounded-xl text-xs font-black transition-all border-2 border-black cursor-pointer ${
                  isSel 
                    ? 'bg-black text-white shadow-none translate-y-[1px]' 
                    : `${customBg} text-black shadow-[2px_2px_0px_#000000] hover:translate-y-[-1px]`
                }`}
              >
                {logo.year}
              </button>
            );
          })}
        </div>
      </div>

      {/* GLOBAL OFFICES SPREAD MAP */}
      <div className="p-5 border-3 border-black rounded-[2.5rem] bg-white text-black space-y-4 shadow-[5px_5px_0px_#000000]">
        <h4 className="text-xs font-black uppercase tracking-widest flex items-center gap-1.5 text-emerald-600 border-b border-black/10 pb-1.5">
          <Globe className="w-4 h-4 text-emerald-500 animate-spin-slow" />
          <span>🌐 GLOBAL SQUAD BASES</span>
        </h4>
        <p className="text-[10.5px] font-bold text-stone-600">Deriv follows a "follow-the-sun" developer operations and compliance grid across 20+ global zones.</p>
        
        <div className="grid grid-cols-2 gap-3 pt-1">
          {keyOffices.map((office) => (
            <div 
              key={office.country} 
              className="bg-[#FFFCE8] rounded-2xl border-2 border-black overflow-hidden shadow-[2.5px_2.5px_0px_#000000] hover:translate-y-[-1.5px] hover:shadow-[3.5px_3.5px_0px_#000000] transition-all"
            >
              {/* Image cell */}
              <div className="relative h-20 w-full overflow-hidden border-b border-black">
                <img 
                  src={office.imageUrl} 
                  alt={office.country} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-1.5 flex items-end">
                  <span className="text-[7.5px] font-black uppercase text-white tracking-wider bg-[#FF444F] border border-black px-1.5 py-0.2 rounded">
                    {office.country.split(',')[0]}
                  </span>
                </div>
              </div>
              
              {/* Card body and details */}
              <div className="p-2.5">
                <span className="text-[7px] uppercase font-black text-stone-500 block">
                  {office.country.split(',')[1]?.trim() || 'REGIONAL COMPLIANCE'}
                </span>
                <p className="text-[9.5px] text-stone-800 mt-0.5 font-bold leading-tight min-h-[25px]">
                  {office.role}
                </p>
                <div className="mt-2 pt-1.5 border-t border-black/10 flex items-center justify-between text-[8px] font-black">
                  <span className="bg-yellow-100 px-1 rounded border border-black/10 text-red-500">{office.count}</span>
                  <span className="text-emerald-600">● LIVE</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MAJOR PRODUCT REVOLUTIONS COMIC CHRONICLES */}
      <div className="p-5 border-3 border-black rounded-[2.5rem] bg-white text-black space-y-4 shadow-[5px_5px_0px_#000000]">
        <h4 className="text-xs font-black uppercase tracking-widest flex items-center gap-1.5 text-amber-500 border-b border-black/10 pb-1.5">
          <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
          <span>📈 PRODUCT CHRONICLES</span>
        </h4>
        
        <div className="space-y-4 pt-1 relative pl-2">
          {/* Vertical thick black outline line */}
          <div className="absolute left-3.5 top-1 bottom-1 w-1 bg-black rounded"></div>

          {productEvolutions.map((prod) => (
            <div key={prod.name} className="relative flex gap-3.5 items-start text-xs text-black">
              <div className="w-3.5 h-3.5 rounded-full bg-[#FF444F] border-2 border-black z-10 flex-shrink-0 mt-1"></div>
              <div>
                <span className="text-[8.5px] font-black text-black bg-[#FFEEAC] border border-black font-mono px-2 py-0.2 rounded-md shadow-[1px_1px_0px_#000000]">
                  YEAR {prod.date}
                </span>
                <h5 className="font-black text-black mt-1">{prod.name}</h5>
                <p className="text-[10px] text-stone-605 mt-0.5 leading-snug font-bold">
                  {prod.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
