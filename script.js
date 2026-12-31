// EXPLORE BUTTON
const exploreBtn = document.querySelector(".but-expo");
const exploreSection = document.querySelector("#explore");

exploreBtn.addEventListener("click", function() {
    exploreSection.scrollIntoView({
        behavior: "smooth"
    });
});

// GENERATION CARD SELECTION
const cards = document.querySelectorAll(".gen-card");

cards.forEach(function(card) {
    card.addEventListener("click", function() {
        cards.forEach(function(item) {
            item.classList.remove("selected");
        });
        card.classList.add("selected");
    });
});