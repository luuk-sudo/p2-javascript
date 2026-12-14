const activiteiten = [
    "wandelen",
    "mediteren",
    "een dutje doen",
    "een korte pauze nemen",
    "naar buiten gaan"
];

const onderwerpen = [
    "een kop thee",
    "je favoriete boek",
    "je telefoon uitzetten",
    "rustige muziek",
    "een fijne plek"
];

const geefAdviesKnop = document.getElementById("geef-advies");
const adviesWeergave = document.getElementById("advies");

geefAdviesKnop.addEventListener("click", () => {
    const activiteit = activiteiten[Math.floor(Math.random() * activiteiten.length)];
    const onderwerp = onderwerpen[Math.floor(Math.random() * onderwerpen.length)];

    adviesWeergave.textContent = `Vandaag moet jij ${activiteit} met ${onderwerp}.`;
});