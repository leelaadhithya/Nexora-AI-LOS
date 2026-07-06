import React, { useState } from "react";
import { 
  Smile, 
  MapPin, 
  Sparkles, 
  HelpCircle, 
  BookOpen, 
  Trophy, 
  Bookmark, 
  Zap, 
  Music, 
  Compass 
} from "lucide-react";
import { motion } from "motion/react";

interface MemoryBoosterProps {
  topic: string;
  subject: string;
}

export const MemoryBooster: React.FC<MemoryBoosterProps> = ({ topic, subject }) => {
  const [activeTab, setActiveTab] = useState<"mnemonics" | "story" | "palace">("mnemonics");

  const isCosmic = topic.toLowerCase().includes("quant") || topic.toLowerCase().includes("stellar") || topic.toLowerCase().includes("space") || topic.toLowerCase().includes("black") || topic.toLowerCase().includes("astro");

  const memoryData = isCosmic ? {
    mnemonics: [
      { type: "Acronym", title: "M.V.E.M.J.S.U.N", body: "My Very Educated Mother Just Served Us Noodles", desc: "For planetary orbits in order of distance from the Sun." },
      { type: "Trick", title: "The escape barrier rule", desc: "Imagine Schwarzschild as a cosmic 'Security Guard' checking if your speed ticket matches the ultimate cosmic speed limit 'c'." }
    ],
    story: {
      narrative: "Imagine standing in a giant empty trampoline. Drop a superdense bowling ball in the center. The deep stretching dip in the fabric is spacetime curvature. If you drop a marble, it rolls directly to the center. If you shrink the bowling ball but keep its massive density, the dip becomes an infinite bottomless well where the marble can never escape! That is a black hole singularity.",
      rhyme: "Singularity at the core, / Gravity pulling more and more. / Cross the horizon, lose the light, / Spacetime bends in physics' flight!"
    },
    palace: [
      { room: "The Foyer Entrance", association: "A giant glowing light bulb", concept: "The speed of light 'c' as the constant ceiling." },
      { room: "The Living Room", association: "A deep heavy sinking couch", concept: "Spacetime warping and heavy mass curvature." },
      { room: "The Exit Door", association: "A boundary where security blocks all exit tickets", concept: "Event Horizon where escape velocity exceeds light." }
    ]
  } : {
    mnemonics: [
      { type: "Acronym", title: "OIL RIG", body: "Oxidation Is Loss, Reduction Is Gain", desc: "For transfer of electrons inside chloroplast electron transport chains." },
      { type: "Rhyme", title: "Water and Solar rays", desc: "Water breaks and daylight shines, building sugar in chloroplast lines!" }
    ],
    story: {
      narrative: "Think of a leaf as a busy solar-powered kitchen. Chlorophyll molecules are the hard-working chefs capturing light recipes. Photolysis is when they chop water melons (H2O) to harvest electron spices, discarding oxygen seeds as waste. Plastoquinone is the waiter carrying energy plates across the room to ATP Synthase, who whips up fresh hot ATP fuel for the Calvin Cycle dinner!",
      rhyme: "Water split in the light of day, / Oxygen escapes and flies away. / ATP synthesized with spinning speed, / Glucose is the sugar plants need!"
    },
    palace: [
      { room: "The Greenhouse Greenhouse", association: "Solar panels absorbing blue and red skylights", concept: "Chloroplast thylakoids catching raw photic energy." },
      { room: "The Kitchen Sink", association: "A water faucet split in half yielding oxygen gas bubble vapors", concept: "Photolysis splitting H2O." },
      { room: "The Chef Stove", association: "Mixing raw carbon flour with sweet energy sugar batter", concept: "Stroma Calvin Cycle binding CO2 into dense starch." }
    ]
  };

  return (
    <div className="p-6 bg-[#0c0822] border border-brand-purple/20 rounded-3xl space-y-6 text-white relative">
      <div className="absolute top-0 left-0 w-32 h-32 bg-brand-cyan/5 rounded-full blur-2xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/5">
        <div>
          <span className="text-[10px] font-mono uppercase text-brand-purple tracking-widest flex items-center gap-1">
            <Trophy className="w-3.5 h-3.5 text-brand-purple animate-pulse" />
            Cognitive Memory Booster
          </span>
          <h2 className="text-lg font-bold font-display text-white mt-1">Memory Booster Tools</h2>
          <p className="text-xs text-slate-400">Leverage spatial association systems to consolidate deep academic facts instantly.</p>
        </div>

        {/* Tab Selection */}
        <div className="flex gap-1 bg-black/40 border border-white/10 p-1 rounded-xl">
          <button 
            onClick={() => setActiveTab("mnemonics")}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-mono uppercase tracking-wider font-semibold transition-all cursor-pointer ${
              activeTab === "mnemonics" ? "bg-brand-purple text-white" : "text-slate-400 hover:text-white"
            }`}
          >
            🧩 Mnemonics & Tricks
          </button>
          <button 
            onClick={() => setActiveTab("story")}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-mono uppercase tracking-wider font-semibold transition-all cursor-pointer ${
              activeTab === "story" ? "bg-brand-purple text-white" : "text-slate-400 hover:text-white"
            }`}
          >
            📖 Stories & Rhymes
          </button>
          <button 
            onClick={() => setActiveTab("palace")}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-mono uppercase tracking-wider font-semibold transition-all cursor-pointer ${
              activeTab === "palace" ? "bg-brand-purple text-white" : "text-slate-400 hover:text-white"
            }`}
          >
            🏰 Memory Palace
          </button>
        </div>
      </div>

      {/* Content Rendering */}

      {/* 1. MNEMONICS & TRICKS */}
      {activeTab === "mnemonics" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {memoryData.mnemonics.map((mnem, idx) => (
            <div key={idx} className="p-4 bg-[#0a061a] border border-white/10 rounded-2xl space-y-2 relative">
              <span className="px-2 py-0.5 bg-brand-cyan/10 border border-brand-cyan/20 rounded text-[8px] font-mono text-brand-cyan absolute top-4 right-4">
                {mnem.type || "Association"}
              </span>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider font-display">{mnem.title}</h4>
              {mnem.body && (
                <p className="text-sm font-bold text-brand-purple font-mono py-1">
                  &ldquo;{mnem.body}&rdquo;
                </p>
              )}
              <p className="text-xs text-slate-400 leading-relaxed">
                {mnem.desc}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* 2. STORIES & RHYMES */}
      {activeTab === "story" && (
        <div className="space-y-4">
          <div className="p-4 bg-brand-purple/5 border border-brand-purple/10 rounded-2xl space-y-2">
            <span className="text-[8px] font-mono text-brand-purple uppercase tracking-widest block">Metaphorical Explanation Story</span>
            <p className="text-xs text-slate-300 leading-relaxed italic">
              {memoryData.story.narrative}
            </p>
          </div>

          <div className="p-4 bg-brand-cyan/5 border border-brand-cyan/10 rounded-2xl space-y-2">
            <div className="flex items-center gap-2">
              <Music className="w-3.5 h-3.5 text-brand-cyan" />
              <span className="text-[8px] font-mono text-brand-cyan uppercase tracking-widest">Acoustic Recall Rhyme</span>
            </div>
            <p className="text-xs font-mono text-brand-cyan leading-relaxed whitespace-pre-line">
              {memoryData.story.rhyme}
            </p>
          </div>
        </div>
      )}

      {/* 3. MEMORY PALACE SYSTEM */}
      {activeTab === "palace" && (
        <div className="space-y-4">
          <div className="p-3.5 bg-brand-cyan/5 border border-brand-cyan/20 rounded-xl text-[10px] text-slate-400">
            <strong>Palace Technique:</strong> Mentally map complex syllabus concepts to physical rooms inside your house to construct durable neural pathways.
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {memoryData.palace.map((pal, idx) => (
              <div key={idx} className="p-4 bg-[#0a061a] border border-white/10 rounded-xl space-y-2 flex flex-col justify-between">
                <div>
                  <span className="text-[9px] font-mono text-brand-purple uppercase">Locus Point {idx + 1}</span>
                  <h4 className="text-xs font-bold text-white mt-1 flex items-center gap-1.5 font-display">
                    <MapPin className="w-3.5 h-3.5 text-brand-purple" />
                    {pal.room}
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-2">
                    Visual Association: <strong className="text-brand-cyan">{pal.association}</strong>
                  </p>
                </div>
                <div className="pt-3 border-t border-white/5 mt-3 text-[10px] font-mono text-slate-500">
                  Concept: {pal.concept}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
