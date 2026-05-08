import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBLgQb0v8fkkVN9au-oRrNMGmCOkcm0bdM",
  authDomain: "sweetbites-66cde.firebaseapp.com",
  projectId: "sweetbites-66cde",
  storageBucket: "sweetbites-66cde.firebasestorage.app",
  messagingSenderId: "398635524429",
  appId: "1:398635524429:web:6007d395222fbabc8fd704",
  measurementId: "G-4LW8SQ9DW4"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);