let score = 0;
let interval;
const gameArea = document.getElementById("gameArea");
const playground = document.getElementById("playGround");
const scoreEl = document.getElementById("score");

function startGame() {
    score = 0;
    scoreEl.textContent = score;
    gameArea.style.display = "block";

    interval = setInterval(spawnDorayaki, 1000);
}

function spawnDorayaki() {
    playground.innerHTML = "";

    const dorayaki = document.createElement("div");
    dorayaki.classList.add("dorayaki");
    dorayaki.textContent = "🍩";

    const x = Math.random() * 250;
    const y = Math.random() * 250;

    dorayaki.style.left = x + "px";
    dorayaki.style.top = y + "px";

    dorayaki.onclick = () => {
        score++;
        scoreEl.textContent = score;
        dorayaki.remove();
    };

    playground.appendChild(dorayaki);
}

function stopGame() {
    clearInterval(interval);
    playground.innerHTML = "";
    gameArea.style.display = "none";
}
