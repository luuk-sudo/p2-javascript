const drankje = prompt("Wat wil je drinken: cola, water of koffie?");
const boodschap = document.getElementById("boodschap");

if (drankje === null) {
    boodschap.textContent = "Je hebt geen drankje gekozen.";
} else if (drankje.toLowerCase().trim() === "cola") {
    boodschap.textContent = "Je krijgt een blikje cola 🥤";
} else if (drankje.toLowerCase().trim() === "water") {
    boodschap.textContent = "Goed bezig, lekker gezond 💧";
} else if (drankje.toLowerCase().trim() === "koffie") {
    boodschap.textContent = "Energie incoming ☕";
} else {
    boodschap.textContent = "Dit drankje kennen we niet.";
}