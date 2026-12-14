const favorieteDingen = ["pizza", "katten", "konijnen", "GTA", "Minecraft"];
const overzicht = document.getElementById("overzicht");

overzicht.innerHTML = `
    <p>Eerste item: ${favorieteDingen[0]}</p>
    <p>Laatste item: ${favorieteDingen[favorieteDingen.length - 1]}</p>
    <p>Totaal aantal items: ${favorieteDingen.length}</p>
`;