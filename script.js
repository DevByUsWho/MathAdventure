// =============================================
// MATH ADVENTURE - GAME SETTINGS AND QUESTIONS
// Edit this section to change the game content.
// =============================================

const worlds = [
  {
    id: "forest",
    name: "Addition Forest",
    topic: "Addition",
    description: "Add your way through the forest!",
    mascot: "🦊",
    theme: "forest",
    badge: "🌳 Forest Friend Badge",
    questions: [
      { question: "12 + 8 = ?", answers: [18, 20, 21, 22], correctAnswer: 20 },
      { question: "25 + 14 = ?", answers: [39, 38, 41, 29], correctAnswer: 39 },
      { question: "36 + 27 = ?", answers: [53, 63, 64, 73], correctAnswer: 63 },
      { question: "108 + 21 = ?", answers: [119, 129, 139, 128], correctAnswer: 129 },
      { question: "145 + 32 = ?", answers: [167, 177, 187, 157], correctAnswer: 177 },
      { question: "67 + 18 = ?", answers: [75, 85, 86, 95], correctAnswer: 85 },
      { question: "214 + 105 = ?", answers: [309, 319, 329, 320], correctAnswer: 319 },
      { question: "123 + 46 = ?", answers: [159, 169, 179, 168], correctAnswer: 169 },
      { question: "250 + 125 = ?", answers: [365, 375, 385, 275], correctAnswer: 375 },
      { question: "308 + 41 = ?", answers: [339, 349, 359, 348], correctAnswer: 349 }
    ]
  },
  {
    id: "desert",
    name: "Subtraction Desert",
    topic: "Subtraction",
    description: "Find the difference among the dunes!",
    mascot: "🐪",
    theme: "desert",
    badge: "🏜️ Desert Explorer Badge",
    questions: [
      { question: "15 - 7 = ?", answers: [6, 7, 8, 9], correctAnswer: 8 },
      { question: "32 - 10 = ?", answers: [12, 22, 23, 32], correctAnswer: 22 },
      { question: "48 - 19 = ?", answers: [29, 28, 31, 39], correctAnswer: 29 },
      { question: "75 - 24 = ?", answers: [41, 49, 51, 61], correctAnswer: 51 },
      { question: "100 - 36 = ?", answers: [64, 66, 74, 54], correctAnswer: 64 },
      { question: "143 - 21 = ?", answers: [112, 122, 132, 121], correctAnswer: 122 },
      { question: "206 - 104 = ?", answers: [92, 102, 112, 100], correctAnswer: 102 },
      { question: "180 - 55 = ?", answers: [115, 125, 135, 145], correctAnswer: 125 },
      { question: "300 - 125 = ?", answers: [165, 175, 185, 275], correctAnswer: 175 },
      { question: "421 - 210 = ?", answers: [201, 211, 221, 231], correctAnswer: 211 }
    ]
  },
  {
    id: "candy",
    name: "Multiplication Candy Land",
    topic: "Multiplication",
    description: "Use your times-table powers!",
    mascot: "🍭",
    theme: "candy",
    badge: "🍬 Candy Counter Badge",
    questions: [
      { question: "2 × 3 = ?", answers: [5, 6, 7, 8], correctAnswer: 6 },
      { question: "4 × 5 = ?", answers: [15, 20, 25, 10], correctAnswer: 20 },
      { question: "3 × 7 = ?", answers: [18, 21, 24, 27], correctAnswer: 21 },
      { question: "6 × 6 = ?", answers: [30, 32, 36, 42], correctAnswer: 36 },
      { question: "8 × 4 = ?", answers: [24, 28, 32, 36], correctAnswer: 32 },
      { question: "9 × 3 = ?", answers: [18, 27, 36, 29], correctAnswer: 27 },
      { question: "7 × 8 = ?", answers: [48, 54, 56, 64], correctAnswer: 56 },
      { question: "10 × 6 = ?", answers: [50, 60, 70, 16], correctAnswer: 60 },
      { question: "9 × 9 = ?", answers: [72, 81, 89, 99], correctAnswer: 81 },
      { question: "7 × 5 = ?", answers: [30, 35, 40, 45], correctAnswer: 35 }
    ]
  },
  {
    id: "space",
    name: "Division Space Adventure",
    topic: "Division",
    description: "Share supplies equally across space!",
    mascot: "🚀",
    theme: "space",
    badge: "🚀 Space Solver Badge",
    questions: [
      { question: "12 ÷ 3 = ?", answers: [3, 4, 5, 6], correctAnswer: 4 },
      { question: "20 ÷ 5 = ?", answers: [2, 3, 4, 5], correctAnswer: 4 },
      { question: "18 ÷ 2 = ?", answers: [7, 8, 9, 10], correctAnswer: 9 },
      { question: "30 ÷ 6 = ?", answers: [4, 5, 6, 7], correctAnswer: 5 },
      { question: "40 ÷ 8 = ?", answers: [4, 5, 6, 8], correctAnswer: 5 },
      { question: "42 ÷ 7 = ?", answers: [5, 6, 7, 8], correctAnswer: 6 },
      { question: "56 ÷ 8 = ?", answers: [6, 7, 8, 9], correctAnswer: 7 },
      { question: "63 ÷ 9 = ?", answers: [6, 7, 8, 9], correctAnswer: 7 },
      { question: "72 ÷ 8 = ?", answers: [7, 8, 9, 10], correctAnswer: 9 },
      { question: "100 ÷ 10 = ?", answers: [8, 9, 10, 11], correctAnswer: 10 }
    ]
  }
];

