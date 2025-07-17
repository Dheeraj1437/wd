// firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyCGhf8PcOI56FJ-A9sSNf1wk22nnZZBkLQ",
  authDomain: "login-form-ba3c0.firebaseapp.com",
  projectId: "login-form-ba3c0",
  storageBucket: "login-form-ba3c0.appspot.com", // ✅ fixed here
  messagingSenderId: "84574616064",
  appId: "1:84574616064:web:b70cf44c065097898d76e5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
