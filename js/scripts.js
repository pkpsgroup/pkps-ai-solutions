/* ==========================================================
   PKPS AI SOLUTIONS
   Version : 1.0
========================================================== */

/* ===========================
   STICKY NAVBAR
=========================== */

window.addEventListener("scroll", function () {

    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {

        navbar.style.background = "rgba(5,8,22,.95)";
        navbar.style.padding = "12px 0";
        navbar.style.boxShadow = "0 15px 40px rgba(0,0,0,.35)";

    }

    else {

        navbar.style.background = "rgba(5,8,22,.75)";
        navbar.style.padding = "18px 0";
        navbar.style.boxShadow = "none";

    }

});


/* ===========================
   SMOOTH SCROLL
=========================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});


/* ===========================
   ACTIVE MENU
=========================== */

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        const sectionHeight = section.clientHeight;

        if (scrollY >= sectionTop) {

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


/* ===========================
   COUNTER ANIMATION
=========================== */

const counters = document.querySelectorAll(".counter");

const speed = 200;

counters.forEach(counter => {

    const updateCounter = () => {

        const target = +counter.getAttribute("data-target");

        const count = +counter.innerText;

        const increment = target / speed;

        if (count < target) {

            counter.innerText = Math.ceil(count + increment);

            setTimeout(updateCounter, 15);

        }

        else {

            counter.innerText = target;

        }

    };

    updateCounter();

});


/* ===========================
   HERO BUTTON EFFECT
=========================== */

document.querySelectorAll(".btn-primary").forEach(button => {

    button.addEventListener("mouseenter", function () {

        this.style.transform = "translateY(-4px) scale(1.03)";

    });

    button.addEventListener("mouseleave", function () {

        this.style.transform = "translateY(0) scale(1)";

    });

});


/* ===========================
   SCROLL TO TOP
=========================== */

const scrollButton = document.createElement("button");

scrollButton.innerHTML = "↑";

scrollButton.className = "scrollTop";

document.body.appendChild(scrollButton);

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        scrollButton.classList.add("show");

    }

    else {

        scrollButton.classList.remove("show");

    }

});

scrollButton.onclick = () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

};


/* ===========================
   PAGE LOADED
=========================== */

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});

console.log("PKPS AI Solutions v1.0 Loaded Successfully");