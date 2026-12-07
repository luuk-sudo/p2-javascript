let clickCount = 0;

const heading = document.getElementById("click-heading");

heading.addEventListener("click", function () {
    clickCount = clickCount + 1;
    heading.innerHTML = "Klik mij! " + clickCount;

    if (clickCount % 2 === 0) {
        heading.style.color = "blue";
    } else {
        heading.style.color = "red";
    }
});