import { initializeApp, getApps, getApp } from "firebase-admin/app";
import { getFirestore, Firestore } from "firebase-admin/firestore";
import { getAuth, Auth } from "firebase-admin/auth";
import fs from "fs";
import path from "path";

let dbAdmin: Firestore | null = null;
let authAdmin: Auth | null = null;

export function initializeFirebaseAdmin() {
  if (dbAdmin && authAdmin) {
    return { db: dbAdmin, auth: authAdmin };
  }

  try {
    let projectId = "gen-lang-client-0693855837";
    let databaseId = "ai-studio-nexora-8eb249ae-0a73-46ee-ad38-5ea37d2d149e";

    // Read config file if present to resolve configuration dynamically
    const configPath = path.join(process.cwd(), "firebase-applet-config.json");
    if (fs.existsSync(configPath)) {
      try {
        const config = JSON.parse(fs.readFileSync(configPath, "utf-8"));
        if (config.projectId) projectId = config.projectId;
        if (config.firestoreDatabaseId) databaseId = config.firestoreDatabaseId;
      } catch (e) {
        console.warn("Failed to parse firebase-applet-config.json in backend admin config:", e);
      }
    }

    // Initialize application if not already initialized
    const apps = getApps();
    if (apps.length === 0) {
      initializeApp({
        projectId: projectId
      });
      console.log(`[Firebase Admin] Initialized backend with Project ID: ${projectId}`);
    }

    // Initialize firestore referencing the custom databaseId if specified
    const appInstance = getApp();
    
    // @ts-ignore
    dbAdmin = getFirestore(appInstance, databaseId);
    if (!dbAdmin) {
      dbAdmin = getFirestore();
    }
    
    authAdmin = getAuth();
    console.log(`[Firebase Admin] Connected successfully to custom Database ID: ${databaseId}`);

    return { db: dbAdmin, auth: authAdmin };
  } catch (error) {
    console.error("❌ Failed to initialize Firebase Admin in backend:", error);
    // Return a mock-safe fallback to prevent application crashes
    return {
      db: null as any,
      auth: null as any
    };
  }
}
