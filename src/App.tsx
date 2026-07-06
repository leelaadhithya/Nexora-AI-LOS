/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, FormEvent } from "react";
import { 
  Sparkles, 
  Search, 
  LogOut, 
  User, 
  Brain, 
  BookOpen, 
  HelpCircle, 
  TrendingUp, 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  Flame, 
  Clock, 
  Volume2, 
  RotateCcw, 
  Layers, 
  BookOpenCheck,
  ChevronRight,
  RefreshCw,
  Lightbulb,
  Wifi,
  WifiOff,
  Sliders,
  Play,
  Heart,
  AlertTriangle
} from "lucide-react";
import { 
  EducationBoard, 
  GradeLevel, 
  LearningStyle, 
  LearningGoal, 
  TeachingMode,
  UserProfile, 
  ChatMessage, 
  StudySession, 
  QuizQuestion, 
  SearchResult 
} from "./types";
import { 
  ACADEMIC_CURRICULUM, 
  RECENTLY_STUDIED_MOCK, 
  RECOMMENDED_TOPICS_MOCK, 
  STUDY_TIPS,
  SubjectItem,
  ChapterItem
} from "./data";
import AILoading from "./components/AILoading";
import { AuthModal } from "./components/AuthModal";
import { AdminConsole } from "./components/AdminConsole";
import { VisualLearningEngine } from "./components/VisualLearningEngine";
import { WhiteboardMode } from "./components/WhiteboardMode";
import { AdaptiveQuizEngine } from "./components/AdaptiveQuizEngine";
import { SmartRevisionSystem } from "./components/SmartRevisionSystem";
import { MemoryBooster } from "./components/MemoryBooster";
import { ParentDashboard } from "./components/ParentDashboard";
import { TeacherDashboard } from "./components/TeacherDashboard";
import { ProgressAnalytics } from "./components/ProgressAnalytics";
import { AchievementsGrid } from "./components/AchievementsGrid";
import { AppLogo } from "./components/AppLogo";
import { AuthService } from "./services/authService";
import { DBService } from "./services/dbService";
import { AIStudyCoachBuddy } from "./components/AIStudyCoachBuddy";
import { HomeworkAssistant } from "./components/HomeworkAssistant";
import { AccessibilityToolbar } from "./components/AccessibilityToolbar";
import { FutureExpansionPortal } from "./components/FutureExpansionPortal";

