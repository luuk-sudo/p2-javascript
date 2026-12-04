let aantal = 0;

const aantalElement = document.getElementById("aantal");
const statusElement = document.getElementById("status");

function toonTeller() {
    aantalElement.textContent = `${aantal} Red Bull`;

    if (aantal >= 5) {
        aantalElement.style.color = "red";
        statusElement.textContent = "Pauze? Water is ook lekker";
    } else if (aantal >= 3) {
        aantalElement.style.color = "orange";
        statusElement.textContent = "Dat zijn er best veel...";
    } else {
        aantalElement.style.color = "green";
        statusElement.textContent = "";
    }
}

document.getElementById("plus-knop").addEventListener("click", function () {
    aantal++;
    toonTeller();
});

document.getElementById("min-knop").addEventListener("click", function () {
    if (aantal > 0) {
        aantal--;
        toonTeller();
    }
});

document.getElementById("reset-knop").addEventListener("click", function () {
    aantal = 0;
    toonTeller();
});

toonTeller();