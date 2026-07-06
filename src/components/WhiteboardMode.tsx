import React, { useState, useEffect } from "react";
import { 
  Play, 
  RotateCcw, 
  ZoomIn, 
  ZoomOut, 
  Move, 
  CheckCircle2, 
  Sparkles, 
  HelpCircle,
  HelpCircle as QuestionIcon,
  MousePointer,
  PenTool,
  CornerRightDown
} from "lucide-react";
import { motion } from "motion/react";

interface WhiteboardProps {
  topic: string;
  subject: string;
}

export const WhiteboardMode: React.FC<WhiteboardProps> = ({ topic, subject }) => {
  const [zoom, setZoom] = useState(1);
  const [panX, setPanX] = useState(0);
  const [panY, setPanY] = useState(0);
  const [isPanning, setIsPanning] = useState(false);
  const [drawStep, setDrawStep] = useState(0); // 0 to 4 steps of explanation
  const [isPlaying, setIsPlaying] = useState(false);

  // Auto-play draw script simulation
  useEffect(() => {
    let timer: any;
    if (isPlaying) {
      if (drawStep < 4) {
        timer = setTimeout(() => {
          setDrawStep(prev => prev + 1);
        }, 2200);
      } else {
        setIsPlaying(false);
      }
    }
    return () => clearTimeout(timer);
  }, [isPlaying, drawStep]);

  const handleReplay = () => {
    setDrawStep(0);
    setIsPlaying(true);
  };

  const handleZoom = (factor: number) => {
    setZoom(prev => Math.min(Math.max(0.5, prev + factor), 2));
  };

  // Determine drawing elements depending on the selected topic
  const isCosmic = topic.toLowerCase().includes("quant") || topic.toLowerCase().includes("stellar") || topic.toLowerCase().includes("space") || topic.toLowerCase().includes("black");
  
  const stepLabels = isCosmic ? [
    { num: 1, title: "1. Massive Singularity", text: "Establish infinite core density grid point." },
    { num: 2, title: "2. Schwarzschild Horizon", text: "Outline the escape boundary where velocity matches speed of light." },
    { num: 3, title: "3. Hawking Radiation", text: "Virtual particle separations forge quantum emission leakage." },
    { num: 4, title: "4. Curved Spacetime", text: "Bending surrounding spatial rays and photon trajectories." }
  ] : [
    { num: 1, title: "1. Thylakoid Membrane", text: "Stitch the primary chlorophyllic lipid bilayer stack." },
    { num: 2, title: "2. Photolysis Action", text: "Solar photons smash H2O, emitting electrons and proton flow." },
    { num: 3, title: "3. ATP Synthase Wheel", text: "Protons rotate molecular rotor, generating cellular fuel (ATP)." },
    { num: 4, title: "4. Carbon Fixation", text: "CO2 binds with RuBP inside stroma to formulate heavy glucose." }
  ];

  return (
    <div className="p-6 bg-[#0c0822] border border-brand-cyan/20 rounded-3xl space-y-6 text-white relative">
      <div className="absolute inset-0 bg-[radial-gradient(#1e144a_1px,transparent_1px)] [background-size:16px_16px] opacity-20 pointer-events-none" />
      
      {/* Workspace Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/5 relative">
        <div>
          <span className="text-[10px] font-mono text-brand-purple uppercase tracking-widest flex items-center gap-1">
            <PenTool className="w-3 h-3 text-brand-purple animate-pulse" />
            AI Masterclass Drawing Board
          </span>
          <h2 className="text-lg font-bold font-display text-white mt-1">
            AI Drawing Lesson: {topic}
          </h2>
          <p className="text-xs text-slate-400">Watch the AI teacher draw, annotate, and model equations dynamically.</p>
        </div>

        {/* Board Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 bg-black/40 border border-white/10 rounded-xl p-1">
            <button 
              onClick={() => handleZoom(0.15)} 
              className="p-1.5 hover:bg-white/5 text-slate-300 rounded hover:text-white"
              title="Zoom In"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <span className="text-[10px] font-mono px-1.5 text-slate-400">{Math.round(zoom * 100)}%</span>
            <button 
              onClick={() => handleZoom(-0.15)} 
              className="p-1.5 hover:bg-white/5 text-slate-300 rounded hover:text-white"
              title="Zoom Out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
          </div>

          <button 
            onClick={handleReplay}
            disabled={isPlaying}
            className="px-3.5 py-1.5 bg-brand-purple hover:bg-brand-purple/90 rounded-xl text-xs font-bold text-white flex items-center gap-1.5 transition-all shadow-md active:scale-95 disabled:opacity-50 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Replay Drawing Flow</span>
          </button>
        </div>
      </div>

      {/* SVG Canvas Stage */}
      <div className="relative h-96 bg-slate-950 border border-white/10 rounded-2xl overflow-hidden flex items-center justify-center">
        
        {/* Real-time coordinates in margin */}
        <div className="absolute top-3 left-3 px-2 py-1 bg-black/60 rounded border border-white/5 font-mono text-[8px] text-slate-500 z-10 flex items-center gap-1">
          <Move className="w-3 h-3" />
          <span>Canvas Offset: X={panX}, Y={panY} | Zoom: {zoom.toFixed(1)}x</span>
        </div>

        {/* AI Teacher active trace tooltip */}
        <div className="absolute bottom-3 right-3 px-3 py-1.5 bg-brand-purple/20 border border-brand-purple/40 text-brand-cyan font-mono text-[9px] rounded-xl z-10 animate-pulse uppercase tracking-wider">
          ✏️ {isPlaying ? "AI drawing stroke..." : "Finished explanation sketch"}
        </div>

        {/* Pan and Zoom Wrapper */}
        <div 
          style={{ 
            transform: `scale(${zoom}) translate(${panX}px, ${panY}px)`, 
            transition: "transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)" 
          }}
          className="w-full h-full flex items-center justify-center relative cursor-grab active:cursor-grabbing"
        >
          {isCosmic ? (
            /* COSMIC WHITEBOARD SKETCH */
            <svg className="w-80 h-80 text-white" viewBox="0 0 400 400">
              {/* Step 1: Core Singularity */}
              {drawStep >= 1 && (
                <g>
                  <motion.circle 
                    initial={{ r: 0 }}
                    animate={{ r: 8 }}
                    className="fill-brand-purple stroke-white stroke-2 animate-pulse"
                    cx="200" 
                    cy="200" 
                  />
                  <motion.text 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="fill-white font-mono text-[10px] text-center" 
                    x="200" 
                    y="180" 
                    textAnchor="middle"
                  >
                    ★ SINGULARITY POINT (ρ = ∞)
                  </motion.text>
                </g>
              )}

              {/* Step 2: Event Horizon Circle */}
              {drawStep >= 2 && (
                <g>
                  <motion.circle 
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.5 }}
                    className="fill-none stroke-brand-cyan stroke-2" 
                    cx="200" 
                    cy="200" 
                    r="60" 
                    strokeDasharray="4 4"
                  />
                  {/* Arrow indicating horizon limits */}
                  <motion.path 
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    className="stroke-brand-cyan fill-none" 
                    d="M200 200 L260 200" 
                  />
                  <text className="fill-brand-cyan font-mono text-[8px]" x="210" y="195">r_s = 2GM/c²</text>
                  <text className="fill-brand-cyan font-display font-semibold text-[9px]" x="270" y="204">Event Horizon Boundary</text>
                </g>
              )}

              {/* Step 3: Hawking virtual particles */}
              {drawStep >= 3 && (
                <g>
                  {/* Pair A */}
                  <motion.circle initial={{ opacity: 0 }} animate={{ opacity: 1, x: -10 }} cx="150" cy="140" r="4" className="fill-red-500" />
                  <motion.circle initial={{ opacity: 0 }} animate={{ opacity: 1, x: 10 }} cx="140" cy="135" r="4" className="fill-cyan-400" />
                  <path d="M140 135 L120 120" stroke="rgba(239, 68, 68, 0.4)" strokeWidth="1" strokeDasharray="2 2" />
                  <text className="fill-red-400 font-mono text-[8px]" x="100" y="115">Escaping Photon (E &gt; 0)</text>

                  {/* Pair B */}
                  <motion.circle initial={{ opacity: 0 }} animate={{ opacity: 1, y: 12 }} cx="250" cy="140" r="4" className="fill-cyan-400" />
                  <motion.circle initial={{ opacity: 0 }} animate={{ opacity: 1, y: -12 }} cx="245" cy="150" r="4" className="fill-red-500" />
                  <path d="M245 150 L200 200" stroke="rgba(6, 182, 212, 0.4)" strokeWidth="1" strokeDasharray="2 2" />
                  <text className="fill-brand-purple font-mono text-[8px]" x="255" y="155">Infalling Negative Energy</text>
                </g>
              )}

              {/* Step 4: Curved space mesh */}
              {drawStep >= 4 && (
                <g>
                  <path d="M 20 200 Q 200 350 380 200" stroke="rgba(139, 92, 246, 0.4)" fill="none" strokeWidth="2" />
                  <path d="M 50 170 Q 200 320 350 170" stroke="rgba(139, 92, 246, 0.2)" fill="none" strokeWidth="1" />
                  <text className="fill-slate-500 font-mono text-[8px]" x="20" y="235">Einstein Geodesic Grid distortion</text>
                </g>
              )}
            </svg>
          ) : (
            /* BIOLOGY PHOTOSYNTHESIS WHITEBOARD SKETCH */
            <svg className="w-80 h-80 text-white" viewBox="0 0 400 400">
              {/* Step 1: Thylakoid Stacks */}
              {drawStep >= 1 && (
                <g>
                  {/* Layer stack 1 */}
                  <motion.rect initial={{ scale: 0 }} animate={{ scale: 1 }} className="fill-green-950/60 stroke-green-500 stroke-2" x="120" y="180" width="160" height="40" rx="10" />
                  <motion.rect initial={{ scale: 0 }} animate={{ scale: 1 }} className="fill-green-900/60 stroke-green-500/80" x="130" y="190" width="140" height="20" rx="5" />
                  <text className="fill-green-400 font-mono text-[9px] font-bold" x="200" y="235" textAnchor="middle">THYLAKOID MEMBRANE SHEETS</text>
                </g>
              )}

              {/* Step 2: Photolysis */}
              {drawStep >= 2 && (
                <g>
                  {/* Solar ray */}
                  <motion.path 
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    className="stroke-amber-400 fill-none stroke-2" 
                    d="M 50 50 L 140 180" 
                  />
                  <text className="fill-amber-400 font-mono text-[8px]" x="45" y="40">Daylight Photons (hν)</text>

                  {/* Water splits */}
                  <motion.circle initial={{ opacity: 0 }} animate={{ opacity: 1 }} cx="150" cy="180" r="8" className="fill-cyan-500/20 stroke-cyan-400" />
                  <text className="fill-cyan-400 font-mono text-[8px]" x="135" y="172">H₂O</text>

                  {/* Arrow out */}
                  <path d="M 155 185 L 180 150" stroke="#06b6d4" strokeWidth="1.5" />
                  <text className="fill-cyan-400 font-mono text-[8px]" x="185" y="145">2e⁻ + ½O₂ + 2H⁺</text>
                </g>
              )}

              {/* Step 3: ATP Synthase Rotor */}
              {drawStep >= 3 && (
                <g>
                  <motion.circle initial={{ rotate: 0 }} animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 8 }} className="fill-none stroke-purple-500 stroke-2" cx="240" cy="200" r="14" />
                  <text className="fill-purple-400 font-mono text-[8px]" x="260" y="200">ADP + Pi → ATP</text>
                  <text className="fill-purple-400 font-mono text-[8px] italic" x="215" y="195">Rotor</text>
                </g>
              )}

              {/* Step 4: Calvin Cycle Sugar Output */}
              {drawStep >= 4 && (
                <g>
                  <motion.rect initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fill-brand-cyan/10 stroke-brand-cyan" x="280" y="240" width="100" height="50" rx="8" />
                  <text className="fill-white font-mono text-[9px] font-bold" x="330" y="260" textAnchor="middle">Calvin Reactor</text>
                  <text className="fill-brand-cyan font-mono text-[9px]" x="330" y="275" textAnchor="middle">C₆H₁₂O₆ (Glucose)</text>
                  <path d="M 280 200 Q 330 200 330 240" stroke="#06b6d4" fill="none" strokeWidth="1.5" strokeDasharray="3 3" />
                </g>
              )}
            </svg>
          )}
        </div>
      </div>

      {/* Step Explanation Drawer */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
        {stepLabels.map((lbl, idx) => (
          <div 
            key={lbl.num} 
            onClick={() => setDrawStep(lbl.num)}
            className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
              drawStep >= lbl.num 
                ? "bg-brand-purple/10 border-brand-purple text-white shadow-sm" 
                : "bg-white/5 border-white/10 text-slate-500 hover:border-white/20"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold font-mono text-brand-cyan uppercase">Step {lbl.num}</span>
              {drawStep >= lbl.num && <CheckCircle2 className="w-3.5 h-3.5 text-brand-cyan animate-pulse" />}
            </div>
            <h4 className="text-xs font-bold mt-1 text-white">{lbl.title}</h4>
            <p className="text-[10px] text-slate-400 mt-1 leading-snug">{lbl.text}</p>
          </div>
        ))}
      </div>

    </div>
  );
};
