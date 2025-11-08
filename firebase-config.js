// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBuHBooAMJxZ8zr5MrhT22bKDJBABegOys",
  authDomain: "d4xowner.firebaseapp.com",
  databaseURL: "https://d4xowner-default-rtdb.firebaseio.com",
  projectId: "d4xowner",
  storageBucket: "d4xowner.firebasestorage.app",
  messagingSenderId: "563972856555",
  appId: "1:563972856555:web:aff03b2f4d06676cbfbcae",
  measurementId: "G-6P9VNVDEJV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };