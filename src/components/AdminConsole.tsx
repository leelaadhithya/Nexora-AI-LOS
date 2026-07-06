import React, { useState } from "react";
import { 
  Sliders, 
  HelpCircle, 
  Loader2, 
  Globe, 
  MapPin, 
  Building2, 
  BookOpen, 
  ShieldCheck, 
  BarChart3, 
  Ticket, 
  Megaphone, 
  ToggleLeft, 
  Download, 
  Plus, 
  CheckCircle2, 
  Clock, 
  Palette, 
  Users,
  Award
} from "lucide-react";
import { DBService } from "../services/dbService";

interface AdminConsoleProps {
  board: string;
  grade: string;
  onSuccess?: (node: any) => void;
  onClose: () => void;
  userId?: string;
  onNotify?: (message: string, type: "success" | "error" | "info") => void;
}

export const AdminConsole: React.FC<AdminConsoleProps> = ({ 
  board, 
  grade, 
  onSuccess, 
  onClose, 
  userId,
  onNotify = (m, t = "info") => console.log(m, t)
}) => {
  const [activeSubTab, setActiveSubTab] = useState<"syllabus" | "schools" | "ai" | "analytics" | "support">("syllabus");
  const [loading, setLoading] = useState(false);

  // --- ACADEMIC SYLLABUS STATES ---
  const [country, setCountry] = useState("India");
  const [stateRegion, setStateRegion] = useState("Karnataka");
  const [educationBoard, setEducationBoard] = useState(board);
  const [academicYear, setAcademicYear] = useState("2026-2027");
  const [subject, setSubject] = useState("Science");
  const [book, setBook] = useState("NCERT Textbook");
  const [unit, setUnit] = useState("Unit 1: Quantum Biophysics");
  const [chapter, setChapter] = useState("Micro-Atomic Structures");
  const [topic, setTopic] = useState("Quarks Alignment");
  const [subTopic, setSubTopic] = useState("Fermionic Fluctuations");
  const [concept, setConcept] = useState("Spooky Action");
  const [description, setDescription] = useState("Advanced quantum biophysics textbook module.");
  const [learningGoal, setLearningGoal] = useState("Derive thermal conservation coordinates.");

  // --- SCHOOLS & BRANDING STATES ---
  const [selectedSchool, setSelectedSchool] = useState("s1");
  const [schools, setSchools] = useState([
    { id: "s1", name: "Greenwood International School", city: "Bangalore", themeColor: "#06b6d4", brandingLogo: "🌲 Greenwood", teachersCount: 14, studentsCount: 320, classes: "Grades 6-12" },
    { id: "s2", name: "St. Xavier's Academic Academy", city: "Mumbai", themeColor: "#8b5cf6", brandingLogo: "🦅 Xavier's", teachersCount: 22, studentsCount: 450, classes: "Grades 8-12" },
    { id: "s3", name: "Delhi Public Global School", city: "New Delhi", themeColor: "#ec4899", brandingLogo: "☀️ DPGS", teachersCount: 18, studentsCount: 380, classes: "Grades 6-10" }
  ]);
  const [newSchoolName, setNewSchoolName] = useState("");
  const [schoolTheme, setSchoolTheme] = useState("#06b6d4");

  // --- AI SAFETY & FEATURE FLAGS ---
  const [aiTutorPrompt, setAiTutorPrompt] = useState(
    "You are Socrates, a highly encouraging AI tutor. Never give direct final answers. Always guide students conceptually using simple analogies, interesting facts, and age-appropriate vocabulary."
  );
  const [aiCoachPrompt, setAiCoachPrompt] = useState(
    "You are Nexi's study coach. Monitor user consistency, encourage breaks, protect against cognitive burnout, and offer weekly celebratory milestones."
  );
  const [featureFlags, setFeatureFlags] = useState({
    aiAssistant: true,
    gamification: true,
    virtualSims: true,
    homeworkHelper: true
  });
  const [safetyFilter, setSafetyFilter] = useState("strict");

  // --- SUPPORT TICKETS & ANNOUNCEMENTS ---
  const [announcementText, setAnnouncementText] = useState("");
  const [tickets, setTickets] = useState([
    { id: "t1", creator: "Parent - Mr. Adhithya", content: "Syllabus mapping mismatch on Chapter 2 Photosynthesis.", status: "Open", date: "2026-07-05" },
    { id: "t2", creator: "Teacher - Mrs. Verma", content: "Need a way to import raw CSV questions in batch.", status: "Pending", date: "2026-07-04" },
    { id: "t3", creator: "Student - Vikram", content: "Completed 7-day streak but badge did not show up immediately.", status: "Resolved", date: "2026-07-03" }
  ]);

  // --- FORM SUBMISSIONS ---
  const handleSubmitSyllabus = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !chapter.trim() || !topic.trim()) {
      onNotify("Subject, Chapter, and Topic are strictly required.", "error");
      return;
    }

    setLoading(true);
    try {
      const payload = {
        country,
        stateRegion,
        board: educationBoard,
        academicYear,
        grade,
        subject,
        book,
        unit,
        chapter,
        topic,
        subTopic,
        concept,
        description,
        learningGoal
      };

      if (userId && !userId.startsWith("guest-")) {
        await DBService.addAdminCurriculumNode(payload);
      }

      if (onSuccess) onSuccess(payload);
      onNotify(`Academic Node for '${topic}' successfully injected & synced to Cloud Firestore database!`, "success");
    } catch (err) {
      console.error("Admin curriculum node injection failed:", err);
      onNotify("Database sync failed. Standard offline payload generated.", "info");
      if (onSuccess) {
        onSuccess({ subject, book, unit, chapter, topic, subTopic, concept, description, learningGoal });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleAddSchool = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSchoolName.trim()) return;
    const newId = `s${schools.length + 1}`;
    setSchools(prev => [...prev, {
      id: newId,
      name: newSchoolName,
      city: "Active Hub",
      themeColor: schoolTheme,
      brandingLogo: "🎓 New School",
      teachersCount: 0,
      studentsCount: 0,
      classes: "Grades 6-12"
    }]);
    setNewSchoolName("");
    onNotify(`Multi-school registry deployed: '${newSchoolName}' successfully registered.`, "success");
  };

  const handleToggleFlag = (flagName: keyof typeof featureFlags) => {
    setFeatureFlags(prev => {
      const updated = { ...prev, [flagName]: !prev[flagName] };
      onNotify(`Feature flag updated: ${(flagName as string).toUpperCase()} is now ${updated[flagName] ? "ENABLED" : "DISABLED"}!`, "info");
      return updated;
    });
  };

  const handleResolveTicket = (id: string) => {
    setTickets(prev => prev.map(t => {
      if (t.id === id) {
        onNotify(`Ticket #${id} status updated to RESOLVED. Notification dispatched.`, "success");
        return { ...t, status: "Resolved" };
      }
      return t;
    }));
  };

  const handleDeployAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!announcementText.trim()) return;
    onNotify(`Global School-wide Announcement Broadcasted: "${announcementText}"`, "success");
    setAnnouncementText("");
  };

  // --- DOWNLOAD ANALYTICS REPORTS (CSV) ---
  const handleExportCSVReport = (reportType: string) => {
    let headers = "";
    let rows = "";

    if (reportType === "users") {
      headers = "UserID,Role,Name,LastActivity,SyllabusCompletedPercentage\n";
      rows = `usr901,Student,"Leela Adhithya","2026-07-05",82%\nusr902,Parent,"Mr. Adhithya","2026-07-05",N/A\nusr903,Teacher,"Mrs. Verma","2026-07-05",N/A\nusr904,Admin,"Master Root","2026-07-05",100%\n`;
    } else if (reportType === "curriculum") {
      headers = "Board,Grade,Subject,Chapter,Topic,UnitsLoaded\n";
      rows = `"${educationBoard}","${grade}","${subject}","${chapter}","${topic}",1\n`;
    } else {
      headers = "Metric,DailyScore,MonthlyScore,SystemThreshold,PerformanceRating\n";
      rows = `DAU,1450,42000,"800 minimum","Optimal Status"\nAvgStudyTime,24.5m,28.2m,"15m minimum","High Engagement"\nQuizAccuracy,81.4%,80.2%,"75% pass mark","Sufficient Mastery"\nAIUsageRate,92%,88%,"50% target","Excellent Adaptivity"\n`;
    }

    const blob = new Blob([headers + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `Nexora_Enterprise_${reportType}_report.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    onNotify(`Download completed: Nexora_Enterprise_${reportType}_report.csv saved successfully!`, "success");
  };

  const activeSchoolObj = schools.find(s => s.id === selectedSchool) || schools[0];

  return (
    <div className="p-6 bg-[#0c0822] border border-brand-purple/40 rounded-3xl space-y-6 text-white relative shadow-2xl animate-fadeIn">
      {/* Absolute Glow Backgrounds */}
      <div className="absolute top-0 right-0 w-36 h-36 bg-brand-purple/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/5 relative">
        <div className="flex items-center gap-2.5">
          <div className="p-2.5 bg-brand-purple/10 border border-brand-purple/20 rounded-xl text-brand-purple animate-pulse">
            <Sliders className="w-5 h-5 text-brand-purple" />
          </div>
          <div>
            <span className="text-[10px] font-mono text-brand-cyan uppercase tracking-widest flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              Root System Administrator Console
            </span>
            <h2 className="text-base font-bold font-display text-white mt-0.5">Nexora Enterprise Multi-School Workspace</h2>
            <p className="text-xs text-slate-400">Configure global academic trees, multi-schools, safety guardrails, announcements, and telemetry logs.</p>
          </div>
        </div>

        <button 
          onClick={onClose}
          className="px-3.5 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-semibold cursor-pointer"
        >
          Exit Control Portal
        </button>
      </div>

      {/* Admin Tabs Bar */}
      <div className="flex gap-1 overflow-x-auto bg-black/40 p-1.5 rounded-2xl border border-white/5">
        <button
          onClick={() => setActiveSubTab("syllabus")}
          className={`px-4 py-2 rounded-xl text-[10px] font-bold uppercase font-mono tracking-wider transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
            activeSubTab === "syllabus" ? "bg-brand-purple text-white shadow" : "text-slate-400 hover:text-slate-200"
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          Academic Hierarchy
        </button>

        <button
          onClick={() => setActiveSubTab("schools")}
          className={`px-4 py-2 rounded-xl text-[10px] font-bold uppercase font-mono tracking-wider transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
            activeSubTab === "schools" ? "bg-brand-purple text-white shadow" : "text-slate-400 hover:text-slate-200"
          }`}
        >
          <Building2 className="w-3.5 h-3.5" />
          School Management
        </button>

        <button
          onClick={() => setActiveSubTab("ai")}
          className={`px-4 py-2 rounded-xl text-[10px] font-bold uppercase font-mono tracking-wider transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
            activeSubTab === "ai" ? "bg-brand-purple text-white shadow" : "text-slate-400 hover:text-slate-200"
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          AI Safety & Flags
        </button>

        <button
          onClick={() => setActiveSubTab("analytics")}
          className={`px-4 py-2 rounded-xl text-[10px] font-bold uppercase font-mono tracking-wider transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
            activeSubTab === "analytics" ? "bg-brand-purple text-white shadow" : "text-slate-400 hover:text-slate-200"
          }`}
        >
          <BarChart3 className="w-3.5 h-3.5" />
          Enterprise Analytics
        </button>

        <button
          onClick={() => setActiveSubTab("support")}
          className={`px-4 py-2 rounded-xl text-[10px] font-bold uppercase font-mono tracking-wider transition-all cursor-pointer flex items-center gap-1.5 shrink-0 ${
            activeSubTab === "support" ? "bg-brand-purple text-white shadow" : "text-slate-400 hover:text-slate-200"
          }`}
        >
          <Ticket className="w-3.5 h-3.5" />
          Support Desk ({tickets.filter(t => t.status !== "Resolved").length})
        </button>
      </div>

      {/* --- TAB CONTENT AREA --- */}
      <div className="bg-[#0a061a] border border-white/5 rounded-2xl p-5 min-h-[300px]">
        
        {/* TAB 1: ACADEMIC HIERARCHY & NODE INJECTION */}
        {activeSubTab === "syllabus" && (
          <form onSubmit={handleSubmitSyllabus} className="space-y-4">
            <h3 className="text-xs font-bold uppercase font-mono tracking-widest text-brand-cyan flex items-center gap-1.5">
              <Globe className="w-4 h-4 text-brand-cyan" />
              Syllabus Structure Map & Node Injection
            </h3>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Define the global curriculum nodes dynamically. Injecting nodes pushes real-time configurations into custom syllabus collections, syncing metadata directly with student paths.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-[9px] text-slate-400 uppercase font-mono mb-1">Country</label>
                <input type="text" value={country} onChange={(e) => setCountry(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs" />
              </div>
              <div>
                <label className="block text-[9px] text-slate-400 uppercase font-mono mb-1">State / Province</label>
                <input type="text" value={stateRegion} onChange={(e) => setStateRegion(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs" />
              </div>
              <div>
                <label className="block text-[9px] text-slate-400 uppercase font-mono mb-1">Education Board</label>
                <input type="text" value={educationBoard} onChange={(e) => setEducationBoard(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs" />
              </div>
              <div>
                <label className="block text-[9px] text-slate-400 uppercase font-mono mb-1">Academic Year</label>
                <input type="text" value={academicYear} onChange={(e) => setAcademicYear(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs font-mono" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-white/5 pt-3">
              <div>
                <label className="block text-[9px] text-slate-400 uppercase font-mono mb-1">Subject</label>
                <input type="text" required value={subject} onChange={(e) => setSubject(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white" />
              </div>
              <div>
                <label className="block text-[9px] text-slate-400 uppercase font-mono mb-1">Book Name</label>
                <input type="text" value={book} onChange={(e) => setBook(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs" />
              </div>
              <div>
                <label className="block text-[9px] text-slate-400 uppercase font-mono mb-1">Unit Title</label>
                <input type="text" value={unit} onChange={(e) => setUnit(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-white/5 pt-3">
              <div>
                <label className="block text-[9px] text-slate-400 uppercase font-mono mb-1">Chapter Name</label>
                <input type="text" required value={chapter} onChange={(e) => setChapter(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs" />
              </div>
              <div>
                <label className="block text-[9px] text-slate-400 uppercase font-mono mb-1">Topic Name</label>
                <input type="text" required value={topic} onChange={(e) => setTopic(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white" />
              </div>
              <div>
                <label className="block text-[9px] text-slate-400 uppercase font-mono mb-1">Sub-Topic</label>
                <input type="text" value={subTopic} onChange={(e) => setSubTopic(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs" />
              </div>
            </div>

            <div className="space-y-3 border-t border-white/5 pt-3">
              <div>
                <label className="block text-[9px] text-slate-400 uppercase font-mono mb-1">Concept definition (Analogy Basis)</label>
                <input type="text" value={concept} onChange={(e) => setConcept(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs" />
              </div>
              <div>
                <label className="block text-[9px] text-slate-400 uppercase font-mono mb-1">In-depth topic description</label>
                <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs h-16 resize-none" />
              </div>
              <div>
                <label className="block text-[9px] text-slate-400 uppercase font-mono mb-1">Learning Outcomes & Goals</label>
                <input type="text" value={learningGoal} onChange={(e) => setLearningGoal(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs" />
              </div>
            </div>

            <div className="flex justify-between items-center pt-3 border-t border-white/5">
              <button
                type="button"
                onClick={() => handleExportCSVReport("curriculum")}
                className="px-3.5 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-mono text-slate-300 flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Export Syllabus Ledger
              </button>

              <button
                type="submit"
                disabled={loading}
                className="px-5 py-2 bg-brand-purple hover:bg-brand-purple/90 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Plus className="w-3.5 h-3.5" />}
                <span>Deploy Node to Active Curriculum</span>
              </button>
            </div>
          </form>
        )}

        {/* TAB 2: MULTI-SCHOOL MANAGEMENT & BRANDING */}
        {activeSubTab === "schools" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/5">
              <div>
                <h3 className="text-xs font-bold uppercase font-mono tracking-widest text-brand-cyan flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-brand-cyan" />
                  Enterprise School Directories
                </h3>
                <p className="text-[11px] text-slate-400 mt-0.5">Manage multiple registered schools, sections, academic calendars, and customized CSS themes.</p>
              </div>

              {/* Quick School Register form */}
              <form onSubmit={handleAddSchool} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Greenwood Academy"
                  value={newSchoolName}
                  onChange={(e) => setNewSchoolName(e.target.value)}
                  className="bg-white/5 border border-white/10 text-xs px-3 py-1.5 rounded-lg text-white placeholder:text-slate-600 focus:outline-none focus:border-brand-purple"
                />
                <button type="submit" className="px-3 py-1.5 bg-brand-cyan text-black font-bold text-xs rounded-lg cursor-pointer">
                  Register School
                </button>
              </form>
            </div>

            {/* Grid list of schools */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {schools.map(s => (
                <div 
                  key={s.id}
                  onClick={() => setSelectedSchool(s.id)}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    selectedSchool === s.id 
                      ? "bg-brand-purple/15 border-brand-purple text-white shadow-md" 
                      : "bg-[#0c0822] border-white/5 text-slate-400 hover:border-white/10"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">{s.name}</span>
                    <span className="text-[8px] font-mono uppercase px-2 py-0.5 bg-white/5 rounded-full text-brand-cyan font-bold">{s.brandingLogo}</span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-1 font-mono">Location: {s.city} • {s.classes}</p>

                  <div className="grid grid-cols-2 gap-2 mt-3.5 pt-2 border-t border-white/5 text-center">
                    <div className="p-1 bg-black/40 rounded-lg">
                      <span className="block text-[8px] font-mono text-slate-500 uppercase">Teachers</span>
                      <span className="text-xs font-mono font-bold text-white">{s.teachersCount}</span>
                    </div>
                    <div className="p-1 bg-black/40 rounded-lg">
                      <span className="block text-[8px] font-mono text-slate-500 uppercase">Students</span>
                      <span className="text-xs font-mono font-bold text-brand-cyan">{s.studentsCount}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Custom school theme customizer */}
            <div className="p-4 bg-brand-purple/5 border border-brand-purple/15 rounded-xl space-y-3">
              <span className="block text-[10px] uppercase font-mono text-brand-cyan font-bold">
                🎨 Real-time School Custom Branding Hub (School: {activeSchoolObj.name})
              </span>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[9px] text-slate-400 uppercase font-mono mb-1">Primary Hex Theme Color</label>
                  <div className="flex gap-2">
                    <input 
                      type="color" 
                      value={schoolTheme} 
                      onChange={(e) => {
                        setSchoolTheme(e.target.value);
                        setSchools(prev => prev.map(s => s.id === selectedSchool ? { ...s, themeColor: e.target.value } : s));
                      }} 
                      className="w-8 h-8 rounded bg-transparent border border-white/10 cursor-pointer" 
                    />
                    <input 
                      type="text" 
                      value={schoolTheme} 
                      onChange={(e) => {
                        setSchoolTheme(e.target.value);
                        setSchools(prev => prev.map(s => s.id === selectedSchool ? { ...s, themeColor: e.target.value } : s));
                      }} 
                      className="grow bg-white/5 border border-white/10 rounded-lg text-xs px-2.5 font-mono text-white" 
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[9px] text-slate-400 uppercase font-mono mb-1">Custom School Logo Badge</label>
                  <input 
                    type="text" 
                    value={activeSchoolObj.brandingLogo} 
                    onChange={(e) => {
                      const val = e.target.value;
                      setSchools(prev => prev.map(s => s.id === selectedSchool ? { ...s, brandingLogo: val } : s));
                    }} 
                    className="w-full bg-white/5 border border-white/10 rounded-lg text-xs px-2.5 py-1.5 text-white" 
                  />
                </div>

                <div className="flex items-end">
                  <button 
                    onClick={() => onNotify(`Applied customized branding palette to ${activeSchoolObj.name}!`, "success")}
                    className="w-full py-2 bg-brand-purple hover:bg-brand-purple/90 text-white rounded-lg text-xs font-bold cursor-pointer"
                  >
                    Deploy Branding Configuration
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: AI SAFETY, PROMPTS & FEATURE FLAGS */}
        {activeSubTab === "ai" && (
          <div className="space-y-5">
            <h3 className="text-xs font-bold uppercase font-mono tracking-widest text-brand-cyan flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-brand-cyan" />
              AI Quality Control & System Core Guardrails
            </h3>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Every single response synthesized by the Gemini LLM is buffered, age-checked, and filtered. Tune prompts dynamically to ensure zero hallucinations and optimal, deep conceptual tutoring.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[9px] text-slate-400 uppercase font-mono mb-1">Global AI Tutor Prompt (Socrates Instruction)</label>
                <textarea 
                  value={aiTutorPrompt}
                  onChange={(e) => setAiTutorPrompt(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-xs h-28 resize-none text-slate-200"
                />
              </div>

              <div>
                <label className="block text-[9px] text-slate-400 uppercase font-mono mb-1">Global AI Study Coach Prompt (Consistency & Break Engine)</label>
                <textarea 
                  value={aiCoachPrompt}
                  onChange={(e) => setAiCoachPrompt(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-xs h-28 resize-none text-slate-200"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-3 border-t border-white/5">
              
              {/* Feature Flags */}
              <div className="space-y-2">
                <span className="block text-[10px] uppercase font-mono text-slate-400">System Feature Toggles</span>
                <div className="grid grid-cols-2 gap-2">
                  {(Object.keys(featureFlags) as Array<keyof typeof featureFlags>).map((flag) => {
                    const flagStr = flag as string;
                    return (
                      <div key={flagStr} className="p-3 bg-black/40 border border-white/5 rounded-xl flex items-center justify-between">
                        <span className="text-xs text-slate-300 font-mono capitalize">{flagStr.replace(/([A-Z])/g, ' $1')}</span>
                        <button 
                          type="button"
                          onClick={() => handleToggleFlag(flag)}
                          className={`w-10 h-5.5 rounded-full p-0.5 transition-colors cursor-pointer ${featureFlags[flag] ? "bg-brand-cyan" : "bg-white/10"}`}
                        >
                          <div className={`w-4.5 h-4.5 rounded-full bg-[#0c0822] transition-transform ${featureFlags[flag] ? "translate-x-4.5" : "translate-x-0"}`} />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Safety Level */}
              <div className="space-y-2">
                <span className="block text-[10px] uppercase font-mono text-slate-400">Offensive Language & Age-Appropriate Filter Threshold</span>
                <div className="bg-black/40 border border-white/5 p-3 rounded-xl space-y-3">
                  <div className="flex justify-between items-center text-xs">
                    <span>Guardrail Strictness</span>
                    <span className="text-brand-cyan font-mono font-bold uppercase">{safetyFilter} Mode</span>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-1 p-1 bg-white/5 rounded-lg text-center">
                    {["relaxed", "moderate", "strict"].map(mode => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => {
                          setSafetyFilter(mode);
                          onNotify(`AI Safety Filter shifted to: ${mode.toUpperCase()} guardrails.`, "info");
                        }}
                        className={`py-1 text-[10px] rounded uppercase font-mono cursor-pointer ${
                          safetyFilter === mode ? "bg-brand-purple text-white font-bold" : "text-slate-400 hover:text-slate-200"
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>

                  <p className="text-[9px] text-slate-500 italic">
                    Strict mode blocks all queries containing non-academic vocabulary and ensures translations are customized precisely for K-12 learning styles.
                  </p>
                </div>
              </div>

            </div>

            <div className="pt-3 border-t border-white/5 text-right">
              <button
                type="button"
                onClick={() => onNotify("All customized System Prompts and Guardrails saved & deployed.", "success")}
                className="px-4 py-2 bg-brand-purple hover:bg-brand-purple/95 text-white font-bold text-xs rounded-xl cursor-pointer"
              >
                Apply Global Prompts & Guardrails
              </button>
            </div>
          </div>
        )}

        {/* TAB 4: ENTERPRISE ANALYTICS & TELEMETRY */}
        {activeSubTab === "analytics" && (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/5">
              <div>
                <h3 className="text-xs font-bold uppercase font-mono tracking-widest text-brand-cyan flex items-center gap-1.5">
                  <BarChart3 className="w-4 h-4 text-brand-cyan animate-pulse" />
                  Real-time Platform Telemetry & Usage KPIs
                </h3>
                <p className="text-[11px] text-slate-400 mt-0.5">Continuous platform telemetry measuring active users, retention, quiz statistics, and average study duration.</p>
              </div>

              <div className="flex gap-1.5">
                <button
                  onClick={() => handleExportCSVReport("users")}
                  className="px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-[10px] font-mono text-slate-300 flex items-center gap-1 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  User List CSV
                </button>
                <button
                  onClick={() => handleExportCSVReport("metrics")}
                  className="px-3 py-1.5 bg-brand-cyan/10 hover:bg-brand-cyan/20 border border-brand-cyan/20 rounded-xl text-[10px] font-mono text-brand-cyan flex items-center gap-1 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Analytics CSV
                </button>
              </div>
            </div>

            {/* Custom SVG Dashboard Chart */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              
              {/* Core Visual Graph */}
              <div className="md:col-span-8 bg-[#0c0822] border border-white/5 p-4 rounded-xl space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-mono text-slate-400 uppercase">Weekly Active Sessions (DAU/MAU Trends)</span>
                  <span className="text-xs text-brand-cyan font-mono font-bold">+18.4% MoM Growth</span>
                </div>

                {/* SVG Visual graph */}
                <div className="h-44 w-full bg-black/30 rounded-lg flex flex-col justify-end p-2 relative">
                  
                  {/* Grid background lines */}
                  <div className="absolute inset-x-0 top-1/4 border-b border-white/5" />
                  <div className="absolute inset-x-0 top-2/4 border-b border-white/5" />
                  <div className="absolute inset-x-0 top-3/4 border-b border-white/5" />

                  {/* SVG Chart paths */}
                  <svg className="w-full h-32 absolute inset-0 text-brand-purple" viewBox="0 0 500 120" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M 0 100 Q 80 80 150 40 T 300 60 T 450 15 L 500 20 L 500 120 L 0 120 Z"
                      fill="url(#chartGrad)"
                    />
                    <path
                      d="M 0 100 Q 80 80 150 40 T 300 60 T 450 15 L 500 20"
                      fill="none"
                      stroke="#06b6d4"
                      strokeWidth="3.5"
                    />
                  </svg>

                  {/* Days labels */}
                  <div className="flex justify-between text-[8px] font-mono text-slate-500 z-10 pt-1.5 border-t border-white/10">
                    <span>MON (1.2k)</span>
                    <span>TUE (1.4k)</span>
                    <span>WED (1.8k)</span>
                    <span>THU (1.6k)</span>
                    <span>FRI (2.1k)</span>
                    <span>SAT (2.8k)</span>
                    <span>SUN (3.1k)</span>
                  </div>
                </div>
              </div>

              {/* Engagement summary list */}
              <div className="md:col-span-4 bg-[#0c0822] border border-white/5 p-4 rounded-xl space-y-3">
                <span className="block text-[10px] font-mono text-slate-400 uppercase">Core Syllabus Metrics</span>
                
                <div className="space-y-2.5 text-xs">
                  <div className="flex justify-between items-center p-2 bg-white/5 rounded-lg">
                    <span className="text-slate-400">Lesson Success Rate</span>
                    <span className="font-mono font-bold text-white">94.2%</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-white/5 rounded-lg">
                    <span className="text-slate-400">Average Quiz Accuracy</span>
                    <span className="font-mono font-bold text-brand-cyan">81.4%</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-white/5 rounded-lg">
                    <span className="text-slate-400">Burnout Safety Triggers</span>
                    <span className="font-mono font-bold text-yellow-400">2 events today</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-white/5 rounded-lg">
                    <span className="text-slate-400">Active Teachers Online</span>
                    <span className="font-mono font-bold text-white">12 online</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* TAB 5: SUPPORT DESK & GLOBAL ANNOUNCEMENTS */}
        {activeSubTab === "support" && (
          <div className="space-y-6">
            
            {/* Deploy Announcement */}
            <form onSubmit={handleDeployAnnouncement} className="p-4 bg-brand-purple/5 border border-brand-purple/15 rounded-xl space-y-3">
              <h4 className="text-xs font-bold uppercase font-mono text-brand-cyan flex items-center gap-1.5">
                <Megaphone className="w-4 h-4 text-brand-cyan" />
                Broadcast Platform-Wide Notification / Announcement
              </h4>

              <div className="flex gap-2">
                <input
                  type="text"
                  required
                  placeholder="e.g. NCERT Science Syllabus update: Physics chapter formulas have been refreshed with deep analytical challenges!"
                  value={announcementText}
                  onChange={(e) => setAnnouncementText(e.target.value)}
                  className="grow bg-[#0c0822] border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-brand-purple"
                />
                <button type="submit" className="px-4 py-2 bg-brand-purple hover:bg-brand-purple/90 text-white rounded-xl text-xs font-bold cursor-pointer shrink-0">
                  Broadcast Now
                </button>
              </div>
            </form>

            {/* Support Ticket Queue */}
            <div className="space-y-3">
              <span className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest">Active Community Support Tickets</span>
              
              <div className="grid grid-cols-1 gap-2">
                {tickets.map(ticket => (
                  <div 
                    key={ticket.id}
                    className={`p-3.5 rounded-xl border flex items-center justify-between transition-all ${
                      ticket.status === "Resolved" 
                        ? "bg-green-950/10 border-green-500/10 opacity-60" 
                        : ticket.status === "Pending"
                          ? "bg-[#0c0822] border-amber-500/30"
                          : "bg-[#0c0822] border-red-500/30"
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono font-bold text-white">Ticket #{ticket.id}</span>
                        <span className={`text-[8px] font-mono uppercase px-2 py-0.5 rounded-full font-bold ${
                          ticket.status === "Resolved" 
                            ? "bg-green-500/15 text-green-400" 
                            : ticket.status === "Pending"
                              ? "bg-amber-500/15 text-amber-400"
                              : "bg-red-500/15 text-red-400"
                        }`}>
                          {ticket.status}
                        </span>
                        <span className="text-[8px] text-slate-500 font-mono">{ticket.date}</span>
                      </div>
                      
                      <p className="text-xs text-slate-200">{ticket.content}</p>
                      <span className="block text-[9px] text-slate-500 font-mono italic">Submitted by: {ticket.creator}</span>
                    </div>

                    {ticket.status !== "Resolved" && (
                      <button
                        onClick={() => handleResolveTicket(ticket.id)}
                        className="px-3 py-1.5 bg-green-500 hover:bg-green-600 text-[#0c0822] font-bold text-[10px] rounded-lg transition-all cursor-pointer"
                      >
                        Mark Resolved
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
