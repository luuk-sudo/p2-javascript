function light_mode() {
    document.body.style.backgroundColor = "white";
    document.body.style.color = "black";
    document.getElementById("title").innerHTML = 'Good morning <span id="emoji">🌞</span>';
}

function dark_mode() {
    document.body.style.backgroundColor = "black";
    document.body.style.color = "white";
    document.getElementById("title").innerHTML = 'Good morning <span id="emoji">🌙</span>';
}