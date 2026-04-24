/* ==========================================================
   PASSWORD PAGE - Yiyi's Birthday-Page Login
   ========================================================== */

// GANTI PASSWORD INI SESUAI TANGGAL LAHIR DIA
// Format: DDMMYYYY atau apa aja yang kamu mau
// Contoh: kalau ultahnya 25 April 2005 → "25042005"
const CORRECT_PASSWORD = "25042005";

const passwordInput = document.getElementById("passwordInput");
const unlockBtn = document.getElementById("unlockBtn");
const screenContent = document.getElementById("screenContent");
const screenFrame = document.getElementById("screenFrame");
const errorMsg = document.getElementById("errorMsg");
const bootingScreen = document.getElementById("bootingScreen");
const bootBar = document.getElementById("bootBar");

// Fungsi cek password
function checkPassword() {
  const entered = passwordInput.value.trim();

  if (entered === CORRECT_PASSWORD) {
    // CORRECT - Trigger boot sequence
    startBootSequence();
  } else {
    // WRONG - shake + red screen
    showError();
  }
}

// Error effect
function showError() {
  screenFrame.classList.add("shake");
  screenContent.classList.add("screen-error");
  errorMsg.classList.remove("opacity-0");
  errorMsg.classList.add("opacity-100");

  setTimeout(() => {
    screenFrame.classList.remove("shake");
  }, 500);

  setTimeout(() => {
    screenContent.classList.remove("screen-error");
    errorMsg.classList.remove("opacity-100");
    errorMsg.classList.add("opacity-0");
    passwordInput.value = "";
  }, 2000);
}

// Boot sequence → redirect to page 2
function startBootSequence() {
  bootingScreen.classList.remove("hidden");
  bootingScreen.classList.add("flex");

  // Animate loading bar
  setTimeout(() => {
    bootBar.style.width = "100%";
  }, 100);

  // Redirect after animation
  setTimeout(() => {
    window.location.href = "page2.html";
  }, 2500);
}

// Event listeners
unlockBtn.addEventListener("click", checkPassword);

passwordInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    checkPassword();
  }
});

// Auto focus input
window.addEventListener("load", () => {
  setTimeout(() => passwordInput.focus(), 500);
});
