// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.2.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.2.0/firebase-analytics.js";
import { GoogleAuthProvider,signInWithPopup ,onAuthStateChanged,sendPasswordResetEmail, deleteUser, getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "https://www.gstatic.com/firebasejs/13.2.0/firebase-auth.js";
import { getFirestore, collection, getDocs, addDoc, deleteDoc, doc, updateDoc, onSnapshot, query, where } from "https://www.gstatic.com/firebasejs/13.2.0/firebase-firestore.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA_dufAy2yJOpaQqCjIagdDUFhPMZY3rBg",
  authDomain: "curd-app-68b71.firebaseapp.com",
  projectId: "curd-app-68b71",
  storageBucket: "curd-app-68b71.firebasestorage.app",
  messagingSenderId: "117096256016",
  appId: "1:117096256016:web:c26d2ba70a00e35b26b095",
  measurementId: "G-VLJW575MGZ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Cloud Firestore and get a reference to the service
const db = getFirestore(app);

// Initialize Firebase Authentication and get a reference to the service
const auth = getAuth(app);



export { onAuthStateChanged,signInWithPopup,GoogleAuthProvider, sendPasswordResetEmail,deleteUser, signOut, auth, getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword, collection, getDocs, db, addDoc, deleteDoc, doc, updateDoc, onSnapshot, query, where }


