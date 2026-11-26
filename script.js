/* =================================
   AWS SBG COMMUNITY DAY
   JAVASCRIPT
================================= */


/* =================================
   REGISTRATION FORM
================================= */

const registrationForm = document.getElementById("registrationForm");
const successMessage = document.getElementById("successMessage");

registrationForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const college = document.getElementById("college").value.trim();
    const year = document.getElementById("year").value;
    const track = document.getElementById("track").value;

    if (!name || !email || !college || !year || !track) {
        alert("Please complete all registration fields.");
        return;
    }

    successMessage.textContent =
        `You're registered, ${name}! 🚀 See you at AWS SBG Community Day.`;

    successMessage.classList.add("show");

    registrationForm.reset();

    successMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});


/* =================================
   SCROLL REVEAL ANIMATION
================================= */

const revealElements = document.querySelectorAll(
    "section > *, .feature-grid article, .speaker-grid article, .schedule-list div"
);

const revealObserver = new IntersectionObserver(
    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("reveal-visible");

                revealObserver.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.1
    }
);


revealElements.forEach(function (element) {

    element.classList.add("reveal");

    revealObserver.observe(element);

});


/* =================================
   ACTIVE NAVIGATION
================================= */

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", function () {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active");
        }

    });

});


/* =================================
   HERO CARD FLOATING EFFECT
================================= */

const cloudCard = document.querySelector(".cloud-card");

let floatingPosition = 0;
let floatingDirection = 1;

function floatingAnimation() {

    floatingPosition += 0.015 * floatingDirection;

    if (floatingPosition > 1) {
        floatingDirection = -1;
    }

    if (floatingPosition < -1) {
        floatingDirection = 1;
    }

    cloudCard.style.translate =
        `0 ${floatingPosition * 6}px`;

    requestAnimationFrame(floatingAnimation);
}

floatingAnimation();
