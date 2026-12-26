// Add a small interactive state without changing the card's static information.
document.addEventListener("DOMContentLoaded", function () {
    const card = document.querySelector(".student-card");

    if (card) {
        card.addEventListener("click", function () {
            card.classList.toggle("is-selected");
        });
    }
});
