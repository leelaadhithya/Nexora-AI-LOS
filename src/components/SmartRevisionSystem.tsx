import React, { useState } from "react";
import { 
  History, 
  Calendar, 
  Sparkles, 
  Award, 
  HelpCircle, 
  Download, 
  BookOpen, 
  Clock, 
  FileText, 
  Zap 
} from "lucide-react";
import { motion } from "motion/react";

interface RevisionProps {
  topic: string;
  subject: string;
}

interface Flashcard {
  id: string;
  front: string;
  back: string;
}

export const SmartRevisionSystem: React.FC<RevisionProps> = ({ topic, subject }) => {
  const [activeTab, setActiveTab] = useState<"flashcards" | "quick" | "important" | "spaced">("flashcards");
  const [flippedCard, setFlippedCard] = useState<string | null>(null);

  const flashcards: Flashcard[] = topic.toLowerCase().includes("quant") || topic.toLowerCase().includes("stellar") || topic.toLowerCase().includes("space") || topic.toLowerCase().includes("black") 
    ? [
        { id: "fc1", front: "What is the physical size of a Schwarzschild Radius?", back: "The radius r_s = 2GM / c^2. It defines the spherical boundary where escape velocity is equal to the speed of light." },
        { id: "fc2", front: "Explain Hawking Radiation simply.", back: "Quantum vacuum fluctuations near the horizon create virtual particle pairs. One falls in, while the other escapes as radiation, causing black holes to slowly evaporate." },
        { id: "fc3", front: "Why is the iron core the dead-end of stellar fusion?", back: "Iron-56 has the highest binding energy per nucleon. Fusing iron requires more energy than it releases, halting outbound pressure." }
      ]
    : [
        { id: "fc1", front: "Name the light-independent carboxylation catalyst.", back: "RuBisCO (Ribulose-1,5-bisphosphate carboxylase-oxygenase). It binds CO2 to RuBP." },
        { id: "fc2", front: "What are the key energetic yields of thylakoid light reactions?", back: "Adenosine Triphosphate (ATP) and Reduced Nicotinamide Adenine Dinucleotide Phosphate (NADPH), which power dark reactions." },
        { id: "fc3", front: "State the simple photolysis balance formula.", back: "2H₂O + photons → 4H⁺ + 4e⁻ + O₂. It generates free oxygen and protons." }
      ];

  const quickRevisionNotes = topic.toLowerCase().includes("quant") || topic.toLowerCase().includes("stellar") || topic.toLowerCase().includes("space") || topic.toLowerCase().includes("black")
    ? {
        oneMinute: "Stellar mass collapses when fuels deplete. Iron is nuclear ash. Chandrasekhar limit is 1.4 solar masses (electron degeneracy fails). Beyond TOV limit, neutron star collapses to a Black Hole. Spacetime curvature is infinite at singularity.",
        importantQs: [
          "Explain the difference between Electron and Neutron degeneracy pressure.",
          "Derive Schwarzschild radius proportionality for a 10 solar mass black hole.",
          "Analyze the information loss paradox regarding Hawking Radiation."
        ]
      }
    : {
        oneMinute: "Photosynthesis occurs in chloroplasts. Light reactions split water (photolysis) inside thylakoid sheets to generate ATP and NADPH. Dark reactions (Calvin Cycle) utilize RuBisCO in the stroma to manufacture glucose molecules.",
        importantQs: [
          "Compare the inputs, outputs, and locations of light vs dark reaction chains.",
          "State the evolutionary significance of RuBisCO's affinity for both CO2 and O2.",
          "How does temperature affect the electron transport rate on cellular antennas?"
        ]
      };

  return (
    <div className="p-6 bg-[#0c0822] border border-brand-purple/20 rounded-3xl space-y-6 text-white relative">
      <div className="absolute top-0 right-0 w-24 h-24 bg-brand-purple/10 rounded-full blur-xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/5">
        <div>
          <span className="text-[10px] font-mono uppercase text-brand-cyan tracking-widest flex items-center gap-1">
            <Zap className="w-3.5 h-3.5 text-brand-cyan animate-pulse" />
            Spaced Repetition & Smart Revision
          </span>
          <h2 className="text-lg font-bold font-display text-white mt-1">Revision Suite</h2>
          <p className="text-xs text-slate-400">Scientifically scheduled memory checkpoints to prevent decay curves.</p>
        </div>

        {/* Tab Switcher */}
        <div className="flex gap-1.5 bg-black/40 border border-white/10 p-1 rounded-xl">
          {(["flashcards", "quick", "important", "spaced"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-mono uppercase tracking-wider font-semibold transition-all cursor-pointer ${
                activeTab === tab 
                  ? "bg-brand-purple text-white" 
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Sub Views */}

      {/* 1. FLASHCARDS */}
      {activeTab === "flashcards" && (
        <div className="space-y-4">
          <span className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider">Click on a card to flip and verify your understanding:</span>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {flashcards.map((fc) => (
              <div 
                key={fc.id}
                onClick={() => setFlippedCard(flippedCard === fc.id ? null : fc.id)}
                className="h-44 [perspective:1000px] cursor-pointer"
              >
                <div className={`relative w-full h-full text-center transition-transform duration-500 [transform-style:preserve-3d] ${
                  flippedCard === fc.id ? "[transform:rotateY(180deg)]" : ""
                }`}>
                  {/* Front */}
                  <div className="absolute inset-0 w-full h-full bg-[#0a061a] border border-white/10 rounded-2xl p-4 flex flex-col justify-between items-center [backface-visibility:hidden]">
                    <span className="text-[8px] font-mono text-brand-purple uppercase tracking-widest">Active Flashcard</span>
                    <p className="text-xs font-semibold text-slate-200 mt-2 text-center">{fc.front}</p>
                    <span className="text-[9px] font-mono text-slate-500 italic">Click to Flip</span>
                  </div>

                  {/* Back */}
                  <div className="absolute inset-0 w-full h-full bg-brand-purple/10 border border-brand-purple/40 rounded-2xl p-4 flex flex-col justify-between items-center [backface-visibility:hidden] [transform:rotateY(180deg)] overflow-y-auto">
                    <span className="text-[8px] font-mono text-brand-cyan uppercase tracking-widest">Scientific Resolution</span>
                    <p className="text-[11px] text-slate-300 mt-2 text-center leading-relaxed">{fc.back}</p>
                    <span className="text-[9px] font-mono text-brand-cyan italic">Flip back</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. QUICK REVISION NOTES */}
      {activeTab === "quick" && (
        <div className="space-y-4">
          <div className="p-4 bg-[#0a061a] border border-white/10 rounded-2xl space-y-3">
            <div className="flex items-center gap-2 pb-2 border-b border-white/5">
              <Clock className="w-4 h-4 text-brand-cyan" />
              <span className="text-xs font-bold text-white uppercase tracking-wider font-display">One-Minute Express Revision</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed font-mono">
              {quickRevisionNotes.oneMinute}
            </p>
          </div>

          <div className="flex justify-end">
            <button className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-xl text-xs font-mono font-semibold text-slate-300 flex items-center gap-2 cursor-pointer border border-white/10">
              <Download className="w-3.5 h-3.5" />
              <span>Download Exam Revision PDF</span>
            </button>
          </div>
        </div>
      )}

      {/* 3. IMPORTANT EXAM QUESTIONS */}
      {activeTab === "important" && (
        <div className="space-y-3">
          <span className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest">Expected & Frequently Asked Questions (FAQ):</span>
          <div className="space-y-2.5">
            {quickRevisionNotes.importantQs.map((q, idx) => (
              <div key={idx} className="p-4 bg-[#0a061a] border border-white/10 rounded-2xl flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-brand-purple/20 border border-brand-purple/40 flex items-center justify-center font-mono text-[10px] font-bold text-brand-purple shrink-0 mt-0.5">
                  {idx + 1}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white mb-1">{q}</h4>
                  <p className="text-[10px] text-slate-500 font-mono">Difficulty Weight: {idx === 2 ? "High-Impact (HOTS)" : "Standard Conceptual"}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. SPACED REPETITION RECOMMENDER */}
      {activeTab === "spaced" && (
        <div className="p-4 bg-brand-purple/5 border border-brand-purple/10 rounded-2xl space-y-4">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-brand-cyan" />
            <h4 className="text-xs font-bold text-white font-display uppercase tracking-wider">Next Calibration Cycles</h4>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Spaced repetition coordinates optimal recall timers before neurological decay occurs. Based on your active performance curve:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3 bg-black/40 border border-white/5 rounded-xl">
              <span className="text-[8px] font-mono text-slate-500 uppercase">Short-term recall</span>
              <h5 className="text-xs font-bold text-brand-cyan mt-1">In 24 Hours</h5>
              <p className="text-[10px] text-slate-400 mt-0.5">Quick 3-question MCQ flash check.</p>
            </div>
            <div className="p-3 bg-black/40 border border-white/5 rounded-xl">
              <span className="text-[8px] font-mono text-slate-500 uppercase">Medium-term retention</span>
              <h5 className="text-xs font-bold text-brand-cyan mt-1">In 7 Days</h5>
              <p className="text-[10px] text-slate-400 mt-0.5">Interactive mind map assembly puzzle.</p>
            </div>
            <div className="p-3 bg-black/40 border border-white/5 rounded-xl">
              <span className="text-[8px] font-mono text-slate-500 uppercase">Long-term consolidation</span>
              <h5 className="text-xs font-bold text-brand-cyan mt-1">In 30 Days</h5>
              <p className="text-[10px] text-slate-400 mt-0.5">Full syllabus diagnostic simulation.</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
