// Smooth fade-in on scroll

const sections = document.querySelectorAll("section, .header");

const revealSection = () => {
    sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();

        if (rect.top < window.innerHeight - 100) {
            sec.style.opacity = "1";
            sec.style.transform = "translateY(0)";
        }
    });
};

window.addEventListener("scroll", revealSection);
window.addEventListener("load", revealSection);

// Set starting style
sections.forEach((sec) => {
    sec.style.opacity = "0";
    sec.style.transform = "translateY(30px)";
    sec.style.transition = "all 0.9s ease";
});