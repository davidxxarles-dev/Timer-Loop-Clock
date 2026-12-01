// Looping counter 0–20
let loopNum = 0;
setInterval(() => {
  document.getElementById("loop").textContent = loopNum;
  loopNum = (loopNum + 1) % 21; // wrap back to 0 after 20
}, 1000);

// Countdown to December 23
function updateCountdown() {
  const now = new Date();
  let target = new Date(now.getFullYear(), 11, 23, 0, 0, 0); // Dec is month 11
  if (now > target) {
    target = new Date(now.getFullYear() + 1, 11, 23, 0, 0, 0);
  }
  document.getElementById("target-year").textContent = target.getFullYear();

  const diff = target - now;
  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const m = Math.floor((diff / (1000 * 60)) % 60);
  const s = Math.floor((diff / 1000) % 60);

  const countdown = `${d}d ${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  document.getElementById("countdown-display").textContent = countdown;
}
setInterval(updateCountdown, 1000);
updateCountdown(); // run once immediately

// Digital Clock
function updateClock() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  const ss = String(now.getSeconds()).padStart(2, "0");
  document.getElementById("digital-clock").textContent = `|${hh}:${mm}:${ss}|`;

  document.getElementById("date-display").textContent = now.toDateString();
  document.getElementById("tz-info").textContent = Intl.DateTimeFormat().resolvedOptions().timeZone;
}
setInterval(updateClock, 1000);
updateClock(); // run once immediately
