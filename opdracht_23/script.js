const snacks = [];
const snackInvoer = document.getElementById("snack-invoer");
const voegSnackToeKnop = document.getElementById("voeg-snack-toe");
const snackLijst = document.getElementById("snacklijst");

voegSnackToeKnop.addEventListener("click", () => {
    const snack = snackInvoer.value.trim();

    if (!snack) {
        return;
    }

    snacks.push(snack);
    snackInvoer.value = "";

    snackLijst.replaceChildren();
    snacks.forEach((item) => {
        const lijstItem = document.createElement("li");
        lijstItem.textContent = item;
        snackLijst.appendChild(lijstItem);
    });
});