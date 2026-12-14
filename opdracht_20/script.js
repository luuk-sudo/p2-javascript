const emojis = [ "😎", "🐱", "🍕", "🎮", "🐰"];
const toonEmojiKnop = document.getElementById("toon-emoji");
const emojiWeergave = document.getElementById("emoji");

toonEmojiKnop.addEventListener("click", () => {
    const willekeurigeIndex = Math.floor(Math.random() * emojis.length);
    emojiWeergave.textContent = emojis[willekeurigeIndex];
});