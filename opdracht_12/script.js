let budget = 100;
let product = prompt("Wat kost het product?");
product = parseFloat(product);

if (!isNaN(product) && budget >= product) {
    document.write("U heeft genoeg geld");
} else {
    document.write("Helaas, te weinig geld");
}