
import { auth } from "./firebase.js";

import {
    signInWithEmailAndPassword,
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

// अपनी असली Admin UID यहाँ डालना
const ADMIN_UID = "X7jtjpz3PIgbpWR3rsfaXEoKUY13";

const loginScreen = document.getElementById("adminLoginScreen");
const loginForm = document.getElementById("adminLoginForm");
const loginMessage = document.getElementById("adminLoginMessage");
const dashboard = document.querySelector(".dashboard");

// Login होने तक Dashboard छिपा रहेगा
dashboard.style.display = "none";

loginForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const email = document.getElementById("adminEmail").value.trim();
    const password = document.getElementById("adminPassword").value;

    loginMessage.textContent = "Logging in...";

    try {
        await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
        loginMessage.textContent = "Login failed. Check your email and password.";
    }
});

onAuthStateChanged(auth, async function(user) {
    if (user && user.uid === ADMIN_UID) {
        loginScreen.style.display = "none";
        dashboard.style.display = "";
    } else {
        dashboard.style.display = "none";
        loginScreen.style.display = "flex";

        if (user) {
            await signOut(auth);
            loginMessage.textContent = "Access denied. Admin only.";
        }
    }
});
