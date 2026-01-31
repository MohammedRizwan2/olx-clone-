// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";;
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBEpOoZOVhtWcldNtDfBV1JEVNp-Uqt4RY",
  authDomain: "olx-clone-d0c78.firebaseapp.com",
  projectId: "olx-clone-d0c78",
  storageBucket: "olx-clone-d0c78.firebasestorage.app",
  messagingSenderId: "963696978806",
  appId: "1:963696978806:web:a24ab71684b9164c2e2857",
  measurementId: "G-C9YEVTD22D"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
const analytics = getAnalytics(app);