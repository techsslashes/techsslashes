import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getAnalytics, isSupported } from "firebase/analytics";

const firebaseConfig = {
    apiKey: "AIzaSyBpYi9SPfCzijxb89JM0qS-MkVoz0VL4cg",
    authDomain: "testing-ea4c4.firebaseapp.com",
    projectId: "testing-ea4c4",
    storageBucket: "testing-ea4c4.firebasestorage.app",
    messagingSenderId: "920025511908",
    appId: "1:920025511908:web:3cc773f2e7be190ff7f9f1",
    measurementId: "G-957W29X8X4"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

let analytics;
if (typeof window !== "undefined") {
    isSupported().then((supported) => {
        if (supported) {
            analytics = getAnalytics(app);
        }
    });
}

export { auth, googleProvider, analytics };
