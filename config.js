// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { 
    getAuth, 
    createUserWithEmailAndPassword,
    onAuthStateChanged, 
    signInWithEmailAndPassword,
    signOut
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js"; // ✅ Same version

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAQOaaL-IC9lcKRSelAqv6W9ttYw447MRo",
    authDomain: "smit-authentication-app.firebaseapp.com",
    projectId: "smit-authentication-app",
    storageBucket: "smit-authentication-app.appspot.com",
    messagingSenderId: "614924523485",
    appId: "1:614924523485:web:094b27ed2857863ac98834",
    measurementId: "G-BCC59C1XGJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export {
    auth,
    createUserWithEmailAndPassword,
    onAuthStateChanged,
    signInWithEmailAndPassword,
    signOut
};