// =============================================
// GAME STATE - values that change while playing
// =============================================
let currentWorldIndex = 0;
let currentQuestionIndex = 0;
let currentWorldScore = 0;
let totalScore = 0;
let totalStars = 0;
let earnedBadges = [];
let selectedAnswer = false;
let musicOn = true;
let soundsOn = true;

// Find the screens and important page elements.
const screens = document.querySelectorAll(".screen");
const worldGrid = document.getElementById("worldGrid");
const answerGrid = document.getElementById("answerGrid");

// Audio elements
const backgroundMusic = document.getElementById("backgroundMusic");
const victoryMusic = document.getElementById("victoryMusic");
const correctSound = document.getElementById("correctSound");
const incorrectSound = document.getElementById("incorrectSound");
const clickSound = document.getElementById("clickSound");
const starSound = document.getElementById("starSound");
const levelSound = document.getElementById("levelSound");

// Change the visible screen.
function showScreen(screenName) {
  screens.forEach(function(screen) {
    screen.classList.remove("active");
  });
  document.getElementById(screenName + "Screen").classList.add("active");
}

// Play a sound without stopping the game if an audio file is missing.
function playAudio(audioElement, isMusic) {
  if (isMusic && !musicOn) return;
  if (!isMusic && !soundsOn) return;

  audioElement.currentTime = 0;
  const playPromise = audioElement.play();

  if (playPromise !== undefined) {
    playPromise.catch(function() {
      // Browsers may block audio until the player clicks the page.
    });
  }
}

function stopMusic() {
  backgroundMusic.pause();
  victoryMusic.pause();
}

function startBackgroundMusic() {
  if (musicOn) {
    victoryMusic.pause();
    playAudio(backgroundMusic, true);
  }
}

// Show the world cards and lock worlds that are not ready yet.
function renderWorlds() {
  worldGrid.innerHTML = "";

  worlds.forEach(function(world, index) {
    const isUnlocked = index === 0 || earnedBadges.includes(worlds[index - 1].id);
    const card = document.createElement("button");
    card.type = "button";
    card.className = "world-card " + world.theme;
    card.disabled = !isUnlocked;

    let statusText = isUnlocked ? "🔓 Ready to explore" : "Complete the previous world to unlock";
    if (earnedBadges.includes(world.id)) statusText = "✅ World completed";

    card.innerHTML = `
      <span class="world-emoji">${world.mascot}</span>
      <span class="world-info">
        <h3>${world.name}</h3>
        <p>${world.description}</p>
        <span class="world-status">${statusText}</span>
      </span>
      <span class="lock-mark">${isUnlocked ? "⭐" : "🔒"}</span>
    `;

    card.addEventListener("click", function() {
      playAudio(clickSound, false);
      startWorld(index);
    });
    worldGrid.appendChild(card);
  });

  document.getElementById("totalStars").textContent = totalStars;
  document.getElementById("badgeCount").textContent = earnedBadges.length;
}

