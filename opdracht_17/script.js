const colorBlock = document.getElementById("color-block");

colorBlock.style.width = "200px";
colorBlock.style.height = "200px";
colorBlock.style.backgroundColor = "lightblue";

colorBlock.addEventListener("mouseover", function () {
    colorBlock.style.backgroundColor = "orange";
});

colorBlock.addEventListener("mouseout", function () {
    colorBlock.style.backgroundColor = "lightblue";
});