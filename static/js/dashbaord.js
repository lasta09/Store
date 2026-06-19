document.addEventListener("DOMContentLoaded", () => {

    console.log("EMS Dashboard Loaded");

    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {

        card.addEventListener("mouseover", () => {
            card.style.transform = "translateY(-5px)";
            card.style.transition = ".3s";
        });

        card.addEventListener("mouseout", () => {
            card.style.transform = "translateY(0)";
        });

    });

});