// Start a selected world.
function startWorld(worldIndex) {
  currentWorldIndex = worldIndex;
  currentQuestionIndex = 0;
  currentWorldScore = 0;
  showScreen("game");
  startBackgroundMusic();
  showQuestion();
}

// Display the current question and its four answers.
function showQuestion() {
  const world = worlds[currentWorldIndex];
  const question = world.questions[currentQuestionIndex];
  const progress = (currentQuestionIndex / world.questions.length) * 100;

  document.getElementById("worldTitle").textContent = world.name;
  document.getElementById("worldSubtitle").textContent = "WORLD " + (currentWorldIndex + 1);
  document.getElementById("worldDescription").textContent = world.description;
  document.getElementById("worldMascot").textContent = world.mascot;
  document.getElementById("worldBanner").className = "world-banner " + world.theme;
  document.getElementById("questionNumber").textContent = "QUESTION " + (currentQuestionIndex + 1);
  document.getElementById("questionCount").textContent =
    "Question " + (currentQuestionIndex + 1) + " of " + world.questions.length;
  document.getElementById("progressPercent").textContent = Math.round(progress) + "%";
  document.getElementById("progressBar").style.width = progress + "%";
  document.getElementById("questionText").textContent = question.question;
  document.getElementById("gameScore").textContent = totalScore;
  document.getElementById("gameStars").textContent = totalStars;
  document.getElementById("feedback").textContent = "Choose the correct answer!";
  document.getElementById("feedback").className = "feedback";
  document.getElementById("nextButton").disabled = true;
  document.getElementById("nextButton").textContent =
    currentQuestionIndex === world.questions.length - 1 ? "Finish World →" : "Next Question →";

  selectedAnswer = false;
  answerGrid.innerHTML = "";

  question.answers.forEach(function(answer) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-button";
    button.textContent = answer;
    button.addEventListener("click", function() {
      checkAnswer(answer, button);
    });
    answerGrid.appendChild(button);
  });
}

// Check the player's answer. A question can only be answered once.
function checkAnswer(answer, clickedButton) {
  if (selectedAnswer) return;
  selectedAnswer = true;

  const question = worlds[currentWorldIndex].questions[currentQuestionIndex];
  const answerButtons = answerGrid.querySelectorAll(".answer-button");
  const feedback = document.getElementById("feedback");

  answerButtons.forEach(function(button) {
    button.disabled = true;
    if (Number(button.textContent) === question.correctAnswer) {
      button.classList.add("correct");
    }
  });

  if (answer === question.correctAnswer) {
    currentWorldScore++;
    totalScore++;
    totalStars++;
    feedback.textContent = "Correct! You earned a star! ⭐";
    feedback.className = "feedback good";
    playAudio(correctSound, false);
    playAudio(starSound, false);
  } else {
    clickedButton.classList.add("wrong");
    feedback.textContent = "Good try! The correct answer is " + question.correctAnswer + ".";
    feedback.className = "feedback try-again";
    playAudio(incorrectSound, false);
  }

  document.getElementById("gameScore").textContent = totalScore;
  document.getElementById("gameStars").textContent = totalStars;
  const completedProgress = ((currentQuestionIndex + 1) / worlds[currentWorldIndex].questions.length) * 100;
  document.getElementById("progressBar").style.width = completedProgress + "%";
  document.getElementById("progressPercent").textContent = Math.round(completedProgress) + "%";
  document.getElementById("nextButton").disabled = false;
}

// Move to the next question or finish the world.
function nextQuestion() {
  playAudio(clickSound, false);
  currentQuestionIndex++;

  if (currentQuestionIndex < worlds[currentWorldIndex].questions.length) {
    showQuestion();
  } else {
    finishWorld();
  }
}

