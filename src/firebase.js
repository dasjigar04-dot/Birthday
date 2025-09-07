// src/firebase.js

import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDNB2ZmME1s_yDT_yorzhB1zXcQwjBzkNg",
  authDomain: "birthday-site-db.firebaseapp.com",
  projectId: "birthday-site-db",
  storageBucket: "birthday-site-db.appspot.com", // ✅ correct domain!
  messagingSenderId: "39434373494",
  appId: "1:39434373494:web:32a8de51d9bd6880349257",
  measurementId: "G-HMF100HLSE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Named exports only ✅
export const db = getFirestore(app);
export const storage = getStorage(app);