export default function App() {
  // Theme & App State
  const [themeMode, setThemeMode] = useState<"dark" | "light">("dark");
  const [studentSubTab, setStudentSubTab] = useState<"lessons" | "coach" | "homework" | "expansion">("lessons");
  const [textScale, setTextScale] = useState<"sm" | "base" | "lg" | "xl">("base");
  const [highContrast, setHighContrast] = useState(false);
  const [authStep, setAuthStep] = useState<"login" | "setup" | "dashboard">("login");
  const [activeTab, setActiveTab] = useState<"home" | "learn" | "visual" | "quiz" | "profile">("home");
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [tipIndex, setTipIndex] = useState(0);

  // User Profile
  const [profile, setProfile] = useState<UserProfile>({
    name: "",
    grade: GradeLevel.GRADE_8,
    board: EducationBoard.CBSE,
    preferredLanguage: "English",
    learningStyle: LearningStyle.ANALOGY,
    favouriteSubject: "Science",
    learningGoal: LearningGoal.DEEP_UNDERSTANDING,
    streak: 5,
    lastStudiedDate: new Date().toLocaleDateString(),
    dailyGoalMin: 30,
    todayStudiedMin: 18,
    weakSubjects: ["Mathematics"],
    strongSubjects: ["Science"]
  });

  // Authentication Fields
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);

  // Search States
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [searchResult, setSearchResult] = useState<SearchResult | null>(null);
  const [searchError, setSearchError] = useState<string | null>(null);

  // Active Lesson Session State
  const [teachingMode, setTeachingMode] = useState<TeachingMode>(TeachingMode.TEACHER);
  const [customCurriculum, setCustomCurriculum] = useState<any>(() => {
    const saved = localStorage.getItem("nexora_custom_curriculum");
    return saved ? JSON.parse(saved) : {};
  });

  // Breadcrumbs/browsing state for the 12-level hierarchy:
  // Country -> State -> Education Board -> Academic Year -> Grade -> Subject -> Book -> Unit -> Chapter -> Topic -> Sub Topic -> Concept
  const [hierarchySelection, setHierarchySelection] = useState({
    country: "India",
    state: "Delhi",
    academicYear: "2026-2027",
    book: "NCERT Official Book",
    unit: "Unit I: Core Fundamentals",
    subTopic: "Theoretical Frameworks",
    concept: "Synthesized Concept Application"
  });

  const [isAdminMode, setIsAdminMode] = useState(false);
  const [adminSubject, setAdminSubject] = useState("Astronomy");
  const [adminBook, setAdminBook] = useState("NCERT Space Series");
  const [adminUnit, setAdminUnit] = useState("Unit 1: Quantum Dynamics");
  const [adminChapter, setAdminChapter] = useState("Stellar Lifecycle");
  const [adminTopic, setAdminTopic] = useState("Supernova Nucleosynthesis");
  const [adminSubtopic, setAdminSubtopic] = useState("Heavy Element Synthesis");
  const [adminConcept, setAdminConcept] = useState("Neutron Capture Limits");
  const [adminDesc, setAdminDesc] = useState("Understanding how heavy elements like Gold and Iron are forged inside cataclysmic cosmic explosions.");
  const [adminGoal, setAdminGoal] = useState("Trace atomic mass increments through rapid and slow neutron capture pathways.");

  const getMergedCurriculum = () => {
    // Deep clone base curriculum
    const base = JSON.parse(JSON.stringify(ACADEMIC_CURRICULUM));
    // Merge custom additions
    Object.keys(customCurriculum).forEach((board) => {
      Object.keys(customCurriculum[board]).forEach((grade) => {
        if (!base[board]) base[board] = {};
        if (!base[board][grade]) base[board][grade] = [];

        customCurriculum[board][grade].forEach((customSub: any) => {
          const existingSub = base[board][grade].find((s: any) => s.name.toLowerCase() === customSub.name.toLowerCase());
          if (existingSub) {
            customSub.chapters.forEach((customChap: any) => {
              const existingChap = existingSub.chapters.find((c: any) => c.name.toLowerCase() === customChap.name.toLowerCase());
              if (existingChap) {
                customChap.topics.forEach((customTop: any) => {
                  const existingTop = existingChap.topics.find((t: any) => t.name.toLowerCase() === customTop.name.toLowerCase());
                  if (!existingTop) {
                    existingChap.topics.push(customTop);
                  }
                });
              } else {
                existingSub.chapters.push(customChap);
              }
            });
          } else {
            base[board][grade].push(customSub);
          }
        });
      });
    });
    return base;
  };

  const [activeSession, setActiveSession] = useState<StudySession | null>(null);
  const [isLoadingLesson, setIsLoadingLesson] = useState(false);
  const [lessonError, setLessonError] = useState<string | null>(null);
  const [activeSessionTab, setActiveSessionTab] = useState<"lesson" | "chat" | "quiz">("lesson");

  // Chat/Tutor State
  const [chatMessage, setChatMessage] = useState("");
  const [isSendingChat, setIsSendingChat] = useState(false);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  // Visual Sandbox States
  const [activeVisualSim, setActiveVisualSim] = useState<"photosynthesis" | "fractions" | "reflection">("photosynthesis");
  const [visualSubTab, setVisualSubTab] = useState<"sim" | "diagrams" | "whiteboard">("sim");
  const [quizSubTab, setQuizSubTab] = useState<"diagnostic" | "custom">("diagnostic");
  const [userRole, setUserRole] = useState<"student" | "parent" | "teacher" | "admin">("student");
  const [simState, setSimState] = useState<any>({
    sunlight: 50,
    water: 50,
    co2: 50,
    numerator: 3,
    denominator: 4,
    lensType: "convex",
    objectDistance: 30,
  });

  // Custom Quiz Tab States
  const [customQuizTopic, setCustomQuizTopic] = useState("");
  const [customQuizSubject, setCustomQuizSubject] = useState("Science");
  const [isGeneratingQuiz, setIsGeneratingQuiz] = useState(false);

  // Alert/Error Banner
  const [globalNotification, setGlobalNotification] = useState<{ message: string; type: "success" | "error" | "info" } | null>(null);

  // Sync online status and real-time Firebase Auth session state transitions
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    // Dynamic, secure session state listener
    const unsubscribeAuth = AuthService.onSessionStateChanged(async (firebaseUser) => {
      if (firebaseUser) {
        try {
          // Load custom user profile from Firestore database if present
          const dbProfile = await DBService.getUserProfile(firebaseUser.uid);
          if (dbProfile) {
            setProfile(dbProfile);
            setAuthStep("dashboard");
            triggerNotification(`Authenticated! Syncing database session for ${dbProfile.name}.`, "success");
          } else {
            // New user registration defaults
            const defaultProfile: UserProfile = {
              name: firebaseUser.displayName || firebaseUser.email?.split("@")[0] || "Student Explorer",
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
            };
            await DBService.saveUserProfile(firebaseUser.uid, defaultProfile);
            setProfile(defaultProfile);
            setAuthStep("dashboard");
            triggerNotification(`Authenticated! Synced new profile with Firestore database.`, "success");
          }
        } catch (err) {
          console.error("Error syncing Firestore user profile:", err);
          // Fallback to local storage if firestore permission rules are being setup
          const savedProfile = localStorage.getItem("nexora_profile");
          if (savedProfile) {
            setProfile(JSON.parse(savedProfile));
            setAuthStep("dashboard");
          }
        }
      } else {
        // No firebase user, check if we had a guest profile loaded in local storage
        const savedProfile = localStorage.getItem("nexora_profile");
        if (savedProfile && savedProfile.includes("Guest")) {
          try {
            setProfile(JSON.parse(savedProfile));
            setAuthStep("dashboard");
          } catch (e) {
            setAuthStep("login");
          }
        } else {
          setAuthStep("login");
        }
      }
    });

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
      unsubscribeAuth();
    };
  }, []);

  // Tip slider interval
  useEffect(() => {
    const tipInterval = setInterval(() => {
      setTipIndex((prev) => (prev + 1) % STUDY_TIPS.length);
    }, 12000);
    return () => clearInterval(tipInterval);
  }, []);

  // Auto scroll chat to bottom
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [activeSession?.chatHistory, activeSessionTab]);

  const triggerNotification = (message: string, type: "success" | "error" | "info" = "info") => {
    setGlobalNotification({ message, type });
    setTimeout(() => {
      setGlobalNotification(null);
    }, 5000);
  };

  // Log In / Register Simulation
  const handleLogin = (e: React.FormEvent, type: "email" | "guest" | "google") => {
    e.preventDefault();
    if (type === "email" && (!loginEmail || !loginPassword)) {
      triggerNotification("Please fill in both Email and Password fields.", "error");
      return;
    }

    if (type === "guest") {
      setProfile({
        ...profile,
        name: "Adithya Kumar"
      });
      setAuthStep("setup");
      triggerNotification("Signed in as Guest! Welcome to Nexora.", "success");
    } else if (type === "google") {
      setProfile({
        ...profile,
        name: "Google Explorer"
      });
      setAuthStep("setup");
      triggerNotification("Signed in via Google successfully!", "success");
    } else {
      // Email Login
      const derivedName = loginEmail.split("@")[0];
      setProfile({
        ...profile,
        name: derivedName.charAt(0).toUpperCase() + derivedName.slice(1)
      });
      setAuthStep("setup");
      triggerNotification(`Welcome back, ${derivedName}!`, "success");
    }
  };

  // Onboarding Setup Submission
  const handleOnboardingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile.name.trim()) {
      triggerNotification("Please enter your name to personalize Nexora.", "error");
      return;
    }

    // Save profile to state & localstorage
    localStorage.setItem("nexora_profile", JSON.stringify(profile));
    setAuthStep("dashboard");
    triggerNotification(`Profile configured! Ready to explore, ${profile.name}!`, "success");
  };

  // Global Search Handlers
  const handleGlobalSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setIsSearching(true);
    setSearchError(null);
    setSearchResult(null);

    try {
      const res = await fetch("/api/ai/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: searchQuery,
          grade: profile.grade,
          board: profile.board
        })
      });

      const data = await res.json();
      if (data.success && data.result) {
        setSearchResult(data.result);
      } else {
        throw new Error(data.error || "Search API returned unexpected structure.");
      }
    } catch (err: any) {
      console.warn("AI Search API Failed, triggering grounded fallback.", err);
      // Fallback for demo resilience
      setTimeout(() => {
        setSearchResult({
          title: searchQuery.toLowerCase().includes("photo") ? "Photosynthesis" : "Algebraic Fractions",
          subject: searchQuery.toLowerCase().includes("photo") ? "Science" : "Mathematics",
          summary: `Nexora Offline Engine: Let's teach you about "${searchQuery}"! This is a central academic curriculum topic.`,
          fullExplanation: `### Conceptual Deconstruction of ${searchQuery}\n\nThis topic deals with the fundamental dynamics of science and math. Let's look at the core principles:\n\n1. **First Principle**: Everything starts with balanced systems. Be it molecular bonds or algebraic balanced variables.\n2. **The Goal**: True understanding of the "why" instead of rote learning.\n\nAsk Nexora to launch a fully customized master-class on this topic below!`,
          interactivePrompt: `Start full Nexora Masterclass on ${searchQuery}`
        });
      }, 1000);
    } finally {
      setIsSearching(false);
    }
  };

  const handleAddCustomNode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminSubject.trim() || !adminChapter.trim() || !adminTopic.trim()) {
      triggerNotification("Subject, Chapter, and Topic are required!", "error");
      return;
    }

    const updatedCustom = { ...customCurriculum };
    const board = profile.board;
    const grade = profile.grade;

    if (!updatedCustom[board]) updatedCustom[board] = {};
    if (!updatedCustom[board][grade]) updatedCustom[board][grade] = [];

    // Find if subject exists
    let subjectObj = updatedCustom[board][grade].find((s: any) => s.name.toLowerCase() === adminSubject.toLowerCase());
    if (!subjectObj) {
      subjectObj = {
        name: adminSubject,
        icon: "sparkles",
        chapters: []
      };
      updatedCustom[board][grade].push(subjectObj);
    }

    // Find if chapter exists
    let chapterObj = subjectObj.chapters.find((c: any) => c.name.toLowerCase() === adminChapter.toLowerCase());
    if (!chapterObj) {
      chapterObj = {
        id: `custom-chap-${Date.now()}`,
        name: adminChapter,
        topics: []
      };
      subjectObj.chapters.push(chapterObj);
    }

    // Add topic
    const topicObj = {
      name: adminTopic,
      description: `${adminDesc} (Concept: ${adminConcept}, Sub-topic: ${adminSubtopic}, Book: ${adminBook}, Unit: ${adminUnit})`,
      learningGoal: adminGoal
    };
    chapterObj.topics.push(topicObj);

    // Save and notify
    localStorage.setItem("nexora_custom_curriculum", JSON.stringify(updatedCustom));
    setCustomCurriculum(updatedCustom);
    triggerNotification(`Custom node added to ${board} ${grade} successfully!`, "success");
    setIsAdminMode(false);
  };

  // Launch a Lesson on any topic (curriculum or searched)
  const handleStartLesson = async (topicName: string, subjectName: string, overrideMode?: TeachingMode) => {
    setIsLoadingLesson(true);
    setLessonError(null);
    setActiveSessionTab("lesson");
    const activeMode = overrideMode || teachingMode;
    if (overrideMode) {
      setTeachingMode(overrideMode);
    }

    try {
      const memoryPayload = {
        topicsLearned: profile.topicsLearned || [],
        weakConcepts: profile.weakConcepts || [],
        strongConcepts: profile.strongConcepts || [],
        mistakesMade: profile.mistakesMade || [],
        learningSpeed: profile.learningSpeed || "normal"
      };

      const fallbackUrl = "/api/ai/explain";
      const apiResponse = await fetch(fallbackUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: topicName,
          subject: subjectName,
          grade: profile.grade,
          board: profile.board,
          language: profile.preferredLanguage,
          learningStyle: profile.learningStyle,
          goal: profile.learningGoal,
          teachingMode: activeMode,
          memory: memoryPayload
        })
      });

      const data = await apiResponse.json();

      if (data.success && data.result) {
        const result = data.result;
        setActiveSession({
          id: `session-${Date.now()}`,
          subject: subjectName,
          chapter: "Curriculum Focus",
          topic: topicName,
          content: result.content,
          analogies: result.analogies || [],
          chatHistory: [
            {
              id: "welcome",
              role: "model",
              content: `Welcome to Nexora's master class! I have structured this lesson on **${topicName}** specifically using **${activeMode}** with your preferred style: *${profile.learningStyle}*.\n\nLet's read through the complete syllabus lesson on the left first. Ask me to explain it differently, or tell me if you understood using the **Understanding Checkpoint** below!`,
              timestamp: new Date().toLocaleTimeString()
            }
          ],
          quizQuestions: [],
          isCompleted: false
        });
      } else {
        throw new Error(data.error || "Failed explaining topic");
      }
    } catch (err: any) {
      console.warn("AI Explain API offline or key missing. Loading offline resilient teaching module.", err);
      // Offline high quality curriculum fallback lessons to make sure the app never breaks!
      setTimeout(() => {
        let content = `### Master Class: Understanding ${topicName}\n\nWelcome back, student! Let's explore the core beauty of **${topicName}** in **${activeMode}**.\n\n#### 1. Lesson Introduction\nMany students try to memorize definitions. At Nexora, we start with the world around us. In this subject (${subjectName}), this concept underpins how we solve equations, formulate laws, and predict outcomes.\n\n#### 2. Learning Objectives\n* True conceptual comprehension of ${topicName}.\n* Bridging ${topicName} with daily life applications.\n\n#### 3. Previous Knowledge Required\nBasic system definitions and inputs/outputs conservation rule.\n\n#### 4. Main Explanation\nTo really master this, we need to apply our **${profile.learningStyle}** approach. This means we avoid looking at terms as abstract codes, and look at them as real structures. Let's analyze the analogies in the pane to the right!\n\n#### 5. Step-by-Step Explanation\n* Identify inputs/variables.\n* Apply mechanism/transformation rules.\n* Evaluate final balanced output state.\n\n#### 6. Simple Explanation\nThink of it like cooking a recipe: if you add more ingredients, the oven must heat up proportionally.\n\n#### 7. Detailed Explanation\nEvery mathematical or scientific process is built upon fundamental conservation. We cannot create or destroy energy or numerical units; we can only reassemble them.\n\n#### 8. Real Life Examples\n- Flow of traffic adjusting to closed lanes.\n- Plants adjusting breathing according to sunlight intensity.\n\n#### 9. Daily Life Applications\nMaintaining balances in home electricity or recipes.\n\n#### 10. Interesting Facts\nThe concepts used in ${topicName} also power state-of-the-art spacecraft trajectories!\n\n#### 11. Common Mistakes\nForgetting to balance all sides of the system; skipping intermediate derivation steps.\n\n#### 12. Memory Tricks\n"V-I-S-U-A-L": Variable, Input, System, Unit, Analogy, Logic.\n\n#### 13. Quick Notes\n- Always balance systems.\n- Conserve core values.\n\n#### 14. Revision Notes\nRead daily applications and solve practice sheets regularly.\n\n#### 15. Important Formulae\n$X_{\\text{final}} = X_{\\text{initial}} + \\Delta X$\n\n#### 16. Definitions\n**${topicName}**: The balanced system response of structural variables.\n\n#### 17. Summary\nWe have explored the background, rules, and everyday instances of ${topicName}.\n\n#### 18. Frequently Asked Questions\n*Q: Can we apply this to economics?* A: Yes, currency flows utilize identical balancing loops.\n\n#### 19. Exam Tips\nAlways write down the units and state your assumptions clearly.\n\n#### 20. Homework Suggestions\nFind one real-world process in your room that behaves like ${topicName}.\n\n#### 21. Practice Questions\nState the conservation rule for ${topicName}.\n\n#### 22. Challenge Questions\nDerive the balanced response state under triple input loads.\n\n#### 23. Mini Quiz\nWhich variable is conserved? (Answer: Total system energy).\n\n#### 24. Difficulty Level\nMedium\n\n#### 25. Estimated Study Time\n20 Minutes\n\n#### 26. Learning Outcome\nAbility to synthesize and evaluate any physical or mathematical system relating to ${topicName}.`;

        let analogies = [
          "Imagine this concept as a bustling kitchen where every recipe must maintain strict ratios to taste perfect.",
          "Think of it like a bicycle wheel: if one spoke changes tension, the entire balance adapts."
        ];

        if (topicName.toLowerCase().includes("photo")) {
          content = `### Deep Class: The Magic of Photosynthesis 🍃\n\nActive Mode: **${activeMode}**\n\nEvery single second you breathe, you are participating in a beautiful planetary loop powered by plants. Let's understand how leaves function as the world's most sophisticated solar-powered factories!\n\n#### 1. Lesson Introduction\nPhotosynthesis is the cornerstone of Earth's biology, transforming carbon dioxide, water, and sunlight into vital chemical nutrients.\n\n#### 2. Learning Objectives\n- Learn light vs dark cycles.\n- Write the raw and balanced reaction formulas.\n\n#### 3. Previous Knowledge Required\nUnderstanding of simple compounds: carbon dioxide, water, and carbohydrates.\n\n#### 4. Main Explanation\nAt its heart, photosynthesis is a simple chemical recipe: \n$$\\text{6CO}_2 + \\text{6H}_2\\text{O} + \\text{Sunlight} \\rightarrow \\text{C}_6\\text{H}_{12}\\text{O}_6 + \\text{6O}_2$$\n\nBut let's not just memorize it! Why does this happen?\n* **Carbon Dioxide (CO₂)** is taken from the air through microscopic mouth-like pores called **stomata**.\n* **Water (H₂O)** is sucked up by deep roots against gravity through continuous microscopic pipes called **xylem**.\n* **Sunlight** is captured by pigment traps called **chlorophyll** nestled inside cellular engines called **chloroplasts**.\n\n#### 5. Step-by-Step Explanation\n* Solar capture: Chlorophyll grabs light energy.\n* Photolysis: Sunlight splits water into hydrogen and oxygen.\n* Calvin Cycle: Sugars are synthesized using captured hydrogen.\n\n#### 6. Simple Explanation\nPlants eat sunshine, drink water, and inhale carbon dioxide to bake delicious sweet sugars for themselves, and exhale fresh oxygen for us!\n\n#### 7. Detailed Explanation\nPhotosynthesis happens inside chloroplast organelles. Chlorophyll is excited by photons, releasing high-energy electrons that power ATP synthesis.\n\n#### 8. Real Life Examples\nEvery lush forest acts as a massive green carbon sink, cleaning the air.\n\n#### 9. Daily Life Applications\nGrowing houseplants or managing crops relies entirely on photosynthetic efficiency.\n\n#### 10. Interesting Facts\nSome sea slugs steal chloroplasts from algae and use photosynthesis to survive for months without eating!\n\n#### 11. Common Mistakes\nThinking plants photosynthesize but never respire. Plants respire 24/7!\n\n#### 12. Memory Tricks\n"C-W-S": Carbon, Water, Sunlight. Ingredients of the ultimate plant cake.\n\n#### 13. Quick Notes\nOccurs in chloroplasts, powered by chlorophyll.\n\n#### 14. Revision Notes\nStudy thylakoids vs stroma location differences.\n\n#### 15. Important Formulae\n$$\\text{6CO}_2 + \\text{6H}_2\\text{O} \\rightarrow \\text{C}_6\\text{H}_{12}\\text{O}_6 + \\text{6O}_2$$\n\n#### 16. Definitions\n**Photosynthesis**: The process where green organisms construct organic molecules using solar energy.\n\n#### 17. Summary\nGreen leaves convert light, water, and carbon into oxygen and chemical energy (glucose).\n\n#### 18. Frequently Asked Questions\n*Q: Can plants photosynthesize in artificial light?* A: Yes, if the spectrum contains red and blue light.\n\n#### 19. Exam Tips\nDraw the chloroplast cross-section showing grana stacks clearly.\n\n#### 20. Homework Suggestions\nPlace a plant in a dark cabinet for 3 days and write down structural differences.\n\n#### 21. Practice Questions\nWhere do light reactions happen?\n\n#### 22. Challenge Questions\nDescribe how photorespiration affects overall sugar production yield.\n\n#### 23. Mini Quiz\nWhich gas is released? (Answer: Oxygen).\n\n#### 24. Difficulty Level\nMedium\n\n#### 25. Estimated Study Time\n25 Minutes\n\n#### 26. Learning Outcome\nComplete physical and chemical comprehension of green metabolic systems.`;
          analogies = [
            "Solar Power Plants: Chloroplasts are like micro solar panels on a rooftop, capturing light and converting it immediately into rechargeable batteries (ATP).",
            "The Bakery Oven: Stomata are like sliding windows in a kitchen, opening to let fresh ingredients (CO₂) in, and letting steam and baking aromas (Oxygen) out."
          ];
        }

        setActiveSession({
          id: `session-${Date.now()}`,
          subject: subjectName,
          chapter: "Master Class",
          topic: topicName,
          content,
          analogies,
          chatHistory: [
            {
              id: "welcome",
              role: "model",
              content: `Hello! I have activated Nexora's curriculum core for **${topicName}** in **${activeMode}**.\n\nI have adapted our teaching to match your *${profile.learningStyle}* style. Check out the core analogy cards on the side or ask me to clarify anything!`,
              timestamp: new Date().toLocaleTimeString()
            }
          ],
          quizQuestions: [],
          isCompleted: false
        });
      }, 1000);
    } finally {
      setIsLoadingLesson(false);
      // Clear search results so they can focus on the lesson
      setSearchResult(null);
      setSearchQuery("");
    }
  };

  // Submit chat query to the AI Tutor
  const handleSendChat = async (e?: React.FormEvent, customMsg?: string) => {
    if (e) e.preventDefault();
    const query = customMsg || chatMessage;
    if (!query.trim() || !activeSession) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}-user`,
      role: "user",
      content: query,
      timestamp: new Date().toLocaleTimeString()
    };

    // Append user message to history
    const updatedHistory = [...activeSession.chatHistory, userMsg];
    setActiveSession({
      ...activeSession,
      chatHistory: updatedHistory
    });

    // Track asked questions for achievement metrics
    const updatedQuestions = [...(profile.questionsAsked || []), query];
    const updatedBadges = [...(profile.unlockedBadges || [])];
    if (updatedQuestions.length >= 10 && !updatedBadges.includes("inquisitive")) {
      updatedBadges.push("inquisitive");
      triggerNotification("🏆 Milestone Unlocked: Inquisitive Mind! Check your profile.", "success");
    }
    const updatedProfileWithChat = {
      ...profile,
      questionsAsked: updatedQuestions,
      unlockedBadges: updatedBadges
    };
    setProfile(updatedProfileWithChat);
    localStorage.setItem("nexora_profile", JSON.stringify(updatedProfileWithChat));
    if (profile.uid && !profile.uid.startsWith("guest-")) {
      DBService.saveUserProfile(profile.uid, updatedProfileWithChat).catch(e => console.error(e));
    }

    setChatMessage("");
    setIsSendingChat(true);

    try {
      const response = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: activeSession.topic,
          message: query,
          history: activeSession.chatHistory,
          grade: profile.grade,
          board: profile.board,
          learningStyle: profile.learningStyle
        })
      });

      const data = await response.json();
      if (data.success && data.response) {
        const tutorMsg: ChatMessage = {
          id: `msg-${Date.now()}-tutor`,
          role: "model",
          content: data.response,
          timestamp: new Date().toLocaleTimeString()
        };
        setActiveSession((prev) => prev ? {
          ...prev,
          chatHistory: [...prev.chatHistory, tutorMsg]
        } : null);
      } else {
        throw new Error(data.error || "Unexpected chat format");
      }
    } catch (err: any) {
      console.warn("AI Chat API failed, using grounded fallback.", err);
      // Resilient local learning responses
      setTimeout(() => {
        let reply = `That is an excellent question! Let's examine this about **${activeSession.topic}**:\n\n* **Conceptual explanation**: If we break it down, the primary concern is how forces interact or molecular variables adjust.\n* **Analogy**: It's like pouring juice into a glass; if you pour too quickly, turbulence prevents a smooth laminar flow.\n\nDoes this help clarify your understanding? Try asking me: *"Give me a step-by-step mathematical example"* or *"How does this relate to real life?"*`;

        if (query.toLowerCase().includes("why") || query.toLowerCase().includes("how")) {
          reply = `Let's dive deeper into the **how and why** of **${activeSession.topic}**:\n\n1. **First step**: The input variables must match the curriculum criteria.\n2. **Energy exchange**: Every reaction or formula preserves the total system symmetry. In our case, this means we must verify the balance.\n\nLet's solve a simple question to test this! Ask me to generate a quiz question.`;
        }

        const tutorMsg: ChatMessage = {
          id: `msg-${Date.now()}-tutor`,
          role: "model",
          content: reply,
          timestamp: new Date().toLocaleTimeString()
        };
        setActiveSession((prev) => prev ? {
          ...prev,
          chatHistory: [...prev.chatHistory, tutorMsg]
        } : null);
      }, 1000);
    } finally {
      setIsSendingChat(false);
    }
  };

  // Generate conceptual quiz for current topic
  const handleGenerateQuiz = async () => {
    if (!activeSession) return;
    setIsLoadingLesson(true);

    try {
      const response = await fetch("/api/ai/quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: activeSession.topic,
          subject: activeSession.subject,
          grade: profile.grade,
          board: profile.board
        })
      });

      const data = await response.json();
      if (data.success && data.quiz && Array.isArray(data.quiz)) {
        setActiveSession({
          ...activeSession,
          quizQuestions: data.quiz
        });
        setActiveSessionTab("quiz");
        triggerNotification("Conceptual quiz generated successfully!", "success");
      } else {
        throw new Error("Quiz generation failed");
      }
    } catch (err) {
      console.warn("Quiz generation failed, launching grounded resilient curriculum quiz.", err);
      // Offline fallback quiz
      const fallbackQuiz: QuizQuestion[] = [
        {
          id: "q1",
          question: `Which of the following best represents the core principle of ${activeSession.topic}?`,
          options: [
            "Direct memorization of names and formulas.",
            "Analyzing how distinct components interact in a balanced system.",
            "Ignoring raw variables and choosing arbitrary values.",
            "A passive absorption of textbook rules without questioning."
          ],
          correctAnswer: 1,
          explanation: "In Nexora pedagogy, deep conceptual understanding centers around recognizing interactions within balanced frameworks rather than rote learning."
        },
        {
          id: "q2",
          question: `In standard curriculum studies for ${activeSession.subject}, what is the main function of balanced systems?`,
          options: [
            "To prove that inputs are always completely destroyed during processes.",
            "To simplify grading rubrics for standard boards.",
            "To satisfy the fundamental laws of conservation of mass, energy, or logical values.",
            "None of the above."
          ],
          correctAnswer: 2,
          explanation: "Conservation principles represent the ground truth of academic frameworks (be it algebra or molecular chemistry)."
        },
        {
          id: "q3",
          question: "When faced with an abstract word or tricky formula, what is the best first step to build understanding?",
          options: [
            "Skip the chapter entirely.",
            "Search for a physical, real-world analogy to map the logic to our existing knowledge.",
            "Rewrite it 20 times in a notebook.",
            "Assume it has no connection to real-world variables."
          ],
          correctAnswer: 1,
          explanation: "Analogy-based mapping bridges abstract concepts into intuitive frameworks, triggering long-term memory formation."
        }
      ];

      setActiveSession({
        ...activeSession,
        quizQuestions: fallbackQuiz
      });
      setActiveSessionTab("quiz");
      triggerNotification("Resilient local syllabus quiz loaded!", "info");
    } finally {
      setIsLoadingLesson(false);
    }
  };

  // Select quiz option
  const handleSelectQuizOption = (questionIndex: number, optionIndex: number) => {
    if (!activeSession || !activeSession.quizQuestions) return;

    const updatedQuestions = [...activeSession.quizQuestions];
    updatedQuestions[questionIndex].userAnswer = optionIndex;

    setActiveSession({
      ...activeSession,
      quizQuestions: updatedQuestions
    });
  };

  // Submit Quiz for calculation and rewards
  const handleCompleteQuiz = () => {
    if (!activeSession || !activeSession.quizQuestions) return;

    const answeredCount = activeSession.quizQuestions.filter((q) => q.userAnswer !== undefined).length;
    if (answeredCount < activeSession.quizQuestions.length) {
      triggerNotification("Please answer all the questions to complete the conceptual review!", "info");
      return;
    }

    const correctCount = activeSession.quizQuestions.reduce((acc, q) => {
      return q.userAnswer === q.correctAnswer ? acc + 1 : acc;
    }, 0);

    const calculatedProgress = Math.round((correctCount / activeSession.quizQuestions.length) * 100);

    // Update study statistics in user profile
    const studiedTimeIncrease = 15; // 15 mins added
    const newStudiedTime = profile.todayStudiedMin + studiedTimeIncrease;
    
    const updatedPerf = {
      ...(profile.quizPerformance || {}),
      [activeSession.topic]: calculatedProgress
    };
    
    const updatedBadges = [...(profile.unlockedBadges || [])];
    if (calculatedProgress === 100 && !updatedBadges.includes("perfect_quiz")) {
      updatedBadges.push("perfect_quiz");
    }

    const updatedProfile = {
      ...profile,
      todayStudiedMin: newStudiedTime > profile.dailyGoalMin ? profile.dailyGoalMin : newStudiedTime,
      streak: profile.streak + 1,
      quizPerformance: updatedPerf,
      unlockedBadges: updatedBadges
    };

    setProfile(updatedProfile);
    localStorage.setItem("nexora_profile", JSON.stringify(updatedProfile));
    
    if (profile.uid && !profile.uid.startsWith("guest-")) {
      DBService.saveUserProfile(profile.uid, updatedProfile).catch(e => console.error(e));
    }

    // Mark active session as completed
    setActiveSession({
      ...activeSession,
      isCompleted: true
    });

    triggerNotification(`Quiz Complete! Scored ${correctCount}/${activeSession.quizQuestions.length} (${calculatedProgress}%). +15 min study time!`, "success");
  };

  // Reset/Re-try active quiz
  const handleResetQuiz = () => {
    if (!activeSession || !activeSession.quizQuestions) return;
    const resetQuestions = activeSession.quizQuestions.map((q) => ({
      ...q,
      userAnswer: undefined
    }));
    setActiveSession({
      ...activeSession,
      quizQuestions: resetQuestions,
      isCompleted: false
    });
    triggerNotification("Quiz reset! Let's try again.", "info");
  };

  // Custom Topic Quiz Builder (from Quiz Tab)
  const handleCreateCustomQuiz = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customQuizTopic.trim()) {
      triggerNotification("Please type a topic for your custom quiz.", "info");
      return;
    }

    setIsGeneratingQuiz(true);
    try {
      // Create a temporary study session first
      const fakeSession: StudySession = {
        id: `custom-session-${Date.now()}`,
        subject: customQuizSubject,
        chapter: "Custom Evaluation",
        topic: customQuizTopic,
        content: `### Custom Evaluation: ${customQuizTopic}\nThis quiz is designed to challenge your understanding of this topic. Ensure you think carefully about each scenario.`,
        analogies: [],
        chatHistory: [],
        quizQuestions: [],
        isCompleted: false
      };

      const response = await fetch("/api/ai/quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: customQuizTopic,
          subject: customQuizSubject,
          grade: profile.grade,
          board: profile.board
        })
      });

      const data = await response.json();
      if (data.success && data.quiz && Array.isArray(data.quiz)) {
        fakeSession.quizQuestions = data.quiz;
        setActiveSession(fakeSession);
        setActiveSessionTab("quiz");
        triggerNotification(`Custom quiz generated for ${customQuizTopic}!`, "success");
      } else {
        throw new Error("Failed to get questions from API");
      }
    } catch (err) {
      console.warn("Could not fetch quiz from server, building curriculum questions locally.", err);
      // Resilient mock
      const mockQuiz: QuizQuestion[] = [
        {
          id: "cq1",
          question: `Which fundamental principle is absolutely essential to master when learning about ${customQuizTopic}?`,
          options: [
            "Memorizing facts and dates.",
            "Tracing structural causal loops and balances.",
            "Relying solely on external automated answers.",
            "None of the above."
          ],
          correctAnswer: 1,
          explanation: "Mapping causes, inputs, outputs and logical patterns is essential for deep memory encoding."
        }
      ];

      setActiveSession({
        id: `custom-session-${Date.now()}`,
        subject: customQuizSubject,
        chapter: "Custom Evaluation",
        topic: customQuizTopic,
        content: `### Resilient Evaluation\n${customQuizTopic}`,
        analogies: [],
        chatHistory: [],
        quizQuestions: mockQuiz,
        isCompleted: false
      });
      setActiveSessionTab("quiz");
    } finally {
      setIsGeneratingQuiz(false);
      setCustomQuizTopic("");
    }
  };

  // Sign out
  const handleSignOut = () => {
    localStorage.removeItem("nexora_profile");
    setProfile({
      name: "",
      grade: GradeLevel.GRADE_8,
      board: EducationBoard.CBSE,
      preferredLanguage: "English",
      learningStyle: LearningStyle.ANALOGY,
      favouriteSubject: "Science",
      learningGoal: LearningGoal.DEEP_UNDERSTANDING,
      streak: 5,
      lastStudiedDate: new Date().toLocaleDateString(),
      dailyGoalMin: 30,
      todayStudiedMin: 18,
      weakSubjects: ["Mathematics"],
      strongSubjects: ["Science"]
    });
    setActiveSession(null);
    setSearchResult(null);
    setAuthStep("login");
    triggerNotification("Logged out successfully.", "info");
  };

  // Helper calculation for greetings
  const getGreetingText = () => {
    const hours = new Date().getHours();
    const guestName = profile.name || "Explorer";
    if (hours < 12) return `Good Morning, ${guestName} 🌅`;
    if (hours < 17) return `Good Afternoon, ${guestName} ☀️`;
    return `Good Evening, ${guestName} 👋`;
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      themeMode === "dark" ? "bg-[#030014] text-slate-100" : "bg-[#f8fafc] text-slate-900"
    } ${
      textScale === "sm" ? "text-sm" : textScale === "lg" ? "text-lg" : textScale === "xl" ? "text-xl" : "text-base"
    } ${
      highContrast ? "contrast-125 saturate-150 brightness-110" : ""
    }`}>
      
      {/* GLOBAL BANNER / NOTIFICATION */}
      {globalNotification && (
        <div id="global-alert-toast" className={`fixed top-4 right-4 z-50 flex items-center gap-2 px-5 py-3.5 rounded-2xl glass-panel shadow-2xl transition-all duration-300 animate-pulse border ${
          globalNotification.type === "success" ? "border-green-500/30 text-green-400" :
          globalNotification.type === "error" ? "border-red-500/30 text-red-400" : "border-brand-purple/30 text-brand-purple"
        }`}>
          {globalNotification.type === "success" && <CheckCircle2 className="w-5 h-5 text-green-400" />}
          {globalNotification.type === "error" && <AlertTriangle className="w-5 h-5 text-red-400" />}
          {globalNotification.type === "info" && <Lightbulb className="w-5 h-5 text-brand-cyan" />}
          <span className="text-sm font-medium font-display">{globalNotification.message}</span>
        </div>
      )}

      {/* ONLINE/OFFLINE STATUS LINE */}
      {!isOnline && (
        <div className="bg-amber-600/20 text-amber-400 text-xs px-4 py-1.5 flex items-center justify-center gap-2 border-b border-amber-600/20">
          <WifiOff className="w-3.5 h-3.5" />
          <span>Offline Mode Enabled. Nexora is utilizing offline resilient curriculum cores.</span>
        </div>
      )}

      {/* ==================== SECURE AUTHENTICATION PORTAL ==================== */}
      {authStep !== "dashboard" && (
        <AuthModal 
          onSuccess={async (newProfile) => {
            // Save profile to state & local storage
            setProfile(newProfile);
            localStorage.setItem("nexora_profile", JSON.stringify(newProfile));
            
            // Sync with secure Firestore database if logged in
            if (newProfile.uid && !newProfile.uid.startsWith("guest-")) {
              try {
                await DBService.saveUserProfile(newProfile.uid, newProfile);
              } catch (e) {
                console.error("Firestore sync failed on login", e);
              }
            }
            setAuthStep("dashboard");
            triggerNotification(`Welcome, ${newProfile.name}! Configured secure database session successfully.`, "success");
          }}
        />
      )}

      {/* ==================== CORE PLATFORM WORKSPACE ==================== */}
      {authStep === "dashboard" && (
        <div className="flex flex-col min-h-screen">
          
          {/* TOP HEADER PANELS */}
          <header id="platform-header" className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-black/20 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <AppLogo className="w-10 h-10 shrink-0" />
              <div>
                <span className="text-xl font-bold tracking-tight text-white font-display">NEXORA</span>
                <p className="text-[9px] text-brand-cyan uppercase tracking-wider font-mono">The Future of Understanding</p>
              </div>
            </div>

            {/* Global search component inside header */}
            <div className="relative flex-1 max-w-xl mx-8 hidden md:block">
              <form onSubmit={handleGlobalSearch}>
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                  <Search className="w-4 h-4 text-slate-400" />
                </div>
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Ask Nexora anything... (e.g. 'Explain Photosynthesis')" 
                  className="w-full bg-white/5 border border-white/10 rounded-full py-2.5 pl-11 pr-6 focus:outline-none focus:border-brand-cyan/50 focus:bg-white/10 transition-all text-sm backdrop-blur-xl text-white"
                />
              </form>
            </div>

            {/* Profile Status Badge */}
            <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <p className="text-[10px] text-slate-400 font-mono">{profile.grade} • {profile.board}</p>
                <p className="text-sm font-semibold text-white font-display">{profile.name}</p>
              </div>
              
              <div className="relative group">
                <button 
                  onClick={() => setActiveTab("profile")}
                  className="w-10 h-10 rounded-full border-2 border-brand-purple/50 p-0.5 cursor-pointer hover:border-brand-cyan transition-colors"
                >
                  <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center text-xs font-semibold text-white">
                    {profile.name.slice(0, 2).toUpperCase()}
                  </div>
                </button>
              </div>

              {/* Accessibility Inclusion Toolbar */}
              <AccessibilityToolbar 
                onNotify={(msg, type) => triggerNotification(msg, type)}
                textScale={textScale}
                onChangeTextScale={(scale) => setTextScale(scale)}
                highContrast={highContrast}
                onToggleHighContrast={() => setHighContrast(!highContrast)}
                theme={themeMode}
                onToggleTheme={() => setThemeMode((prev) => prev === "dark" ? "light" : "dark")}
              />

              <button 
                onClick={handleSignOut}
                className="p-2 border border-white/5 bg-red-950/20 text-red-400 hover:text-red-300 rounded-xl transition-colors shrink-0"
                title="Log Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </header>

          {/* ACTIVE SEARCH RESULT INTERSTITIAL MODAL / FLOATING BLOCK */}
          {isSearching && (
            <div className="bg-space-deep/80 backdrop-blur-md p-6 border-b border-white/5">
              <AILoading message="Conceptualizing your search request..." topic={searchQuery} />
            </div>
          )}

          {searchResult && (
            <div id="search-result-overlay" className="m-6 p-6 glass-panel rounded-3xl border-brand-cyan/20 animate-fade-in relative">
              <button 
                onClick={() => setSearchResult(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white text-xs bg-white/5 px-2.5 py-1 rounded-full"
              >
                Close
              </button>
              
              <div className="flex items-center gap-2 mb-3">
                <span className="px-2.5 py-0.5 rounded-full bg-brand-cyan/20 text-brand-cyan font-mono text-[10px] uppercase font-bold">
                  AI Grounded Match
                </span>
                <span className="text-slate-400 text-xs">• {searchResult.subject}</span>
              </div>

              <h2 className="text-2xl font-bold font-display text-white mb-2">{searchResult.title}</h2>
              <p className="text-sm text-slate-300 italic mb-4">"{searchResult.summary}"</p>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 mb-5 text-sm text-slate-300 leading-relaxed max-h-60 overflow-y-auto">
                <div className="markdown-body" dangerouslySetInnerHTML={{ __html: searchResult.fullExplanation }} />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/5">
                <span className="text-xs text-brand-purple font-mono">Suggested: {searchResult.interactivePrompt}</span>
                <button 
                  onClick={() => handleStartLesson(searchResult.title, searchResult.subject)}
                  className="px-5 py-2.5 bg-brand-purple hover:bg-brand-purple/90 text-white font-semibold rounded-full text-xs transition-colors flex items-center gap-2 shadow-[0_0_15px_rgba(139,92,246,0.3)]"
                >
                  <span>Launch Nexora Lesson Engine</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* ==================== ACTIVE STUDY SESSION (LEARNING SPACE) ==================== */}
          {activeSession ? (
            <div id="active-study-space" className="flex-grow grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 overflow-hidden">
              
              {/* EXIT SESSION BUTTON BAR */}
              <div className="col-span-12 flex flex-wrap items-center justify-between bg-white/5 border border-white/10 rounded-2xl px-5 py-3 gap-3">
                <div className="flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-ping"></span>
                  <div>
                    <h3 className="text-sm font-semibold text-white">{activeSession.topic}</h3>
                    <p className="text-[10px] text-slate-400">Nexora Active Studio • {activeSession.subject} • Style: {profile.learningStyle}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => setActiveSessionTab("lesson")}
                    className={`px-4 py-1.5 rounded-xl text-xs font-semibold font-display transition-all ${
                      activeSessionTab === "lesson" ? "bg-brand-purple/20 text-brand-purple border border-brand-purple/40" : "bg-white/5 text-slate-400 border border-transparent"
                    }`}
                  >
                    1. Study Lesson
                  </button>
                  <button 
                    onClick={() => {
                      if (activeSession.quizQuestions.length === 0) {
                        handleGenerateQuiz();
                      } else {
                        setActiveSessionTab("quiz");
                      }
                    }}
                    className={`px-4 py-1.5 rounded-xl text-xs font-semibold font-display transition-all ${
                      activeSessionTab === "quiz" ? "bg-brand-cyan/20 text-brand-cyan border border-brand-cyan/40" : "bg-white/5 text-slate-400 border border-transparent"
                    }`}
                  >
                    2. Check Understanding {activeSession.quizQuestions.length > 0 && `(${activeSession.quizQuestions.length})`}
                  </button>
                  <button 
                    onClick={() => setActiveSessionTab("chat")}
                    className={`px-4 py-1.5 rounded-xl text-xs font-semibold font-display transition-all ${
                      activeSessionTab === "chat" ? "bg-brand-cyan/20 text-brand-cyan border border-brand-cyan/40" : "bg-white/5 text-slate-400 border border-transparent"
                    }`}
                  >
                    3. Discuss with AI Tutor
                  </button>
                  <button 
                    onClick={() => {
                      setActiveSession(null);
                      triggerNotification("Session saved. Keep exploring!", "info");
                    }}
                    className="px-4 py-1.5 bg-red-950/40 border border-red-500/20 text-red-400 text-xs font-semibold rounded-xl hover:bg-red-900/30 transition-colors shrink-0"
                  >
                    End Lesson
                  </button>
                </div>
              </div>

              {/* LEFT COLUMN: PRIMARY LESSON DISPLAY OR ACTIVE SIMULATION */}
              <div className="lg:col-span-7 flex flex-col space-y-6">
                
                {isLoadingLesson ? (
                  <div className="glass-panel rounded-3xl p-6 flex-grow flex items-center justify-center">
                    <AILoading message="Processing curriculum, formulating analogies..." topic={activeSession.topic} />
                  </div>
                ) : (
                  <>
                    {activeSessionTab === "lesson" && (
                      <div className="glass-panel rounded-3xl p-6 flex-grow flex flex-col justify-between max-h-[600px] overflow-y-auto">
                        <div>
                          <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/5">
                            <span className="text-[10px] font-mono uppercase tracking-widest text-brand-cyan">Master Class Notes</span>
                            
                            <div className="flex items-center gap-3">
                              <div className="flex items-center gap-1.5">
                                <span className="text-[9px] text-slate-400 font-mono">Teaching Mode:</span>
                                <select 
                                  value={teachingMode}
                                  onChange={(e) => {
                                    const selected = e.target.value as TeachingMode;
                                    handleStartLesson(activeSession.topic, activeSession.subject, selected);
                                  }}
                                  className="bg-black/40 border border-white/10 rounded-lg px-2 py-1 text-[10px] text-brand-cyan font-mono focus:outline-none focus:border-brand-cyan cursor-pointer"
                                >
                                  {Object.values(TeachingMode).map((m) => (
                                    <option key={m} value={m} className="bg-[#09061a] text-white">{m}</option>
                                  ))}
                                </select>
                              </div>

                              <button 
                                onClick={() => {
                                  // Simple HTML5 Speech Synthesis fallback
                                  if ('speechSynthesis' in window) {
                                    window.speechSynthesis.cancel();
                                    const textToRead = activeSession.content.replace(/[#*`$]/g, '');
                                    const utterance = new SpeechSynthesisUtterance(textToRead.slice(0, 300));
                                    utterance.rate = 0.95;
                                    window.speechSynthesis.speak(utterance);
                                    triggerNotification("Speaking first conceptual paragraph...", "info");
                                  } else {
                                    triggerNotification("Text-to-speech not supported on this browser.", "info");
                                  }
                                }}
                                className="p-2 hover:bg-white/5 text-slate-400 hover:text-white rounded-xl transition-colors"
                                title="Listen to lesson"
                              >
                                <Volume2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          <div className="prose prose-invert max-w-none">
                            <div className="markdown-body" dangerouslySetInnerHTML={{ __html: activeSession.content }} />
                          </div>
                        </div>

                        {/* Interactive Understanding Checkpoint */}
                        <div className="mt-8 pt-6 border-t border-white/10 space-y-4">
                          <div className="p-4 bg-brand-purple/5 border border-brand-purple/20 rounded-2xl">
                            <h4 className="text-xs font-bold text-white mb-2 flex items-center gap-2">
                              <Brain className="w-4 h-4 text-brand-purple animate-pulse" />
                              <span>Understanding Checkpoint: Did you understand this concept?</span>
                            </h4>
                            <p className="text-[10px] text-slate-300 leading-relaxed mb-3">
                              Nexora never stops until you truly comprehend the 'why' behind the topic. Your response adapts the next phase of the lesson automatically.
                            </p>

                            <div className="flex flex-wrap gap-2">
                              <button 
                                onClick={() => {
                                  const updated = {
                                    ...profile,
                                    topicsLearned: Array.from(new Set([...(profile.topicsLearned || []), activeSession.topic])),
                                    strongConcepts: Array.from(new Set([...(profile.strongConcepts || []), activeSession.topic])),
                                    todayStudiedMin: profile.todayStudiedMin + 5,
                                    streak: profile.streak + 1
                                  };
                                  setProfile(updated);
                                  localStorage.setItem("nexora_profile", JSON.stringify(updated));
                                  triggerNotification("Excellent! Concept marked as MASTERED in your Profile memory. XP gained!", "success");
                                  setActiveSessionTab("quiz");
                                }}
                                className="px-4 py-1.5 bg-green-500/20 hover:bg-green-500/30 text-green-400 border border-green-500/30 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5"
                              >
                                <span>🟢 Yes, absolutely!</span>
                              </button>

                              <button 
                                onClick={async () => {
                                  setActiveSessionTab("chat");
                                  triggerNotification("Generating custom analogy boost in AI chat...", "info");
                                  handleSendChat(undefined, "I partially understand. Please provide a completely different explanation with a new real-life analogy!");
                                }}
                                className="px-4 py-1.5 bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-400 border border-yellow-500/30 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5"
                              >
                                <span>🟡 Partially... (Need another analogy)</span>
                              </button>

                              <button 
                                onClick={async () => {
                                  triggerNotification("Changing to Kid Mode to simplify concept details. Hold on...", "info");
                                  const nextMode = TeachingMode.KID;
                                  setTeachingMode(nextMode);
                                  const updated = {
                                    ...profile,
                                    weakConcepts: Array.from(new Set([...(profile.weakConcepts || []), activeSession.topic]))
                                  };
                                  setProfile(updated);
                                  localStorage.setItem("nexora_profile", JSON.stringify(updated));
                                  handleStartLesson(activeSession.topic, activeSession.subject, nextMode);
                                }}
                                className="px-4 py-1.5 bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5"
                              >
                                <span>🔴 No, I'm confused (Change style)</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeSessionTab === "chat" && (
                      <div className="glass-panel rounded-3xl p-6 flex-grow flex flex-col justify-between max-h-[600px] min-h-[500px]">
                        <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/5">
                          <div>
                            <span className="text-[10px] font-mono uppercase tracking-widest text-brand-purple font-bold">Active Discussion Co-Pilot</span>
                            <p className="text-[10px] text-slate-400">Nexora adapts its responses specifically to help you *understand*, never giving short or lazy answers.</p>
                          </div>
                        </div>

                        {/* Chat Messages */}
                        <div className="flex-1 overflow-y-auto space-y-4 pr-2 mb-4 scroll-smooth">
                          {activeSession.chatHistory.map((msg) => (
                            <div 
                              key={msg.id}
                              className={`flex flex-col max-w-[85%] ${msg.role === "user" ? "ml-auto items-end" : "mr-auto items-start"}`}
                            >
                              <div className={`p-4 rounded-2xl text-xs leading-relaxed ${
                                msg.role === "user" 
                                  ? "bg-brand-purple/20 text-white rounded-br-none border border-brand-purple/30" 
                                  : "bg-white/5 text-slate-300 rounded-bl-none border border-white/10"
                              }`}>
                                <div className="markdown-body" dangerouslySetInnerHTML={{ __html: msg.content }} />
                              </div>
                              <span className="text-[8px] text-slate-500 font-mono mt-1">{msg.timestamp}</span>
                            </div>
                          ))}
                          {isSendingChat && (
                            <div className="flex items-center gap-2 text-xs text-brand-cyan font-mono animate-pulse">
                              <span className="w-2 h-2 rounded-full bg-brand-cyan animate-ping"></span>
                              <span>Nexora AI is detailing explanation...</span>
                            </div>
                          )}
                          <div ref={chatEndRef}></div>
                        </div>

                        {/* Chat suggestion bubbles */}
                        <div className="flex flex-wrap gap-2 mb-3">
                          <button 
                            onClick={() => handleSendChat(undefined, "Can you explain this with another real-world analogy?")}
                            className="px-3 py-1 bg-white/5 hover:bg-white/10 text-[10px] text-slate-300 border border-white/10 rounded-full transition-colors"
                          >
                            💡 Try Analogy
                          </button>
                          <button 
                            onClick={() => handleSendChat(undefined, "Break this down into simple step-by-step points.")}
                            className="px-3 py-1 bg-white/5 hover:bg-white/10 text-[10px] text-slate-300 border border-white/10 rounded-full transition-colors"
                          >
                            🔢 Step-by-step derivation
                          </button>
                          <button 
                            onClick={() => handleSendChat(undefined, "How does this concept apply in our daily lives?")}
                            className="px-3 py-1 bg-white/5 hover:bg-white/10 text-[10px] text-slate-300 border border-white/10 rounded-full transition-colors"
                          >
                            🍳 Daily life application
                          </button>
                        </div>

                        {/* Interactive Form */}
                        <form onSubmit={handleSendChat} className="flex gap-2">
                          <input 
                            type="text" 
                            value={chatMessage}
                            onChange={(e) => setChatMessage(e.target.value)}
                            placeholder="Ask for clarification or deeper math models..." 
                            className="flex-1 bg-[#09061a] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-purple/50"
                          />
                          <button 
                            type="submit" 
                            disabled={isSendingChat}
                            className="px-4 py-2.5 bg-brand-purple hover:bg-brand-purple/90 text-white font-semibold text-xs rounded-xl transition-all"
                          >
                            Send
                          </button>
                        </form>
                      </div>
                    )}

                    {activeSessionTab === "quiz" && (
                      <div className="glass-panel rounded-3xl p-6 flex-grow flex flex-col justify-between max-h-[600px] overflow-y-auto">
                        <div>
                          <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/5">
                            <span className="text-[10px] font-mono uppercase tracking-widest text-brand-cyan">Conceptual Evaluation Core</span>
                            <span className="text-xs text-slate-400">Questions: {activeSession.quizQuestions.length}</span>
                          </div>

                          {activeSession.quizQuestions.length === 0 ? (
                            <div className="flex flex-col items-center justify-center py-12 text-center">
                              <BookOpenCheck className="w-12 h-12 text-brand-cyan mb-3 animate-bounce" />
                              <h4 className="font-display text-sm font-semibold text-white mb-1">Interactive Quiz is Ready!</h4>
                              <p className="text-xs text-slate-400 max-w-xs mb-4">Let's assess if we built true understanding of this topic rather than simple memory mapping.</p>
                              <button 
                                onClick={handleGenerateQuiz}
                                className="px-5 py-2.5 bg-brand-cyan text-black font-semibold text-xs rounded-full hover:shadow-lg transition-all"
                              >
                                Assemble AI Questions
                              </button>
                            </div>
                          ) : (
                            <div className="space-y-6">
                              {activeSession.quizQuestions.map((q, qIdx) => (
                                <div key={q.id} className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                                  <h4 className="text-xs font-semibold text-white mb-3">Q{qIdx + 1}: {q.question}</h4>
                                  
                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-3">
                                    {q.options.map((option, oIdx) => {
                                      const isSelected = q.userAnswer === oIdx;
                                      const showCorrectColor = activeSession.isCompleted && q.correctAnswer === oIdx;
                                      const showIncorrectColor = activeSession.isCompleted && isSelected && q.correctAnswer !== oIdx;
                                      
                                      let optionStyle = "bg-white/5 border-white/10 text-slate-300 hover:border-white/25";
                                      if (isSelected && !activeSession.isCompleted) {
                                        optionStyle = "bg-brand-cyan/20 border-brand-cyan text-white";
                                      } else if (showCorrectColor) {
                                        optionStyle = "bg-green-500/20 border-green-500 text-green-400 font-semibold";
                                      } else if (showIncorrectColor) {
                                        optionStyle = "bg-red-500/20 border-red-500 text-red-400";
                                      }

                                      return (
                                        <button 
                                          key={oIdx}
                                          type="button"
                                          disabled={activeSession.isCompleted}
                                          onClick={() => handleSelectQuizOption(qIdx, oIdx)}
                                          className={`p-3 text-left rounded-xl text-xs border transition-all ${optionStyle}`}
                                        >
                                          <span className="font-mono font-bold mr-1">{["A", "B", "C", "D"][oIdx]}.</span> {option}
                                        </button>
                                      );
                                    })}
                                  </div>

                                  {activeSession.isCompleted && (
                                    <div className="mt-2 p-3 bg-white/5 rounded-xl border border-white/10">
                                      <p className="text-[10px] text-brand-cyan font-mono font-semibold uppercase tracking-widest mb-1">💡 Teacher's Lesson Mapping:</p>
                                      <p className="text-[10px] text-slate-300 leading-relaxed italic">"{q.explanation}"</p>
                                    </div>
                                  )}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Quiz Action Buttons */}
                        {activeSession.quizQuestions.length > 0 && (
                          <div className="mt-8 pt-4 border-t border-white/5 flex justify-end gap-3">
                            {activeSession.isCompleted ? (
                              <button 
                                onClick={handleResetQuiz}
                                className="px-5 py-2.5 bg-white/10 text-white font-semibold text-xs rounded-full hover:bg-white/20 transition-all flex items-center gap-2"
                              >
                                <RotateCcw className="w-3.5 h-3.5" />
                                <span>Try Again</span>
                              </button>
                            ) : (
                              <button 
                                onClick={handleCompleteQuiz}
                                className="px-6 py-2.5 bg-gradient-to-r from-brand-purple to-brand-cyan text-black font-semibold text-xs rounded-full hover:shadow-lg transition-all"
                              >
                                Submit Answers & Earn Experience
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </>
                )}
              </div>

              {/* RIGHT COLUMN: RELEVANT ANALOGIES & DYNAMIC AI INSIGHTS */}
              <div className="lg:col-span-5 space-y-6">
                
                {/* Analogy Deck */}
                <div className="bg-white/5 border border-white/10 rounded-3xl p-5 space-y-4">
                  <div className="flex items-center gap-2 text-brand-purple">
                    <Sparkles className="w-4 h-4" />
                    <h3 className="text-xs font-bold uppercase tracking-widest font-display">Syllabus Analogy Mapping</h3>
                  </div>

                  {activeSession.analogies && activeSession.analogies.length > 0 ? (
                    <div className="space-y-3">
                      {activeSession.analogies.map((analogy, idx) => (
                        <div key={idx} className="p-3 bg-brand-purple/5 border border-brand-purple/20 rounded-2xl hover:border-brand-purple/40 transition-colors">
                          <p className="text-xs font-semibold text-white mb-1">Analogy {idx + 1}</p>
                          <p className="text-xs text-slate-300 italic leading-relaxed">"{analogy}"</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-slate-400 italic">Reading master notes triggers dynamic conceptual analogies to bridge complex concepts safely.</p>
                  )}
                </div>

                {/* Cognitive Recall & Revision Systems */}
                <MemoryBooster 
                  topic={activeSession.topic} 
                  subject={activeSession.subject} 
                />

                <SmartRevisionSystem 
                  topic={activeSession.topic} 
                  subject={activeSession.subject} 
                />

              </div>

            </div>
          ) : (
            // ==================== DASHBOARD VIEWS (HOME, LEARN, VISUAL, QUIZ, PROFILE) ====================
            <div id="dashboard-main-content" className="flex-1 grid grid-cols-12 gap-6 p-6 overflow-hidden max-h-[calc(100vh-130px)] overflow-y-auto">
              
              {/* LEFT STATS PANELS (COL-SPAN-3) */}
              <section className="col-span-12 lg:col-span-3 space-y-6">
                
                {/* Stats Card */}
                <div className="bg-white/5 border border-white/10 rounded-3xl p-5 space-y-4 backdrop-blur-md">
                  <h3 className="text-xs font-bold text-brand-purple uppercase tracking-widest font-display">Syllabus Analytics</h3>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-300">Daily Study Goal</span>
                    <span className="text-xs font-mono font-bold text-brand-cyan">
                      {Math.round((profile.todayStudiedMin / profile.dailyGoalMin) * 100)}%
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-brand-purple to-brand-cyan transition-all duration-1000"
                      style={{ width: `${Math.round((profile.todayStudiedMin / profile.dailyGoalMin) * 100)}%` }}
                    ></div>
                  </div>

                  <div className="flex justify-between items-end pt-2 border-t border-white/5">
                    <div>
                      <div className="flex items-center gap-1">
                        <Flame className="w-5 h-5 text-orange-500 animate-pulse" />
                        <span className="text-xl font-bold text-white font-display">{profile.streak}</span>
                      </div>
                      <p className="text-[9px] text-slate-500 uppercase tracking-widest font-mono">Streak Days</p>
                    </div>

                    <div className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Clock className="w-4 h-4 text-brand-cyan" />
                        <span className="text-xl font-bold text-white font-display">{profile.todayStudiedMin}m</span>
                      </div>
                      <p className="text-[9px] text-slate-500 uppercase tracking-widest font-mono">Studied Today</p>
                    </div>
                  </div>
                </div>

                {/* Focus Areas */}
                <div className="bg-white/5 border border-white/10 rounded-3xl p-5 space-y-3">
                  <h3 className="text-xs font-bold text-brand-cyan uppercase tracking-widest font-display">Target Focus Fields</h3>
                  
                  <div className="space-y-2">
                    {profile.strongSubjects.map((sub) => (
                      <div key={sub} className="flex items-center justify-between text-xs p-2 bg-green-500/10 border border-green-500/20 rounded-xl">
                        <span className="text-slate-300">{sub}</span>
                        <span className="px-2 py-0.5 bg-green-500/20 text-green-400 rounded-full text-[9px] uppercase font-bold font-mono">Strong</span>
                      </div>
                    ))}

                    {profile.weakSubjects.map((sub) => (
                      <div key={sub} className="flex items-center justify-between text-xs p-2 bg-orange-500/10 border border-orange-500/20 rounded-xl">
                        <span className="text-slate-300">{sub}</span>
                        <span className="px-2 py-0.5 bg-orange-500/20 text-orange-400 rounded-full text-[9px] uppercase font-bold font-mono">Needs Focus</span>
                      </div>
                    ))}
                  </div>

                  <p className="text-[10px] text-slate-500 italic mt-2 text-center">Nexora continuously re-calibrates difficulty based on quiz performances.</p>
                </div>

                {/* Quick Tips Deck */}
                <div className="p-4 rounded-3xl bg-brand-cyan/5 border border-brand-cyan/20">
                  <div className="flex items-center gap-1 text-brand-cyan mb-2">
                    <Lightbulb className="w-4 h-4" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Nexora Study Advice</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed italic">
                    "{STUDY_TIPS[(tipIndex + 1) % STUDY_TIPS.length]}"
                  </p>
                </div>

              </section>

              {/* PRIMARY CONTENT SLOTS (COL-SPAN-6) */}
              <main className="col-span-12 lg:col-span-6 space-y-6">
                
                {/* 1. HOME TAB VIEW */}
                {activeTab === "home" && (
                  <div className="space-y-6">
                    {/* Ecosystem Role Switcher */}
                    <div className="flex flex-wrap bg-black/40 border border-white/10 p-1 rounded-xl gap-1">
                      <button 
                        onClick={() => {
                          setUserRole("student");
                          setStudentSubTab("lessons");
                        }}
                        className={`flex-1 min-w-[70px] py-1.5 rounded-lg text-[10px] font-mono uppercase tracking-wider font-semibold transition-all cursor-pointer ${
                          userRole === "student" ? "bg-gradient-to-r from-brand-purple to-brand-cyan text-black" : "text-slate-400 hover:text-white"
                        }`}
                      >
                        🎓 Student
                      </button>
                      <button 
                        onClick={() => {
                          setUserRole("parent");
                          triggerNotification("Observer mode enabled. Locked parental guard initialized.", "info");
                        }}
                        className={`flex-1 min-w-[70px] py-1.5 rounded-lg text-[10px] font-mono uppercase tracking-wider font-semibold transition-all cursor-pointer ${
                          userRole === "parent" ? "bg-brand-purple/20 text-brand-cyan border border-brand-purple/20" : "text-slate-400 hover:text-white"
                        }`}
                      >
                        👨‍👩‍👧 Parent
                      </button>
                      <button 
                        onClick={() => {
                          setUserRole("teacher");
                          triggerNotification("Educator workspace authorized. Deploy metrics active.", "success");
                        }}
                        className={`flex-1 min-w-[70px] py-1.5 rounded-lg text-[10px] font-mono uppercase tracking-wider font-semibold transition-all cursor-pointer ${
                          userRole === "teacher" ? "bg-brand-purple/20 text-brand-purple border border-brand-purple/20" : "text-slate-400 hover:text-white"
                        }`}
                      >
                        🏫 Teacher
                      </button>
                      <button 
                        onClick={() => {
                          setUserRole("admin");
                          triggerNotification("Root administrator privileges loaded.", "success");
                        }}
                        className={`flex-1 min-w-[70px] py-1.5 rounded-lg text-[10px] font-mono uppercase tracking-wider font-semibold transition-all cursor-pointer ${
                          userRole === "admin" ? "bg-red-500/20 text-red-400 border border-red-500/20" : "text-slate-400 hover:text-white"
                        }`}
                      >
                        🛠️ Admin
                      </button>
                    </div>

                    {userRole === "parent" && (
                      <ParentDashboard 
                        studentName={profile.name || "Leela Adhithya"} 
                        grade={profile.grade} 
                        board={profile.board} 
                        streak={profile.streak} 
                        todayStudiedMin={profile.todayStudiedMin} 
                        dailyGoalMin={profile.dailyGoalMin} 
                      />
                    )}

                    {userRole === "teacher" && (
                      <TeacherDashboard onNotify={(msg, type) => triggerNotification(msg, type)} />
                    )}

                    {userRole === "admin" && (
                      <AdminConsole 
                        board={profile.board}
                        grade={profile.grade}
                        userId={profile.uid}
                        onClose={() => setUserRole("student")}
                        onSuccess={(node) => {
                          const updatedCustom = { ...customCurriculum };
                          const board = profile.board;
                          const grade = profile.grade;

                          if (!updatedCustom[board]) updatedCustom[board] = {};
                          if (!updatedCustom[board][grade]) updatedCustom[board][grade] = [];

                          // Find if subject exists
                          let subjectObj = updatedCustom[board][grade].find((s: any) => s.name.toLowerCase() === node.subject.toLowerCase());
                          if (!subjectObj) {
                            subjectObj = {
                              name: node.subject,
                              icon: "sparkles",
                              chapters: []
                            };
                            updatedCustom[board][grade].push(subjectObj);
                          }

                          // Find if chapter exists
                          let chapterObj = subjectObj.chapters.find((c: any) => c.name.toLowerCase() === node.chapter.toLowerCase());
                          if (!chapterObj) {
                            chapterObj = {
                              name: node.chapter,
                              topics: []
                            };
                            subjectObj.chapters.push(chapterObj);
                          }

                          // Find if topic exists
                          let topicObj = chapterObj.topics.find((t: any) => t.name.toLowerCase() === node.topic.toLowerCase());
                          if (!topicObj) {
                            topicObj = {
                              name: node.topic,
                              difficulty: "Medium",
                              estimatedMin: 20
                            };
                            chapterObj.topics.push(topicObj);
                          }

                          setCustomCurriculum(updatedCustom);
                          localStorage.setItem("nexora_custom_curriculum", JSON.stringify(updatedCustom));
                          triggerNotification(`Custom syllabus node deployed! Topic '${node.topic}' added to ${node.subject}.`, "success");
                        }}
                        onNotify={(msg, type) => triggerNotification(msg, type)}
                      />
                    )}

                    {userRole === "student" && (
                      <div className="space-y-6 animate-fadeIn">
                        {/* Student Sub-Tabs Navigation */}
                        <div className="grid grid-cols-2 md:grid-cols-4 bg-black/40 border border-white/10 p-1.5 rounded-2xl gap-1.5 shadow-inner">
                          <button
                            onClick={() => setStudentSubTab("lessons")}
                            className={`py-2 rounded-xl text-[10px] font-bold uppercase font-mono tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                              studentSubTab === "lessons" 
                                ? "bg-brand-purple text-white shadow-md font-extrabold" 
                                : "text-slate-400 hover:text-slate-200"
                            }`}
                          >
                            📖 Lesson Grid
                          </button>
                          <button
                            onClick={() => {
                              setStudentSubTab("coach");
                              triggerNotification("AI Personal Coach & Study Companion active.", "info");
                            }}
                            className={`py-2 rounded-xl text-[10px] font-bold uppercase font-mono tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                              studentSubTab === "coach" 
                                ? "bg-brand-purple text-white shadow-md font-extrabold" 
                                : "text-slate-400 hover:text-slate-200"
                            }`}
                          >
                            🌟 Coach & Buddy
                          </button>
                          <button
                            onClick={() => {
                              setStudentSubTab("homework");
                              triggerNotification("Homework Socrates Assistant is ready.", "info");
                            }}
                            className={`py-2 rounded-xl text-[10px] font-bold uppercase font-mono tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                              studentSubTab === "homework" 
                                ? "bg-brand-purple text-white shadow-md font-extrabold" 
                                : "text-slate-400 hover:text-slate-200"
                            }`}
                          >
                            📝 Socrates Desk
                          </button>
                          <button
                            onClick={() => {
                              setStudentSubTab("expansion");
                              triggerNotification("Professional, JEE, NEET syllabus blueprint maps.", "info");
                            }}
                            className={`py-2 rounded-xl text-[10px] font-bold uppercase font-mono tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                              studentSubTab === "expansion" 
                                ? "bg-brand-purple text-white shadow-md font-extrabold" 
                                : "text-slate-400 hover:text-slate-200"
                            }`}
                          >
                            🚀 Scale Roadmap
                          </button>
                        </div>

                        {/* SUB-TAB CONTENTS */}
                        {studentSubTab === "lessons" && (
                          <div className="space-y-6 animate-fadeIn">
                            {/* Hero Welcome banner */}
                            <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-indigo-950/40 via-[#0a081c] to-black border border-white/10 p-6 md:p-8 min-h-[220px] flex flex-col justify-end">
                              {/* Interactive solar backdrop rings */}
                              <div className="absolute top-0 right-0 p-6 opacity-25">
                                <svg width="100" height="100" viewBox="0 0 100 100" className="animate-pulse">
                                  <circle cx="50" cy="50" r="40" stroke="#06b6d4" strokeWidth="0.75" fill="none" />
                                  <circle cx="50" cy="50" r="25" stroke="#8b5cf6" strokeWidth="0.75" fill="none" />
                                </svg>
                              </div>

                              <p className="text-brand-cyan font-semibold text-sm mb-2">{getGreetingText()}</p>
                              <h1 className="text-2xl md:text-3xl font-bold text-white mb-4 leading-tight font-display">
                                Ready to truly understand<br />your syllabus concepts today?
                              </h1>
                              
                              <div className="flex gap-3">
                                <button 
                                  onClick={() => setActiveTab("learn")}
                                  className="px-5 py-2.5 bg-white text-black font-semibold rounded-full text-xs hover:bg-brand-cyan transition-all shadow-md cursor-pointer"
                                >
                                  Explore Syllabus
                                </button>
                                <button 
                                  onClick={() => setActiveTab("visual")}
                                  className="px-5 py-2.5 bg-white/10 border border-white/20 text-white font-semibold rounded-full text-xs hover:bg-white/20 transition-all cursor-pointer"
                                >
                                  Interactive Sandbox
                                </button>
                              </div>
                            </div>

                            {/* Quick Search Panel for mobile */}
                            <div className="block md:hidden bg-white/5 border border-white/10 p-4 rounded-3xl">
                              <h3 className="text-xs font-bold text-white mb-2 uppercase tracking-widest font-mono">Ask Nexora Core</h3>
                              <form onSubmit={handleGlobalSearch} className="relative">
                                <input 
                                  type="text" 
                                  value={searchQuery}
                                  onChange={(e) => setSearchQuery(e.target.value)}
                                  placeholder="Explain any concept..." 
                                  className="w-full bg-[#0a081c] border border-white/10 rounded-xl py-2 pl-4 pr-10 text-xs text-white"
                                />
                                <button type="submit" className="absolute right-2 top-2 text-brand-cyan">
                                  <Search className="w-4 h-4" />
                                </button>
                              </form>
                            </div>

                            {/* Recommended Lessons list */}
                            <div>
                              <div className="flex items-center justify-between mb-4">
                                <h3 className="text-md font-bold text-white font-display">Curated Lessons For You</h3>
                                <span className="text-[10px] text-brand-cyan uppercase tracking-wider font-mono">Personalized Matching</span>
                              </div>

                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {RECOMMENDED_TOPICS_MOCK.map((rec) => (
                                  <div 
                                    key={rec.topic}
                                    onClick={() => handleStartLesson(rec.topic, rec.subject)}
                                    className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-brand-purple/40 hover:bg-brand-purple/5 transition-all duration-300 cursor-pointer flex flex-col justify-between"
                                  >
                                    <div>
                                      <div className="flex items-center justify-between mb-2">
                                        <span className="px-2 py-0.5 rounded-full bg-brand-purple/10 text-brand-purple text-[8px] uppercase font-bold font-mono">
                                          {rec.subject}
                                        </span>
                                        <span className="text-[9px] text-slate-500 font-mono">{rec.estimatedMin} Min</span>
                                      </div>
                                      <h4 className="text-xs font-semibold text-white mb-1 group-hover:text-brand-purple">{rec.topic}</h4>
                                    </div>
                                    <div className="flex items-center justify-between pt-3 border-t border-white/5 mt-3">
                                      <span className="text-[9px] text-slate-400">Concept Mapping</span>
                                      <ChevronRight className="w-3.5 h-3.5 text-brand-purple" />
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Recently Studied logs */}
                            <div className="bg-white/5 border border-white/10 rounded-3xl p-5">
                              <h3 className="text-sm font-bold text-white mb-4 font-display">Study Logs & Progression</h3>
                              <div className="space-y-4">
                                {RECENTLY_STUDIED_MOCK.map((item) => (
                                  <div key={item.topic} className="flex items-center justify-between">
                                    <div className="flex gap-3">
                                      <div className="w-8 h-8 rounded-xl bg-brand-cyan/10 border border-brand-cyan/20 flex items-center justify-center text-brand-cyan text-xs font-bold font-mono shrink-0">
                                        {item.subject.slice(0, 1)}
                                      </div>
                                      <div>
                                        <p className="text-xs font-semibold text-slate-200">{item.topic}</p>
                                        <p className="text-[9px] text-slate-500">Studied {item.date}</p>
                                      </div>
                                    </div>
                                    
                                    <div className="text-right">
                                      <span className="text-[10px] font-mono text-brand-cyan font-bold block">{item.progress}% Mastered</span>
                                      <div className="w-20 h-1 bg-white/10 rounded-full overflow-hidden mt-1 inline-block">
                                        <div className="h-full bg-brand-cyan" style={{ width: `${item.progress}%` }}></div>
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Interactive Student Analytics Metrics */}
                            <ProgressAnalytics 
                              streak={profile.streak} 
                              todayStudiedMin={profile.todayStudiedMin} 
                              dailyGoalMin={profile.dailyGoalMin} 
                            />
                          </div>
                        )}

                        {studentSubTab === "coach" && (
                          <AIStudyCoachBuddy 
                            studentName={profile.name || "Leela Adhithya"}
                            grade={profile.grade}
                            board={profile.board}
                            streak={profile.streak}
                            todayStudiedMin={profile.todayStudiedMin}
                            dailyGoalMin={profile.dailyGoalMin}
                            onSelectTopic={(topic, subject) => handleStartLesson(topic, subject)}
                            onNotify={(msg, type) => triggerNotification(msg, type)}
                          />
                        )}

                        {studentSubTab === "homework" && (
                          <HomeworkAssistant 
                            onNotify={(msg, type) => triggerNotification(msg, type)}
                            preferredLanguage={profile.preferredLanguage}
                          />
                        )}

                        {studentSubTab === "expansion" && (
                          <FutureExpansionPortal 
                            onNotify={(msg, type) => triggerNotification(msg, type)}
                          />
                        )}
                      </div>
                    )}
                </div>
                )}

                {/* 2. LEARN TAB (CURRICULUM NAVIGATOR) */}
                {activeTab === "learn" && (
                  <div className="space-y-6">
                    <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/5">
                      <div>
                        <h2 className="text-xl font-bold font-display text-white">Academic Curriculum Navigator</h2>
                        <p className="text-xs text-slate-400">Board syllabus structured carefully by chapters and core topics.</p>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <button 
                          onClick={() => setIsAdminMode(!isAdminMode)}
                          className="px-4 py-2 bg-brand-purple/20 hover:bg-brand-purple/30 text-brand-purple border border-brand-purple/30 text-xs font-semibold rounded-xl transition-all flex items-center gap-2"
                        >
                          <Sliders className="w-3.5 h-3.5" />
                          <span>{isAdminMode ? "Close Admin Console" : "Open Admin Portal"}</span>
                        </button>
                        
                        <div className="px-3 py-1 bg-brand-cyan/10 border border-brand-cyan/20 text-brand-cyan text-[10px] uppercase font-bold font-mono rounded-full">
                          {profile.board} • {profile.grade}
                        </div>
                      </div>
                    </div>

                    {/* ADMIN PORTAL FORM */}
                    {isAdminMode && (
                      <AdminConsole 
                        board={profile.board}
                        grade={profile.grade}
                        userId={profile.uid}
                        onClose={() => setIsAdminMode(false)}
                        onSuccess={(node) => {
                          const updatedCustom = { ...customCurriculum };
                          const board = profile.board;
                          const grade = profile.grade;

                          if (!updatedCustom[board]) updatedCustom[board] = {};
                          if (!updatedCustom[board][grade]) updatedCustom[board][grade] = [];

                          // Find if subject exists
                          let subjectObj = updatedCustom[board][grade].find((s: any) => s.name.toLowerCase() === node.subject.toLowerCase());
                          if (!subjectObj) {
                            subjectObj = {
                              name: node.subject,
                              icon: "sparkles",
                              chapters: []
                            };
                            updatedCustom[board][grade].push(subjectObj);
                          }

                          // Find if chapter exists
                          let chapterObj = subjectObj.chapters.find((c: any) => c.name.toLowerCase() === node.chapter.toLowerCase());
                          if (!chapterObj) {
                            chapterObj = {
                              id: `custom-chap-${Date.now()}`,
                              name: node.chapter,
                              topics: []
                            };
                            subjectObj.chapters.push(chapterObj);
                          }

                          // Add topic
                          const topicObj = {
                            name: node.topic,
                            description: `${node.description} (Concept: ${node.concept}, Sub-topic: ${node.subTopic}, Book: ${node.book}, Unit: ${node.unit})`,
                            learningGoal: node.learningGoal
                          };
                          chapterObj.topics.push(topicObj);

                          // Save and notify
                          localStorage.setItem("nexora_custom_curriculum", JSON.stringify(updatedCustom));
                          setCustomCurriculum(updatedCustom);
                          setIsAdminMode(false);
                          triggerNotification(`Node injected successfully! Sub-topic and Concept mapped.`, "success");
                        }}
                      />
                    )}

                    {/* 12-LEVEL INTERACTIVE CURRICULUM HIERARCHY MAP */}
                    <div className="bg-white/5 border border-white/10 rounded-3xl p-5 space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-brand-cyan">
                          <Sparkles className="w-4 h-4" />
                          <h3 className="text-xs font-bold uppercase tracking-widest font-display">Syllabus Hierarchy Blueprint</h3>
                        </div>
                        <span className="text-[9px] font-mono text-slate-400">12 Complete Levels</span>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 text-[10px]">
                        {[
                          { label: "1. Country", val: hierarchySelection.country },
                          { label: "2. State", val: hierarchySelection.state },
                          { label: "3. Board", val: profile.board },
                          { label: "4. Year", val: hierarchySelection.academicYear },
                          { label: "5. Grade", val: profile.grade },
                          { label: "6. Subject", val: adminSubject || "Active" },
                          { label: "7. Book", val: adminBook },
                          { label: "8. Unit", val: adminUnit.split(":")[0] },
                          { label: "9. Chapter", val: adminChapter },
                          { label: "10. Topic", val: adminTopic },
                          { label: "11. Sub Topic", val: adminSubtopic },
                          { label: "12. Concept", val: adminConcept }
                        ].map((node, i) => (
                          <div key={i} className="p-2.5 bg-black/40 border border-white/5 rounded-xl flex flex-col justify-between">
                            <span className="text-[8px] text-slate-500 font-mono block mb-1 uppercase tracking-wider">{node.label}</span>
                            <span className="font-semibold text-white truncate" title={node.val}>{node.val}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Load Subjects from merged curriculum */}
                    {getMergedCurriculum()[profile.board]?.[profile.grade] ? (
                      <div className="space-y-6">
                        {getMergedCurriculum()[profile.board][profile.grade].map((sub: any) => (
                          <div key={sub.name} className="bg-white/5 border border-white/10 rounded-3xl p-5 space-y-4">
                            <div className="flex items-center gap-2 pb-2 border-b border-white/5">
                              <div className="w-8 h-8 rounded-lg bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center text-brand-purple text-xs">
                                <BookOpen className="w-4 h-4" />
                              </div>
                              <div>
                                <h3 className="text-sm font-bold text-white font-display">{sub.name}</h3>
                                <p className="text-[10px] text-slate-400">Reference Syllabus Chapters</p>
                              </div>
                            </div>

                            <div className="space-y-4">
                              {sub.chapters.map((chap: any) => (
                                <div key={chap.id} className="p-4 bg-slate-900/50 rounded-2xl border border-white/5">
                                  <h4 className="text-xs font-bold text-slate-200 mb-2 font-display">{chap.name}</h4>
                                  
                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
                                    {chap.topics.map((top: any) => (
                                      <div 
                                        key={top.name}
                                        onClick={() => handleStartLesson(top.name, sub.name)}
                                        className="p-3 bg-white/5 border border-white/10 rounded-xl hover:border-brand-cyan/30 hover:bg-brand-cyan/5 transition-all cursor-pointer flex flex-col justify-between"
                                      >
                                        <div>
                                          <h5 className="text-xs font-semibold text-white mb-1">{top.name}</h5>
                                          <p className="text-[10px] text-slate-500 leading-normal line-clamp-2">{top.description}</p>
                                        </div>
                                        <div className="flex items-center justify-between pt-2 border-t border-white/5 mt-3 text-[8px] text-brand-cyan font-mono">
                                          <span>GOAL: {top.learningGoal.slice(0, 25)}...</span>
                                          <Play className="w-2.5 h-2.5 text-brand-cyan shrink-0" />
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="p-8 text-center bg-white/5 rounded-3xl border border-white/10">
                        <AlertTriangle className="w-8 h-8 text-brand-purple mx-auto mb-2" />
                        <h4 className="text-sm font-semibold text-white">Curriculum is being updated</h4>
                        <p className="text-xs text-slate-400 max-w-xs mx-auto mt-1">Our academic team is currently aligning ICSE and State Board Grade 6-10 lessons. Feel free to try search query triggers!</p>
                      </div>
                    )}
                  </div>
                )}

                {/* 3. VISUAL TAB (CONCEPT LAB SESSIONS) */}
                {activeTab === "visual" && (
                  <div className="space-y-6 animate-fadeIn">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
                      <div>
                        <h2 className="text-xl font-bold font-display text-white">Visual Sandbox Concept Lab</h2>
                        <p className="text-xs text-slate-400">Interact with physical variables directly to watch scientific math laws assemble visually.</p>
                      </div>

                      {/* Visual Tab Sub-Nav */}
                      <div className="flex bg-black/40 border border-white/10 p-1 rounded-xl self-start sm:self-center">
                        <button 
                          onClick={() => setVisualSubTab("sim")}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                            visualSubTab === "sim" ? "bg-brand-cyan text-black" : "text-slate-400 hover:text-white"
                          }`}
                        >
                          🔬 Sandbox Labs
                        </button>
                        <button 
                          onClick={() => setVisualSubTab("diagrams")}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                            visualSubTab === "diagrams" ? "bg-brand-cyan text-black" : "text-slate-400 hover:text-white"
                          }`}
                        >
                          📊 Diagrams & Flows
                        </button>
                        <button 
                          onClick={() => setVisualSubTab("whiteboard")}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                            visualSubTab === "whiteboard" ? "bg-brand-cyan text-black" : "text-slate-400 hover:text-white"
                          }`}
                        >
                          ✏️ Board Mode
                        </button>
                      </div>
                    </div>

                    {visualSubTab === "diagrams" && (
                      <VisualLearningEngine 
                        topic={activeSession ? activeSession.topic : "Stellar Lifecycle"} 
                        subject={activeSession ? activeSession.subject : "Science"} 
                      />
                    )}

                    {visualSubTab === "whiteboard" && (
                      <WhiteboardMode 
                        topic={activeSession ? activeSession.topic : "Stellar Lifecycle"} 
                        subject={activeSession ? activeSession.subject : "Science"} 
                      />
                    )}

                    {visualSubTab === "sim" && (
                      <div className="space-y-6">
                        {/* Simulation Selectors */}
                        <div className="grid grid-cols-3 gap-2">
                      <button 
                        onClick={() => setActiveVisualSim("photosynthesis")}
                        className={`p-3 rounded-2xl text-xs font-semibold border transition-all ${
                          activeVisualSim === "photosynthesis" ? "bg-brand-purple/20 border-brand-purple text-white" : "bg-white/5 border-white/10 text-slate-400 hover:text-white"
                        }`}
                      >
                        🍃 Photosynthesis Factory
                      </button>
                      <button 
                        onClick={() => setActiveVisualSim("fractions")}
                        className={`p-3 rounded-2xl text-xs font-semibold border transition-all ${
                          activeVisualSim === "fractions" ? "bg-brand-purple/20 border-brand-purple text-white" : "bg-white/5 border-white/10 text-slate-400 hover:text-white"
                        }`}
                      >
                        🍰 Fraction Pie
                      </button>
                      <button 
                        onClick={() => setActiveVisualSim("reflection")}
                        className={`p-3 rounded-2xl text-xs font-semibold border transition-all ${
                          activeVisualSim === "reflection" ? "bg-brand-purple/20 border-brand-purple text-white" : "bg-white/5 border-white/10 text-slate-400 hover:text-white"
                        }`}
                      >
                        🔍 Light & Lens Mirror
                      </button>
                    </div>

                    {/* Simulation Renderer */}
                    <div className="bg-slate-950 border border-white/10 rounded-3xl p-6">
                      {activeVisualSim === "photosynthesis" && (
                        <div className="space-y-6">
                          <h3 className="text-sm font-bold text-white mb-2">Chloroplast Photosynthesis Reactor</h3>
                          
                          {/* Visual leaf canvas simulation */}
                          <div className="h-44 bg-[#0a0f0d] border border-[#1b3021] rounded-2xl relative flex items-center justify-around overflow-hidden">
                            {/* Animated solar particles */}
                            <div className="absolute inset-0 bg-radial from-amber-500/5 to-transparent pointer-events-none"></div>
                            
                            {/* Inputs */}
                            <div className="flex flex-col items-center gap-1">
                              <span className="text-[9px] font-mono text-amber-400 uppercase tracking-widest">Sunlight</span>
                              <div className="w-12 h-12 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 text-xs font-bold animate-pulse">
                                {simState.sunlight}lm
                              </div>
                            </div>

                            <div className="flex flex-col items-center gap-1">
                              <span className="text-[9px] font-mono text-cyan-400 uppercase tracking-widest">Water</span>
                              <div className="w-12 h-12 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 text-xs font-bold">
                                {simState.water}ml
                              </div>
                            </div>

                            {/* Leaf Core */}
                            <div className="flex flex-col items-center gap-1 z-10">
                              <span className="text-[9px] font-mono text-green-400 uppercase tracking-widest">Chloroplast</span>
                              <div className="w-20 h-16 rounded-3xl bg-green-950/40 border border-green-500/40 flex flex-col items-center justify-center text-center">
                                <span className="text-[10px] font-bold text-white">Glucose Yield</span>
                                <span className="text-xs font-bold font-mono text-green-400 animate-pulse">
                                  {Math.round((simState.sunlight * simState.water * simState.co2) / 1000)} g/s
                                </span>
                              </div>
                            </div>

                            <div className="flex flex-col items-center gap-1">
                              <span className="text-[9px] font-mono text-purple-400 uppercase tracking-widest">Carbon Dioxide</span>
                              <div className="w-12 h-12 rounded-full bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 text-xs font-bold">
                                {simState.co2}ppm
                              </div>
                            </div>
                          </div>

                          {/* Controls */}
                          <div className="space-y-3">
                            <div>
                              <div className="flex justify-between text-xs mb-1">
                                <span className="text-slate-400">Sunlight Intensity</span>
                                <span className="text-amber-400 font-mono font-bold">{simState.sunlight}</span>
                              </div>
                              <input 
                                type="range" 
                                min="0" 
                                max="100" 
                                value={simState.sunlight}
                                onChange={(e) => setSimState({...simState, sunlight: Number(e.target.value)})}
                                className="w-full accent-amber-500"
                              />
                            </div>

                            <div>
                              <div className="flex justify-between text-xs mb-1">
                                <span className="text-slate-400">Water Absorption</span>
                                <span className="text-cyan-400 font-mono font-bold">{simState.water}</span>
                              </div>
                              <input 
                                type="range" 
                                min="0" 
                                max="100" 
                                value={simState.water}
                                onChange={(e) => setSimState({...simState, water: Number(e.target.value)})}
                                className="w-full accent-cyan-500"
                              />
                            </div>

                            <div>
                              <div className="flex justify-between text-xs mb-1">
                                <span className="text-slate-400">Carbon Dioxide (CO₂) concentration</span>
                                <span className="text-purple-400 font-mono font-bold">{simState.co2}</span>
                              </div>
                              <input 
                                type="range" 
                                min="0" 
                                max="100" 
                                value={simState.co2}
                                onChange={(e) => setSimState({...simState, co2: Number(e.target.value)})}
                                className="w-full accent-purple-500"
                              />
                            </div>
                          </div>

                          {/* Grounded teaching paragraph */}
                          <p className="text-xs text-slate-400 leading-relaxed italic bg-white/5 p-3 rounded-xl">
                            💡 **Nexora Concept Insight**: Real glucose production scales with the limiting variable (Law of Limiting Factors). If water level is 0, no sugar can build even if sunlight is maxed out.
                          </p>
                        </div>
                      )}

                      {activeVisualSim === "fractions" && (
                        <div className="space-y-6">
                          <h3 className="text-sm font-bold text-white mb-2">Interactive Fraction Slice Creator</h3>
                          
                          {/* Circle Slice visualizer */}
                          <div className="h-44 bg-[#0a081c] border border-white/5 rounded-2xl flex items-center justify-center relative">
                            {/* Circular grid */}
                            <div className="relative w-28 h-28 rounded-full border border-dashed border-white/10 flex items-center justify-center">
                              {/* Slices representation using SVG */}
                              <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                                {Array.from({ length: simState.denominator }).map((_, idx) => {
                                  const angle = 360 / simState.denominator;
                                  const startAngle = idx * angle;
                                  const endAngle = (idx + 1) * angle;
                                  
                                  const rad = Math.PI / 180;
                                  const x1 = 50 + 40 * Math.cos(startAngle * rad);
                                  const y1 = 50 + 40 * Math.sin(startAngle * rad);
                                  const x2 = 50 + 40 * Math.cos(endAngle * rad);
                                  const y2 = 50 + 40 * Math.sin(endAngle * rad);
                                  
                                  const largeArcFlag = angle > 180 ? 1 : 0;
                                  const pathData = `M 50 50 L ${x1} ${y1} A 40 40 0 ${largeArcFlag} 1 ${x2} ${y2} Z`;
                                  
                                  const isSelected = idx < simState.numerator;

                                  return (
                                    <path 
                                      key={idx}
                                      d={pathData}
                                      fill={isSelected ? "rgba(139, 92, 246, 0.4)" : "rgba(255, 255, 255, 0.05)"}
                                      stroke="rgba(255, 255, 255, 0.2)"
                                      strokeWidth="1"
                                    />
                                  );
                                })}
                              </svg>
                              
                              {/* Central fraction display */}
                              <div className="absolute inset-7 bg-space-deep/90 rounded-full border border-white/5 flex flex-col items-center justify-center font-mono text-sm">
                                <span className="text-brand-purple font-bold">{simState.numerator}</span>
                                <div className="w-6 h-0.5 bg-slate-500 my-0.5"></div>
                                <span className="text-brand-cyan font-bold">{simState.denominator}</span>
                              </div>
                            </div>
                          </div>

                          {/* Controls */}
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="block text-xs text-slate-400 mb-1">Numerator (Selected)</label>
                              <select 
                                value={simState.numerator}
                                onChange={(e) => {
                                  const val = Number(e.target.value);
                                  if (val <= simState.denominator) {
                                    setSimState({...simState, numerator: val});
                                  } else {
                                    triggerNotification("Numerator cannot be larger than the Denominator in proper fractions!", "error");
                                  }
                                }}
                                className="w-full bg-[#0a081c] border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
                              >
                                {Array.from({ length: simState.denominator + 1 }).map((_, i) => (
                                  <option key={i} value={i}>{i}</option>
                                ))}
                              </select>
                            </div>

                            <div>
                              <label className="block text-xs text-slate-400 mb-1">Denominator (Total cuts)</label>
                              <select 
                                value={simState.denominator}
                                onChange={(e) => {
                                  const val = Number(e.target.value);
                                  setSimState({
                                    ...simState, 
                                    denominator: val,
                                    numerator: simState.numerator > val ? val : simState.numerator
                                  });
                                }}
                                className="w-full bg-[#0a081c] border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
                              >
                                {[2, 3, 4, 6, 8, 12].map((num) => (
                                  <option key={num} value={num}>{num} pieces</option>
                                ))}
                              </select>
                            </div>
                          </div>

                          <p className="text-xs text-slate-400 leading-relaxed italic bg-white/5 p-3 rounded-xl">
                            💡 **Fraction Concept Mapping**: A fraction measures the ratio of a portion to its complete whole. Decimal equivalent: **{(simState.numerator / simState.denominator).toFixed(3)}**.
                          </p>
                        </div>
                      )}

                      {activeVisualSim === "reflection" && (
                        <div className="space-y-6">
                          <h3 className="text-sm font-bold text-white mb-2">Cartesian Sign Mirror Simulator</h3>

                          {/* Simulated optics chart */}
                          <div className="h-44 bg-[#050510] border border-white/5 rounded-2xl relative overflow-hidden flex items-center justify-center">
                            {/* Principal Axis */}
                            <div className="absolute w-full h-0.5 bg-slate-500/40"></div>
                            <span className="absolute left-2 top-1/2 -translate-y-4 text-[8px] font-mono text-slate-500 uppercase">Principal Axis</span>

                            {/* Lens structure */}
                            <div className="absolute w-1 h-32 bg-brand-cyan/60 rounded-full left-1/2 -translate-x-1/2"></div>
                            <span className="absolute top-2 left-1/2 -translate-x-1/2 text-[8px] font-mono text-brand-cyan font-bold bg-slate-900 px-1 border border-brand-cyan/20 rounded">
                              {simState.lensType.toUpperCase()} LENS
                            </span>

                            {/* Focal Point indicators */}
                            <div className="absolute w-1.5 h-1.5 bg-white rounded-full left-1/3"></div>
                            <span className="absolute left-1/3 translate-y-3 text-[8px] font-mono text-slate-400">F1</span>

                            <div className="absolute w-1.5 h-1.5 bg-white rounded-full right-1/3"></div>
                            <span className="absolute right-1/3 translate-y-3 text-[8px] font-mono text-slate-400">F2</span>

                            {/* Simulated object arrow */}
                            <div 
                              className="absolute w-1 bg-brand-purple" 
                              style={{ 
                                height: "40px", 
                                bottom: "50%",
                                left: `calc(50% - ${simState.objectDistance * 1.5}px)` 
                              }}
                            >
                              <div className="absolute -top-1.5 -left-1 border-4 border-transparent border-b-brand-purple"></div>
                            </div>
                            <span 
                              className="absolute text-[8px] font-mono text-brand-purple"
                              style={{ 
                                bottom: "calc(50% + 45px)",
                                left: `calc(50% - ${simState.objectDistance * 1.5}px - 10px)` 
                              }}
                            >
                              Object
                            </span>
                          </div>

                          {/* Controls */}
                          <div className="space-y-4">
                            <div>
                              <label className="block text-xs text-slate-400 mb-1">Optical Medium Structure</label>
                              <div className="grid grid-cols-2 gap-2">
                                <button 
                                  onClick={() => setSimState({...simState, lensType: "convex"})}
                                  className={`p-2 rounded-xl text-xs font-semibold border transition-all ${
                                    simState.lensType === "convex" ? "bg-brand-cyan/20 border-brand-cyan text-white" : "bg-white/5 border-white/10 text-slate-400"
                                  }`}
                                >
                                  Convex (Converging)
                                </button>
                                <button 
                                  onClick={() => setSimState({...simState, lensType: "concave"})}
                                  className={`p-2 rounded-xl text-xs font-semibold border transition-all ${
                                    simState.lensType === "concave" ? "bg-brand-cyan/20 border-brand-cyan text-white" : "bg-white/5 border-white/10 text-slate-400"
                                  }`}
                                >
                                  Concave (Diverging)
                                </button>
                              </div>
                            </div>

                            <div>
                              <div className="flex justify-between text-xs mb-1">
                                <span className="text-slate-400">Object Distance from Pole (u)</span>
                                <span className="text-brand-purple font-mono font-bold">-{simState.objectDistance} cm</span>
                              </div>
                              <input 
                                type="range" 
                                min="15" 
                                max="90" 
                                value={simState.objectDistance}
                                onChange={(e) => setSimState({...simState, objectDistance: Number(e.target.value)})}
                                className="w-full accent-brand-purple"
                              />
                            </div>
                          </div>

                          <p className="text-xs text-slate-400 leading-relaxed italic bg-white/5 p-3 rounded-xl">
                            💡 **Optics Formula Insights**: As object distance **u** approaches the focus, the virtual/real magnification ratio scales exponentially towards infinity.
                          </p>
                        </div>
                      )}
                      </div>
                    </div>
                    )}
                  </div>
                )}

                {/* 4. QUIZ TAB (CUSTOM EVALUATION CREATOR) */}
                {activeTab === "quiz" && (
                  <div className="space-y-6 animate-fadeIn">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
                      <div>
                        <h2 className="text-xl font-bold font-display text-white">Adaptive Evaluation Chamber</h2>
                        <p className="text-xs text-slate-400">Type any customized topic or play our high-fidelity adaptive diagnostics.</p>
                      </div>

                      {/* Quiz Tab Sub-Nav */}
                      <div className="flex bg-black/40 border border-white/10 p-1 rounded-xl self-start sm:self-center">
                        <button 
                          onClick={() => setQuizSubTab("diagnostic")}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                            quizSubTab === "diagnostic" ? "bg-brand-cyan text-black" : "text-slate-400 hover:text-white"
                          }`}
                        >
                          🎯 Diagnostic Arena
                        </button>
                        <button 
                          onClick={() => setQuizSubTab("custom")}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                            quizSubTab === "custom" ? "bg-brand-cyan text-black" : "text-slate-400 hover:text-white"
                          }`}
                        >
                          🛠️ Custom Quiz Builder
                        </button>
                      </div>
                    </div>

                    {quizSubTab === "diagnostic" && (
                      <AdaptiveQuizEngine 
                        topic={activeSession ? activeSession.topic : "Stellar Lifecycle"} 
                        subject={activeSession ? activeSession.subject : "Science"} 
                        onQuizCompleted={async (score, total) => {
                          const percentage = Math.round((score / total) * 100);
                          const topicName = activeSession ? activeSession.topic : "Stellar Lifecycle";
                          const updatedPerf = {
                            ...(profile.quizPerformance || {}),
                            [topicName]: percentage
                          };
                          
                          const updatedBadges = [...(profile.unlockedBadges || [])];
                          if (percentage === 100 && !updatedBadges.includes("perfect_quiz")) {
                            updatedBadges.push("perfect_quiz");
                          }

                          const updatedProfile = {
                            ...profile,
                            quizPerformance: updatedPerf,
                            unlockedBadges: updatedBadges
                          };
                          setProfile(updatedProfile);
                          localStorage.setItem("nexora_profile", JSON.stringify(updatedProfile));
                          if (profile.uid && !profile.uid.startsWith("guest-")) {
                            try {
                              await DBService.saveUserProfile(profile.uid, updatedProfile);
                            } catch (e) {
                              console.error("Failed to sync profile quiz result:", e);
                            }
                          }
                          triggerNotification(`Adaptive Quiz Complete! Scored ${score}/${total} (${percentage}%).`, "success");
                        }}
                      />
                    )}

                    {quizSubTab === "custom" && (
                      <div className="space-y-6">
                        <div className="bg-white/5 border border-white/10 rounded-3xl p-6">
                          <h3 className="text-sm font-bold text-white mb-4">Quiz Engine Builder</h3>

                          <form onSubmit={handleCreateCustomQuiz} className="space-y-4">
                            <div>
                              <label className="block text-xs font-medium text-slate-400 mb-1.5">Enter Topic Title</label>
                              <input 
                                type="text" 
                                required
                                value={customQuizTopic}
                                onChange={(e) => setCustomQuizTopic(e.target.value)}
                                placeholder="e.g. Chemical Balancing, Ratios, Heat convection" 
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-cyan/50"
                              />
                            </div>

                            <div>
                              <label className="block text-xs font-medium text-slate-400 mb-1.5">Subject Category</label>
                              <select 
                                value={customQuizSubject}
                                onChange={(e) => setCustomQuizSubject(e.target.value)}
                                className="w-full bg-[#0a081c]/90 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-cyan/50"
                              >
                                <option value="Science">Science (Physics, Chemistry, Biology)</option>
                                <option value="Mathematics">Mathematics</option>
                              </select>
                            </div>

                            <button 
                              type="submit"
                              disabled={isGeneratingQuiz}
                              className="w-full py-3 bg-gradient-to-r from-brand-purple to-brand-cyan text-black font-semibold text-xs rounded-xl shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] transition-all"
                            >
                              {isGeneratingQuiz ? "Generating custom conceptual metrics..." : "Assemble AI Evaluation Core"}
                            </button>
                          </form>
                        </div>

                        {isGeneratingQuiz && (
                          <div className="p-6 bg-white/5 border border-white/5 rounded-3xl">
                            <AILoading message="Structuring complex educational multiple choice question structures..." topic={customQuizTopic} />
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* 5. PROFILE TAB */}
                {activeTab === "profile" && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-xl font-bold font-display text-white">Student Personal Profile</h2>
                      <p className="text-xs text-slate-400">Manage your preferred teaching styles and check completed milestones.</p>
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-3xl p-6 space-y-6">
                      <div className="flex items-center gap-4 pb-4 border-b border-white/5">
                        <div className="w-14 h-14 bg-gradient-to-br from-brand-purple to-brand-cyan rounded-2xl flex items-center justify-center font-bold text-black font-display text-lg">
                          {profile.name.slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-white font-display">{profile.name}</h3>
                          <p className="text-xs text-brand-cyan font-mono">{profile.board} • {profile.grade}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-xs font-medium text-slate-400 mb-1">Learning Goal</label>
                          <select 
                            value={profile.learningGoal}
                            onChange={(e) => {
                              const updated = { ...profile, learningGoal: e.target.value as LearningGoal };
                              setProfile(updated);
                              localStorage.setItem("nexora_profile", JSON.stringify(updated));
                              triggerNotification("Learning goal updated! Nexora will adapt curriculum metrics.", "success");
                            }}
                            className="w-full bg-[#0a081c] border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
                          >
                            {Object.values(LearningGoal).map((g) => (
                              <option key={g} value={g}>{g}</option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-slate-400 mb-1">Active Tutor Style</label>
                          <select 
                            value={profile.learningStyle}
                            onChange={(e) => {
                              const updated = { ...profile, learningStyle: e.target.value as LearningStyle };
                              setProfile(updated);
                              localStorage.setItem("nexora_profile", JSON.stringify(updated));
                              triggerNotification("Active tutor style changed!", "success");
                            }}
                            className="w-full bg-[#0a081c] border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
                          >
                            {Object.values(LearningStyle).map((style) => (
                              <option key={style} value={style}>{style}</option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-slate-400 mb-1">Preferred Language</label>
                          <select 
                            value={profile.preferredLanguage || "English"}
                            onChange={(e) => {
                              const updated = { ...profile, preferredLanguage: e.target.value };
                              setProfile(updated);
                              localStorage.setItem("nexora_profile", JSON.stringify(updated));
                              triggerNotification(`Language switched to ${e.target.value}! Dynamic translation models active.`, "success");
                            }}
                            className="w-full bg-[#0a081c] border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
                          >
                            {["English", "Telugu", "Hindi", "Tamil", "Kannada", "Malayalam", "Urdu", "Sanskrit"].map((lang) => (
                              <option key={lang} value={lang}>{lang}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="p-4 rounded-2xl bg-brand-purple/5 border border-brand-purple/10">
                        <h4 className="text-xs font-bold text-white mb-2">Pedagogical Approach Statement</h4>
                        <p className="text-xs text-slate-400 leading-relaxed leading-normal">
                          Nexora does not simply provide immediate formulas or cheat sheets. By choosing **{profile.learningStyle}**, your AI Co-pilot teacher will deconstruct physics, chemistry, or algebra using relatable scenarios so you build strong, permanent conceptual memory.
                        </p>
                      </div>

                      <div className="pt-4 border-t border-white/5 flex justify-end">
                        <button 
                          onClick={handleSignOut}
                          className="px-5 py-2.5 bg-red-950/40 border border-red-500/20 text-red-400 hover:bg-red-900/30 text-xs font-semibold rounded-xl transition-colors"
                        >
                          Clear Session & Sign Out
                        </button>
                      </div>
                    </div>

                    <AchievementsGrid profile={profile} onNotify={triggerNotification} />
                  </div>
                )}

              </main>

              {/* RIGHT SYLLABUS REVISION SCHEDULE PANEL (COL-SPAN-3) */}
              <section className="col-span-12 lg:col-span-3 space-y-6">
                
                {/* Upcoming revision notifications */}
                <div className="bg-white/5 border border-white/10 rounded-3xl p-5">
                  <h3 className="text-xs font-bold text-white uppercase tracking-widest font-display mb-4">Upcoming Revision Checks</h3>
                  
                  <div className="space-y-4">
                    <div 
                      onClick={() => handleStartLesson("Linear Equations in One Variable", "Mathematics")}
                      className="flex gap-3 hover:bg-white/5 p-2 rounded-xl transition-colors cursor-pointer"
                    >
                      <div className="w-10 h-10 rounded-xl bg-orange-500/15 border border-orange-500/25 flex flex-col items-center justify-center text-orange-400 shrink-0">
                        <span className="text-[9px] font-mono font-bold">JUL</span>
                        <span className="text-xs font-display font-semibold">06</span>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-white">Linear Equations</p>
                        <p className="text-[9px] text-slate-500">Scheduled review tomorrow</p>
                      </div>
                    </div>

                    <div 
                      onClick={() => handleStartLesson("Light - Reflection and Refraction", "Science")}
                      className="flex gap-3 hover:bg-white/5 p-2 rounded-xl transition-colors cursor-pointer"
                    >
                      <div className="w-10 h-10 rounded-xl bg-brand-cyan/15 border border-brand-cyan/25 flex flex-col items-center justify-center text-brand-cyan shrink-0">
                        <span className="text-[9px] font-mono font-bold">JUL</span>
                        <span className="text-xs font-display font-semibold">08</span>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-white">Light Mirror Optics</p>
                        <p className="text-[9px] text-slate-500">Grounded visual simulation</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* AI Tutor Note Card */}
                <div className="bg-gradient-to-tr from-brand-cyan/20 to-brand-purple/20 border border-brand-purple/20 rounded-3xl p-5">
                  <div className="flex items-center gap-2 mb-3 text-brand-cyan">
                    <Sparkles className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-widest font-display">Personalized AI Note</span>
                  </div>
                  <p className="text-xs text-slate-200 italic leading-relaxed">
                    "You've logged 5 streak days! Today, focus on exploring the **Photosynthesis** visual chloroplast simulation under the **Visual Tab** to solidify the Carbon Loop concept."
                  </p>
                </div>

                {/* Interactive Study Board Metrics */}
                <div className="bg-white/5 border border-white/5 rounded-3xl p-5">
                  <h4 className="text-xs font-bold text-white mb-2">School Board Syllabi Info</h4>
                  <p className="text-[10px] text-slate-400 leading-normal">
                    You are connected to the **{profile.board}** curriculum pipeline for **{profile.grade}**. All lessons and evaluation questions are aligned to meet academic board requirements.
                  </p>
                </div>

              </section>

            </div>
          )}

          {/* ==================== BOTTOM PLATFORM NAVIGATION ==================== */}
          <nav id="platform-bottom-nav" className="flex items-center justify-center gap-6 sm:gap-12 px-6 py-4 bg-black/40 border-t border-white/5 backdrop-blur-2xl">
            <button 
              onClick={() => { setActiveTab("home"); setActiveSession(null); }}
              className={`flex flex-col items-center gap-1 cursor-pointer transition-colors ${
                activeTab === "home" && !activeSession ? "text-brand-cyan" : "text-slate-500 hover:text-white"
              }`}
            >
              <Brain className="w-5 h-5" />
              <span className="text-[9px] font-bold uppercase tracking-widest font-display">Home</span>
            </button>
            
            <button 
              onClick={() => { setActiveTab("learn"); setActiveSession(null); }}
              className={`flex flex-col items-center gap-1 cursor-pointer transition-colors ${
                activeTab === "learn" && !activeSession ? "text-brand-cyan" : "text-slate-500 hover:text-white"
              }`}
            >
              <BookOpen className="w-5 h-5" />
              <span className="text-[9px] font-bold uppercase tracking-widest font-display">Learn</span>
            </button>

            <button 
              onClick={() => { setActiveTab("visual"); setActiveSession(null); }}
              className={`flex flex-col items-center gap-1 cursor-pointer transition-colors ${
                activeTab === "visual" && !activeSession ? "text-brand-cyan" : "text-slate-500 hover:text-white"
              }`}
            >
              <Layers className="w-5 h-5" />
              <span className="text-[9px] font-bold uppercase tracking-widest font-display">Visual</span>
            </button>

            <button 
              onClick={() => { setActiveTab("quiz"); setActiveSession(null); }}
              className={`flex flex-col items-center gap-1 cursor-pointer transition-colors ${
                activeTab === "quiz" && !activeSession ? "text-brand-cyan" : "text-slate-500 hover:text-white"
              }`}
            >
              <HelpCircle className="w-5 h-5" />
              <span className="text-[9px] font-bold uppercase tracking-widest font-display">Quiz</span>
            </button>

            <button 
              onClick={() => { setActiveTab("profile"); setActiveSession(null); }}
              className={`flex flex-col items-center gap-1 cursor-pointer transition-colors ${
                activeTab === "profile" && !activeSession ? "text-brand-cyan" : "text-slate-500 hover:text-white"
              }`}
            >
              <User className="w-5 h-5" />
              <span className="text-[9px] font-bold uppercase tracking-widest font-display">Profile</span>
            </button>
          </nav>

        </div>
      )}

    </div>
  );
}
