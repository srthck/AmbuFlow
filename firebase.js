// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

// ─── Firebase Configuration ───────────────────────────────────────────────────
// Replace each value below with your Firebase project credentials.
// Get these from: Firebase Console → Project Settings → General → Your apps.
// NEVER commit real credentials. Use environment variables in a build pipeline.
const firebaseConfig = {
    apiKey: "YOUR_FIREBASE_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
auth.languageCode = 'en';
const provider = new GoogleAuthProvider();

// ─── Google Sign-In ───────────────────────────────────────────────────────────
const google_login = document.getElementById("google_btn");

if (google_login) {
    google_login.addEventListener('click', () => {
        signInWithPopup(auth, provider)
            .then((result) => {
                const user = result.user;
                console.log("Google sign-in successful:", user.displayName);
                window.location.href = "index.html";
            })
            .catch((error) => {
                console.error("Google sign-in error:", error.code, error.message);
            });
    });
}