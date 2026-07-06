import { 
  auth, 
  googleProvider, 
  signInWithPopup, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
  onAuthStateChanged,
  User 
} from "../config/firebase";

export const AuthService = {
  /**
   * Registers a student using email and password.
   */
  async registerWithEmail(email: string, pass: string): Promise<User> {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, pass);
      return userCredential.user;
    } catch (error: any) {
      console.error("[Auth] Error registering with email:", error.message || error);
      throw error;
    }
  },

  /**
   * Logs a student in using email and password.
   */
  async loginWithEmail(email: string, pass: string): Promise<User> {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, pass);
      return userCredential.user;
    } catch (error: any) {
      console.error("[Auth] Error logging in with email:", error.message || error);
      throw error;
    }
  },

  /**
   * Google Quick Sign-In.
   */
  async signInWithGoogle(): Promise<User> {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      return result.user;
    } catch (error: any) {
      console.error("[Auth] Error logging in with Google:", error.message || error);
      throw error;
    }
  },

  /**
   * Sends a password reset recovery email.
   */
  async sendPasswordReset(email: string): Promise<void> {
    try {
      await sendPasswordResetEmail(auth, email);
    } catch (error: any) {
      console.error("[Auth] Error sending password reset email:", error.message || error);
      throw error;
    }
  },

  /**
   * Secure session logout.
   */
  async logoutUser(): Promise<void> {
    try {
      await signOut(auth);
    } catch (error: any) {
      console.error("[Auth] Error logging out:", error.message || error);
      throw error;
    }
  },

  /**
   * Listens to Firebase secure auth state transitions.
   */
  onSessionStateChanged(callback: (user: User | null) => void) {
    return onAuthStateChanged(auth, callback);
  }
};
