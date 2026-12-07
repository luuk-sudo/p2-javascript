const passwordInput = document.getElementById("password");
const passwordStatus = document.getElementById("password-status");

passwordInput.addEventListener("keyup", function () {
    const passwordLength = passwordInput.value.length;

    if (passwordLength < 6) {
        passwordStatus.textContent = "Wachtwoord te kort";
        passwordStatus.style.color = "red";
    } else {
        passwordStatus.textContent = "Sterk wachtwoord!";
        passwordStatus.style.color = "green";
    }

    passwordStatus.textContent += " Je hebt nu " + passwordLength + " tekens ingevoerd.";
});