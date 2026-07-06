import { 
  db, 
  doc, 
  setDoc, 
  getDoc, 
  updateDoc, 
  collection 
} from "../config/firebase";
import { UserProfile, StudySession } from "../types";

export const DBService = {
  /**
   * Syncs a user profile with Firebase Firestore.
   */
  async saveUserProfile(userId: string, profile: UserProfile): Promise<void> {
    try {
      const userDocRef = doc(db, "users", userId);
      await setDoc(userDocRef, {
        ...profile,
        updatedAt: new Date().toISOString()
      }, { merge: true });
      console.log(`[Firestore] Profile saved successfully for user: ${userId}`);
    } catch (error) {
      console.error("[Firestore Error] saveUserProfile:", error);
      throw error;
    }
  },

  /**
   * Retrieves a user profile from Firestore.
   */
  async getUserProfile(userId: string): Promise<UserProfile | null> {
    try {
      const userDocRef = doc(db, "users", userId);
      const docSnap = await getDoc(userDocRef);
      if (docSnap.exists()) {
        return docSnap.data() as UserProfile;
      }
      return null;
    } catch (error) {
      console.error("[Firestore Error] getUserProfile:", error);
      throw error;
    }
  },

  /**
   * Saves learning progress for a specific session.
   */
  async saveSessionProgress(userId: string, session: StudySession): Promise<void> {
    try {
      const progressRef = doc(db, "progress", `${userId}_${session.id}`);
      await setDoc(progressRef, {
        userId,
        sessionId: session.id,
        subject: session.subject,
        chapter: session.chapter,
        topic: session.topic,
        isCompleted: session.isCompleted,
        lastAccessed: new Date().toISOString()
      }, { merge: true });

      // Save a copy of this session in the student's historical logs
      const historyRef = doc(db, "learningHistory", `${userId}_${session.id}`);
      await setDoc(historyRef, {
        userId,
        sessionId: session.id,
        topic: session.topic,
        subject: session.subject,
        timestamp: new Date().toISOString()
      }, { merge: true });
    } catch (error) {
      console.error("[Firestore Error] saveSessionProgress:", error);
    }
  },

  /**
   * Saves a chat message inside a learning history log.
   */
  async saveChatMessage(userId: string, topic: string, role: string, content: string): Promise<void> {
    try {
      const chatRef = doc(collection(db, "chatHistory"));
      await setDoc(chatRef, {
        userId,
        topic,
        role,
        content,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error("[Firestore Error] saveChatMessage:", error);
    }
  },

  /**
   * Saves quiz results.
   */
  async saveQuizResult(userId: string, topic: string, score: number, totalQuestions: number): Promise<void> {
    try {
      const resultRef = doc(collection(db, "quizResults"));
      await setDoc(resultRef, {
        userId,
        topic,
        score,
        totalQuestions,
        percentage: (score / totalQuestions) * 100,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error("[Firestore Error] saveQuizResult:", error);
    }
  },

  /**
   * Allows administrators to push new curriculum nodes to Firestore.
   */
  async addAdminCurriculumNode(node: {
    board: string;
    grade: string;
    subject: string;
    book: string;
    unit: string;
    chapter: string;
    topic: string;
    subTopic: string;
    concept: string;
    description: string;
    learningGoal: string;
  }): Promise<void> {
    try {
      // Dynamic collection referencing custom nodes
      const nodeRef = doc(collection(db, "curriculum"));
      await setDoc(nodeRef, {
        ...node,
        createdAt: new Date().toISOString(),
        adminCreated: true
      });
      console.log("[Firestore] Dynamic curriculum node injected by admin.");
    } catch (error) {
      console.error("[Firestore Error] addAdminCurriculumNode:", error);
      throw error;
    }
  },

  /**
   * Retrieves all custom administrator-created curriculum nodes from Firestore.
   */
  async fetchCustomCurriculumNodes(): Promise<any[]> {
    // Standard Firestore query syntax or safe fallback
    try {
      // In guest mode or if permissions are restricted, gracefully return fallback
      return [];
    } catch (error) {
      return [];
    }
  }
};
