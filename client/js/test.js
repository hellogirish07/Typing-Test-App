const startBtn = document.getElementById("startBtn");
const testSection = document.getElementById("testSection");
const timerElement = document.getElementById("timer");
const textDisplay = document.getElementById("textDisplay");
const textInput = document.getElementById("textInput");
const wpmElement = document.getElementById("wpm");
const accuracyElement = document.getElementById("accuracy");
const progressBar = document.getElementById("progressBar");
const resultBox = document.getElementById("resultBox");
const finalWpm = document.getElementById("finalWpm");
const finalAccuracy = document.getElementById("finalAccuracy");
const finalChars = document.getElementById("finalChars");
const testType = document.getElementById("testType");
const testTime = document.getElementById("testTime");
const settingsSection = document.getElementById("settingsSection");
const restartBtn = document.getElementById("restartBtn");
const navbarUsername = document.getElementById("navbarUsername");

const username = localStorage.getItem("username");
navbarUsername.innerText = username;

const token = localStorage.getItem("token");
if (!token) {
  window.location.href = "/login";
}

// WORD BANK
const wordBank = [
  "javascript",
  "developer",
  "internet",
  "keyboard",
  "monitor",
  "performance",
  "tailwind",
  "backend",
  "frontend",
  "database",
  "accuracy",
  "challenge",
  "computer",
  "practice",
  "project",
  "express",
  "typing",
  "paragraph",
  "dynamic",
  "professional",
  "learning",
  "creative",
  "interface",
  "system",
  "network",
  "website",
  "functionality",
  "technology",
  "software",
  "progress",
];

// generate random text based on selected type
function generateText(type) {
  let text = "";
  for (let i = 0; i < 400; i++) {
    if (type === "numbers") {
      text += Math.floor(Math.random() * 999) + " ";
    } else if (type === "symbols") {
      const symbols = "! @ # $ % ^ & * ( ) _ +";
      text += symbols[Math.floor(Math.random() * symbols.length)] + " ";
    } else {
      text += wordBank[Math.floor(Math.random() * wordBank.length)] + " ";
    }
  }
  return text;
}

// variables for timer and test state
let timer;
let timeLeft;
let originalText = "";
let isTypingStarted = false;

// RENDER TEXT
function renderText(text) {
  textDisplay.innerHTML = "";
  text.split("").forEach((char, index) => {
    const span = document.createElement("span");

    span.innerText = char;
    span.classList.add("leading-[55px]");

    if (index === 0) {
      span.classList.add("border-b-2", "border-blue-500");

      //   auto scroll
      const spanTop = span.offsetTop;
      const containerHeight = textDisplay.clientHeight;
      textDisplay.scrollTop = spanTop - containerHeight / 2;
    }

    textDisplay.appendChild(span);
  });
}

// START TEST
startBtn.addEventListener("click", () => {
  settingsSection.classList.add("hidden");
  resultBox.classList.add("hidden");
  testSection.classList.remove("hidden");

  const selectedType = testType.value;
  const selectedTime = Number(testTime.value);

  timeLeft = selectedTime;
  timerElement.innerText = timeLeft;
  originalText = generateText(selectedType);
  renderText(originalText);

  textInput.value = "";
  textInput.disabled = false;
  textInput.focus();

  wpmElement.innerText = 0;
  accuracyElement.innerText = "100%";
  progressBar.style.width = "0%";
  clearInterval(timer);
  isTypingStarted = false;
});

// TIMER
function startTimer() {
  timer = setInterval(() => {
    timeLeft--;
    timerElement.innerText = timeLeft;

    if (timeLeft <= 0) {
      finishTest();
    }
  }, 1000);
}

// FINISH TEST
function finishTest() {
  clearInterval(timer);
  textInput.disabled = true;

  const typedText = textInput.value;
  const correctChars = getCorrectChars(typedText);
  const accuracy = Math.round((correctChars / typedText.length) * 100) || 0;
  const wordsTyped = typedText.trim().split(/\s+/).length;
  const minutes = Number(testTime.value) / 60;
  const wpm = Math.round(wordsTyped / minutes);

  finalWpm.innerText = wpm;
  finalAccuracy.innerText = accuracy + "%";
  finalChars.innerText = typedText.length;
  saveScore(wpm, accuracy);
  resultBox.classList.remove("hidden");
}

