
function changeClothes(category, clothes) {
    document.getElementById(category).textContent = clothes;

    document.getElementById("message").textContent =
        "Super ! J'adore ce style ! 💖";
}

function resetGame() {
    document.getElementById("top").textContent = "👚";
    document.getElementById("bottom").textContent = "👖";
    document.getElementById("shoes").textContent = "👠";
    document.getElementById("accessory").textContent = "💎";

    document.getElementById("message").textContent =
        "Mon look préféré !";
}
