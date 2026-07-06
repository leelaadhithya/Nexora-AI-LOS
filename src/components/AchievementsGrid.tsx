import React, { useState } from "react";
import { 
  Award, 
  Zap, 
  CheckCircle2, 
  BookOpen, 
  MessageSquare, 
  Target, 
  Sparkles, 
  Lock, 
  Trophy, 
  Compass, 
  Bookmark,
  Flame,
  Star
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { UserProfile } from "../types";

// Dynamic types for badges
export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  colorClass: string; // Tailwind color theme
  glowClass: string; // Tailwind drop shadow glow
  reqLabel: string; // E.g., "Streak >= 7 days"
  getProgress: (profile: UserProfile) => { current: number; target: number; pct: number };
  isUnlocked: (profile: UserProfile) => boolean;
}

// Complete list of defined badges and their criteria
export const BADGES: Badge[] = [
  {
    id: "first_lesson",
    title: "First Steps",
    description: "Marked your first syllabus topic as learned and mastered.",
    icon: BookOpen,
    colorClass: "from-blue-500 to-indigo-600 text-blue-400 border-blue-500/30",
    glowClass: "shadow-blue-500/20",
    reqLabel: "1 topic completed",
    getProgress: (profile) => {
      const current = profile.topicsLearned?.length ?? 0;
      return { current, target: 1, pct: Math.min((current / 1) * 100, 100) };
    },
    isUnlocked: (profile) => (profile.topicsLearned?.length ?? 0) >= 1
  },
  {
    id: "polymath",
    title: "Polymath Explorer",
    description: "Expanded your knowledge base by mastering 5 syllabus topics.",
    icon: Compass,
    colorClass: "from-emerald-400 to-teal-600 text-emerald-400 border-emerald-500/30",
    glowClass: "shadow-emerald-500/20",
    reqLabel: "5 topics completed",
    getProgress: (profile) => {
      const current = profile.topicsLearned?.length ?? 0;
      return { current, target: 5, pct: Math.min((current / 5) * 100, 100) };
    },
    isUnlocked: (profile) => (profile.topicsLearned?.length ?? 0) >= 5
  },
  {
    id: "streak_3",
    title: "Habit Builder",
    description: "Maintained a consistent 3-day learning streak.",
    icon: Flame,
    colorClass: "from-orange-400 to-amber-500 text-orange-400 border-orange-500/30",
    glowClass: "shadow-orange-500/20",
    reqLabel: "3-day streak",
    getProgress: (profile) => {
      const current = profile.streak ?? 0;
      return { current, target: 3, pct: Math.min((current / 3) * 100, 100) };
    },
    isUnlocked: (profile) => (profile.streak ?? 0) >= 3
  },
  {
    id: "streak_7",
    title: "7-Day Streak",
    description: "Forged a permanent study rhythm with a 7-day learning streak.",
    icon: Zap,
    colorClass: "from-yellow-400 to-orange-500 text-yellow-400 border-yellow-500/30",
    glowClass: "shadow-yellow-500/20",
    reqLabel: "7-day streak",
    getProgress: (profile) => {
      const current = profile.streak ?? 0;
      return { current, target: 7, pct: Math.min((current / 7) * 100, 100) };
    },
    isUnlocked: (profile) => (profile.streak ?? 0) >= 7
  },
  {
    id: "perfect_quiz",
    title: "Perfect Evaluation",
    description: "Scored 100% on an adaptive evaluation quiz.",
    icon: Target,
    colorClass: "from-purple-500 to-pink-500 text-purple-400 border-purple-500/30",
    glowClass: "shadow-purple-500/20",
    reqLabel: "100% on any quiz",
    getProgress: (profile) => {
      const perf = profile.quizPerformance || {};
      const hasPerfect = Object.values(perf).some(score => score === 100) || (profile.unlockedBadges?.includes("perfect_quiz") ?? false);
      return { current: hasPerfect ? 1 : 0, target: 1, pct: hasPerfect ? 100 : 0 };
    },
    isUnlocked: (profile) => {
      const perf = profile.quizPerformance || {};
      return Object.values(perf).some(score => score === 100) || (profile.unlockedBadges?.includes("perfect_quiz") ?? false);
    }
  },
  {
    id: "quiz_veteran",
    title: "Quiz Veteran",
    description: "Completed 3 different quiz evaluations to benchmark progress.",
    icon: Trophy,
    colorClass: "from-cyan-400 to-blue-500 text-cyan-400 border-cyan-500/30",
    glowClass: "shadow-cyan-500/20",
    reqLabel: "3 quizzes completed",
    getProgress: (profile) => {
      const current = Object.keys(profile.quizPerformance || {}).length;
      return { current, target: 3, pct: Math.min((current / 3) * 100, 100) };
    },
    isUnlocked: (profile) => Object.keys(profile.quizPerformance || {}).length >= 3
  },
  {
    id: "inquisitive",
    title: "Inquisitive Mind",
    description: "Asked 10 pedagogical questions to clear critical doubts.",
    icon: MessageSquare,
    colorClass: "from-rose-400 to-red-500 text-rose-400 border-rose-500/30",
    glowClass: "shadow-rose-500/20",
    reqLabel: "10 AI questions",
    getProgress: (profile) => {
      const current = profile.questionsAsked?.length ?? 0;
      return { current, target: 10, pct: Math.min((current / 10) * 100, 100) };
    },
    isUnlocked: (profile) => (profile.questionsAsked?.length ?? 0) >= 10
  },
  {
    id: "subject_expert",
    title: "Strong Foundation",
    description: "Identified at least 2 strong academic subjects in profile.",
    icon: Star,
    colorClass: "from-fuchsia-400 to-purple-600 text-fuchsia-400 border-fuchsia-500/30",
    glowClass: "shadow-fuchsia-500/20",
    reqLabel: "2 strong subjects",
    getProgress: (profile) => {
      const current = profile.strongSubjects?.length ?? 0;
      return { current, target: 2, pct: Math.min((current / 2) * 100, 100) };
    },
    isUnlocked: (profile) => (profile.strongSubjects?.length ?? 0) >= 2
  }
];

