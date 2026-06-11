import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCz1W4zUI2zjOvav5VHP52FwclFvgL-hg0",
  authDomain: "tvlasestrellas-c7038.firebaseapp.com",
  projectId: "tvlasestrellas-c7038",
  storageBucket: "tvlasestrellas-c7038.firebasestorage.app",
  messagingSenderId: "343268940941",
  appId: "1:343268940941:web:1644e50ee10b0aac1d16c4",
  measurementId: "G-72SHTMC4QC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
