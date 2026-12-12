
const cards = document.querySelectorAll(
    ".service-card, .project-card"
);

cards.forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.style.transition = "0.3s";
    });
});