interface AchievementsGridProps {
  profile: UserProfile;
  onNotify: (message: string, type: "success" | "error" | "info") => void;
}

export const AchievementsGrid: React.FC<AchievementsGridProps> = ({ profile, onNotify }) => {
  const [selectedBadge, setSelectedBadge] = useState<Badge | null>(null);

  // Load and sync seen badges
  const [seenBadges, setSeenBadges] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("nexora_seen_badges") || "[]");
    } catch {
      return [];
    }
  });

  // Calculate unlocked stats
  const unlockedBadgesCount = BADGES.filter(b => b.isUnlocked(profile)).length;
  const totalBadgesCount = BADGES.length;
  const completionPercentage = Math.round((unlockedBadgesCount / totalBadgesCount) * 100);

  // Check for newly unlocked badges to auto-show celebration
  React.useEffect(() => {
    const unlockedList = BADGES.filter(b => b.isUnlocked(profile));
    const unseen = unlockedList.find(b => !seenBadges.includes(b.id));
    
    if (unseen) {
      // Auto celebrate!
      setSelectedBadge(unseen);
      
      // Save as seen
      const newSeen = [...seenBadges, unseen.id];
      setSeenBadges(newSeen);
      localStorage.setItem("nexora_seen_badges", JSON.stringify(newSeen));
    }
  }, [profile, seenBadges]);

  const handleBadgeClick = (badge: Badge) => {
    const unlocked = badge.isUnlocked(profile);
    if (unlocked) {
      setSelectedBadge(badge);
      onNotify(`🏆 Celebrating: "${badge.title}" - ${badge.description}`, "success");
    } else {
      const progress = badge.getProgress(profile);
      onNotify(`🔒 Locked: "${badge.title}". Progress: ${progress.current}/${progress.target} (${badge.reqLabel})`, "info");
    }
  };

  return (
    <div className="space-y-6" id="achievement-system-panel">
      {/* Overview Stat Panel */}
      <div className="bg-gradient-to-r from-brand-purple/10 to-brand-cyan/10 border border-white/10 rounded-3xl p-6 relative overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-cyan/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-brand-purple/10 rounded-full blur-2xl pointer-events-none" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
          <div className="space-y-2 text-center md:text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-purple/20 border border-brand-purple/30 rounded-full text-[10px] font-mono text-brand-purple font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" /> Milestones & Badges
            </span>
            <h3 className="text-xl font-bold text-white font-display">Academic Achievements</h3>
            <p className="text-xs text-slate-400 max-w-md leading-relaxed">
              Unlock prestigious badges as you study lessons, complete adaptive quizzes, and ask questions to master core concepts.
            </p>
          </div>

          <div className="flex items-center gap-6 bg-black/30 border border-white/5 rounded-2xl p-4 shrink-0">
            <div className="text-center">
              <span className="block text-[10px] font-mono text-slate-500 uppercase">Unlocked</span>
              <span className="text-2xl font-bold text-white font-display">{unlockedBadgesCount} / {totalBadgesCount}</span>
            </div>
            <div className="w-px h-10 bg-white/10" />
            <div className="text-center">
              <span className="block text-[10px] font-mono text-slate-500 uppercase">Completion</span>
              <span className="text-2xl font-bold text-brand-cyan font-display">{completionPercentage}%</span>
            </div>
          </div>
        </div>

        {/* Global Progress Bar */}
        <div className="mt-6 space-y-1.5">
          <div className="flex justify-between text-[10px] font-mono text-slate-400">
            <span>UNLOCKED BADGES PROGRESS</span>
            <span>{completionPercentage}%</span>
          </div>
          <div className="w-full h-2 bg-white/5 border border-white/5 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-gradient-to-r from-brand-purple to-brand-cyan"
              initial={{ width: 0 }}
              animate={{ width: `${completionPercentage}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
          </div>
        </div>
      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {BADGES.map((badge, idx) => {
          const unlocked = badge.isUnlocked(profile);
          const progress = badge.getProgress(profile);
          const IconComponent = badge.icon;

          return (
            <motion.div
              key={badge.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              whileHover={unlocked ? { scale: 1.02, translateY: -4 } : {}}
              onClick={() => handleBadgeClick(badge)}
              className={`p-5 rounded-2xl border text-left relative overflow-hidden transition-all duration-300 group cursor-pointer ${
                unlocked 
                  ? `bg-black/40 border-white/10 hover:border-brand-cyan/20 shadow-md ${badge.glowClass}` 
                  : "bg-white/[0.01] border-white/5 hover:border-white/10 opacity-70"
              }`}
            >
              {/* Soft underlying color circle if unlocked */}
              {unlocked && (
                <div className={`absolute -right-6 -bottom-6 w-20 h-20 bg-gradient-to-br ${badge.colorClass} opacity-10 rounded-full blur-xl pointer-events-none group-hover:scale-125 transition-transform duration-500`} />
              )}

              {/* Pulsing Glowing Border Effect for Unlocked Badges */}
              {unlocked && (
                <motion.div
                  className="absolute inset-0 rounded-2xl border border-brand-cyan/40 pointer-events-none"
                  initial={{ opacity: 0.2 }}
                  animate={{ 
                    opacity: [0.2, 0.6, 0.2],
                    boxShadow: [
                      "inset 0 0 0px rgba(0, 242, 254, 0)",
                      "inset 0 0 10px rgba(0, 242, 254, 0.15)",
                      "inset 0 0 0px rgba(0, 242, 254, 0)"
                    ]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              )}

              <div className="flex items-start justify-between mb-3 relative z-10">
                {/* Icon Container */}
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center border transition-transform group-hover:scale-110 duration-300 ${
                  unlocked 
                    ? `bg-gradient-to-br ${badge.colorClass} border-white/10` 
                    : "bg-white/5 border-white/5 text-slate-500"
                }`}>
                  <IconComponent className="w-5.5 h-5.5" />
                </div>

                {/* Status indicator */}
                <div>
                  {unlocked ? (
                    <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-brand-cyan/20 border border-brand-cyan/30 text-brand-cyan">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </span>
                  ) : (
                    <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-white/5 border border-white/5 text-slate-500">
                      <Lock className="w-3 h-3" />
                    </span>
                  )}
                </div>
              </div>

              {/* Text */}
              <div className="space-y-1 mb-4 relative z-10">
                <h4 className={`text-xs font-bold font-display tracking-tight transition-colors ${unlocked ? "text-white group-hover:text-brand-cyan" : "text-slate-400"}`}>
                  {badge.title}
                </h4>
                <p className="text-[10px] text-slate-400 leading-relaxed min-h-[32px]">
                  {badge.description}
                </p>
              </div>

              {/* Progress Tracker inside card */}
              <div className="space-y-1 relative z-10">
                <div className="flex justify-between text-[8px] font-mono text-slate-500">
                  <span className="uppercase">{badge.reqLabel}</span>
                  <span>{progress.current} / {progress.target}</span>
                </div>
                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-500 ${
                      unlocked ? "bg-brand-cyan" : "bg-slate-700"
                    }`}
                    style={{ width: `${progress.pct}%` }}
                  />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Badge Celebration modal */}
      <AnimatePresence>
        {selectedBadge && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-[999] flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 30 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="bg-[#0c0822] border border-brand-cyan/30 rounded-3xl p-8 max-w-md w-full text-center relative overflow-hidden shadow-2xl shadow-brand-cyan/10"
            >
              {/* Confetti Particle Effects Simulation */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {Array.from({ length: 18 }).map((_, i) => {
                  const angle = (i * 360) / 18 + Math.random() * 10;
                  const distance = 90 + Math.random() * 90;
                  const x = Math.cos((angle * Math.PI) / 180) * distance;
                  const y = Math.sin((angle * Math.PI) / 180) * distance;
                  const colors = ["#00f2fe", "#4facfe", "#ec4899", "#a855f7", "#eab308", "#10b981"];
                  const randomColor = colors[i % colors.length];

                  return (
                    <motion.div
                      key={i}
                      className="absolute w-2 h-2 rounded-full"
                      style={{ 
                        backgroundColor: randomColor, 
                        left: "50%", 
                        top: "35%",
                        boxShadow: `0 0 10px ${randomColor}`
                      }}
                      initial={{ scale: 0, x: 0, y: 0, opacity: 1 }}
                      animate={{ 
                        scale: [0, 1.4, 0], 
                        x: x, 
                        y: y,
                        rotate: [0, 360 + Math.random() * 180],
                        opacity: [1, 1, 0] 
                      }}
                      transition={{ 
                        duration: 1.8, 
                        delay: 0.05,
                        ease: "easeOut",
                        repeat: Infinity,
                        repeatDelay: 1.2
                      }}
                    />
                  );
                })}
              </div>

              {/* Glowing Background Radial Effects */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-72 h-72 bg-brand-purple/20 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -inset-px bg-gradient-to-b from-brand-cyan/20 via-transparent to-transparent pointer-events-none" />

              <div className="flex flex-col items-center space-y-5 relative z-10">
                {/* Large animated icon wrapper with elegant pop & float */}
                <motion.div 
                  initial={{ rotate: -15, scale: 0.7 }}
                  animate={{ 
                    rotate: [0, -3, 3, 0], 
                    scale: [1, 1.05, 0.95, 1],
                    y: [0, -4, 0]
                  }}
                  transition={{ 
                    rotate: { duration: 0.5, ease: "easeOut" },
                    scale: { duration: 0.6, ease: "easeOut" },
                    y: { duration: 2.2, repeat: Infinity, ease: "easeInOut", delay: 0.6 }
                  }}
                  className={`w-24 h-24 rounded-3xl bg-gradient-to-br ${selectedBadge.colorClass} border border-white/20 flex items-center justify-center text-white shadow-2xl ${selectedBadge.glowClass}`}
                >
                  {React.createElement(selectedBadge.icon, { className: "w-12 h-12" })}
                </motion.div>

                <div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono text-brand-cyan uppercase tracking-widest font-bold bg-brand-cyan/10 px-2.5 py-0.5 rounded-full border border-brand-cyan/20">
                    <Sparkles className="w-3 h-3" /> Unlocked Achievement
                  </span>
                  <h3 className="text-2xl font-bold text-white font-display mt-2">{selectedBadge.title}</h3>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                    "{selectedBadge.description}"
                  </p>
                </div>

                <div className="w-full bg-black/40 border border-white/5 rounded-2xl p-4 space-y-2 text-left">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-400">Academic Status:</span>
                    <span className="text-brand-cyan font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> MASTERED
                    </span>
                  </div>
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-400">Requirement Met:</span>
                    <span className="text-white font-semibold">{selectedBadge.reqLabel}</span>
                  </div>
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-400">Bonus Gained:</span>
                    <span className="text-brand-purple font-bold">+100 CONCEPT XP</span>
                  </div>
                </div>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedBadge(null)}
                  className="w-full py-3 bg-brand-cyan hover:bg-brand-cyan/90 text-black font-semibold text-xs rounded-xl transition-all shadow-lg shadow-brand-cyan/15 cursor-pointer font-mono tracking-wider uppercase"
                >
                  Fascinating, Thank you!
                </motion.button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
