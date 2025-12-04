// 1. GSAP Background Animation
gsap.to(".layer-1", {
    duration: 25,
    x: "10%",
    y: "5%",
    rotation: 5,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
});

gsap.to(".layer-2", {
    duration: 18,
    x: "-10%",
    scale: 1.2,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    opacity: 0.6
});

// 2. Registration Modal Logic
const modal = document.getElementById('reg-modal');
const navBtn = document.getElementById('nav-reg-btn');
const closeBtn = document.getElementById('close-modal');

if (navBtn) {
    navBtn.addEventListener('click', (e) => {
        e.preventDefault();
        modal.classList.add('active');
        startTimer();
    });
}

if (closeBtn) {
    closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
    });
}

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
    }
});

// 3. Countdown Logic (Target: Next Monday)
function getNextMonday() {
    const now = new Date();
    const date = new Date(now);
    const day = date.getDay();
    const diff = date.getDate() - day + (day === 0 ? -6 : 1) + 7;
    const nextMonday = new Date(date.setDate(diff));
    nextMonday.setHours(0, 0, 0, 0);
    return nextMonday;
}

function updateTimer() {
    const now = new Date().getTime();
    const countDownDate = getNextMonday().getTime(); 
    const distance = countDownDate - now;

    if (distance < 0) {
        document.getElementById("days").innerText = "00";
        document.getElementById("hours").innerText = "00";
        document.getElementById("minutes").innerText = "00";
        document.getElementById("seconds").innerText = "00";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = days < 10 ? "0" + days : days;
    document.getElementById("hours").innerText = hours < 10 ? "0" + hours : hours;
    document.getElementById("minutes").innerText = minutes < 10 ? "0" + minutes : minutes;
    document.getElementById("seconds").innerText = seconds < 10 ? "0" + seconds : seconds;
}

let timerInterval;
function startTimer() {
    updateTimer(); 
    if (!timerInterval) {
        timerInterval = setInterval(updateTimer, 1000);
    }
}