import React, { useState } from "react";
import { 
  BarChart2, 
  TrendingUp, 
  Award, 
  Clock, 
  Calendar, 
  Flame, 
  Percent, 
  HelpCircle,
  Sparkles,
  RefreshCw,
  Zap,
  Target
} from "lucide-react";
import { motion } from "motion/react";

interface AnalyticsProps {
  streak: number;
  todayStudiedMin: number;
  dailyGoalMin: number;
}

export const ProgressAnalytics: React.FC<AnalyticsProps> = ({ streak, todayStudiedMin, dailyGoalMin }) => {
  const [activeRange, setActiveRange] = useState<"weekly" | "monthly">("weekly");
  const [hoveredData, setHoveredData] = useState<string | null>(null);

  // Core metrics
  const totalHours = 18.5;
  const topicsCompleted = 14;
  const averageAccuracy = 88.5;
  const averageTimePerQuestion = "32 seconds";
  const improvementPercentage = 18.2;

  // Custom SVG Chart Data
  const weeklyHours = [
    { day: "Mon", hours: 1.5, index: 0 },
    { day: "Tue", hours: 2.2, index: 1 },
    { day: "Wed", hours: 1.8, index: 2 },
    { day: "Thu", hours: 3.0, index: 3 },
    { day: "Fri", hours: 2.5, index: 4 },
    { day: "Sat", hours: 4.2, index: 5 },
    { day: "Sun", hours: 3.3, index: 6 }
  ];

  const monthlyHours = [
    { month: "Jan", hours: 10, index: 0 },
    { month: "Feb", hours: 14, index: 1 },
    { month: "Mar", hours: 18, index: 2 },
    { month: "Apr", hours: 22, index: 3 },
    { month: "May", hours: 28, index: 4 },
    { month: "Jun", hours: 35, index: 5 }
  ];

  return (
    <div className="p-6 bg-[#0c0822] border border-brand-purple/20 rounded-3xl space-y-6 text-white relative">
      <div className="absolute top-0 right-0 w-32 h-32 bg-brand-purple/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/5">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-brand-cyan flex items-center gap-1">
            <TrendingUp className="w-4 h-4 text-brand-cyan animate-pulse" />
            Performance & Mastery Telemetry
          </span>
          <h2 className="text-lg font-bold font-display text-white mt-1">Real-time Progress Analytics</h2>
          <p className="text-xs text-slate-400">Continuous telemetry tracking concept assimilation and cognitive retention indices.</p>
        </div>

        {/* Tab Selection */}
        <div className="flex gap-1 bg-black/40 border border-white/10 p-1 rounded-xl">
          <button 
            onClick={() => setActiveRange("weekly")}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-mono uppercase tracking-wider font-semibold transition-all cursor-pointer ${
              activeRange === "weekly" ? "bg-brand-purple text-white" : "text-slate-400 hover:text-white"
            }`}
          >
            Weekly Metrics
          </button>
          <button 
            onClick={() => setActiveRange("monthly")}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-mono uppercase tracking-wider font-semibold transition-all cursor-pointer ${
              activeRange === "monthly" ? "bg-brand-purple text-white" : "text-slate-400 hover:text-white"
            }`}
          >
            Monthly Trends
          </button>
        </div>
      </div>

      {/* Analytics KPI Bento Grid */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <div className="p-4 bg-white/5 border border-white/5 rounded-2xl">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[9px] font-mono uppercase">Streak</span>
            <Flame className="w-3.5 h-3.5 text-orange-400" />
          </div>
          <h4 className="text-lg font-bold font-mono mt-1 text-orange-400">{streak} Days</h4>
          <span className="text-[8px] text-slate-500 block mt-0.5">Continuous learning</span>
        </div>

        <div className="p-4 bg-white/5 border border-white/5 rounded-2xl">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[9px] font-mono uppercase">Study Time</span>
            <Clock className="w-3.5 h-3.5 text-brand-cyan" />
          </div>
          <h4 className="text-lg font-bold font-mono mt-1 text-white">{totalHours} Hours</h4>
          <span className="text-[8px] text-slate-500 block mt-0.5">Sum total logged</span>
        </div>

        <div className="p-4 bg-white/5 border border-white/5 rounded-2xl">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[9px] font-mono uppercase">Completed</span>
            <Zap className="w-3.5 h-3.5 text-brand-purple" />
          </div>
          <h4 className="text-lg font-bold font-mono mt-1 text-white">{topicsCompleted} Units</h4>
          <span className="text-[8px] text-slate-500 block mt-0.5">Topics mastered</span>
        </div>

        <div className="p-4 bg-white/5 border border-white/5 rounded-2xl">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[9px] font-mono uppercase">Accuracy</span>
            <Target className="w-3.5 h-3.5 text-green-400" />
          </div>
          <h4 className="text-lg font-bold font-mono mt-1 text-green-400">{averageAccuracy}%</h4>
          <span className="text-[8px] text-slate-500 block mt-0.5">Quiz average accuracy</span>
        </div>

        <div className="p-4 bg-white/5 border border-white/5 rounded-2xl col-span-2 md:col-span-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[9px] font-mono uppercase">Improvement</span>
            <TrendingUp className="w-3.5 h-3.5 text-brand-purple" />
          </div>
          <h4 className="text-lg font-bold font-mono mt-1 text-brand-cyan">+{improvementPercentage}%</h4>
          <span className="text-[8px] text-slate-500 block mt-0.5">Syllabus progression velocity</span>
        </div>
      </div>

      {/* Interactive Custom SVG Chart */}
      <div className="p-5 bg-slate-950 border border-white/10 rounded-2xl">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 font-display">
            {activeRange === "weekly" ? "Daily Study Hours Allocation" : "Syllabus Hour Consolidation"}
          </h3>
          <span className="text-[9px] font-mono text-slate-500">Hover nodes to analyze details</span>
        </div>

        <div className="h-56 w-full relative flex items-end justify-between px-6 pt-6 pb-2">
          {activeRange === "weekly" ? (
            /* WEEKLY LINE/AREA CHART */
            <svg className="w-full h-full" viewBox="0 0 500 150">
              {/* Background horizontal lines */}
              <line x1="0" y1="30" x2="500" y2="30" stroke="rgba(255,255,255,0.05)" strokeDasharray="2 2" />
              <line x1="0" y1="75" x2="500" y2="75" stroke="rgba(255,255,255,0.05)" strokeDasharray="2 2" />
              <line x1="0" y1="120" x2="500" y2="120" stroke="rgba(255,255,255,0.05)" strokeDasharray="2 2" />

              {/* Area path gradient */}
              <path 
                d="M 10 150 L 10 110 L 80 90 L 150 100 L 220 60 L 290 80 L 360 20 L 430 50 L 500 150 Z" 
                fill="url(#weeklyGlow)" 
                opacity="0.15" 
              />
              <path 
                d="M 10 110 L 80 90 L 150 100 L 220 60 L 290 80 L 360 20 L 430 50" 
                fill="none" 
                stroke="#8b5cf6" 
                strokeWidth="2.5" 
              />

              {/* Gradients */}
              <defs>
                <linearGradient id="weeklyGlow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8b5cf6" />
                  <stop offset="100%" stopColor="transparent" />
                </linearGradient>
              </defs>

              {/* Data points */}
              {weeklyHours.map((pt, i) => {
                const xCoords = [10, 80, 150, 220, 290, 360, 430];
                const yCoords = [110, 90, 100, 60, 80, 20, 50];
                return (
                  <g key={i}>
                    <circle 
                      cx={xCoords[i]} 
                      cy={yCoords[i]} 
                      r={hoveredData === pt.day ? "6" : "4"} 
                      fill={hoveredData === pt.day ? "#06b6d4" : "#8b5cf6"} 
                      className="cursor-pointer transition-all duration-150 stroke-black stroke-2"
                      onMouseEnter={() => setHoveredData(pt.day)}
                      onMouseLeave={() => setHoveredData(null)}
                    />
                    <text 
                      x={xCoords[i]} 
                      y="145" 
                      textAnchor="middle" 
                      fill="#64748b" 
                      fontSize="8" 
                      fontFamily="monospace"
                    >
                      {pt.day}
                    </text>
                  </g>
                );
              })}
            </svg>
          ) : (
            /* MONTHLY BAR CHART */
            <svg className="w-full h-full" viewBox="0 0 500 150">
              <line x1="0" y1="30" x2="500" y2="30" stroke="rgba(255,255,255,0.05)" strokeDasharray="2 2" />
              <line x1="0" y1="75" x2="500" y2="75" stroke="rgba(255,255,255,0.05)" strokeDasharray="2 2" />
              <line x1="0" y1="120" x2="500" y2="120" stroke="rgba(255,255,255,0.05)" strokeDasharray="2 2" />

              {monthlyHours.map((pt, i) => {
                const barWidth = 35;
                const spacing = 80;
                const startX = 25 + i * spacing;
                const height = pt.hours * 3;
                const yPos = 120 - height;
                return (
                  <g key={i}>
                    <rect 
                      x={startX} 
                      y={yPos} 
                      width={barWidth} 
                      height={height} 
                      rx="4" 
                      fill={hoveredData === pt.month ? "#06b6d4" : "url(#barGrad)"} 
                      className="cursor-pointer transition-all duration-150"
                      onMouseEnter={() => setHoveredData(pt.month)}
                      onMouseLeave={() => setHoveredData(null)}
                    />
                    <text 
                      x={startX + barWidth / 2} 
                      y="145" 
                      textAnchor="middle" 
                      fill="#64748b" 
                      fontSize="8" 
                      fontFamily="monospace"
                    >
                      {pt.month}
                    </text>
                  </g>
                );
              })}

              <defs>
                <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8b5cf6" />
                  <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>
              </defs>
            </svg>
          )}
        </div>

        {/* Hover info tooltip box inside chart */}
        {hoveredData && (
          <div className="mt-2 text-center text-[10px] font-mono text-brand-cyan animate-pulse">
            🔍 Selected Node: <span className="font-bold text-white">{hoveredData}</span> &bull; Yield Hour Metrics: {
              activeRange === "weekly" 
                ? `${weeklyHours.find(h => h.day === hoveredData)?.hours} hours studied`
                : `${monthlyHours.find(h => h.month === hoveredData)?.hours} cumulative hours`
            }
          </div>
        )}
      </div>

      {/* Average time per question & strong vs weak areas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 bg-white/5 border border-white/5 rounded-2xl flex flex-col justify-between">
          <div>
            <span className="block text-[8px] font-mono text-slate-500 uppercase tracking-widest">Question Response Velocity</span>
            <div className="flex items-center gap-3 mt-2">
              <span className="text-xl font-bold font-mono text-white">{averageTimePerQuestion}</span>
              <span className="px-2 py-0.5 rounded bg-green-500/10 text-green-400 text-[9px] font-mono uppercase">Fast Pace</span>
            </div>
            <p className="text-[10px] text-slate-400 mt-2">
              Our AI registers that your reading speed is <strong className="text-brand-cyan">Highly Efficient</strong> on MCQ and True/False parameters, while taking healthy analytical pauses on Diagram and HOTS questions.
            </p>
          </div>
        </div>

        <div className="p-4 bg-white/5 border border-white/5 rounded-2xl flex flex-col justify-between">
          <div>
            <span className="block text-[8px] font-mono text-slate-500 uppercase tracking-widest">Academic Target Advice</span>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-xs font-bold text-white uppercase tracking-wider font-display">Improvement Vector</span>
            </div>
            <p className="text-[10px] text-slate-400 mt-2">
              Your overall concept mastery is climbing at <strong className="text-brand-purple">+18% per month</strong>. Focus upcoming practice sessions on <span className="text-red-400 font-mono">Schwarzschild math equations</span> to stabilize your diagnostic accuracy to the Class average.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};
