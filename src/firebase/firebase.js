// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getDatabase } from "firebase/database";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDdPFX32yA_NWIIHPchjXdk0dfrOsVZKl4",
  authDomain: "bike-app-9d785.firebaseapp.com",
  projectId: "bike-app-9d785",
  storageBucket: "bike-app-9d785.firebasestorage.app",
  messagingSenderId: "931414878998",
  appId: "1:931414878998:web:1df1f5eaca79bff5c83e37",
  measurementId: "G-Q1XSCLSYVG",
  databaseURL: "https://bike-app-9d785-default-rtdb.asia-southeast1.firebasedatabase.app"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;

export { app, db, analytics };
