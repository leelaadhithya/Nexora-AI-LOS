import React, { useState } from "react";
import { 
  Users, 
  BookOpen, 
  FileSpreadsheet, 
  Clipboard, 
  Send, 
  CheckCircle2, 
  UserCheck, 
  TrendingUp, 
  Award, 
  AlertTriangle,
  Download
} from "lucide-react";
import { motion } from "motion/react";

interface TeacherProps {
  onNotify: (message: string, type: "success" | "error" | "info") => void;
}

interface StudentRecord {
  id: string;
  name: string;
  accuracy: number;
  progress: number;
  style: string;
  flaggedConcept: string;
}

export const TeacherDashboard: React.FC<TeacherProps> = ({ onNotify }) => {
  const [hwTopic, setHwTopic] = useState("Quantum Hawking Radiation");
  const [hwDeadline, setHwDeadline] = useState("2026-07-10");
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null);

  const students: StudentRecord[] = [
    { id: "stu1", name: "Leela Adhithya", accuracy: 91.4, progress: 82, style: "Visual Mode", flaggedConcept: "Schwarzschild Radius" },
    { id: "stu2", name: "Rohan Verma", accuracy: 76.5, progress: 70, style: "Practical Mode", flaggedConcept: "Water Photolysis" },
    { id: "stu3", name: "Ananya Rao", accuracy: 88.0, progress: 85, style: "Analogy Mode", flaggedConcept: "Einstein Geodesics" },
    { id: "stu4", name: "Vikram Sen", accuracy: 64.2, progress: 54, style: "Step-by-Step Mode", flaggedConcept: "Plastoquinone shuttle" }
  ];

  const handleAssignHw = (e: React.FormEvent) => {
    e.preventDefault();
    onNotify(`Classwide Homework: '${hwTopic}' successfully deployed. Expiry scheduled: ${hwDeadline}`, "success");
  };

  const handleRecommendLesson = (studentName: string, concept: string) => {
    onNotify(`Remedial syllabus block for '${concept}' recommended directly to ${studentName}'s dashboard.`, "info");
  };

  return (
    <div className="p-6 bg-[#0c0822] border border-brand-purple/20 rounded-3xl space-y-6 text-white relative">
      <div className="absolute top-0 right-0 w-32 h-32 bg-brand-purple/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="p-2.5 bg-brand-purple/10 border border-brand-purple/20 rounded-xl text-brand-purple">
            <Users className="w-5 h-5 text-brand-purple" />
          </div>
          <div>
            <span className="text-[10px] font-mono text-brand-cyan uppercase tracking-widest flex items-center gap-1">
              <UserCheck className="w-3.5 h-3.5" />
              Teacher Administrator Portal
            </span>
            <h2 className="text-lg font-bold font-display text-white mt-1">Classroom Educator Dashboard</h2>
            <p className="text-xs text-slate-400">Class Grade 10 • Astronomy & Cellular Biophysics Coursework.</p>
          </div>
        </div>

        <button 
          onClick={() => onNotify("Classroom analytics report successfully exported as CSV.", "success")}
          className="px-3.5 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-mono font-bold text-slate-300 flex items-center gap-2 cursor-pointer"
        >
          <FileSpreadsheet className="w-4 h-4 text-brand-cyan" />
          <span>Export Analytics Ledger</span>
        </button>
      </div>

      {/* Grid Classwide KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-4 bg-white/5 border border-white/5 rounded-2xl text-center">
          <span className="block text-[8px] font-mono text-slate-400 uppercase tracking-widest">Active Enrollment</span>
          <h3 className="text-xl font-bold font-mono mt-1 text-white">24 Students</h3>
          <p className="text-[10px] text-slate-500 mt-1">98.2% Daily Attendance</p>
        </div>

        <div className="p-4 bg-white/5 border border-white/5 rounded-2xl text-center">
          <span className="block text-[8px] font-mono text-slate-400 uppercase tracking-widest">Classwide Accuracy</span>
          <h3 className="text-xl font-bold font-mono mt-1 text-brand-cyan">80.1%</h3>
          <p className="text-[10px] text-slate-500 mt-1">Goal benchmark target: 85%</p>
        </div>

        <div className="p-4 bg-white/5 border border-white/5 rounded-2xl text-center">
          <span className="block text-[8px] font-mono text-slate-400 uppercase tracking-widest">Assigned Milestones</span>
          <h3 className="text-xl font-bold font-mono mt-1 text-brand-purple">4 Quizzes</h3>
          <p className="text-[10px] text-slate-500 mt-1">3 scheduled examinations</p>
        </div>
      </div>

      {/* Class Student Roster Table */}
      <div className="p-5 bg-[#0a061a] border border-white/10 rounded-2xl space-y-4">
        <h4 className="text-xs font-bold text-white uppercase tracking-widest font-display">Student Performance Ledger</h4>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 text-[9px] font-mono text-slate-400 uppercase tracking-widest">
                <th className="py-2.5">Name</th>
                <th className="py-2.5">Tutor Preferences</th>
                <th className="py-2.5">Course Completion</th>
                <th className="py-2.5">Quiz Accuracy</th>
                <th className="py-2.5">Weak Concept Alert</th>
                <th className="py-2.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="py-3 font-semibold text-xs text-slate-200">{student.name}</td>
                  <td className="py-3 text-[10px] text-slate-400 font-mono">{student.style}</td>
                  <td className="py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-brand-purple" style={{ width: `${student.progress}%` }} />
                      </div>
                      <span className="text-[10px] font-mono text-slate-400">{student.progress}%</span>
                    </div>
                  </td>
                  <td className="py-3 font-mono text-xs text-brand-cyan">{student.accuracy}%</td>
                  <td className="py-3">
                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-red-500/10 text-red-400 text-[9px] font-mono border border-red-500/10">
                      <AlertTriangle className="w-2.5 h-2.5" />
                      {student.flaggedConcept}
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    <button 
                      onClick={() => handleRecommendLesson(student.name, student.flaggedConcept)}
                      className="px-2.5 py-1 bg-brand-purple/10 border border-brand-purple/30 text-brand-cyan hover:bg-brand-purple hover:text-white rounded text-[10px] transition-all cursor-pointer"
                    >
                      Recommend Lesson
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Deploy Homework Form & Weakness Analytics Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Homework Assigner */}
        <form onSubmit={handleAssignHw} className="p-5 bg-[#0a061a] border border-white/10 rounded-2xl space-y-4">
          <h4 className="text-xs font-bold text-white uppercase tracking-widest font-display flex items-center gap-1.5">
            <Clipboard className="w-4 h-4 text-brand-purple" />
            Assign Homework or Quiz
          </h4>

          <div className="space-y-3">
            <div>
              <label className="block text-[9px] font-mono text-slate-400 uppercase tracking-widest mb-1">Homework Core Subject Module</label>
              <select 
                value={hwTopic}
                onChange={(e) => setHwTopic(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
              >
                <option value="Quantum Hawking Radiation">Quantum Hawking Radiation</option>
                <option value="Chloroplast Photosynthesis reactions">Chloroplast Photosynthesis reactions</option>
                <option value="Fraction Division & Pie Charts">Fraction Division & Pie Charts</option>
                <option value="Light Reflection Angles & Focus">Light Reflection Angles & Focus</option>
              </select>
            </div>

            <div>
              <label className="block text-[9px] font-mono text-slate-400 uppercase tracking-widest mb-1">Due Deadline</label>
              <input 
                type="date"
                value={hwDeadline}
                onChange={(e) => setHwDeadline(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-white font-mono"
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full px-4 py-2.5 bg-brand-purple hover:bg-brand-purple/95 rounded-xl text-xs font-bold text-white flex items-center justify-center gap-2 cursor-pointer shadow-md"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Deploy Task to Classroom</span>
          </button>
        </form>

        {/* Aggregate Classwide weaknesses analytics */}
        <div className="p-5 bg-[#0a061a] border border-white/10 rounded-2xl space-y-4 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-widest font-display flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-brand-cyan" />
              Classwide Topic Mastery Metrics
            </h4>
            <p className="text-[11px] text-slate-400 leading-relaxed mt-2">
              Our AI engine logs classroom telemetry to isolate collective syllabus challenges:
            </p>

            <div className="space-y-3 mt-4">
              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-slate-300">Stellar lifecycle stages</span>
                  <span className="text-brand-cyan font-mono font-bold">92% Mastery</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-brand-cyan rounded-full" style={{ width: "92%" }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-slate-300">Photosynthesis photolysis</span>
                  <span className="text-amber-400 font-mono font-bold">78% Mastery</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-amber-400 rounded-full" style={{ width: "78%" }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-slate-300">Schwarzschild radius math</span>
                  <span className="text-red-400 font-mono font-bold">44% Mastery</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-red-400 rounded-full" style={{ width: "44%" }} />
                </div>
              </div>
            </div>
          </div>

          <button 
            onClick={() => onNotify("Classroom remediation path active. Additional revision flashcards loaded.", "success")}
            className="w-full mt-4 px-4 py-2 bg-brand-cyan/10 hover:bg-brand-cyan/20 border border-brand-cyan/20 rounded-xl text-xs font-bold text-brand-cyan text-center cursor-pointer"
          >
            Auto-Schedule Remedial Revision Hour
          </button>
        </div>

      </div>

    </div>
  );
};
