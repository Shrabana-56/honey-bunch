function showLove() {
    document.getElementById("surprise").innerText =
        "i love you bobo because you're my honeybunch sugarplum and my ghuchupuchu🌹❤️";
}
const roseContainer = document.querySelector(".rose-container");

function createRose() {
    const rose = document.createElement("div");
    rose.classList.add("rose");
    rose.innerText = "🌹";
    rose.style.left = Math.random() * 100 + "vw";
    rose.style.animationDuration = Math.random() * 3 + 2 + "s";

    roseContainer.appendChild(rose);

    setTimeout(() => {
        rose.remove();
    }, 5000);
}

setInterval(createRose, 300);
