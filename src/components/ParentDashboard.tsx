import React from "react";
import { 
  Heart, 
  Clock, 
  Flame, 
  TrendingUp, 
  AlertTriangle, 
  Smile, 
  ShieldCheck, 
  Calendar,
  Compass,
  CheckCircle,
  HelpCircle,
  BookOpen
} from "lucide-react";
import { motion } from "motion/react";

interface ParentProps {
  studentName: string;
  grade: string;
  board: string;
  streak: number;
  todayStudiedMin: number;
  dailyGoalMin: number;
}

export const ParentDashboard: React.FC<ParentProps> = ({ 
  studentName, 
  grade, 
  board, 
  streak, 
  todayStudiedMin, 
  dailyGoalMin 
}) => {
  
  // Custom curated parent-specific suggestions based on mock status
  const parentSuggestions = [
    {
      id: "s1",
      priority: "high",
      text: `Review Hawking Radiation concepts: ${studentName} struggled with the final quantum match challenges today. Try asking them how black holes evaporate!`,
      icon: <AlertTriangle className="w-4 h-4 text-amber-400" />
    },
    {
      id: "s2",
      priority: "medium",
      text: `Excellent effort in Science: ${studentName} accomplished the Chloroplast photosynthesis reactor lab with a perfect 100% glucose yield calculation!`,
      icon: <CheckCircle className="w-4 h-4 text-green-400" />
    },
    {
      id: "s3",
      priority: "low",
      text: "Maintain study streak: Your child is on a 7-day streak. Encourage them to complete tomorrow's 15-minute scheduled solar system review to lock the streak badge.",
      icon: <Flame className="w-4 h-4 text-orange-400" />
    }
  ];

  return (
    <div className="p-6 bg-[#0c0822] border border-brand-purple/20 rounded-3xl space-y-6 text-white relative">
      <div className="absolute top-0 right-0 w-32 h-32 bg-brand-purple/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header Guard Notice */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/5 relative">
        <div className="flex items-center gap-2">
          <div className="p-2.5 bg-brand-purple/10 border border-brand-purple/20 rounded-xl text-brand-purple">
            <Heart className="w-5 h-5 animate-pulse text-brand-purple" />
          </div>
          <div>
            <span className="text-[10px] font-mono text-brand-cyan uppercase tracking-widest flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              Observer Console • Locked Mode
            </span>
            <h2 className="text-lg font-bold font-display text-white mt-1">Parental Insights Portal</h2>
            <p className="text-xs text-slate-400">Monitoring real-time academic progression logs for {studentName}.</p>
          </div>
        </div>

        <span className="px-3 py-1.5 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 font-mono text-[9px] uppercase tracking-wider">
          🔒 Guarded Read-Only View
        </span>
      </div>

      {/* Grid KPI Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
        <div className="p-4 bg-white/5 border border-white/5 rounded-2xl">
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest">Study Time Today</span>
            <Clock className="w-4 h-4 text-brand-cyan" />
          </div>
          <h3 className="text-xl font-bold font-mono mt-1 text-white">{todayStudiedMin} mins</h3>
          <p className="text-[10px] text-slate-400 mt-1">Target Goal: {dailyGoalMin} mins</p>
        </div>

        <div className="p-4 bg-white/5 border border-white/5 rounded-2xl">
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest">Syllabus Complete</span>
            <BookOpen className="w-4 h-4 text-brand-purple" />
          </div>
          <h3 className="text-xl font-bold font-mono mt-1 text-white">82%</h3>
          <p className="text-[10px] text-slate-400 mt-1">Syllabus Term 1 Scope</p>
        </div>

        <div className="p-4 bg-white/5 border border-white/5 rounded-2xl">
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest">Quiz Accuracy</span>
            <TrendingUp className="w-4 h-4 text-green-400" />
          </div>
          <h3 className="text-xl font-bold font-mono mt-1 text-green-400">91.4%</h3>
          <p className="text-[10px] text-slate-400 mt-1">Average over 12 trials</p>
        </div>

        <div className="p-4 bg-white/5 border border-white/5 rounded-2xl">
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest">Learning Streak</span>
            <Flame className="w-4 h-4 text-orange-400" />
          </div>
          <h3 className="text-xl font-bold font-mono mt-1 text-orange-400">{streak} Days</h3>
          <p className="text-[10px] text-slate-400 mt-1">Top School Tier Rank</p>
        </div>
      </div>

      {/* Strong vs Weak concept models */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 bg-green-950/20 border border-green-500/20 rounded-2xl space-y-3">
          <h4 className="text-xs font-bold text-green-400 uppercase tracking-widest font-display flex items-center gap-1.5">
            <CheckCircle className="w-4 h-4" />
            Confirmed Strong Concepts
          </h4>
          <div className="space-y-2">
            <div>
              <div className="flex justify-between text-[11px] mb-1">
                <span className="text-slate-300">Stellar Lifecycle (Astronomy)</span>
                <span className="text-green-400 font-mono font-bold">100% Mastery</span>
              </div>
              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-green-500 rounded-full" style={{ width: "100%" }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[11px] mb-1">
                <span className="text-slate-300">Fraction Division (Mathematics)</span>
                <span className="text-green-400 font-mono font-bold">94% Mastery</span>
              </div>
              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-green-500 rounded-full" style={{ width: "94%" }} />
              </div>
            </div>
          </div>
        </div>

        <div className="p-5 bg-red-950/10 border border-red-500/20 rounded-2xl space-y-3">
          <h4 className="text-xs font-bold text-red-400 uppercase tracking-widest font-display flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4" />
            Alert: Flagged Revision Concepts
          </h4>
          <div className="space-y-2">
            <div>
              <div className="flex justify-between text-[11px] mb-1">
                <span className="text-slate-300">Quantum Entanglement Limits</span>
                <span className="text-red-400 font-mono font-bold">58% Mastery</span>
              </div>
              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-red-500 rounded-full" style={{ width: "58%" }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[11px] mb-1">
                <span className="text-slate-300">Light Reflection Equations</span>
                <span className="text-red-400 font-mono font-bold">62% Mastery</span>
              </div>
              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-red-500 rounded-full" style={{ width: "62%" }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Parental Actions & Steps Suggestion List */}
      <div className="p-5 bg-brand-purple/5 border border-brand-purple/10 rounded-2xl space-y-4">
        <h4 className="text-xs font-bold text-white uppercase tracking-widest font-display flex items-center gap-1.5">
          <Smile className="w-4 h-4 text-brand-purple animate-pulse" />
          AI Home-Tutor Actionable Tips
        </h4>
        <div className="space-y-3">
          {parentSuggestions.map((s) => (
            <div key={s.id} className="p-3 bg-black/40 border border-white/5 rounded-xl flex items-start gap-3">
              <div className="shrink-0 mt-0.5">{s.icon}</div>
              <p className="text-[11px] text-slate-300 leading-relaxed">{s.text}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
