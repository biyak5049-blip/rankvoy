
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB3yHdVPe2Mx1KsDNI9RHt16psklr5n3sc",
  authDomain: "rankvoy.firebaseapp.com",
  projectId: "rankvoy",
  storageBucket: "rankvoy.firebasestorage.app",
  messagingSenderId: "615926811017",
  appId: "1:615926811017:web:13f80795fadb34a2827958",
  measurementId: "G-SHHQPR884S",
};

const app = getApps().length
  ? getApp()
  : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
