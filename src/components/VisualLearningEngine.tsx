import React, { useState } from "react";
import { 
  GitFork, 
  MapPin, 
  Layers, 
  ListOrdered, 
  Sparkles, 
  ArrowRight, 
  Check, 
  HelpCircle,
  TrendingUp,
  Columns,
  Maximize2
} from "lucide-react";
import { motion } from "motion/react";

interface VisualLearningProps {
  topic: string;
  subject: string;
}

export const VisualLearningEngine: React.FC<VisualLearningProps> = ({ topic, subject }) => {
  const [activeDiagram, setActiveDiagram] = useState<"flowchart" | "mindmap" | "concept" | "timeline" | "comparison" | "classification">("flowchart");
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [stepProgress, setStepProgress] = useState(0);

  // Dynamic content generation based on topic keywords
  const isPhysicsOrSpace = topic.toLowerCase().includes("quant") || topic.toLowerCase().includes("stellar") || topic.toLowerCase().includes("space") || topic.toLowerCase().includes("black hole");
  const isBioOrChem = topic.toLowerCase().includes("photo") || topic.toLowerCase().includes("cell") || topic.toLowerCase().includes("chem") || topic.toLowerCase().includes("acid") || subject.toLowerCase().includes("biology") || subject.toLowerCase().includes("science");

  // Core content nodes
  const nodes = isPhysicsOrSpace ? {
    flowchart: [
      { id: "1", label: "Gravitational Collapse", desc: "Mass exceeds Chandrasekhar limit.", type: "process" },
      { id: "2", label: "Core Density Check", desc: "Is core density greater than neutron degeneracy pressure?", type: "decision" },
      { id: "3", label: "Neutron Star", desc: "Core stabilized by neutron pressure.", type: "outcome" },
      { id: "4", label: "Singularity Formation", desc: "Infinite curvature, Event Horizon emerges.", type: "outcome" }
    ],
    mindmap: {
      center: "Black Hole Singularity",
      branches: [
        { title: "Thermodynamics", items: ["Hawking Radiation", "Entropy Limit", "Information Paradox"] },
        { title: "Physical Structure", items: ["Event Horizon", "Ergosphere", "Singularity Point"] },
        { title: "Forge Effects", items: ["Spaghettification", "Time Dilation", "Gravitational Lensing"] }
      ]
    },
    timeline: [
      { year: "Phase I", title: "Main Sequence Burn", desc: "Hydrogen fuses into Helium. Stable core pressure." },
      { year: "Phase II", title: "Supergiant Expansion", desc: "Helium shell burning expands the outer stellar atmosphere." },
      { year: "Phase III", title: "Nucleosynthesis Peak", desc: "Silicon core converts to Iron in terminal stages." },
      { year: "Phase IV", title: "Supernova Rebound", desc: "Core implodes, shockwaves eject heavy atomic elements." }
    ],
    comparison: [
      { criteria: "Feature", neutron: "Neutron Star", hole: "Black Hole" },
      { criteria: "Stabilizer", neutron: "Degeneracy Pressure", hole: "Singularity (None)" },
      { criteria: "Escape Velocity", neutron: "0.3c to 0.5c", hole: "Greater than speed of light (>c)" },
      { criteria: "Radius", neutron: "approx. 10 - 15 km", hole: "Schwarzschild radius proportional to mass" }
    ],
    classification: {
      root: "Cosmic Remnants",
      children: [
        { name: "Superdense Matter Stars", list: ["Neutron Stars", "Pulsars", "Magnetars"] },
        { name: "Gravitational Singularities", list: ["Stellar-mass Black Holes", "Supermassive Black Holes", "Intermediate Black Holes"] }
      ]
    }
  } : {
    // Biology / Chemistry / General Science Fallback
    flowchart: [
      { id: "1", label: "Light Absorption", desc: "Photons strike chlorophyll molecules in photosystem II.", type: "process" },
      { id: "2", label: "H2O Cleavage Check", desc: "Are sufficient water molecules parsed for electron source?", type: "decision" },
      { id: "3", label: "Proton Gradient Generation", desc: "ADP converts to ATP via ATP Synthase rotor.", type: "outcome" },
      { id: "4", label: "Calvin Cycle Fixation", desc: "CO2 fixed into starch and glucose polymers.", type: "outcome" }
    ],
    mindmap: {
      center: "Cellular Energy Synthesis",
      branches: [
        { title: "Chloroplast Structure", items: ["Thylakoid Membrane", "Stroma Fluid", "Chlorophyll Alpha/Beta"] },
        { title: "Light Reactions", items: ["Water Photolysis", "NADP Reduction", "Oxygen Emission"] },
        { title: "Dark Reactions", items: ["RuBisCO Activation", "PGA Reduction", "RuBP Regeneration"] }
      ]
    },
    timeline: [
      { year: "Step 1", title: "Photon Capture", desc: "Chloroplast antennas absorb blue-red spectra of daylight." },
      { year: "Step 2", title: "Water Cleavage", desc: "Water splits, releasing oxygen byproducts and hydrogen ions." },
      { year: "Step 3", title: "Electron Cascade", desc: "Excited electrons transfer energy across cytochrome pump complexes." },
      { year: "Step 4", title: "Glucose Synthesis", desc: "Carbon compounds undergo reduction reactions to lock solar bonds." }
    ],
    comparison: [
      { criteria: "Feature", neutron: "Light Dependent", hole: "Light Independent" },
      { criteria: "Location", neutron: "Thylakoid Membrane", hole: "Stroma Chamber" },
      { criteria: "Catalyst Input", neutron: "Solar Spectrum + H2O", hole: "CO2 + ATP + NADPH" },
      { criteria: "Terminal Yield", neutron: "ATP + NADPH + O2 Gas", hole: "Glucose Matrix (Sugar)" }
    ],
    classification: {
      root: "Autotrophic Assimilation",
      children: [
        { name: "Light-Driven Phototrophy", list: ["Oxygenic (Plants/Algae)", "Anoxygenic (Purple Bacteria)"] },
        { name: "Chemical-Driven Chemotrophy", list: ["Iron Oxidizers", "Sulfur Reducing Extremophiles"] }
      ]
    }
  };

  return (
    <div className="p-6 bg-[#0c0822] border border-brand-purple/20 rounded-3xl space-y-6 text-white relative">
      <div className="absolute top-0 right-0 w-32 h-32 bg-brand-cyan/10 rounded-full blur-2xl pointer-events-none" />
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/5">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-brand-cyan flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-brand-cyan animate-pulse" />
            Adaptive Visual Core
          </span>
          <h2 className="text-lg font-bold font-display text-white tracking-tight mt-1">
            Visual Matrix: {topic}
          </h2>
          <p className="text-xs text-slate-400">Generates custom interactive diagrams adapting to subject models.</p>
        </div>

        {/* Diagram Switcher Tabs */}
        <div className="flex flex-wrap gap-1.5 bg-black/40 border border-white/10 p-1.5 rounded-2xl">
          {(["flowchart", "mindmap", "concept", "timeline", "comparison", "classification"] as const).map((type) => (
            <button
              key={type}
              onClick={() => {
                setActiveDiagram(type);
                setSelectedNode(null);
                setStepProgress(0);
              }}
              className={`px-3 py-1.5 rounded-xl text-[10px] font-mono uppercase tracking-wider font-semibold transition-all cursor-pointer ${
                activeDiagram === type 
                  ? "bg-brand-purple text-white shadow-md shadow-brand-purple/20" 
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Diagram Playground */}
      <div className="min-h-[320px] bg-slate-950/40 border border-white/5 rounded-2xl p-6 flex flex-col items-center justify-center relative overflow-hidden">
        
        {/* 1. FLOWCHART ENGINE */}
        {activeDiagram === "flowchart" && (
          <div className="w-full flex flex-col items-center gap-4 relative py-4">
            {nodes.flowchart.map((node, i) => (
              <React.Fragment key={node.id}>
                {i > 0 && (
                  <div className="flex flex-col items-center py-1">
                    <div className="w-0.5 h-6 bg-brand-cyan/40" />
                    <div className="w-1.5 h-1.5 bg-brand-cyan rounded-full animate-bounce" />
                  </div>
                )}
                
                <motion.div 
                  whileHover={{ scale: 1.03 }}
                  onClick={() => setSelectedNode(node.id)}
                  className={`cursor-pointer p-4 rounded-xl border text-center transition-all ${
                    selectedNode === node.id 
                      ? "bg-brand-purple/20 border-brand-purple shadow-lg shadow-brand-purple/10" 
                      : node.type === "decision" 
                      ? "bg-cyan-950/20 border-cyan-500/40" 
                      : "bg-white/5 border-white/10"
                  } w-full max-w-sm`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">
                      {node.type === "decision" ? "▲ Criteria Check" : node.type === "outcome" ? "✓ Outcome" : "⚙ Step"}
                    </span>
                    {node.type === "decision" && (
                      <span className="px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-400 text-[8px] font-mono uppercase">IF YES</span>
                    )}
                  </div>
                  <h4 className="text-xs font-bold text-white mt-1">{node.label}</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">{node.desc}</p>
                </motion.div>
              </React.Fragment>
            ))}
          </div>
        )}

        {/* 2. MIND MAP ENGINE */}
        {activeDiagram === "mindmap" && (
          <div className="w-full flex flex-col items-center gap-6 py-4">
            {/* Center Hub */}
            <motion.div 
              animate={{ rotate: [0, 1, 0, -1, 0] }}
              transition={{ repeat: Infinity, duration: 6 }}
              className="px-6 py-4 rounded-2xl bg-gradient-to-r from-brand-purple to-brand-cyan border border-brand-purple/40 text-black text-center shadow-lg"
            >
              <span className="text-[8px] font-mono uppercase font-bold tracking-widest text-black/60">Central Concept Hub</span>
              <h3 className="text-sm font-bold font-display mt-0.5">{nodes.mindmap.center}</h3>
            </motion.div>

            {/* Branches */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
              {nodes.mindmap.branches.map((branch, i) => (
                <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2 relative">
                  <div className="absolute top-0 right-3 -translate-y-1/2 px-2 py-0.5 bg-brand-purple/20 rounded border border-brand-purple/30 text-[9px] font-mono text-brand-purple">
                    Branch {i + 1}
                  </div>
                  <h4 className="text-xs font-bold text-white tracking-tight">{branch.title}</h4>
                  <div className="space-y-1">
                    {branch.items.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-[11px] text-slate-400">
                        <div className="w-1.5 h-1.5 bg-brand-cyan/60 rounded-full" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. CONCEPT MAPS */}
        {activeDiagram === "concept" && (
          <div className="w-full flex flex-col items-center gap-6 py-6 text-center">
            <h3 className="text-sm font-bold text-white mb-2">Multidimensional Concept Web</h3>
            <div className="relative w-full max-w-lg h-56 border border-white/5 rounded-2xl bg-[#09061c] flex items-center justify-center">
              {/* Connected Lines Background */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <line x1="50%" y1="50%" x2="15%" y2="20%" stroke="rgba(139, 92, 246, 0.3)" strokeWidth="1.5" />
                <line x1="50%" y1="50%" x2="85%" y2="20%" stroke="rgba(139, 92, 246, 0.3)" strokeWidth="1.5" />
                <line x1="50%" y1="50%" x2="15%" y2="80%" stroke="rgba(6, 182, 212, 0.3)" strokeWidth="1.5" />
                <line x1="50%" y1="50%" x2="85%" y2="80%" stroke="rgba(6, 182, 212, 0.3)" strokeWidth="1.5" />
              </svg>

              {/* Central Core */}
              <div className="z-10 bg-brand-purple border border-brand-purple text-white px-4 py-2.5 rounded-xl font-bold text-xs shadow-lg shadow-brand-purple/20">
                {nodes.mindmap.center}
              </div>

              {/* Node Web 1 */}
              <div 
                onClick={() => setSelectedNode("c1")}
                className={`absolute left-[5%] top-[10%] cursor-pointer p-2.5 rounded-lg border text-[10px] ${
                  selectedNode === "c1" ? "bg-brand-cyan/20 border-brand-cyan text-white" : "bg-white/5 border-white/10 text-slate-400"
                }`}
              >
                🎓 Scientific Foundation
              </div>

              {/* Node Web 2 */}
              <div 
                onClick={() => setSelectedNode("c2")}
                className={`absolute right-[5%] top-[10%] cursor-pointer p-2.5 rounded-lg border text-[10px] ${
                  selectedNode === "c2" ? "bg-brand-cyan/20 border-brand-cyan text-white" : "bg-white/5 border-white/10 text-slate-400"
                }`}
              >
                🔬 Laboratory Application
              </div>

              {/* Node Web 3 */}
              <div 
                onClick={() => setSelectedNode("c3")}
                className={`absolute left-[5%] bottom-[10%] cursor-pointer p-2.5 rounded-lg border text-[10px] ${
                  selectedNode === "c3" ? "bg-brand-cyan/20 border-brand-cyan text-white" : "bg-white/5 border-white/10 text-slate-400"
                }`}
              >
                ⚡ Energy Constraints
              </div>

              {/* Node Web 4 */}
              <div 
                onClick={() => setSelectedNode("c4")}
                className={`absolute right-[5%] bottom-[10%] cursor-pointer p-2.5 rounded-lg border text-[10px] ${
                  selectedNode === "c4" ? "bg-brand-cyan/20 border-brand-cyan text-white" : "bg-white/5 border-white/10 text-slate-400"
                }`}
              >
                🌌 Cosmic Limitations
              </div>
            </div>

            {selectedNode && (
              <motion.div 
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 bg-brand-purple/10 border border-brand-purple/30 rounded-xl max-w-md text-xs text-slate-200"
              >
                {selectedNode === "c1" && "Conceptual basis outlining the foundational particles or variables before reaction triggers."}
                {selectedNode === "c2" && "Experimental verification methods used by research centers and universities globally."}
                {selectedNode === "c3" && "Derived kinetic or chemical bounds regulating molecular spin constraints."}
                {selectedNode === "c4" && "Broader astro-physical context linking nanoscale models to macroscale cosmological bounds."}
              </motion.div>
            )}
          </div>
        )}

        {/* 4. TIMELINES */}
        {activeDiagram === "timeline" && (
          <div className="w-full flex flex-col gap-4 py-4 pr-2">
            <h3 className="text-sm font-bold text-white mb-2 text-center">Spaced Temporal Sequence</h3>
            <div className="relative pl-6 border-l-2 border-brand-purple/30 space-y-4">
              {nodes.timeline.map((step, idx) => (
                <div key={idx} className="relative space-y-1">
                  <div className="absolute -left-[31px] top-0.5 w-4 h-4 rounded-full bg-[#0c0822] border-2 border-brand-purple flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-cyan" />
                  </div>
                  <span className="text-[9px] font-mono text-brand-cyan tracking-widest uppercase">{step.year}</span>
                  <h4 className="text-xs font-bold text-white">{step.title}</h4>
                  <p className="text-[11px] text-slate-400">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5. COMPARISON MATRIX */}
        {activeDiagram === "comparison" && (
          <div className="w-full py-4 overflow-x-auto">
            <h3 className="text-sm font-bold text-white mb-3 text-center">Rigorous Conceptual Contrasting Matrix</h3>
            <table className="w-full text-left border-collapse border border-white/10 rounded-xl overflow-hidden">
              <thead>
                <tr className="bg-brand-purple/20 border-b border-white/10">
                  <th className="p-3 text-[10px] font-mono text-slate-300 uppercase tracking-widest">Criteria</th>
                  <th className="p-3 text-[10px] font-mono text-brand-purple uppercase tracking-widest">Model Alpha</th>
                  <th className="p-3 text-[10px] font-mono text-brand-cyan uppercase tracking-widest">Model Beta</th>
                </tr>
              </thead>
              <tbody>
                {nodes.comparison.map((row, idx) => (
                  <tr key={idx} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="p-3 text-xs font-bold text-slate-300">{row.criteria}</td>
                    <td className="p-3 text-xs text-slate-400 font-mono">{row.neutron}</td>
                    <td className="p-3 text-xs text-slate-400 font-mono">{row.hole}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* 6. CLASSIFICATION TREE */}
        {activeDiagram === "classification" && (
          <div className="w-full flex flex-col items-center gap-6 py-4">
            <div className="text-center">
              <span className="text-[8px] font-mono uppercase tracking-widest text-slate-500">Classification Origin</span>
              <div className="px-4 py-2 bg-brand-purple/20 border border-brand-purple/30 text-white rounded-xl font-bold text-xs">
                {nodes.classification.root}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
              {nodes.classification.children.map((child, i) => (
                <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/10 flex flex-col items-center">
                  <h4 className="text-xs font-bold text-brand-cyan mb-2 text-center uppercase tracking-wider font-display">{child.name}</h4>
                  <div className="flex flex-wrap gap-1.5 justify-center">
                    {child.list.map((item, idx) => (
                      <span key={idx} className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/5 text-[10px] text-slate-400 hover:text-white transition-colors">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Helpful Interactive Legend / Tip */}
      <div className="p-4 rounded-2xl bg-brand-purple/5 border border-brand-purple/10 flex items-start gap-3">
        <GitFork className="w-4 h-4 text-brand-cyan shrink-0 mt-0.5 animate-pulse" />
        <p className="text-[11px] text-slate-400 leading-relaxed">
          <strong className="text-brand-cyan font-mono">Nexora Visual Intelligence:</strong> Select different diagrams above to adaptively convert the active syllabus module into visual flowcharts, comparison frameworks, or structural taxonomies instantly.
        </p>
      </div>

    </div>
  );
};
