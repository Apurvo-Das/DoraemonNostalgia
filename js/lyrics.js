const buttons = document.querySelectorAll(".lyrics-btn");

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        const lyrics = btn.nextElementSibling;

        if (lyrics.style.display === "block") {
            lyrics.style.display = "none";
            btn.textContent = "Show Lyrics";
        } else {
            lyrics.style.display = "block";
            btn.textContent = "Hide Lyrics";
        }
    });
});
