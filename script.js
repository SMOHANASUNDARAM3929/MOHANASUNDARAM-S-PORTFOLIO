// Loader: hide when page is ready (with a safety timeout)
const loader = document.getElementById("loader");
const hideLoader = () => loader.classList.add("hide");
window.addEventListener("load", () => setTimeout(hideLoader, 400));
setTimeout(hideLoader, 4000);

// Nav style + back-to-top button + active link
const nav = document.querySelector("nav");
const topBtn = document.getElementById("topBtn");
const sections = document.querySelectorAll("main section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {
    nav.classList.toggle("scrolled", window.scrollY > 50);
    topBtn.style.display = window.scrollY > 300 ? "block" : "none";

    let current = "";
    sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 160) current = section.id;
    });
    navLinks.forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + current);
    });
});

topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Mobile menu
function toggleMenu() {
    document.querySelector("nav ul").classList.toggle("active");
}
document.querySelectorAll("nav ul a").forEach(a =>
    a.addEventListener("click", () => document.querySelector("nav ul").classList.remove("active"))
);

// Typing effect
const typingText = document.getElementById("typing-text");
const texts = [
    "AI & Data Science Student",
    "Machine Learning Enthusiast",
    "Python Developer",
    "Future Software Developer"
];
let textIndex = 0, charIndex = 0, deleting = false;

function typeEffect() {
    const currentText = texts[textIndex];
    if (!deleting) {
        typingText.textContent = currentText.substring(0, ++charIndex);
        if (charIndex === currentText.length) {
            deleting = true;
            setTimeout(typeEffect, 1500);
            return;
        }
    } else {
        typingText.textContent = currentText.substring(0, --charIndex);
        if (charIndex === 0) {
            deleting = false;
            textIndex = (textIndex + 1) % texts.length;
        }
    }
    setTimeout(typeEffect, deleting ? 45 : 90);
}
typeEffect();

// Skill bars fill when scrolled into view
const bars = document.querySelectorAll(".skill-progress");
bars.forEach(b => b.style.setProperty("--w", b.dataset.level + "%"));
const barObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.width = entry.target.dataset.level + "%";
            barObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.4 });
bars.forEach(b => barObserver.observe(b));

// Contact form (Formspree)
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", async event => {
    event.preventDefault();
    formStatus.textContent = "Sending...";
    try {
        const response = await fetch(contactForm.action, {
            method: "POST",
            body: new FormData(contactForm),
            headers: { "Accept": "application/json" }
        });
        if (response.ok) {
            formStatus.textContent = "Message sent. I'll reply soon.";
            contactForm.reset();
        } else {
            formStatus.textContent = "Message not sent. Please try again.";
        }
    } catch (error) {
        formStatus.textContent = "Message not sent. Check your connection and try again.";
    }
});
