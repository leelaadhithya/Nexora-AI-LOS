import { initializeApp } from "firebase/app";
import { 
  getAuth, 
  GoogleAuthProvider, 
  signInWithPopup, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
  onAuthStateChanged,
  User
} from "firebase/auth";
import { getFirestore, collection, doc, setDoc, getDoc, updateDoc } from "firebase/firestore";

// Config loaded directly from our firebase-applet-config
const firebaseConfig = {
  apiKey: "AIzaSyBSrfol7rzm-tA55tI8sUUTWGnjLmisK0k",
  authDomain: "gen-lang-client-0693855837.firebaseapp.com",
  projectId: "gen-lang-client-0693855837",
  storageBucket: "gen-lang-client-0693855837.firebasestorage.app",
  messagingSenderId: "85992489222",
  appId: "1:85992489222:web:bbe776cae1fe3dbc9c1e87"
};

const app = initializeApp(firebaseConfig);

// Initialize Auth
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// Initialize Firestore (use the specific database ID or default)
export const db = getFirestore(app, "ai-studio-nexora-8eb249ae-0a73-46ee-ad38-5ea37d2d149e");

export {
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
  onAuthStateChanged,
  doc,
  setDoc,
  getDoc,
  updateDoc,
  collection
};
export type { User };
