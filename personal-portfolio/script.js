// Select the theme toggle button
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle.querySelector("i");
if (document.body.classList.contains("light-theme")) {
    themeIcon.classList.replace("fa-moon", "fa-sun");
} else {
    themeIcon.classList.replace("fa-sun", "fa-moon");
}

// Check if a theme was previously saved
const savedTheme = localStorage.getItem("theme");


if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    themeIcon.classList.replace("fa-moon", "fa-sun");
}
// When the button is clicked
themeToggle.addEventListener("click", function () {

    // Switch between dark and light
    document.body.classList.toggle("light-theme");

    // Save the user's choice
    if (document.body.classList.contains("light-theme")) {
        localStorage.setItem("theme", "light");
    } else {
        localStorage.setItem("theme", "dark");
    }

});
// Select all hidden sections
const hiddenSections = document.querySelectorAll(".hidden");

// Create the observer
const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

});

// Observe every hidden section
hiddenSections.forEach(function (section) {
    observer.observe(section);
});
// Mobile Menu
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector("nav ul");

if (menuToggle) {
    menuToggle.addEventListener("click", function () {
        navMenu.classList.toggle("active");
    });
}
const words = [
    "Web Developer",
    "Technology Enthusiast",
    "Frontend Developer",
    "Future Software Engineer"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

const typingText = document.getElementById("typing-text");

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {
        typingText.textContent = currentWord.substring(0, charIndex++);
    } else {
        typingText.textContent = currentWord.substring(0, charIndex--);
    }

    let speed = deleting ? 50 : 100;

    if (!deleting && charIndex === currentWord.length + 1) {
        deleting = true;
        speed = 1500;
    }

    if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
    }

    setTimeout(typeEffect, speed);
}

if (typingText) {
    typeEffect();
}
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight) {

            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });

});
const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const counter = entry.target;
            const target = +counter.dataset.target;

            let count = 0;
            const increment = Math.ceil(target / 60);

            const updateCounter = () => {

                count += increment;

                if (count >= target) {
                    counter.textContent = target + "+";
                } else {
                    counter.textContent = count;
                    requestAnimationFrame(updateCounter);
                }

            };

            updateCounter();

            observer.unobserve(counter);

        }

    });

});

counters.forEach(counter => {
    counterObserver.observe(counter);
});
const backToTop = document.getElementById("back-to-top");

if (backToTop) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }

    });

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        const filter = button.dataset.filter;

        projectCards.forEach(card => {

            if (
                filter === "all" ||
                card.dataset.category.includes(filter)
            ) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

    });

});
// ===========================
// Loading Screen
// ===========================

window.addEventListener("load", function () {

    const loader = document.getElementById("loader");

    if (loader) {
        loader.classList.add("hidden-loader");
    }

});
// ===========================
// Project Modal
// ===========================

const detailsBtn = document.querySelector(".details-btn");
const modal = document.getElementById("project-modal");
const closeModal = document.querySelector(".close-modal");

if (detailsBtn && modal && closeModal) {

    detailsBtn.addEventListener("click", () => {
        modal.classList.add("show");
    });

    closeModal.addEventListener("click", () => {
        modal.classList.remove("show");
    });

    window.addEventListener("click", (event) => {
        if (event.target === modal) {
            modal.classList.remove("show");
        }
    });

}
// ===========================
// Scroll Progress Bar
// ===========================

const progressBar = document.getElementById("progress-bar");

window.addEventListener("scroll", () => {

    const scrollTop = window.scrollY;

    const documentHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress = (scrollTop / documentHeight) * 100;

    if (progressBar) {
        progressBar.style.width = progress + "%";
    }

});
// ===========================
// Cursor Glow
// ===========================

const cursorGlow = document.querySelector(".cursor-glow");

if (cursorGlow) {

    document.addEventListener("mousemove", (e) => {

        cursorGlow.style.left = e.clientX + "px";
        cursorGlow.style.top = e.clientY + "px";

    });

}
// ===========================
// Preloader
// ===========================

window.addEventListener("load", () => {

    const preloader = document.getElementById("preloader");

    if (preloader) {
        preloader.classList.add("hide");
    }

});
// ===========================
// Preloader
// ===========================

window.addEventListener("load", () => {

    const preloader = document.getElementById("preloader");

    if (preloader) {
        preloader.classList.add("hide");
    }

});
// ===========================
// Smooth Navigation Scroll
// ===========================

document.querySelectorAll('nav a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

        // Close mobile menu after clicking
        if (navMenu) {
            navMenu.classList.remove("active");
        }

    });

});
// ===========================
// Navbar Scroll Effect
// ===========================

const navbar = document.querySelector("nav");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

});