
// Mobile menu
function toggleMenu() {
    document.getElementById("navLinks")
        .classList.toggle("active");
}

// Typing animation
const words = [
    "Web Developer",
    "Designer",
    "Creative Learner"
];

let wordIndex = 0;
let charIndex = 0;

function typeEffect() {
    const typing = document.getElementById("typing");

    if (charIndex < words[wordIndex].length) {
        typing.textContent += words[wordIndex].charAt(charIndex);
        charIndex++;
        setTimeout(typeEffect, 120);
    } else {
        setTimeout(() => {
            typing.textContent = "";
            charIndex = 0;
            wordIndex = (wordIndex + 1) % words.length;
            typeEffect();
        }, 1500);
    }
}

typeEffect();

// Contact form demo
document.getElementById("contactForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        document.getElementById("response")
            .textContent =
            "Thank you! Your message is ready. 💜";

        this.reset();
    });