// Show the result screen and award a badge for completing this world.
function finishWorld() {
  const world = worlds[currentWorldIndex];
  const worldId = world.id;

  if (!earnedBadges.includes(worldId)) {
    earnedBadges.push(worldId);
  }

  stopMusic();
  playAudio(levelSound, false);

  document.getElementById("resultMascot").textContent = currentWorldScore >= 7 ? "🏆" : "🌟";
  document.getElementById("resultTitle").textContent =
    currentWorldScore >= 7 ? "Amazing work, Number Hero!" : "World completed!";
  document.getElementById("resultMessage").textContent =
    "You finished " + world.name + ". Keep practicing to grow your math skills!";
  document.getElementById("resultScore").textContent =
    currentWorldScore + "/" + world.questions.length;
  document.getElementById("resultStars").textContent =
    currentWorldScore + " ⭐";
  document.getElementById("badgeEarned").textContent = world.badge;

  const isLastWorld = currentWorldIndex === worlds.length - 1;
  document.getElementById("continueButton").textContent =
    isLastWorld ? "See Final Results →" : "Continue Adventure →";

  showScreen("result");
}

// Continue to the next world, or show the final results.
function continueAdventure() {
  if (currentWorldIndex === worlds.length - 1) {
    showFinalResults();
    return;
  }

  showScreen("world");
  renderWorlds();
}

// Show the kingdom-wide final results.
function showFinalResults() {
  stopMusic();
  playAudio(victoryMusic, true);
  document.getElementById("finalScore").textContent = totalScore + "/40";
  document.getElementById("finalStars").textContent = totalStars + " ⭐";
  document.getElementById("finalMessage").textContent =
    "You earned " + earnedBadges.length + " world badges. Keep practicing and your math powers will grow!";
  showScreen("final");
}

// Reset scores, stars, badges, and return to the world list.
function restartGame() {
  totalScore = 0;
  totalStars = 0;
  earnedBadges = [];
  currentWorldIndex = 0;
  currentQuestionIndex = 0;
  currentWorldScore = 0;
  stopMusic();
  renderWorlds();
  showScreen("world");
}

// Toggle music independently from sound effects.
function toggleMusic() {
  musicOn = !musicOn;
  const button = document.getElementById("musicToggle");
  button.textContent = musicOn ? "🎵 Music: ON" : "🎵 Music: OFF";
  button.setAttribute("aria-pressed", musicOn);

  if (!musicOn) {
    backgroundMusic.pause();
    victoryMusic.pause();
  } else {
    startBackgroundMusic();
  }
}

// Toggle sound effects independently from background music.
function toggleSounds() {
  soundsOn = !soundsOn;
  const button = document.getElementById("soundToggle");
  button.textContent = soundsOn ? "🔊 Sounds: ON" : "🔇 Sounds: OFF";
  button.setAttribute("aria-pressed", soundsOn);
}

// Connect buttons to their actions.
document.getElementById("playButton").addEventListener("click", function() {
  playAudio(clickSound, false);
  renderWorlds();
  showScreen("world");
  startBackgroundMusic();
});
document.getElementById("howToButton").addEventListener("click", function() {
  playAudio(clickSound, false);
  showScreen("how");
});
document.getElementById("guideBackButton").addEventListener("click", function() {
  playAudio(clickSound, false);
  showScreen("home");
});
document.getElementById("homeFromWorlds").addEventListener("click", function() {
  playAudio(clickSound, false);
  showScreen("home");
});
document.getElementById("backToWorlds").addEventListener("click", function() {
  playAudio(clickSound, false);
  renderWorlds();
  showScreen("world");
});
document.getElementById("nextButton").addEventListener("click", nextQuestion);
document.getElementById("continueButton").addEventListener("click", continueAdventure);
document.getElementById("resultWorldsButton").addEventListener("click", function() {
  renderWorlds();
  showScreen("world");
});
document.getElementById("restartButton").addEventListener("click", restartGame);
document.getElementById("finalHomeButton").addEventListener("click", function() {
  stopMusic();
  showScreen("home");
});
document.getElementById("musicToggle").addEventListener("click", toggleMusic);
document.getElementById("soundToggle").addEventListener("click", toggleSounds);

// Set up the first screen.
renderWorlds();