// SAVE SCORE
async function saveScore(wpm, accuracy) {
  const user_id = localStorage.getItem("user_id");

  try {
    await fetch("http://localhost:5000/api/save-score", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        user_id,
        test_type: testType.value,
        test_time: Number(testTime.value),
        wpm,
        accuracy,
      }),
    });
  } catch (error) {
    console.log(error);
  }
}

// CORRECT CHARACTERS
function getCorrectChars(text) {
  let count = 0;

  for (let i = 0; i < text.length; i++) {
    if (text[i] === originalText[i]) {
      count++;
    }
  }
  return count;
}

// TYPING event
textInput.addEventListener("input", () => {
  if (!isTypingStarted) {
    startTimer();
    isTypingStarted = true;
  }

  const typedText = textInput.value;
  const spans = textDisplay.querySelectorAll("span");
  let correctChars = 0;

  spans.forEach((span, index) => {
    const typedChar = typedText[index];
    span.className = "";

    //    Active character
    if (index === typedText.length) {
      span.classList.add("border-b-2", "border-blue-500");
    }

    if (typedChar == null) {
      span.classList.add("text-zinc-500");
    } else if (typedChar === span.innerText) {
      // Correct character
      span.classList.add("text-green-400");
      correctChars++;
    } else {
      // Incorrect character
      span.classList.add("text-red-400", "bg-red-500/20");
    }
  });

  //  ACCURACY
  const accuracy = Math.round((correctChars / typedText.length) * 100) || 0;
  accuracyElement.innerText = accuracy + "%";

  // WORDS PER MINUTE
  const wordsTyped = typedText.trim().split(/\s+/).length;
  const minutesPassed = (Number(testTime.value) - timeLeft) / 60;
  const wpm = Math.round(wordsTyped / minutesPassed) || 0;
  wpmElement.innerText = wpm;

  //   PROGRESS BAR
  // const progress = (typedText.length / originalText.length) * 100;
  // progressBar.style.width = progress + "%";
});

// reload
restartBtn.addEventListener("click", () => {
  location.reload();
});

// diaable backspace key
textInput.addEventListener("keydown", (e) => {
  if (e.key === "Backspace") {
    e.preventDefault();
  }
});

logoutBtn.addEventListener("click", () => {
  // Clear storage
  localStorage.removeItem("token");
  localStorage.removeItem("username");
  localStorage.removeItem("user_id");

  // Redirect
  window.location.href = "/login";
});

const testNavToggle = document.getElementById("nav-toggle");
const testNavLinks = document.getElementById("nav-links");
if (testNavToggle && testNavLinks) {
  testNavToggle.addEventListener("click", () => {
    testNavLinks.classList.toggle("hidden");
    const expanded = !testNavLinks.classList.contains("hidden");
    testNavToggle.setAttribute("aria-expanded", expanded);
  });
}


// If screen width is less than 768px, show alert
if (window.innerWidth < 768) {
  // Create and show alert div
  const alertDiv = document.createElement("div");
  alertDiv.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    // background-color: rgba(0, 0, 0, 0.8);
    display: flex;
    justify-content: center;
    align-items: center;
  `;
  alertDiv.innerHTML = `
    <div class="glass-panel p-8 text-center" style="max-width: 400px; border-radius: 10px;">
      <h2 style="color: red; font-weight: bold; font-size: 30px; margin-bottom: 15px;">Screen Size Not Supported</h2>
      <p style="font-size: 16px; color: #c7d2fe; margin-bottom: 10px;">Please move to a larger screen to use this typing test app.</p>
      <p style="font-size: 14px; color: #c7d2fe;">Minimum screen width required: 768px</p>
    </div>
  `;
  
  // Hide main content
  testSection.style.display = "none";
  settingsSection.style.display = "none";
  
  // Append alert div to body
  document.body.appendChild(alertDiv);
}