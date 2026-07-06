/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum EducationBoard {
  CBSE = "CBSE",
  ICSE = "ICSE",
  STATE_BOARD = "State Board"
}

export enum GradeLevel {
  GRADE_6 = "Grade 6",
  GRADE_7 = "Grade 7",
  GRADE_8 = "Grade 8",
  GRADE_9 = "Grade 9",
  GRADE_10 = "Grade 10"
}

export enum LearningStyle {
  VISUAL = "Visual (Diagrams & Simulations)",
  ANALOGY = "Analogy-Based (Real-world comparisons)",
  STEP_BY_STEP = "Step-by-Step (Structured Breakdowns)",
  PRACTICAL = "Practical (Interactive Exercises)"
}

export enum LearningGoal {
  EXAM_PREP = "Excel in Exams",
  DEEP_UNDERSTANDING = "Master Core Concepts",
  CURIOSITY = "Satisfy Curiosity & General Interest",
  PROBLEM_SOLVING = "Improve Problem-Solving Skills"
}

export enum TeachingMode {
  TEACHER = "Teacher Mode",
  FRIEND = "Friend Mode",
  KID = "Kid Mode",
  STORY = "Story Mode",
  VISUAL = "Visual Mode",
  EXAM = "Exam Mode",
  DEEP_LEARNING = "Deep Learning Mode",
  QUICK_REVISION = "Quick Revision Mode",
  PARENTS = "Parents Mode",
  TEACHERS = "Teachers Mode"
}

export interface UserProfile {
  uid?: string;
  name: string;
  grade: GradeLevel;
  board: EducationBoard;
  preferredLanguage: string;
  learningStyle: LearningStyle;
  favouriteSubject: string;
  learningGoal: LearningGoal;
  streak: number;
  lastStudiedDate: string | null;
  dailyGoalMin: number;
  todayStudiedMin: number;
  weakSubjects: string[];
  strongSubjects: string[];
  // Memory Engine fields
  topicsLearned?: string[];
  weakConcepts?: string[];
  strongConcepts?: string[];
  questionsAsked?: string[];
  mistakesMade?: string[];
  quizPerformance?: Record<string, number>;
  learningSpeed?: "slow" | "normal" | "fast";
  preferredTeachingStyle?: string;
  revisionHistory?: string[];
  unlockedBadges?: string[];
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  content: string;
  timestamp: string;
  isAnalogy?: boolean;
}

export interface StudySession {
  id: string;
  subject: string;
  chapter: string;
  topic: string;
  content: string; // Ground truth lesson content
  analogies: string[];
  chatHistory: ChatMessage[];
  quizQuestions: QuizQuestion[];
  isCompleted: boolean;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number; // Index of correct option
  explanation: string;
  userAnswer?: number; // Index of selected option
}

export interface SearchResult {
  title: string;
  subject: string;
  summary: string;
  fullExplanation: string;
  interactivePrompt: string; // What we can ask next
}

export interface RecentlyStudied {
  topic: string;
  subject: string;
  date: string;
  progress: number; // 0 to 100
}

export interface RecommendedTopic {
  topic: string;
  subject: string;
  difficulty: "Easy" | "Medium" | "Challenging";
  estimatedMin: number;
}
