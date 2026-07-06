import React, { useState, useEffect } from "react";
import { 
  Sparkles, 
  Flame, 
  Calendar, 
  Coffee, 
  Brain, 
  Heart, 
  PartyPopper, 
  ArrowRight, 
  Smile, 
  ShieldAlert, 
  Compass, 
  CheckCircle,
  HelpCircle,
  Send,
  BellRing
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface AIStudyCoachBuddyProps {
  studentName: string;
  grade: string;
  board: string;
  streak: number;
  todayStudiedMin: number;
  dailyGoalMin: number;
  onSelectTopic: (topic: string, subject: string) => void;
  onNotify: (message: string, type: "success" | "error" | "info") => void;
}

export const AIStudyCoachBuddy: React.FC<AIStudyCoachBuddyProps> = ({
  studentName,
  grade,
  board,
  streak,
  todayStudiedMin,
  dailyGoalMin,
  onSelectTopic,
  onNotify
}) => {
  const [activeMode, setActiveMode] = useState<"coach" | "buddy">("coach");
  const [buddyMood, setBuddyMood] = useState<"happy" | "energetic" | "focused" | "relaxed">("happy");
  const [selectedTask, setSelectedTask] = useState<string | null>(null);
  
  // Custom conversational chat with Nexi
  const [chatInput, setChatInput] = useState("");
  const [chatLog, setChatLog] = useState<Array<{ sender: "nexi" | "user"; text: string }>>([
    { 
      sender: "nexi", 
      text: `Hey ${studentName}! I'm Nexi, your personal Study Buddy. Ready to smash your goals for Grade ${grade} (${board}) today? Ask me for a reminder, a quick motivational boost, or some exam tips!` 
    }
  ]);

  // Daily study goals
  const [dailyPlan, setDailyPlan] = useState([
    { id: "p1", subject: "Science", task: "Review Light Reflection Laws", duration: "15m", completed: false, topic: "Light Reflection" },
    { id: "p2", subject: "Mathematics", task: "Solve 5 Algebraic Fraction equations", duration: "20m", completed: false, topic: "Algebraic Fractions" },
    { id: "p3", subject: "Science", task: "Draw Chloroplast photosynthesis grana", duration: "10m", completed: false, topic: "Photosynthesis" },
  ]);

  // Burnout Tracking State
  const [burnoutScore, setBurnoutScore] = useState(15); // out of 100
  const [isMeasuringBurnout, setIsMeasuringBurnout] = useState(false);
  const [burnoutEvaluation, setBurnoutEvaluation] = useState<string>("Stable & Focused. Ready for deep study!");
  const [lastInteractionTime, setLastInteractionTime] = useState<number>(Date.now());
  const [clickIntervals, setClickIntervals] = useState<number[]>([]);

  // Capture user interactions to detect rapid clicking (burnout sign)
  useEffect(() => {
    const handleUserInteraction = () => {
      const now = Date.now();
      const diff = now - lastInteractionTime;
      setLastInteractionTime(now);

      if (diff > 100 && diff < 3000) {
        setClickIntervals(prev => {
          const updated = [...prev, diff].slice(-8); // keep last 8 clicks
          
          // Calculate average click speed. Under 800ms indicates rapid frantic interaction!
          const avg = updated.reduce((a, b) => a + b, 0) / updated.length;
          if (updated.length >= 5 && avg < 800) {
            setBurnoutScore(prevScore => Math.min(prevScore + 5, 85));
          } else {
            setBurnoutScore(prevScore => Math.max(prevScore - 1, 10));
          }
          return updated;
        });
      }
    };

    window.addEventListener("click", handleUserInteraction);
    return () => window.removeEventListener("click", handleUserInteraction);
  }, [lastInteractionTime]);

  const handleToggleTask = (id: string, taskText: string, topic: string, subject: string) => {
    setDailyPlan(prev => prev.map(t => {
      if (t.id === id) {
        const nextState = !t.completed;
        if (nextState) {
          onNotify(`Awesome job completing: "${taskText}"! Let's celebrate consistency! 🌟`, "success");
          setBuddyMood("energetic");
          triggerConfetti();
        }
        return { ...t, completed: nextState };
      }
      return t;
    }));
  };

  const triggerConfetti = () => {
    // Custom fun visual trigger
    const audio = new Audio(); // silent placeholder or speech trigger
    onNotify("Consistency milestone reached! +15 Focus Points unlocked.", "success");
  };

  const handleEvaluateBurnout = () => {
    setIsMeasuringBurnout(true);
    setTimeout(() => {
      setIsMeasuringBurnout(false);
      if (burnoutScore < 30) {
        setBurnoutEvaluation("Fantastic. Mental clarity is high! Proceed with core math modules.");
        setBuddyMood("focused");
      } else if (burnoutScore >= 30 && burnoutScore < 60) {
        setBurnoutEvaluation("Moderate cognitive stress. We recommend a 5-minute green tea or visual sandbox session.");
        setBuddyMood("relaxed");
        onNotify("💡 Coach Tip: Your interaction speed suggests slight fatigue. Consider a short rest!", "info");
      } else {
        setBurnoutEvaluation("⚠️ High Burnout signs detected! Rapid mouse clicks and long session hours. Take a deep breathing screen-break now.");
        setBuddyMood("relaxed");
        onNotify("🚨 Burnout Alert: Your study coach mandates a 5-minute breathing break right now!", "error");
      }
    }, 1200);
  };

  const handleSendBuddyChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMessage = chatInput.trim();
    setChatLog(prev => [...prev, { sender: "user", text: userMessage }]);
    setChatInput("");

    // Simulate friendly study buddy responding conceptually and supportively
    setTimeout(() => {
      let reply = "";
      const msg = userMessage.toLowerCase();

      if (msg.includes("exam") || msg.includes("test") || msg.includes("prep")) {
        reply = `Exam prep is all about systematic confidence, ${studentName}! Break your syllabus into 3-day sprints. On Day 1: read concepts with my Analogy Mode. Day 2: solve adaptive quizzes. Day 3: write down key formulas from memory. You can do this!`;
        setBuddyMood("focused");
      } else if (msg.includes("motivated") || msg.includes("tired") || msg.includes("hard")) {
        reply = `It's completely okay to feel tired. Learning is a marathon, not a race. Remember, every mistake you made in today's quiz is just a new connection in your brain! Take 10 slow deep breaths, stretch your arms, and let's try one simple visualization.`;
        setBuddyMood("relaxed");
      } else if (msg.includes("hello") || msg.includes("hi")) {
        reply = `Hello, bestie! I am feeling super energized today. Which subject should we conquer together next? I recommend we check out our visual simulation tab!`;
        setBuddyMood("happy");
      } else if (msg.includes("remind") || msg.includes("alert")) {
        reply = `Consider it done! I've set an in-app reminder to review light reflection rules in 2 hours. I will flash a friendly star on your home screen!`;
        setBuddyMood("energetic");
        onNotify("Study reminders successfully queued in your Notification Engine.", "success");
      } else {
        reply = `That is such a cool question! Let's think step by step. When we study, we are exploring how things fit together. Do you want me to suggest a fast 10-minute flashcard quiz on Photosynthesis to warm up?`;
        setBuddyMood("happy");
      }

      setChatLog(prev => [...prev, { sender: "nexi", text: reply }]);
    }, 800);
  };

  return (
    <div className="p-6 bg-[#0c0822] border border-brand-purple/20 rounded-3xl text-white relative overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-0 right-0 w-36 h-36 bg-brand-cyan/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-36 h-36 bg-brand-purple/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header Tabs */}
      <div className="flex items-center justify-between pb-4 border-b border-white/5 mb-5">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-brand-purple/10 border border-brand-purple/20 rounded-xl">
            <Sparkles className="w-5 h-5 text-brand-purple animate-pulse" />
          </div>
          <div>
            <h3 className="text-sm font-bold font-display uppercase tracking-widest text-slate-200">AI Companion Core</h3>
            <p className="text-[10px] text-slate-400">Personalized Support, Burnout Protection & Motivation</p>
          </div>
        </div>

        {/* Toggle between Coach & Buddy */}
        <div className="flex bg-white/5 p-1 rounded-xl border border-white/5">
          <button
            onClick={() => setActiveMode("coach")}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold tracking-wider uppercase transition-all cursor-pointer ${
              activeMode === "coach" 
                ? "bg-brand-purple text-white shadow-md" 
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Study Coach
          </button>
          <button
            onClick={() => setActiveMode("buddy")}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold tracking-wider uppercase transition-all cursor-pointer ${
              activeMode === "buddy" 
                ? "bg-brand-cyan text-black shadow-md" 
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            Study Buddy
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* CHARACTER DISPLAY SECTION (Left column) */}
        <div className="lg:col-span-4 bg-[#0a061a] border border-white/5 p-4 rounded-2xl flex flex-col items-center justify-center text-center relative min-h-[220px]">
          
          {/* Mood Badge */}
          <span className="absolute top-3 left-3 text-[9px] font-mono uppercase bg-brand-purple/10 border border-brand-purple/20 px-2 py-0.5 rounded-full text-brand-purple">
            Nexi Status
          </span>

          <span className="absolute top-3 right-3 text-[9px] font-mono text-slate-400">
            Streak: <span className="text-orange-400 font-bold">{streak} 🔥</span>
          </span>

          {/* Animated Avatar Box */}
          <div className="relative my-4">
            <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-brand-purple/20 via-brand-cyan/20 to-brand-purple/10 flex items-center justify-center border border-white/10 relative">
              
              {/* Outer Pulsing Rings */}
              <div className="absolute inset-0 rounded-full border border-brand-cyan/10 animate-ping opacity-25" />
              
              {/* Animated Face Representation */}
              {buddyMood === "happy" && (
                <div className="text-4xl animate-bounce">😊</div>
              )}
              {buddyMood === "energetic" && (
                <div className="text-4xl animate-bounce">⚡🌟</div>
              )}
              {buddyMood === "focused" && (
                <div className="text-4xl animate-pulse">🎯🦉</div>
              )}
              {buddyMood === "relaxed" && (
                <div className="text-4xl animate-pulse">🧘🍃</div>
              )}
            </div>
            
            {/* Status dot */}
            <div className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-[#0a061a] flex items-center justify-center">
              <span className="w-1.5 h-1.5 bg-white rounded-full animate-ping" />
            </div>
          </div>

          <h4 className="text-sm font-bold text-white mt-1">Nexi • Your Companion</h4>
          <p className="text-[10px] text-slate-400 italic px-2 mt-1">
            {buddyMood === "happy" && '"You are doing beautiful work today! Keep taking small, consistent steps."'}
            {buddyMood === "energetic" && '"AMAZING! Streak is locked and loaded. Let\'s celebrate our victory!"'}
            {buddyMood === "focused" && '"Let\'s zone in on the equations. No distractions, just you and the math."'}
            {buddyMood === "relaxed" && '"Breathe in... Breathe out. Taking a mindful pause increases long-term retention!"'}
          </p>

          <div className="mt-3.5 pt-3 border-t border-white/5 w-full grid grid-cols-2 gap-1 text-center">
            <div className="p-1 bg-white/5 rounded-lg">
              <span className="block text-[8px] uppercase font-mono text-slate-400">Today's Focus</span>
              <span className="text-xs font-mono font-bold text-white">{todayStudiedMin} / {dailyGoalMin}m</span>
            </div>
            <div className="p-1 bg-white/5 rounded-lg">
              <span className="block text-[8px] uppercase font-mono text-slate-400">Cognitive Load</span>
              <span className="text-xs font-mono font-bold text-brand-cyan">{burnoutScore}%</span>
            </div>
          </div>
        </div>

        {/* DETAILS SECTION (Right columns) */}
        <div className="lg:col-span-8 flex flex-col justify-between">
          <AnimatePresence mode="wait">
            
            {/* 1. STUDY COACH MODE */}
            {activeMode === "coach" && (
              <motion.div 
                key="coach"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="space-y-4"
              >
                {/* Burnout Tracker Card */}
                <div className="p-4 bg-white/5 border border-white/5 rounded-2xl">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] uppercase font-mono text-brand-cyan flex items-center gap-1">
                      <Brain className="w-3.5 h-3.5 text-brand-cyan" />
                      Dynamic Cognitive Fatigue Analysis
                    </span>
                    <button 
                      onClick={handleEvaluateBurnout}
                      disabled={isMeasuringBurnout}
                      className="px-2.5 py-1 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-[9px] font-mono text-slate-300 flex items-center gap-1 cursor-pointer"
                    >
                      {isMeasuringBurnout ? "Computing..." : "Run Burnout Diagnostic"}
                    </button>
                  </div>
                  
                  {/* Progress bar of stress */}
                  <div className="relative pt-1">
                    <div className="flex mb-1 items-center justify-between">
                      <div>
                        <span className="text-[9px] font-semibold inline-block py-1 px-2 uppercase rounded-full text-brand-purple bg-brand-purple/10">
                          Interaction stress score
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-semibold inline-block text-slate-300 font-mono">
                          {burnoutScore}%
                        </span>
                      </div>
                    </div>
                    <div className="overflow-hidden h-2 text-xs flex rounded bg-white/5">
                      <div 
                        style={{ width: `${burnoutScore}%` }} 
                        className={`shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center transition-all duration-500 ${
                          burnoutScore < 40 
                            ? "bg-green-500" 
                            : burnoutScore < 70 
                              ? "bg-amber-400" 
                              : "bg-red-500 animate-pulse"
                        }`}
                      />
                    </div>
                  </div>

                  <p className="text-[10px] text-slate-300 italic mt-2 bg-black/40 p-2 rounded-xl border border-white/5 flex items-center gap-1.5">
                    <Smile className="w-3.5 h-3.5 text-brand-cyan shrink-0" />
                    <span><strong>Coach Recommendation:</strong> {burnoutEvaluation}</span>
                  </p>
                </div>

                {/* Daily Study Plan */}
                <div className="space-y-2">
                  <span className="text-[10px] uppercase font-mono text-slate-400 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-brand-purple" />
                    Syllabus-Aligned Daily Study Plan
                  </span>

                  <div className="grid grid-cols-1 gap-2">
                    {dailyPlan.map(t => (
                      <div 
                        key={t.id} 
                        className={`p-3 rounded-xl border flex items-center justify-between transition-all ${
                          t.completed 
                            ? "bg-green-950/10 border-green-500/20 opacity-70" 
                            : "bg-[#0a061a] border-white/5 hover:border-brand-purple/30"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => handleToggleTask(t.id, t.task, t.topic, t.subject)}
                            className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors cursor-pointer ${
                              t.completed 
                                ? "bg-green-500 border-green-500 text-black" 
                                : "border-slate-500 hover:border-brand-purple"
                            }`}
                          >
                            {t.completed && <CheckCircle className="w-3.5 h-3.5 text-[#0a061a]" />}
                          </button>
                          <div>
                            <span className="text-xs text-slate-200 font-semibold">{t.task}</span>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span className="text-[8px] px-1.5 py-0.5 rounded bg-brand-purple/10 text-brand-cyan font-mono">{t.subject}</span>
                              <span className="text-[9px] text-slate-500 font-mono">🕒 {t.duration}</span>
                            </div>
                          </div>
                        </div>

                        <button 
                          onClick={() => onSelectTopic(t.topic, t.subject)}
                          className="px-2.5 py-1 bg-brand-purple/10 hover:bg-brand-purple/30 border border-brand-purple/20 text-brand-cyan hover:text-white font-mono text-[9px] rounded-lg transition-all flex items-center gap-1 cursor-pointer"
                        >
                          <span>Launch</span>
                          <ArrowRight className="w-2.5 h-2.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Micro Break Suggestion */}
                <div className="p-3 bg-amber-500/5 border border-amber-500/10 rounded-xl flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="p-1.5 bg-amber-500/10 rounded-lg text-amber-500">
                      <Coffee className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block text-[10px] text-slate-400 font-semibold">Feeling stiff or stressed?</span>
                      <span className="text-[11px] text-slate-200">Try Nexi's 2-minute deep-breathing visual stabilizer.</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => {
                      onNotify("Calming deep-breathing guide launched. Inhale for 4s, hold for 4s, exhale for 4s. 🧘", "info");
                      setBuddyMood("relaxed");
                    }}
                    className="px-3 py-1 bg-amber-500 hover:bg-amber-600 text-[#0c0822] font-bold rounded-lg text-[10px] cursor-pointer"
                  >
                    Calm Breather
                  </button>
                </div>
              </motion.div>
            )}

            {/* 2. CHAT / BUDDY MODE */}
            {activeMode === "buddy" && (
              <motion.div 
                key="buddy"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="flex flex-col h-full min-h-[300px]"
              >
                {/* Chat Log Display */}
                <div className="grow bg-[#0a061a] border border-white/5 rounded-2xl p-3 h-52 overflow-y-auto space-y-2">
                  {chatLog.map((c, idx) => (
                    <div 
                      key={idx} 
                      className={`flex ${c.sender === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div className={`p-3 rounded-2xl max-w-[85%] text-xs leading-relaxed ${
                        c.sender === "user" 
                          ? "bg-brand-cyan text-[#0c0822] font-semibold rounded-tr-none" 
                          : "bg-white/5 text-slate-200 border border-white/5 rounded-tl-none"
                      }`}>
                        <div className="font-mono text-[8px] text-slate-400 uppercase tracking-widest mb-1">
                          {c.sender === "user" ? "You" : "Nexi Study Buddy"}
                        </div>
                        {c.text}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Quick Prompts */}
                <div className="flex gap-1.5 flex-wrap my-2.5">
                  <button 
                    onClick={() => {
                      setChatInput("Give me some key exam preparation tips!");
                    }}
                    className="px-2.5 py-1 bg-white/5 hover:bg-white/10 border border-white/5 text-[9px] font-semibold text-brand-cyan rounded-lg transition-all cursor-pointer"
                  >
                    📝 Exam Sprint Advice
                  </button>
                  <button 
                    onClick={() => {
                      setChatInput("I am feeling overwhelmed with homework today.");
                    }}
                    className="px-2.5 py-1 bg-white/5 hover:bg-white/10 border border-white/5 text-[9px] font-semibold text-brand-cyan rounded-lg transition-all cursor-pointer"
                  >
                    🧘 Feel Motivated
                  </button>
                  <button 
                    onClick={() => {
                      setChatInput("Set a study review alarm for tomorrow.");
                    }}
                    className="px-2.5 py-1 bg-white/5 hover:bg-white/10 border border-white/5 text-[9px] font-semibold text-brand-cyan rounded-lg transition-all cursor-pointer"
                  >
                    ⏰ Remind Me
                  </button>
                </div>

                {/* Input form */}
                <form onSubmit={handleSendBuddyChat} className="flex gap-1.5">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Type to chat with Nexi..."
                    className="grow bg-[#0a061a] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-cyan focus:ring-1 focus:ring-brand-cyan/20"
                  />
                  <button
                    type="submit"
                    className="p-2.5 bg-brand-cyan hover:bg-brand-cyan/90 text-[#0c0822] rounded-xl flex items-center justify-center cursor-pointer transition-all shrink-0"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>
    </div>
  );
};
