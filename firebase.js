
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyBiBHj22Sg1hM5GgZWVKjUbq8CyJn0wwQM",
    authDomain: "priyansh-web-studio.firebaseapp.com",
    projectId: "priyansh-web-studio",
    storageBucket: "priyansh-web-studio.firebasestorage.app",
    messagingSenderId: "698542437399",
    appId: "1:698542437399:web:0d17690ab2e078467a5852",
    measurementId: "G-EHVXL7FGP9"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
