import React, { useState } from "react";
import { 
  Award, 
  HelpCircle, 
  Lightbulb, 
  ChevronRight, 
  RefreshCw, 
  Check, 
  X, 
  TrendingUp, 
  TrendingDown, 
  BookOpen, 
  Sparkles,
  Layers,
  Info,
  Sliders
} from "lucide-react";
import { motion } from "motion/react";

interface AdaptiveQuizProps {
  topic: string;
  subject: string;
  userId?: string;
  onQuizCompleted?: (score: number, total: number) => void;
}

type QuestionType = 
  | "MCQ" 
  | "TF" 
  | "FILL_BLANK" 
  | "MATCH" 
  | "SHORT" 
  | "DIAGRAM" 
  | "CASE_STUDY" 
  | "HOTS";

type Difficulty = "Easy" | "Medium" | "Hard" | "Expert";

interface QuizQuestion {
  id: string;
  type: QuestionType;
  difficulty: Difficulty;
  question: string;
  hint: string;
  options?: string[];
  correctAnswer?: number | string | boolean | Record<string, string>; // depends on type
  explanationCorrect: string;
  explanationWrong: string;
  diagramSvg?: React.ReactNode;
  caseText?: string;
  matchPairs?: { left: string[]; right: string[] };
}

export const AdaptiveQuizEngine: React.FC<AdaptiveQuizProps> = ({ topic, subject, userId, onQuizCompleted }) => {
  const [difficulty, setDifficulty] = useState<Difficulty>("Medium");
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [totalAnswered, setTotalAnswered] = useState(0);
  
  // Interactive options
  const [userSelectedOption, setUserSelectedOption] = useState<number | null>(null);
  const [userTfSelection, setUserTfSelection] = useState<boolean | null>(null);
  const [userFillInput, setUserFillInput] = useState("");
  const [userShortAnswer, setUserShortAnswer] = useState("");
  const [userMatchAnswers, setUserMatchAnswers] = useState<Record<string, string>>({});
  
  const [showHint, setShowHint] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [streakPoints, setStreakPoints] = useState(0);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; text: string } | null>(null);

  // Dynamic question banks for different difficulty levels
  const questionPool: Record<Difficulty, QuizQuestion[]> = {
    Easy: [
      {
        id: "e1",
        type: "MCQ",
        difficulty: "Easy",
        question: "What primary pigment absorbs solar radiation inside plant cells?",
        options: ["Carotene", "Anthocyanin", "Chlorophyll", "Melanin"],
        correctAnswer: 2,
        hint: "It gives leaves their distinctive green coloration.",
        explanationCorrect: "Correct! Chlorophyll alpha and beta molecules absorb wavelengths within the violet-blue and orange-red spectrums, utilizing photons to energize electrons.",
        explanationWrong: "Incorrect. While carotene absorbs some light, Chlorophyll is the principal light-harvesting pigment that triggers photosynthesis."
      },
      {
        id: "e2",
        type: "TF",
        difficulty: "Easy",
        question: "True or False: Black holes have such strong gravity that even light cannot escape their event horizon.",
        correctAnswer: true,
        hint: "The escape velocity at the event horizon matches the speed of light.",
        explanationCorrect: "Exactly! Beyond the Schwarzschild radius, the warp of spacetime is so severe that all optical trajectories bend back inward.",
        explanationWrong: "Incorrect. The escape velocity at the Schwarzschild radius exceeds 'c' (the speed of light), meaning no radiation can escape."
      }
    ],
    Medium: [
      {
        id: "m1",
        type: "TF",
        difficulty: "Medium",
        question: "True or False: The light-independent reactions (Calvin Cycle) can proceed continuously in absolute darkness without any energy inputs from the light-dependent reactions.",
        correctAnswer: false,
        hint: "Think about the catalytic reliance on ATP and NADPH generated on the thylakoid.",
        explanationCorrect: "Perfect! Although called 'dark reactions', the Calvin Cycle directly requires ATP and NADPH from the light stage; without light, these reserves deplete quickly, halting the cycle.",
        explanationWrong: "Incorrect. The Calvin Cycle depends on ATP and NADPH produced in the light reactions, so it cannot run indefinitely in total darkness."
      },
      {
        id: "m2",
        type: "FILL_BLANK",
        difficulty: "Medium",
        question: "The boundary around a black hole where escape velocity equals the speed of light is called the ______ horizon.",
        correctAnswer: "event",
        hint: "It defines the point of no return for matter or information.",
        explanationCorrect: "Correct! The Event Horizon is the absolute spherical boundary defining the black hole's gravitational threshold.",
        explanationWrong: "Incorrect. The correct term is the 'Event' Horizon, named so because no events inside can affect an outside observer."
      }
    ],
    Hard: [
      {
        id: "h1",
        type: "DIAGRAM",
        difficulty: "Hard",
        question: "Analyze the stellar core configuration below. At which phase does silicon fusion yield the inert iron core?",
        options: ["Outer Hydrogen shell", "Middle Helium shell", "Inner Silicon/Iron Core boundary", "Degenerate carbon zone"],
        correctAnswer: 2,
        hint: "Iron is the heaviest element a star can forge before undergoing cataclysmic supernova collapse.",
        explanationCorrect: "Phenomenal analysis! Silicon core burning represents the ultimate nuclear fusion stage of massive stars, creating a central iron core that cannot undergo further exothermic fusion.",
        explanationWrong: "Incorrect. Outer shells contain lighter elements like hydrogen or helium. Silicon core fusion resides exclusively in the deepest, hottest central core layer.",
        diagramSvg: (
          <svg className="w-48 h-48 mx-auto border border-white/5 rounded-2xl bg-black" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="45" stroke="rgba(139,92,246,0.3)" fill="none" strokeWidth="1" />
            <circle cx="50" cy="50" r="30" stroke="rgba(6,182,212,0.3)" fill="none" strokeWidth="1" />
            <circle cx="50" cy="50" r="12" stroke="#ef4444" fill="rgba(239,68,68,0.1)" strokeWidth="1.5" />
            <text x="50" y="53" textAnchor="middle" fill="#ef4444" fontSize="5" fontWeight="bold">IRON CORE</text>
            <text x="50" y="38" textAnchor="middle" fill="#06b6d4" fontSize="4">Silicon Zone</text>
            <text x="50" y="15" textAnchor="middle" fill="#8b5cf6" fontSize="4">Hydrogen Shell</text>
          </svg>
        )
      },
      {
        id: "h2",
        type: "MATCH",
        difficulty: "Hard",
        question: "Match each astrophysical thermodynamic phenomenon to its correct mathematical stabilizer:",
        matchPairs: {
          left: ["Chandrasekhar Limit", "Hawking Temperature", "Schwarzschild Limit"],
          right: ["1.4 Solar Masses", "Planck Radiation spectrum", "2GM / c^2"]
        },
        correctAnswer: {
          "Chandrasekhar Limit": "1.4 Solar Masses",
          "Hawking Temperature": "Planck Radiation spectrum",
          "Schwarzschild Limit": "2GM / c^2"
        },
        hint: "Recall that Chandrasekhar defined the ultimate stability barrier of electron degeneracy pressure.",
        explanationCorrect: "Brilliant matching! Chandrasekhar defines white dwarf limits, Hawking represents thermodynamic radiation, and Schwarzschild dictates black hole radii.",
        explanationWrong: "Incorrect matching. Re-analyze the equations: Schwarzschild radius is proportional to mass (2GM/c²), and Chandrasekhar's barrier is exactly 1.4 solar masses."
      }
    ],
    Expert: [
      {
        id: "ex1",
        type: "CASE_STUDY",
        difficulty: "Expert",
        caseText: "A massive blue supergiant star (35 solar masses) runs out of core silicon fuel. Gravity rapidly overpowers the internal radiation pressure, initiating a catastrophic core implosion. In mere milliseconds, the iron nuclei are crushed under extreme pressures. Protons and electrons merge into neutrons, releasing a giant flux of neutrinos. A rebound shockwave propagates outward, producing a core collapse supernova.",
        question: "Under the scenario above, why does the core continue collapsing past neutron degeneracy pressure to form a black hole rather than stabilizing as a neutron star?",
        options: [
          "The remaining core mass exceeds the Tolman-Oppenheimer-Volkoff (TOV) limit (approx. 2.17 solar masses).",
          "Electron degeneracy pressure is fully restored by thermal neutrinos.",
          "Centrifugal forces of rapid core rotation halt gravity.",
          "Silicon fission creates iron isotopes that trigger high-energy repulsive fields."
        ],
        correctAnswer: 0,
        hint: "If the remnant mass exceeds the TOV barrier, no force known to quantum physics can hold back gravity.",
        explanationCorrect: "Masterful comprehension! When the collapsing core's mass exceeds the Tolman-Oppenheimer-Volkoff (TOV) limit, neutron degeneracy pressure fails, resulting in an unavoidable collapse to a singularity.",
        explanationWrong: "Incorrect. Electron degeneracy pressure fails earlier (Chandrasekhar limit). Rotating forces may warp the horizon but cannot halt collapse if mass is beyond the TOV threshold."
      },
      {
        id: "ex2",
        type: "HOTS",
        difficulty: "Expert",
        question: "In light-dependent electron transports, what would be the kinetic consequence if the plastoquinone (PQ) shuttle is structurally inhibited?",
        options: [
          "Proton gradient across thylakoid collapses, disabling ATP Synthase photophosphorylation.",
          "Photosystem II ceases to split water due to lack of oxidized electron acceptors.",
          "NADP+ reduction skyrockets due to free radical bypass channels.",
          "Chlorophyll begins emitting green light continuously instead of absorbing it."
        ],
        correctAnswer: 0,
        hint: "Plastoquinone shuttles protons from stroma to the thylakoid lumen to build the electrical gradient.",
        explanationCorrect: "Phenomenal reasoning! Inhibiting the Plastoquinone (PQ) carrier halts the proton shuttle across the thylakoid membrane. Consequently, the proton-motive force (PMF) crashes, leaving ATP Synthase inert.",
        explanationWrong: "Incorrect. Plastoquinone directly builds the hydrogen gradient. While other elements are affected downstream, the immediate block halts ATP phosphorylation due to gradient depletion."
      }
    ]
  };

  const currentQuestion = questionPool[difficulty][currentIdx % questionPool[difficulty].length];

  const handleOptionClick = (idx: number) => {
    if (hasSubmitted) return;
    setUserSelectedOption(idx);
  };

  const handleTfClick = (val: boolean) => {
    if (hasSubmitted) return;
    setUserTfSelection(val);
  };

  const handleMatchSelect = (leftItem: string, rightItem: string) => {
    if (hasSubmitted) return;
    setUserMatchAnswers(prev => ({
      ...prev,
      [leftItem]: rightItem
    }));
  };

  const handleSubmit = () => {
    if (hasSubmitted) return;

    let isCorrect = false;

    if (currentQuestion.type === "MCQ" || currentQuestion.type === "DIAGRAM" || currentQuestion.type === "CASE_STUDY" || currentQuestion.type === "HOTS") {
      isCorrect = userSelectedOption === currentQuestion.correctAnswer;
    } else if (currentQuestion.type === "TF") {
      isCorrect = userTfSelection === currentQuestion.correctAnswer;
    } else if (currentQuestion.type === "FILL_BLANK") {
      isCorrect = userFillInput.trim().toLowerCase() === (currentQuestion.correctAnswer as string).toLowerCase();
    } else if (currentQuestion.type === "MATCH") {
      // Validate matches
      const targetMatches = currentQuestion.correctAnswer as Record<string, string>;
      isCorrect = Object.keys(targetMatches).every(
        key => userMatchAnswers[key] === targetMatches[key]
      );
    } else if (currentQuestion.type === "SHORT") {
      isCorrect = userShortAnswer.length > 8; // simplified semantic check
    }

    setHasSubmitted(true);
    setTotalAnswered(prev => prev + 1);

    if (isCorrect) {
      setScore(prev => prev + 1);
      setStreakPoints(prev => prev + 1);
      setFeedback({
        isCorrect: true,
        text: currentQuestion.explanationCorrect
      });

      // ADAPTIVE INCREASE DIFFICULTY
      if (difficulty === "Easy") setDifficulty("Medium");
      else if (difficulty === "Medium") setDifficulty("Hard");
      else if (difficulty === "Hard") setDifficulty("Expert");
    } else {
      setStreakPoints(0);
      setFeedback({
        isCorrect: false,
        text: currentQuestion.explanationWrong
      });

      // ADAPTIVE DECREASE DIFFICULTY
      if (difficulty === "Expert") setDifficulty("Hard");
      else if (difficulty === "Hard") setDifficulty("Medium");
      else if (difficulty === "Medium") setDifficulty("Easy");
    }
  };

  const handleNext = () => {
    setHasSubmitted(false);
    setUserSelectedOption(null);
    setUserTfSelection(null);
    setUserFillInput("");
    setUserShortAnswer("");
    setUserMatchAnswers({});
    setShowHint(false);
    setFeedback(null);
    setCurrentIdx(prev => prev + 1);

    if (totalAnswered >= 4 && onQuizCompleted) {
      onQuizCompleted(score, totalAnswered);
    }
  };

  return (
    <div className="p-6 bg-[#0c0822] border border-brand-purple/20 rounded-3xl text-white space-y-6 relative overflow-hidden">
      
      {/* Background neon glows */}
      <div className="absolute top-0 left-1/4 -translate-x-1/2 w-48 h-48 bg-brand-purple/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 translate-x-1/2 w-48 h-48 bg-brand-cyan/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header Panel */}
      <div className="relative flex items-center justify-between pb-4 border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="p-2.5 bg-brand-purple/10 border border-brand-purple/20 rounded-xl text-brand-purple">
            <Award className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <span className="text-[9px] font-mono uppercase tracking-widest text-brand-cyan flex items-center gap-1">
              <Sliders className="w-3.5 h-3.5" />
              Dynamic Adaptive Quiz Engine
            </span>
            <h3 className="text-sm font-bold font-display text-white mt-0.5">Syllabus Checkpoint: {topic}</h3>
          </div>
        </div>

        {/* Dynamic Difficulty badge & Score */}
        <div className="flex items-center gap-3">
          <div className="text-right">
            <span className="block text-[8px] font-mono text-slate-400 uppercase tracking-widest">Active Level</span>
            <span className={`text-xs font-mono font-bold uppercase tracking-wider ${
              difficulty === "Expert" ? "text-red-400 animate-pulse" :
              difficulty === "Hard" ? "text-amber-400" :
              difficulty === "Medium" ? "text-brand-cyan" : "text-green-400"
            }`}>
              {difficulty} MODE
            </span>
          </div>

          <div className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-xl text-center">
            <span className="block text-[8px] font-mono text-slate-400 uppercase">Mastery</span>
            <span className="text-xs font-mono font-bold text-brand-cyan">{score}/{totalAnswered}</span>
          </div>
        </div>
      </div>

      {/* Main Question Body */}
      <div className="space-y-4 relative">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span className="px-2 py-0.5 bg-white/5 rounded-lg border border-white/5 text-[9px] font-mono uppercase text-brand-cyan">
            {currentQuestion.type} Challenge
          </span>
          {streakPoints > 0 && (
            <span className="text-brand-purple font-semibold font-mono text-[10px] animate-bounce">
              🔥 {streakPoints} Match Win Streak!
            </span>
          )}
        </div>

        {/* Case Study text if present */}
        {currentQuestion.type === "CASE_STUDY" && currentQuestion.caseText && (
          <div className="p-4 bg-slate-950 border border-white/10 rounded-2xl text-xs text-slate-300 leading-relaxed max-h-40 overflow-y-auto italic">
            <strong>Case Background:</strong> {currentQuestion.caseText}
          </div>
        )}

        {/* Diagram SVG if present */}
        {currentQuestion.type === "DIAGRAM" && currentQuestion.diagramSvg && (
          <div className="my-4">
            {currentQuestion.diagramSvg}
          </div>
        )}

        <h4 className="text-sm font-semibold text-white leading-relaxed font-display">
          {currentQuestion.question}
        </h4>

        {/* Interactive Answer Input Fields based on Type */}

        {/* 1. Multiple Choice / Diagram Based Questions */}
        {(currentQuestion.type === "MCQ" || currentQuestion.type === "DIAGRAM" || currentQuestion.type === "CASE_STUDY" || currentQuestion.type === "HOTS") && currentQuestion.options && (
          <div className="grid grid-cols-1 gap-2.5">
            {currentQuestion.options.map((option, idx) => (
              <button
                key={idx}
                disabled={hasSubmitted}
                onClick={() => handleOptionClick(idx)}
                className={`w-full p-4 text-left text-xs rounded-xl border transition-all flex items-center justify-between cursor-pointer ${
                  hasSubmitted && idx === currentQuestion.correctAnswer
                    ? "bg-green-500/10 border-green-500 text-green-300 shadow-md shadow-green-500/10"
                    : hasSubmitted && idx === userSelectedOption
                    ? "bg-red-500/10 border-red-500 text-red-300"
                    : userSelectedOption === idx
                    ? "bg-brand-purple/20 border-brand-purple text-white shadow-md shadow-brand-purple/10"
                    : "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10"
                }`}
              >
                <span>{option}</span>
                {hasSubmitted && idx === currentQuestion.correctAnswer && <Check className="w-4 h-4 text-green-400 shrink-0" />}
                {hasSubmitted && idx === userSelectedOption && idx !== currentQuestion.correctAnswer && <X className="w-4 h-4 text-red-400 shrink-0" />}
              </button>
            ))}
          </div>
        )}

        {/* 2. True / False */}
        {currentQuestion.type === "TF" && (
          <div className="grid grid-cols-2 gap-3">
            <button
              disabled={hasSubmitted}
              onClick={() => handleTfClick(true)}
              className={`p-4 rounded-xl border font-bold text-xs cursor-pointer transition-all ${
                hasSubmitted && currentQuestion.correctAnswer === true
                  ? "bg-green-500/10 border-green-500 text-green-300"
                  : hasSubmitted && userTfSelection === true && currentQuestion.correctAnswer !== true
                  ? "bg-red-500/10 border-red-500 text-red-300"
                  : userTfSelection === true
                  ? "bg-brand-purple/20 border-brand-purple text-white"
                  : "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10"
              }`}
            >
              TRUE
            </button>
            <button
              disabled={hasSubmitted}
              onClick={() => handleTfClick(false)}
              className={`p-4 rounded-xl border font-bold text-xs cursor-pointer transition-all ${
                hasSubmitted && currentQuestion.correctAnswer === false
                  ? "bg-green-500/10 border-green-500 text-green-300"
                  : hasSubmitted && userTfSelection === false && currentQuestion.correctAnswer !== false
                  ? "bg-red-500/10 border-red-500 text-red-300"
                  : userTfSelection === false
                  ? "bg-brand-purple/20 border-brand-purple text-white"
                  : "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10"
              }`}
            >
              FALSE
            </button>
          </div>
        )}

        {/* 3. Fill in the Blanks */}
        {currentQuestion.type === "FILL_BLANK" && (
          <div className="space-y-2">
            <input 
              type="text"
              disabled={hasSubmitted}
              value={userFillInput}
              onChange={(e) => setUserFillInput(e.target.value)}
              className="w-full bg-[#0a081c] border border-white/10 focus:border-brand-purple rounded-xl px-4 py-3 text-xs text-white focus:outline-none"
              placeholder="Type your one-word answer here..."
            />
          </div>
        )}

        {/* 4. Match the Following */}
        {currentQuestion.type === "MATCH" && currentQuestion.matchPairs && (
          <div className="space-y-4">
            <div className="p-3.5 bg-brand-purple/5 border border-brand-purple/20 rounded-xl text-[10px] text-slate-400">
              Select one item from the left and match it to an option on the right.
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <span className="block text-[8px] font-mono text-slate-400 uppercase tracking-widest">Left column</span>
                {currentQuestion.matchPairs.left.map((item) => (
                  <div key={item} className="p-2.5 bg-white/5 border border-white/10 rounded-lg text-xs font-semibold text-white">
                    {item}
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <span className="block text-[8px] font-mono text-slate-400 uppercase tracking-widest">Assign Stabilizer</span>
                {currentQuestion.matchPairs.left.map((item) => (
                  <select
                    key={item}
                    disabled={hasSubmitted}
                    value={userMatchAnswers[item] || ""}
                    onChange={(e) => handleMatchSelect(item, e.target.value)}
                    className="w-full bg-[#0a081c] border border-white/10 rounded-lg px-2 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-brand-purple cursor-pointer"
                  >
                    <option value="">-- Match stabilizer --</option>
                    {currentQuestion.matchPairs!.right.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Actions and Feedback Panel */}
      <div className="pt-2 space-y-4">
        {feedback && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-4 rounded-xl border text-xs leading-relaxed flex items-start gap-3 ${
              feedback.isCorrect 
                ? "bg-green-500/10 border-green-500/20 text-green-300" 
                : "bg-red-500/10 border-red-500/20 text-red-300"
            }`}
          >
            <div className="shrink-0 mt-0.5">
              {feedback.isCorrect ? <TrendingUp className="w-4 h-4 text-green-400" /> : <TrendingDown className="w-4 h-4 text-red-400" />}
            </div>
            <div>
              <p className="font-bold mb-1">{feedback.isCorrect ? "✓ Adaptive Calibration Succeeded!" : "✗ Concept Misalignment Flagged"}</p>
              <p>{feedback.text}</p>
            </div>
          </motion.div>
        )}

        <div className="flex items-center justify-between">
          <div>
            {!hasSubmitted && (
              <button 
                onClick={() => setShowHint(!showHint)}
                className="px-3.5 py-2 bg-brand-cyan/10 hover:bg-brand-cyan/20 border border-brand-cyan/20 rounded-xl text-xs font-bold text-brand-cyan flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <Lightbulb className="w-3.5 h-3.5" />
                <span>{showHint ? "Conceal Hint" : "Analyze Hint"}</span>
              </button>
            )}
          </div>

          <div className="flex gap-2">
            {!hasSubmitted ? (
              <button 
                onClick={handleSubmit}
                className="px-5 py-2.5 bg-gradient-to-r from-brand-purple to-brand-cyan hover:shadow-lg rounded-xl text-xs font-bold text-black flex items-center gap-1.5 cursor-pointer"
              >
                <span>Commit Answer</span>
              </button>
            ) : (
              <button 
                onClick={handleNext}
                className="px-5 py-2.5 bg-brand-purple hover:bg-brand-purple/90 rounded-xl text-xs font-bold text-white flex items-center gap-1.5 cursor-pointer"
              >
                <span>{totalAnswered >= 4 ? "Complete Evaluation" : "Next Challenge"}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {showHint && !hasSubmitted && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-3 bg-brand-cyan/5 border border-brand-cyan/20 rounded-xl text-xs text-brand-cyan/95 flex items-start gap-2"
          >
            <Info className="w-4 h-4 shrink-0 mt-0.5" />
            <span><strong>Tutor Hint:</strong> {currentQuestion.hint}</span>
          </motion.div>
        )}
      </div>

    </div>
  );
};
