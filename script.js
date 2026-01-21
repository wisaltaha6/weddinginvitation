const tapScreen = document.getElementById("tapScreen");
const invitation = document.getElementById("invitation");
const music = document.getElementById("weddingMusic");

// Start music on first interaction (mobile safe)
let musicStarted = false;
function startMusic() {
    if (!musicStarted) {
        music.play().catch(() => {});
        musicStarted = true;
    }
}

// TAP SCREEN
tapScreen.addEventListener("click", () => {
    startMusic();
    tapScreen.classList.add("fade-out");
    setTimeout(() => {
        tapScreen.style.display = "none";
        invitation.classList.remove("hidden");
    }, 1000);
});

// COUNTDOWN
const weddingTimestamp = new Date("2026-04-25T17:00:00-04:00").getTime();
setInterval(() => {
    const now = new Date().getTime();
    const distance = weddingTimestamp - now;

    document.getElementById("days").innerText = Math.max(0, Math.floor(distance / (1000 * 60 * 60 * 24)));
    document.getElementById("hours").innerText = Math.max(0, Math.floor((distance / (1000 * 60 * 60)) % 24));
    document.getElementById("minutes").innerText = Math.max(0, Math.floor((distance / (1000 * 60)) % 60));
}, 1000);

// SCROLL REVEAL
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll(".fade-scroll").forEach(el => observer.observe(el));

// If user comes back from RSVP page, start music again
document.addEventListener("DOMContentLoaded", () => {
    startMusic();
});
