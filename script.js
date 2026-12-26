import { db } from "./firebase.js";
import {
    collection,
    addDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";
// PRIYANSH WEB STUDIO

console.log("Welcome to Priyansh Web Studio!");

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(e) {
        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// Welcome message
window.addEventListener("load", function() {
    console.log("Website loaded successfully!");
});
document.getElementById("websiteRequest")
.addEventListener("submit", async function(e) {

    e.preventDefault();

    const company = document.getElementById("company").value.trim();
    const name = document.getElementById("customerName").value.trim();
    const type = document.getElementById("websiteType").value;
    const description = document.getElementById("description").value.trim();
    const reference = document.getElementById("reference").value.trim() || "Not provided";
    const budget = document.getElementById("budget").value || "Not specified";
    const phone = document.getElementById("phone").value.trim();

    const submitButton = this.querySelector('[type="submit"]');

    if (submitButton) submitButton.disabled = true;

    try {
        await addDoc(collection(db, "requests"), {
            company,
            name,
            type,
            description,
            reference,
            budget,
            phone,
            status: "new",
            createdAt: serverTimestamp()
        });

        const message =
`NEW WEBSITE PROJECT REQUEST

Company: ${company}
Customer: ${name}
Website Type: ${type}
Description: ${description}
Reference: ${reference}
Budget: ${budget}
Customer WhatsApp: ${phone}

Sent from Priyansh Web Studio`;

        const whatsappURL =
            "https://wa.me/919171247440?text=" +
            encodeURIComponent(message);

        window.open(whatsappURL, "_blank");

        alert("Request successfully submitted!");

        this.reset();

    } catch (error) {
        console.error("Request submission failed:", error);
        alert("Request submit nahi hui. Please try again.");
    } finally {
        if (submitButton) submitButton.disabled = false;
    }

});

// CINEMATIC WEBSITE INTRO
window.addEventListener("load", function () {
    const preloader = document.getElementById("preloader");

    if (preloader) {
        setTimeout(function () {
            preloader.style.display = "none";
        }, 5500);
    }
});

// PREMIUM CUSTOM CURSOR
const cursor = document.querySelector(".custom-cursor");
const outline = document.querySelector(".cursor-outline");

if (cursor && outline && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.addEventListener("mousemove", function(e) {
        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";

        outline.style.left = e.clientX + "px";
        outline.style.top = e.clientY + "px";
    });

    document.querySelectorAll("a, button").forEach(function(item) {
        item.addEventListener("mouseenter", function() {
            outline.classList.add("active");
        });

        item.addEventListener("mouseleave", function() {
            outline.classList.remove("active");
        });
    });
}

// PREMIUM BUTTON CLICK SOUND
const clickSound = new Audio(
    "https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3"
);

clickSound.volume = 0.25;

document.querySelectorAll("button, .btn, a").forEach(function(element) {
    element.addEventListener("click", function() {
        clickSound.currentTime = 0;
        clickSound.play().catch(() => {});
    });
});

// SCROLL REVEAL ANIMATION
const revealElements = document.querySelectorAll(
    "section, .service-card, .pricing-card, .portfolio-card"
);

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    element.classList.add("reveal");
    revealObserver.observe(element);
});

// BACK TO TOP FUNCTION
document.addEventListener("DOMContentLoaded", function () {

    const backToTop = document.getElementById("backToTop");

    if (!backToTop) {
        console.log("Back To Top button not found!");
        return;
    }

    window.addEventListener("scroll", function () {
        backToTop.classList.toggle("show", window.scrollY > 300);
    });

    backToTop.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

});


// PWS INTERACTIVE UNIVERSE

const planet = document.querySelector(".digital-planet");
const world = document.querySelector(".world-container");
const stars = document.querySelector(".feature-stars");

if (planet && world && stars) {

    world.addEventListener("mousemove", function(e) {

        const rect = world.getBoundingClientRect();

        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        planet.style.transform =
            `rotateY(${x * 60}deg) rotateX(${-y * 60}deg)`;

        stars.style.transform =
            `translate(${x * 20}px, ${y * 20}px)`;

    });

    world.addEventListener("mouseleave", function() {

        planet.style.transform = "rotateX(0deg) rotateY(0deg)";
        stars.style.transform = "translate(0, 0)";

    });
}

