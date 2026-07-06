import React, { useState } from "react";
import { 
  Compass, 
  MapPin, 
  CheckCircle, 
  Sparkles, 
  FileDown, 
  ChevronRight, 
  Layers, 
  Calendar, 
  TrendingUp,
  AlertCircle
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface FutureExpansionPortalProps {
  onNotify: (message: string, type: "success" | "error" | "info") => void;
}

export const FutureExpansionPortal: React.FC<FutureExpansionPortalProps> = ({ onNotify }) => {
  const [selectedStream, setSelectedStream] = useState<string>("jee");

  const streams = [
    {
      id: "jee",
      title: "JEE (Joint Entrance Examination)",
      level: "National Level • Engineering prep",
      badge: "IIT Focus",
      subjects: ["Advanced Calculus & Limits", "Rotational Mechanics & Torques", "Organic Synthesis Reaction Chains"],
      timeline: "Term 1: Core Derivations • Term 2: Speed Mock Trials • Term 3: PyQ Scaffolds",
      curriculumMap: "Syllabus integrated with NCERT, HC Verma, and Irodov standard principles."
    },
    {
      id: "neet",
      title: "NEET-UG",
      level: "National Level • Medical prep",
      badge: "Medical Focus",
      subjects: ["Molecular Genetics & Transcription", "Human Anatomy Physiology Loops", "Equilibrium Bioenergetics"],
      timeline: "Term 1: Cytology deep review • Term 2: Diagnostics & Diagrams • Term 3: Biology MCQ Drills",
      curriculumMap: "Aligned directly with CBSC 11-12 NCERT Exemplar and biological classification trees."
    },
    {
      id: "upsc",
      title: "UPSC Civil Services",
      level: "Elite National Examination • Bureaucracy prep",
      badge: "General Studies",
      subjects: ["Indian Constitution Constitutional Loops", "Global Economics & Balance of Payments", "Socio-Environmental Impact Models"],
      timeline: "Phase 1: Prelims broad concepts • Phase 2: Mains Essay Writing • Phase 3: Personality Insights",
      curriculumMap: "Comprehensive general knowledge and geo-historical process charts."
    },
    {
      id: "gate",
      title: "GATE Examination",
      level: "Graduate Aptitude Test • Masters & PSU research",
      badge: "Post-Graduate Focus",
      subjects: ["Discrete Mathematics & Relations", "Algorithm Asymptotic Complexity", "Distributed Systems Coordination"],
      timeline: "Month 1-6: Standard textbooks • Month 7-10: Subject-wide test sheets • Month 11-12: Full Length Simulators",
      curriculumMap: "Rigorous mathematical formulations and deep machine computing."
    },
    {
      id: "ib",
      title: "International Baccalaureate (IB)",
      level: "International Secondary • Global standard",
      badge: "Global Curriculum",
      subjects: ["Theory of Knowledge (TOK)", "Extended Essay Scientific Writing", "Advanced Quantum Mechanics SL/HL"],
      timeline: "Year 1: Portfolio drafting • Year 2: Internal Evaluations & Extended Essays",
      curriculumMap: "Inquiry-based globally certified syllabus map with active portfolio reviews."
    }
  ];

  const handleDownloadSyllabus = (streamName: string) => {
    // Generate simulated CSV file for download
    const headers = "Subject,Level,Focus Concepts,Est Study Hours\n";
    const data = streams.find(s => s.id === selectedStream)?.subjects.map(sub => `"${sub}","Advanced Level","Core conceptual mastery","45 hours"`).join("\n") || "";
    
    const blob = new Blob([headers + data], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `Nexora_Future_Curriculum_${streamName.replace(/\s+/g, "_")}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    onNotify(`Sample Syllabus Blueprint for '${streamName}' downloaded successfully as CSV!`, "success");
  };

  const activeStream = streams.find(s => s.id === selectedStream) || streams[0];

  return (
    <div className="p-6 bg-[#0c0822] border border-brand-purple/20 rounded-3xl text-white space-y-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-brand-cyan/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="pb-4 border-b border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2.5 bg-brand-cyan/10 border border-brand-cyan/20 rounded-xl text-brand-cyan">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-mono text-brand-purple uppercase tracking-widest flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              Nexora Scalability Roadmap
            </span>
            <h3 className="text-lg font-bold font-display text-white mt-0.5">Advanced Curricula Expansion Hub</h3>
            <p className="text-xs text-slate-400">Nexora's modular schema seamlessly supports scaling to university entry exams and global curricula without any core redesign.</p>
          </div>
        </div>

        <span className="px-3 py-1.5 rounded-xl bg-brand-purple/10 border border-brand-purple/20 text-brand-cyan font-mono text-[9px] uppercase tracking-wider">
          🚀 Expandable Schema Active
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        
        {/* Stream Selector list (Left 4 cols) */}
        <div className="md:col-span-4 space-y-2">
          <span className="block text-[9px] font-mono text-slate-400 uppercase tracking-widest">
            Select Advanced Curriculum Preview
          </span>
          <div className="space-y-1.5">
            {streams.map((stream) => (
              <button
                key={stream.id}
                onClick={() => setSelectedStream(stream.id)}
                className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                  selectedStream === stream.id 
                    ? "bg-brand-purple/20 border-brand-purple/50 text-white" 
                    : "bg-[#0a061a] border-white/5 text-slate-400 hover:border-brand-purple/20 hover:text-slate-200"
                }`}
              >
                <div>
                  <h4 className="text-xs font-bold">{stream.title}</h4>
                  <p className="text-[9px] font-mono text-slate-500 mt-0.5">{stream.level}</p>
                </div>
                <ChevronRight className={`w-3.5 h-3.5 transition-transform ${selectedStream === stream.id ? "translate-x-1 text-brand-cyan" : "text-slate-600"}`} />
              </button>
            ))}
          </div>
        </div>

        {/* Stream Detailed Sandbox (Right 8 cols) */}
        <div className="md:col-span-8 bg-[#0a061a] border border-white/5 p-5 rounded-2xl flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStream.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-5"
            >
              {/* Badge row */}
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase bg-brand-cyan/10 border border-brand-cyan/20 px-2.5 py-0.5 rounded-full text-brand-cyan font-bold">
                  {activeStream.badge}
                </span>
                <span className="text-[9px] text-slate-500 font-mono">Status: Roadmap Drafted</span>
              </div>

              {/* Title & Description */}
              <div>
                <h3 className="text-base font-bold text-white">{activeStream.title}</h3>
                <p className="text-xs text-slate-400 mt-1">{activeStream.level}</p>
              </div>

              {/* Subject Modules */}
              <div className="space-y-2">
                <span className="block text-[10px] font-mono text-slate-500 uppercase tracking-widest">Syllabus Core Modules (Preview)</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {activeStream.subjects.map((subj, idx) => (
                    <div key={idx} className="p-3 bg-white/5 rounded-xl border border-white/5 flex items-center gap-2">
                      <CheckCircle className="w-3.5 h-3.5 text-brand-cyan shrink-0" />
                      <span className="text-xs text-slate-200 font-semibold">{subj}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Timeline & Custom Map */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/5">
                <div>
                  <span className="block text-[9px] font-mono text-slate-500 uppercase tracking-widest">Yearly Preparation Timeline</span>
                  <p className="text-xs text-slate-300 leading-relaxed mt-1 font-mono">{activeStream.timeline}</p>
                </div>
                <div>
                  <span className="block text-[9px] font-mono text-slate-500 uppercase tracking-widest">Core Database Map & Textbook Source</span>
                  <p className="text-xs text-slate-300 leading-relaxed mt-1">{activeStream.curriculumMap}</p>
                </div>
              </div>

              {/* Download Syllabus PDF/CSV Blueprint */}
              <div className="pt-4 border-t border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 text-yellow-500 bg-yellow-500/5 px-3 py-1.5 rounded-xl border border-yellow-500/10 text-[10px]">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>Curriculum schema is fully structured inside Nexora's relational Firestore tree.</span>
                </div>

                <button
                  onClick={() => handleDownloadSyllabus(activeStream.title)}
                  className="px-4 py-2 bg-brand-purple hover:bg-brand-purple/90 text-white rounded-xl text-xs font-bold font-mono flex items-center justify-center gap-2 cursor-pointer shadow-md transition-all self-end shrink-0"
                >
                  <FileDown className="w-4 h-4 text-brand-cyan animate-pulse" />
                  <span>Download Blueprint (CSV)</span>
                </button>
              </div>

            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
};
