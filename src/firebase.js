import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyBnZgwZgIaiuZ4VFQd14_maGBK-WEMKkUM",
    authDomain: "eswar-gold-silver.firebaseapp.com",
    projectId: "eswar-gold-silver",
    storageBucket: "eswar-gold-silver.firebasestorage.app",
    messagingSenderId: "539599985790",
    appId: "1:539599985790:web:1eb0473033222fa0b94c2f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
