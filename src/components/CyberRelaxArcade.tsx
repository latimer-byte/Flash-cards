import React, { useState, useEffect, useRef } from 'react';
import { 
  Volume2, VolumeX, Sparkles, Sliders, Play, Square, Award, Flame, 
  Trash2, RotateCcw, Compass, Activity, ShieldAlert, ArrowLeft,
  Music, Check, Zap, Coffee, HelpCircle
} from 'lucide-react';

interface Particle {
  id: number;
  x: number;
  y: number;
  radius: number;
  color: string;
  vx: number;
  vy: number;
  frequency: number;
  label: string;
}

interface Bug {
  id: number;
  x: number;
  y: number;
  radius: number;
  color: string;
  vx: number;
  vy: number;
  text: string;
  health: number;
}

interface CyberRelaxArcadeProps {
  onNavigate: (view: 'home' | 'cards' | 'timeline' | 'quiz' | 'leaderboard' | 'admin' | 'museum' | 'chat' | 'relax') => void;
  userXp: number;
  addXp: (amount: number) => void;
}

export default function CyberRelaxArcade({ onNavigate, userXp, addXp }: CyberRelaxArcadeProps) {
  // Sound Engine Setup
  const [synthType, setSynthType] = useState<'sine' | 'triangle' | 'sawtooth' | 'square'>('sine');
  const [scaleMode, setScaleMode] = useState<'pentatonic' | 'cosmic' | 'ambient'>('pentatonic');
  const [decayTime, setDecayTime] = useState<number>(1.2);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [droneEnabled, setDroneEnabled] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(0.5);

  // Stats Counters (cached in session)
  const [energyGained, setEnergyGained] = useState<number>(85);
  const [bugsSmashed, setBugsSmashed] = useState<number>(0);
  const [notesPlayed, setNotesPlayed] = useState<number>(0);
  const [selectedSubView, setSelectedSubView] = useState<'synth' | 'stress'>('synth');

  // Ref contexts
  const audioCtxRef = useRef<AudioContext | null>(null);
  const droneOscRef = useRef<OscillatorNode | null>(null);
  const droneGainRef = useRef<GainNode | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameId = useRef<number | null>(null);

  // Particles & Bugs state ref (avoiding react delay in render loops)
  const particlesRef = useRef<Particle[]>([]);
  const bugsRef = useRef<Bug[]>([]);
  const nextParticleId = useRef<number>(1);
  const nextBugId = useRef<number>(1);

  // Define scale frequencies (Pentatonic, Cosmic blues, Deep Ambient chords)
  const SCALES = {
    pentatonic: [
      { note: 'A4', freq: 440.00 },
      { note: 'C5', freq: 523.25 },
      { note: 'D5', freq: 587.33 },
      { note: 'E5', freq: 659.25 },
      { note: 'G5', freq: 783.99 },
      { note: 'A5', freq: 880.00 },
      { note: 'C6', freq: 1046.50 },
      { note: 'D6', freq: 1174.66 }
    ],
    cosmic: [
      { note: 'C4', freq: 261.63 },
      { note: 'Eb4', freq: 311.13 },
      { note: 'F4', freq: 349.23 },
      { note: 'Gb4', freq: 369.99 },
      { note: 'G4', freq: 392.00 },
      { note: 'Bb4', freq: 466.16 },
      { note: 'C5', freq: 523.25 },
      { note: 'Eb5', freq: 622.25 }
    ],
    ambient: [
      { note: 'E3', freq: 164.81 },
      { note: 'G3', freq: 196.00 },
      { note: 'B3', freq: 246.94 },
      { note: 'D4', freq: 293.66 },
      { note: 'F#4', freq: 369.99 },
      { note: 'A4', freq: 440.00 },
      { note: 'B4', freq: 493.88 },
      { note: 'D5', freq: 587.33 }
    ]
  };

  // Initialize Audio Context on demand
  const initAudio = () => {
    if (audioCtxRef.current) return;
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) {
      alert("Web Audio API not supported in this browser viewport.");
      return;
    }
    const ctx = new AudioContextClass();
    audioCtxRef.current = ctx;

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(volume, ctx.currentTime);
    masterGain.connect(ctx.destination);
    masterGainRef.current = masterGain;

    setSoundEnabled(true);
  };

  // Adjust Master Volume
  useEffect(() => {
    if (masterGainRef.current && audioCtxRef.current) {
      masterGainRef.current.gain.setValueAtTime(volume, audioCtxRef.current.currentTime);
    }
  }, [volume]);

  // Handle Drone Soundscape State-Machine
  useEffect(() => {
    if (!audioCtxRef.current || !soundEnabled) {
      // If drone is active, stop it
      stopDrone();
      return;
    }

    if (droneEnabled) {
      startDrone();
    } else {
      stopDrone();
    }

    return () => {
      stopDrone();
    };
  }, [droneEnabled, soundEnabled, scaleMode]);

  const startDrone = () => {
    const ctx = audioCtxRef.current;
    const master = masterGainRef.current;
    if (!ctx || !master) return;

    try {
      stopDrone(); // Clear previous occurrences safely

      // Create primary low-frequency oscillator for base engine hum
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      
      // Select base drone frequency based on first note of scale
      const baseFreq = scaleMode === 'pentatonic' ? 110.00 : scaleMode === 'cosmic' ? 130.81 : 82.41;
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(baseFreq, ctx.currentTime);

      // Connect LFO slightly for retro modulation
      const modLfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      modLfo.type = 'sine';
      modLfo.frequency.setValueAtTime(0.25, ctx.currentTime); // Slow breathing cycle
      lfoGain.gain.setValueAtTime(1.5, ctx.currentTime); // Modulate base frequency slightly
      
      modLfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);

      // Low volume for gentle hum
      gainNode.gain.setValueAtTime(0, ctx.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 2); // Soft fade-in

      osc.connect(gainNode);
      gainNode.connect(master);

      osc.start();
      modLfo.start();

      droneOscRef.current = osc;
      droneGainRef.current = gainNode;
    } catch {
      console.warn("Could not initiate ambient drone");
    }
  };

  const stopDrone = () => {
    if (droneOscRef.current) {
      try {
        droneOscRef.current.stop();
      } catch {}
      droneOscRef.current = null;
    }
    droneGainRef.current = null;
  };

  // Play sound on click/strike
  const playSynthesizedTone = (freq: number, peakVolume: number = 0.45) => {
    if (!audioCtxRef.current || !soundEnabled) return;
    const ctx = audioCtxRef.current;
    const master = masterGainRef.current;
    if (!ctx || !master) return;

    try {
      // High quality FM or traditional synthesizer pluck sound envelope
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.type = synthType;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      // Frequency slide for fun cyber sound effects
      osc.frequency.exponentialRampToValueAtTime(freq / 1.5, ctx.currentTime + decayTime);

      // Gain Envelope (VCA)
      gainNode.gain.setValueAtTime(0, ctx.currentTime);
      // Soft start click prevention
      gainNode.gain.linearRampToValueAtTime(peakVolume, ctx.currentTime + 0.015);
      // Decay ramp down
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + decayTime);

      // Lowpass Filter for warmer futuristic analog vibe
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(synthType === 'sine' ? 2000 : 900, ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + decayTime);

      osc.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(master);

      osc.start();
      osc.stop(ctx.currentTime + decayTime + 0.1);

      setNotesPlayed(n => n + 1);
    } catch {
      console.warn("Audio node playback conflict.");
    }
  };

  // Canvas Kinetic Simulation Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Fluid responsive sizing
    const resizeCanvas = () => {
      canvas.width = canvas.parentElement?.clientWidth || 360;
      canvas.height = 300;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Seed initial particles
    const currentScale = SCALES[scaleMode];
    if (particlesRef.current.length === 0) {
      for (let i = 0; i < 15; i++) {
        const noteObj = currentScale[Math.floor(Math.random() * currentScale.length)];
        particlesRef.current.push({
          id: nextParticleId.current++,
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: 8 + Math.random() * 12,
          color: getRandomCyberColor(),
          vx: (Math.random() - 0.5) * 1.5,
          vy: (Math.random() - 0.5) * 1.5,
          frequency: noteObj.freq,
          label: noteObj.note
        });
      }
    }

    // Bug Smasher entities initial seed
    const BUG_LABELS = ['legacy.code', 'index.css bug', 'null_pointer', 'manual_excel', 'delay_deploy', 'server_404'];
    if (bugsRef.current.length === 0) {
      for (let i = 0; i < 5; i++) {
        bugsRef.current.push({
          id: nextBugId.current++,
          x: 40 + Math.random() * (canvas.width - 80),
          y: 40 + Math.random() * (canvas.height - 80),
          radius: 16 + Math.random() * 8,
          color: '#FF444F',
          vx: (Math.random() - 0.5) * 2.2,
          vy: (Math.random() - 0.5) * 2.2,
          text: BUG_LABELS[i % BUG_LABELS.length],
          health: 100
        });
      }
    }

    // Main Draw & Physics update loop recursion
    const renderLoop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw high-tech background grids
      ctx.strokeStyle = 'rgba(255, 68, 79, 0.05)';
      ctx.lineWidth = 1;
      const gridSize = 40;
      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      const activeViewMode = selectedSubView;

      if (activeViewMode === 'synth') {
        // RENDER CYBER STAR DUST
        particlesRef.current.forEach((p) => {
          // Physics step
          p.x += p.vx;
          p.y += p.vy;

          // Boundary bounce with custom deceleration
          if (p.x - p.radius < 0) { p.x = p.radius; p.vx *= -1; }
          if (p.x + p.radius > canvas.width) { p.x = canvas.width - p.radius; p.vx *= -1; }
          if (p.y - p.radius < 0) { p.y = p.radius; p.vy *= -1; }
          if (p.y + p.radius > canvas.height) { p.y = canvas.height - p.radius; p.vy *= -1; }

          // Drawing glowing starry orbs
          const gradient = ctx.createRadialGradient(p.x, p.y, p.radius * 0.1, p.x, p.y, p.radius);
          gradient.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
          gradient.addColorStop(0.3, p.color);
          gradient.addColorStop(1, 'rgba(0, 0, 0, 0.1)');

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = gradient;
          ctx.shadowBlur = 15;
          ctx.shadowColor = p.color;
          ctx.fill();
          ctx.shadowBlur = 0; // reset shadow

          // Inner note labels for maximum fidelity
          ctx.fillStyle = 'rgba(255,255,255,0.8)';
          ctx.font = 'bold 8px monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(p.label, p.x, p.y);

          // Connect nearby particles with subtle electronic thread lines
          particlesRef.current.forEach((other) => {
            if (p.id !== other.id) {
              const dx = p.x - other.x;
              const dy = p.y - other.y;
              const dist = Math.sqrt(dx * dx + dy * dy);
              if (dist < 60) {
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(other.x, other.y);
                ctx.strokeStyle = `rgba(255, 68, 79, ${0.15 * (1 - dist / 60)})`;
                ctx.lineWidth = 1;
                ctx.stroke();
              }
            }
          });
        });
      } else {
        // RENDER BUG DESTRUCTIONpressure-relief view
        bugsRef.current.forEach((b) => {
          b.x += b.vx;
          b.y += b.vy;

          if (b.x - b.radius < 0) { b.x = b.radius; b.vx *= -1; }
          if (b.x + b.radius > canvas.width) { b.x = canvas.width - b.radius; b.vx *= -1; }
          if (b.y - b.radius < 0) { b.y = b.radius; b.vy *= -1; }
          if (b.y + b.radius > canvas.height) { b.y = canvas.height - b.radius; b.vy *= -1; }

          // Draw neon warning bug circles
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
          ctx.lineWidth = 2.5;
          ctx.strokeStyle = b.color;
          ctx.fillStyle = 'rgba(255, 68, 79, 0.15)';
          ctx.shadowBlur = 10;
          ctx.shadowColor = b.color;
          ctx.fill();
          ctx.stroke();
          ctx.shadowBlur = 0;

          // Cute antenna insect shapes
          ctx.beginPath();
          ctx.moveTo(b.x - 6, b.y - b.radius + 2);
          ctx.quadraticCurveTo(b.x - 12, b.y - b.radius - 8, b.x - 10, b.y - b.radius - 12);
          ctx.moveTo(b.x + 6, b.y - b.radius + 2);
          ctx.quadraticCurveTo(b.x + 12, b.y - b.radius - 8, b.x + 10, b.y - b.radius - 12);
          ctx.strokeStyle = b.color;
          ctx.lineWidth = 1.5;
          ctx.stroke();

          // Text marker inside bug
          ctx.fillStyle = '#ffffff';
          ctx.font = 'bold 8px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(b.text, b.x, b.y + 2);
        });
      }

      animationFrameId.current = requestAnimationFrame(renderLoop);
    };

    renderLoop();

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [selectedSubView, scaleMode]);

  // Color generator for futuristic starlight
  const getRandomCyberColor = () => {
    const colors = [
      '#FF444F', // Deriv Red
      '#FF8000', // Orange neon
      '#00D2FF', // Cyan spark
      '#10B981', // Emerald tech
      '#C084FC', // Amethyst violet
      '#FFE135'  // Sunny bright gold
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  };

  // Click Canvas Handler
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    // Enable audio automatically on user interaction to abide by modern Chrome safety policies
    if (!audioCtxRef.current) {
      initAudio();
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    if (selectedSubView === 'synth') {
      // Find if tapped an existing stardust node to release sound
      let clickedNode = false;
      particlesRef.current.forEach((p) => {
        const dx = p.x - clickX;
        const dy = p.y - clickY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist <= p.radius + 15) {
          clickedNode = true;
          // Apply a gentle speed impulse kick
          p.vx = (Math.random() - 0.5) * 5;
          p.vy = (Math.random() - 0.5) * 5;
          p.radius = Math.min(28, p.radius + 3); // grow slightly
          playSynthesizedTone(p.frequency, 0.7);

          // Spawn stardust sparkle explosion ripple effects inside canvas
          setEnergyGained(prev => Math.min(100, prev + 1));
        }
      });

      // Spawn custom star at click location if empty space tapped
      if (!clickedNode) {
        const currentScale = SCALES[scaleMode];
        const noteObj = currentScale[Math.floor(Math.random() * currentScale.length)];
        particlesRef.current.push({
          id: nextParticleId.current++,
          x: clickX,
          y: clickY,
          radius: 10 + Math.random() * 8,
          color: getRandomCyberColor(),
          vx: (Math.random() - 0.5) * 2,
          vy: (Math.random() - 0.5) * 2,
          frequency: noteObj.freq,
          label: noteObj.note
        });

        // Limit maximum interactive stars to keep processor light
        if (particlesRef.current.length > 25) {
          particlesRef.current.shift();
        }

        playSynthesizedTone(noteObj.freq, 0.45);
      }
    } else {
      // Stress Buster smash calculations
      let smashedIndex = -1;
      bugsRef.current.forEach((b, idx) => {
        const dx = b.x - clickX;
        const dy = b.y - clickY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist <= b.radius + 15) {
          smashedIndex = idx;
        }
      });

      if (smashedIndex !== -1) {
        const target = bugsRef.current[smashedIndex];
        
        // Play epic tech shatter sound impact
        playSynthesizedTone(55 + Math.random() * 80, 0.8);
        playSynthesizedTone(440 + Math.random() * 600, 0.3); // High frequency splash

        // Remove bug, increment stat
        bugsRef.current.splice(smashedIndex, 1);
        setBugsSmashed(b => b + 1);

        // Respawn fresh bug later elsewhere
        const BUG_LABELS = ['legacy.code', 'index.css bug', 'null_pointer', 'manual_excel', 'delay_deploy', 'server_404', 'over_complex'];
        const label = BUG_LABELS[Math.floor(Math.random() * BUG_LABELS.length)];
        
        setTimeout(() => {
          bugsRef.current.push({
            id: nextBugId.current++,
            x: 30 + Math.random() * (canvas.width - 60),
            y: 30 + Math.random() * (canvas.height - 60),
            radius: 14 + Math.random() * 8,
            color: '#FF444F',
            vx: (Math.random() - 0.5) * 2.5,
            vy: (Math.random() - 0.5) * 2.5,
            text: label,
            health: 100
          });
        }, 1200);

        // Earn interactive relaxation XP
        if (bugsSmashed % 3 === 0) {
          addXp(12);
        }
      }
    }
  };

  // Helper clear all custom stars
  const handleClearAll = () => {
    particlesRef.current = [];
    playSynthesizedTone(110, 0.4);
  };

  return (
    <div className="flex flex-col gap-5 pb-10 animate-fade-in font-sans text-black dark:text-white max-w-sm mx-auto">
      
      {/* Top Controller */}
      <div className="flex items-center justify-between">
        <button 
          onClick={() => onNavigate('home')}
          className="px-3 py-1 bg-[#4ADE80] text-black border-2 border-black rounded-xl font-black text-xs hover:translate-y-[-1px] transition-transform shadow-[2px_2px_0px_#000000] active:translate-y-[1px] active:shadow-none cursor-pointer flex items-center gap-1"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-black" /> Exit Arcade
        </button>
        <span className="text-[10px] uppercase tracking-widest font-black text-black bg-white dark:bg-slate-900 border-2 border-black px-2.5 py-0.5 rounded rotate-1 shadow-[2px_2px_0px_#000000]">
          🎮 RECHARGE CABIN
        </span>
      </div>

      {/* Hero Header */}
      <div className="text-center bg-[#FFE5AA] border-3 border-black p-4 rounded-3xl shadow-[3px_3px_0px_#000000] text-black">
        <h2 className="text-2xl font-black uppercase tracking-tight flex items-center justify-center gap-1 text-black">
          <Sparkles className="w-5 h-5 text-[#FF444F] animate-bounce" /> DECOMPRESSION ZONE!
        </h2>
        <p className="text-xs font-bold text-stone-700">
          Recharge your comic level power-ups, tap notes, and destroy server bug parameters!
        </p>
      </div>

      {/* Relax Sub Tabs: Synth vs. Stress breaker */}
      <div className="grid grid-cols-2 bg-white border-2 border-black p-1 rounded-2xl shadow-[3px_3px_0px_#000000] text-black">
        <button
          onClick={() => setSelectedSubView('synth')}
          className={`py-2 text-[10px] font-black rounded-xl transition-all flex items-center justify-center gap-1 cursor-pointer ${selectedSubView === 'synth' ? 'bg-[#FF444F] text-white border border-black shadow-[1.5px_1.5px_0px_#000000]' : 'text-stone-700'}`}
        >
          <Music className="w-3.5 h-3.5" /> Cyber Synth
        </button>
        <button
          onClick={() => {
            setSelectedSubView('stress');
            if (!audioCtxRef.current) initAudio();
          }}
          className={`py-2 text-[10px] font-black rounded-xl transition-all flex items-center justify-center gap-1 cursor-pointer ${selectedSubView === 'stress' ? 'bg-[#FFEE4A] text-black border border-black shadow-[1.5px_1.5px_0px_#000000]' : 'text-stone-700'}`}
        >
          <ShieldAlert className="w-3.5 h-3.5" /> Bug Stress Buster
        </button>
      </div>

      {/* Interactive Canvas container */}
      <div className="relative rounded-[2.5rem] border-3 border-black bg-[#FFEEF1] p-3.5 shadow-[5px_5px_0px_#000000] overflow-hidden text-black">
        
        {/* Dynamic Watermark HUD */}
        <div className="absolute top-4 left-4 flex items-center gap-1 pointer-events-none z-10 select-none bg-black text-white px-2 py-0.5 rounded border border-black text-[7.5px] font-black uppercase tracking-wider">
          <Zap className="w-2.5 h-2.5 text-yellow-300 animate-pulse" /> HUD: DECOMPRESSING ACTIVE
        </div>

        {selectedSubView === 'synth' && (
          <div className="absolute bottom-4 right-4 pointer-events-none z-10 select-none bg-white border border-black text-black px-2 py-1 rounded text-[8.5px] font-black">
            TAP PANEL CELLS TO SPAWN MUSIC STARS!
          </div>
        )}

        {selectedSubView === 'stress' && (
          <div className="absolute bottom-4 right-4 pointer-events-none z-10 select-none bg-[#FF444F] text-white border border-black px-2 py-1 rounded text-[8.5px] font-black">
            SMASH SLIDE BUGS INTO SPAZ PARTICLES!
          </div>
        )}

        <canvas 
          ref={canvasRef} 
          onClick={handleCanvasClick} 
          className="w-full h-[280px] bg-black rounded-3xl cursor-crosshair border-2 border-black block shadow-inner"
        />
      </div>

      {/* Audio Engine activation panel (for Chrome security) */}
      {!soundEnabled && (
        <button 
          onClick={initAudio}
          className="w-full p-4 bg-[#FF444F] text-white border-2 border-black rounded-2xl font-black text-xs flex items-center justify-center gap-2 shadow-[4px_4px_0px_#000000] hover:scale-[1.01] transition-transform animate-pulse cursor-pointer"
        >
          <Volume2 className="w-4 h-4" /> 📣 ENGAGE SYNTHESIZERS!
        </button>
      )}

      {/* Dynamic Sound Controls HUD & Soundscape drone toggle */}
      {soundEnabled && (
        <div className="p-4 bg-[#FFFCE8] border-2 border-black rounded-[2.2rem] space-y-3.5 shadow-[4px_4px_0px_#000000] text-black">
          <div className="flex items-center justify-between border-b border-black/10 pb-1.5">
            <span className="text-[10px] uppercase font-black text-black tracking-wider flex items-center gap-1">
              <Sliders className="w-3.5 h-3.5 text-[#FF444F]" /> SYNTH CONTROLLER SWITCHES
            </span>
            <button 
              onClick={() => handleClearAll()}
              className="text-[9.5px] font-black text-[#FF444F] hover:underline uppercase flex items-center gap-1 cursor-pointer bg-white px-1.5 py-0.5 border border-black rounded"
            >
              <RotateCcw className="w-2.5 h-2.5" /> Clear All
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            {/* Tone Wave Select */}
            <div className="space-y-1">
              <label className="text-[9.5px] font-black text-stone-605 uppercase">Tone Wave</label>
              <select
                value={synthType} 
                onChange={(e: any) => setSynthType(e.target.value)}
                className="w-full p-1.5 bg-white border-2 border-black rounded-xl text-[10.5px] font-black text-[#FF444F]"
              >
                <option value="sine">🌿 Organic Sine</option>
                <option value="triangle">🔺 Sci-Fi Triangle</option>
                <option value="square">🎛️ retro 8-Bit</option>
                <option value="sawtooth">⚡ Metallic Saw</option>
              </select>
            </div>

            {/* Note Scale Matrix */}
            <div className="space-y-1">
              <label className="text-[9.5px] font-black text-stone-605 uppercase">Scale Mode</label>
              <select
                value={scaleMode} 
                onChange={(e: any) => setScaleMode(e.target.value as any)}
                className="w-full p-1.5 bg-white border-2 border-black rounded-xl text-[10.5px] font-black text-slate-700"
              >
                <option value="pentatonic">💮 Pentatonic Zen</option>
                <option value="cosmic">🌌 Cosmic Blues</option>
                <option value="ambient">🏔️ Nordic Ambient</option>
              </select>
            </div>
          </div>

          {/* Core Level Sliders */}
          <div className="space-y-2 pt-1 border-t border-black/10">
            <div className="flex justify-between items-center text-[10.5px] font-black">
              <span className="text-stone-700">Volume Output:</span>
              <span className="text-[#FF444F] font-black">{Math.round(volume * 100)}%</span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="1" 
              step="0.05"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-full h-2 rounded-lg bg-white border border-black accent-[#FF444F] cursor-pointer"
            />
          </div>

          <div className="space-y-2 pt-1">
            <div className="flex justify-between items-center text-[10.5px] font-black">
              <span className="text-stone-700">Decay Echo:</span>
              <span className="text-slate-700 font-black">{decayTime} seconds</span>
            </div>
            <input 
              type="range" 
              min="0.2" 
              max="3" 
              step="0.2"
              value={decayTime}
              onChange={(e) => setDecayTime(parseFloat(e.target.value))}
              className="w-full h-2 rounded-lg bg-white border border-black accent-[#FF444F] cursor-pointer"
            />
          </div>

          {/* Drone Engine Option */}
          <div className="pt-2 border-t border-black/10 flex items-center justify-between">
            <div>
              <p className="text-xs font-black text-black">Continuous Drone Hum</p>
              <p className="text-[9.5px] font-bold text-stone-500">Enable deep brain wave ambient tuning</p>
            </div>
            <button 
              onClick={() => setDroneEnabled(!droneEnabled)}
              className={`px-3 py-1.5 rounded-xl border-2 border-black font-black text-[10px] tracking-wider uppercase transition-all flex items-center gap-1 cursor-pointer shadow-[1.5px_1.5px_0px_#000000] ${droneEnabled ? 'bg-[#4ADE80] text-black' : 'bg-white text-stone-500'}`}
            >
              {droneEnabled ? 'ON ●' : 'OFF'}
            </button>
          </div>
        </div>
      )}

      {/* Gamified counters row */}
      <div className="grid grid-cols-3 gap-2 text-black">
        <div className="p-3 bg-white border-2 border-black rounded-2xl text-center shadow-[2.5px_2.5px_0px_#000000]">
          <Music className="w-5 h-5 mx-auto text-[#FF444F] mb-1 animate-bounce" />
          <span className="text-[8.5px] uppercase font-black text-stone-505 block">Notes Made</span>
          <p className="text-xs font-black mt-1 text-slate-800">{notesPlayed}</p>
        </div>

        <div className="p-3 bg-white border-2 border-black rounded-2xl text-center shadow-[2.5px_2.5px_0px_#000000]">
          <Trash2 className="w-5 h-5 mx-auto text-amber-500 mb-1" />
          <span className="text-[8.5px] uppercase font-black text-stone-505 block">Bugs Smashed</span>
          <p className="text-xs font-black mt-1 text-red-500">{bugsSmashed}</p>
        </div>

        <div className="p-3 bg-white border-2 border-black rounded-2xl text-center shadow-[2.5px_2.5px_0px_#000000]">
          <Coffee className="w-5 h-5 mx-auto text-emerald-500 mb-1" />
          <span className="text-[8.5px] uppercase font-black text-stone-505 block">Relax State</span>
          <p className="text-xs font-black mt-1 text-emerald-600">{energyGained}%</p>
        </div>
      </div>

      {/* Cyber Trivia Box */}
      <div className="p-5 rounded-[2.5rem] border-3 border-black bg-white text-black space-y-3.5 shadow-[4px_4px_0px_#000000]">
        <div className="flex items-center gap-1.25 text-[9.5px] font-black text-stone-500 uppercase tracking-widest">
          <Compass className="w-4 h-4 text-[#FF444F]" /> EXPERT RELAXATION TRIVIA
        </div>
        <p className="text-[11px] text-stone-700 leading-snug font-bold">
          Did you know? In 1999, founder <b>Jean-Yves Sireau</b> designed the early fixed-odds algorithm from a calm private desk. Pure focus and stress prevention are core to building lasting intellectual breakthroughs! Take 2 minutes to pop some stress codes.
        </p>
      </div>

    </div>
  );
}
