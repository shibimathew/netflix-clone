// Import Firebase core
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// ✅ Import Auth
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut
} from "firebase/auth";

// ✅ Import Firestore
import { getFirestore, doc, setDoc } from "firebase/firestore";

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyB78bHZsUtI0u69h_BA8PfdiGvM-81FIFM",
  authDomain: "netflix-clone-c99a6.firebaseapp.com",
  projectId: "netflix-clone-c99a6",
  storageBucket: "netflix-clone-c99a6.firebasestorage.app",
  messagingSenderId: "333829174891",
  appId: "1:333829174891:web:d8e96f05d4794c301d232e",
  measurementId: "G-HFZ5PR0GXB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// ✅ FIX: Export auth
export const auth = getAuth(app);

// ✅ FIX: Export db
export const db = getFirestore(app);

// ✅ SIGNUP
export const signup = async (name, email, password) => {
  const res = await createUserWithEmailAndPassword(auth, email, password);
  const user = res.user;

  await setDoc(doc(db, "users", user.uid), {
    uid: user.uid,
    name,
    email,
    watchlist: []
  });
};

// ✅ LOGIN
export const login = async (email, password) => {
  await signInWithEmailAndPassword(auth, email, password);
};

// ✅ LOGOUT
export const logout = async () => {
  await signOut(auth);
};