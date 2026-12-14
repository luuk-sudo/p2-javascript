const naamInvoer = document.getElementById("naam");
const begroetKnop = document.getElementById("begroet");
const begroetingWeergave = document.getElementById("begroeting");

begroetKnop.addEventListener("click", () => {
    const naam = naamInvoer.value;
    begroetingWeergave.textContent = `Hallo, ${naam}!`;
});