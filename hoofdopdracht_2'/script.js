let pizzaCount = 0;

const pizzaCountElement = document.getElementById("pizza-count");
const pizzaButton = document.getElementById("pizza-button");
const messageElement = document.getElementById("message");
const winOverlay = document.getElementById("win-overlay");
const playAgainButton = document.getElementById("play-again");

function updatePizzaCount() {
    pizzaCountElement.innerHTML = pizzaCount + " pizza's";

    if (pizzaCount === 0) {
        messageElement.innerHTML = "Start met 0 pizza's!";
    } else if (pizzaCount === 1) {
        messageElement.innerHTML = "Je hebt 1 pizza!";
    } else if (pizzaCount < 10) {
        messageElement.innerHTML = "Je hebt " + pizzaCount + " pizza's!";
    } else {
        messageElement.innerHTML = "Je hebt 10 pizza's!";
        winOverlay.classList.add("visible");
    }
}

pizzaButton.onclick = function () {
    pizzaCount = pizzaCount + 1;
    updatePizzaCount();
};

playAgainButton.onclick = function () {
    pizzaCount = 0;
    winOverlay.classList.remove("visible");
    updatePizzaCount();
};