const leeftijd = parseInt(prompt("Wat is je leeftijd?"));

if (leeftijd < 18) {
    document.getElementById("uitkomst").textContent =
        "Je mag hier nog niet naar binnen.";
} else {
    document.getElementById("uitkomst").textContent = "Welkom!";
}