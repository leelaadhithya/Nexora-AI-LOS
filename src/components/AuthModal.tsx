import React, { useState } from "react";
import { 
  Mail, 
  Lock, 
  User, 
  Sparkles, 
  ArrowRight, 
  Info, 
  HelpCircle, 
  BookOpen, 
  Flame, 
  ShieldAlert,
  Loader2
} from "lucide-react";
import { AuthService } from "../services/authService";
import { AppLogo } from "./AppLogo";
import { EducationBoard, GradeLevel, LearningStyle, LearningGoal, UserProfile } from "../types";

interface AuthModalProps {
  onSuccess: (profile: UserProfile & { uid: string }) => void;
  onClose?: () => void;
  initialView?: "login" | "signup";
}

export const AuthModal: React.FC<AuthModalProps> = ({ onSuccess, onClose, initialView = "login" }) => {
  const [view, setView] = useState<"login" | "signup" | "forgot">(initialView);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Authentication Fields
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  // Step 2: Personalized Student Profile Fields (shown after register click or in multi-step form)
  const [step, setStep] = useState(1); // 1 = Credential, 2 = Personalization Questionnaire
  const [board, setBoard] = useState<EducationBoard>(EducationBoard.CBSE);
  const [grade, setGrade] = useState<GradeLevel>(GradeLevel.GRADE_8);
  const [language, setLanguage] = useState("English");
  const [learningStyle, setLearningStyle] = useState<LearningStyle>(LearningStyle.ANALOGY);
  const [learningGoal, setLearningGoal] = useState<LearningGoal>(LearningGoal.DEEP_UNDERSTANDING);
  const [favSubject, setFavSubject] = useState("Science");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const user = await AuthService.loginWithEmail(email, password);
      // Create user profile (this will fetch profile from Firestore in App.tsx or resolve locally)
      onSuccess({
        uid: user.uid,
        name: user.displayName || name || email.split("@")[0],
        email: user.email || email,
        grade,
        board,
        preferredLanguage: language,
        learningStyle,
        favouriteSubject: favSubject,
        learningGoal,
        streak: 1,
        lastStudiedDate: new Date().toLocaleDateString(),
        dailyGoalMin: 20,
        todayStudiedMin: 0,
        weakSubjects: [],
        strongSubjects: [],
        topicsLearned: [],
        weakConcepts: [],
        strongConcepts: [],
        questionsAsked: [],
        mistakesMade: []
      });
    } catch (err: any) {
      setError(err.message || "Failed to log in. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterClick = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || !name) {
      setError("Please fill in email, password, and your name.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }
    setError(null);
    setStep(2); // Advance to Student Questionnaire
  };

  const handleGoogleSignIn = async () => {
    setError(null);
    setLoading(true);
    try {
      const user = await AuthService.signInWithGoogle();
      onSuccess({
        uid: user.uid,
        name: user.displayName || "Explorer Student",
        email: user.email || "",
        grade: GradeLevel.GRADE_8,
        board: EducationBoard.CBSE,
        preferredLanguage: "English",
        learningStyle: LearningStyle.ANALOGY,
        favouriteSubject: "Science",
        learningGoal: LearningGoal.DEEP_UNDERSTANDING,
        streak: 1,
        lastStudiedDate: new Date().toLocaleDateString(),
        dailyGoalMin: 20,
        todayStudiedMin: 0,
        weakSubjects: [],
        strongSubjects: [],
        topicsLearned: [],
        weakConcepts: [],
        strongConcepts: [],
        questionsAsked: [],
        mistakesMade: []
      });
    } catch (err: any) {
      setError(err.message || "Google Sign-In failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleCompleteRegistration = async () => {
    setLoading(true);
    setError(null);
    try {
      const user = await AuthService.registerWithEmail(email, password);
      onSuccess({
        uid: user.uid,
        name: name,
        email: email,
        grade,
        board,
        preferredLanguage: language,
        learningStyle,
        favouriteSubject: favSubject,
        learningGoal,
        streak: 1,
        lastStudiedDate: new Date().toLocaleDateString(),
        dailyGoalMin: 20,
        todayStudiedMin: 0,
        weakSubjects: [],
        strongSubjects: [],
        topicsLearned: [],
        weakConcepts: [],
        strongConcepts: [],
        questionsAsked: [],
        mistakesMade: []
      });
    } catch (err: any) {
      setError(err.message || "Failed to create account.");
      setStep(1);
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError("Please provide your registered email address.");
      return;
    }
    setError(null);
    setLoading(true);
    try {
      await AuthService.sendPasswordReset(email);
      setSuccessMsg("Recovery link dispatched to your email!");
    } catch (err: any) {
      setError(err.message || "Failed to dispatch password reset.");
    } finally {
      setLoading(false);
    }
  };

  const handleGuestMode = () => {
    // Generate a temporary unique profile for guest access (read-only persistence)
    const guestUid = `guest-${Date.now()}`;
    onSuccess({
      uid: guestUid,
      name: "Guest Explorer",
      email: "guest@nexora.edu",
      grade: GradeLevel.GRADE_8,
      board: EducationBoard.CBSE,
      preferredLanguage: "English",
      learningStyle: LearningStyle.ANALOGY,
      favouriteSubject: "Science",
      learningGoal: LearningGoal.DEEP_UNDERSTANDING,
      streak: 0,
      lastStudiedDate: null,
      dailyGoalMin: 15,
      todayStudiedMin: 0,
      weakSubjects: [],
      strongSubjects: [],
      topicsLearned: [],
      weakConcepts: [],
      strongConcepts: [],
      questionsAsked: [],
      mistakesMade: []
    });
  };

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-xl bg-[#09061a] border border-brand-purple/20 rounded-3xl overflow-hidden shadow-2xl p-6 md:p-8 text-white space-y-6">
        
        {/* Background ambient light */}
        <div className="absolute top-0 left-1/4 -translate-x-1/2 w-48 h-48 bg-brand-purple/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 translate-x-1/2 w-48 h-48 bg-brand-cyan/10 rounded-full blur-3xl pointer-events-none" />

        <div className="text-center space-y-2 relative">
          <AppLogo className="w-16 h-16 mx-auto mb-2" />
          <h2 className="text-2xl font-bold font-display tracking-tight">
            {step === 2 ? "Personalize Your Learning" : view === "forgot" ? "Restore Access" : "Enter Nexora Masterclass"}
          </h2>
          <p className="text-xs text-slate-400">
            {step === 2 
              ? "Tell us how you study best to adapt the AI models dynamically" 
              : "Synchronize your profile, study logs, streaks, and custom syllabi securely"}
          </p>
        </div>

        {error && (
          <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-xs flex items-start gap-2 animate-shake">
            <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {successMsg && (
          <div className="p-3 bg-green-500/10 border border-green-500/20 text-green-400 rounded-xl text-xs">
            {successMsg}
          </div>
        )}

        {/* STEP 1: CREDENTIALS (LOGIN / REGISTER FORM) */}
        {step === 1 && (
          <>
            {view === "forgot" ? (
              <form onSubmit={handlePasswordReset} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                    <input 
                      type="email" 
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 focus:border-brand-purple rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none transition-colors"
                      placeholder="you@school.com"
                    />
                  </div>
                </div>

                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full py-3 bg-brand-purple hover:bg-brand-purple/90 active:scale-[0.98] text-white text-xs font-semibold rounded-xl transition-all flex items-center justify-center gap-2"
                >
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Send Recovery Dispatches"}
                </button>

                <div className="text-center">
                  <button 
                    type="button" 
                    onClick={() => setView("login")}
                    className="text-[11px] text-brand-cyan hover:underline"
                  >
                    Back to Secure Entrance
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-5">
                <form onSubmit={view === "login" ? handleLogin : handleRegisterClick} className="space-y-4">
                  {view === "signup" && (
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Full Name</label>
                      <div className="relative">
                        <User className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                        <input 
                          type="text" 
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full bg-white/5 border border-white/10 focus:border-brand-purple rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none transition-colors"
                          placeholder="Marie Curie"
                        />
                      </div>
                    </div>
                  )}

                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                      <input 
                        type="email" 
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 focus:border-brand-purple rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none transition-colors"
                        placeholder="you@school.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Password</label>
                      {view === "login" && (
                        <button 
                          type="button" 
                          onClick={() => setView("forgot")}
                          className="text-[10px] text-brand-cyan hover:underline font-mono"
                        >
                          Forgot Password?
                        </button>
                      )}
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                      <input 
                        type="password" 
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 focus:border-brand-purple rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none transition-colors"
                        placeholder="••••••••"
                      />
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    disabled={loading}
                    className="w-full py-3 bg-gradient-to-r from-brand-purple to-brand-cyan hover:shadow-lg active:scale-[0.98] text-black text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : view === "login" ? (
                      "Secure Portal Entrance"
                    ) : (
                      <span className="flex items-center gap-1.5">
                        <span>Configure Learning Profile</span>
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    )}
                  </button>
                </form>

                <div className="relative flex py-2 items-center">
                  <div className="flex-grow border-t border-white/10"></div>
                  <span className="flex-shrink mx-4 text-[10px] font-mono text-slate-500 uppercase tracking-widest">or continue with</span>
                  <div className="flex-grow border-t border-white/10"></div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button 
                    onClick={handleGoogleSignIn}
                    className="py-2.5 bg-white/5 border border-white/10 hover:bg-white/10 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24">
                      <path fill="#EA4335" d="M12.24 10.285V14.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.859-3.578-7.859-8s3.53-8 7.859-8c2.46 0 4.105 1.025 5.047 1.926l3.245-3.13C18.28 1.933 15.31 1 12.24 1c-6.075 0-11 4.925-11 11s4.925 11 11 11c6.338 0 10.56-4.45 10.56-10.75 0-.725-.075-1.275-.175-1.965H12.24z"/>
                    </svg>
                    <span>Google Sync</span>
                  </button>

                  <button 
                    onClick={handleGuestMode}
                    className="py-2.5 bg-brand-cyan/10 border border-brand-cyan/20 hover:bg-brand-cyan/20 text-brand-cyan rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <span>Guest Explorer</span>
                  </button>
                </div>

                <div className="text-center text-xs text-slate-400">
                  {view === "login" ? (
                    <span>New student? <button onClick={() => setView("signup")} className="text-brand-cyan hover:underline font-semibold">Join Nexora Class</button></span>
                  ) : (
                    <span>Already enrolled? <button onClick={() => setView("login")} className="text-brand-cyan hover:underline font-semibold">Sign In Here</button></span>
                  )}
                </div>
              </div>
            )}
          </>
        )}

        {/* STEP 2: PROFILE PERSONALIZE FORM */}
        {step === 2 && (
          <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[9px] font-mono text-slate-400 uppercase tracking-widest block">Academic Board</label>
                <select 
                  value={board} 
                  onChange={(e) => setBoard(e.target.value as EducationBoard)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-purple"
                >
                  {Object.values(EducationBoard).map(b => (
                    <option key={b} value={b} className="bg-[#09061a] text-white">{b}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-mono text-slate-400 uppercase tracking-widest block">Grade Level</label>
                <select 
                  value={grade} 
                  onChange={(e) => setGrade(e.target.value as GradeLevel)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-purple"
                >
                  {Object.values(GradeLevel).map(g => (
                    <option key={g} value={g} className="bg-[#09061a] text-white">{g}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-mono text-slate-400 uppercase tracking-widest block">Preferred Language</label>
                <input 
                  type="text" 
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-purple"
                  placeholder="English, Spanish, Hindi..."
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-mono text-slate-400 uppercase tracking-widest block">Favourite Subject</label>
                <input 
                  type="text" 
                  value={favSubject}
                  onChange={(e) => setFavSubject(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-purple"
                  placeholder="Science, Physics, Mathematics..."
                />
              </div>

              <div className="sm:col-span-2 space-y-1">
                <label className="text-[9px] font-mono text-slate-400 uppercase tracking-widest block">Cognitive Learning Style</label>
                <select 
                  value={learningStyle} 
                  onChange={(e) => setLearningStyle(e.target.value as LearningStyle)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-purple"
                >
                  {Object.values(LearningStyle).map(style => (
                    <option key={style} value={style} className="bg-[#09061a] text-white">{style}</option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2 space-y-1">
                <label className="text-[9px] font-mono text-slate-400 uppercase tracking-widest block">Learning Objectives</label>
                <select 
                  value={learningGoal} 
                  onChange={(e) => setLearningGoal(e.target.value as LearningGoal)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-purple"
                >
                  {Object.values(LearningGoal).map(goal => (
                    <option key={goal} value={goal} className="bg-[#09061a] text-white">{goal}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="pt-4 flex gap-3">
              <button 
                type="button" 
                onClick={() => setStep(1)}
                className="w-1/3 py-2.5 bg-white/5 hover:bg-white/10 text-white rounded-xl text-xs font-semibold"
              >
                Back
              </button>
              <button 
                type="button" 
                onClick={handleCompleteRegistration}
                disabled={loading}
                className="w-2/3 py-2.5 bg-brand-purple hover:bg-brand-purple/90 rounded-xl text-xs font-bold text-white flex items-center justify-center gap-1.5"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Deploy Academic Engine"}
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
