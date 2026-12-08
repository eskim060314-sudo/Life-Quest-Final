/* ==========================================================================
   LIFE QUEST — Welcome Screen and Nickname (welcome.js)
   A simple LOCAL player profile: only a nickname saved in localStorage.
   There are no passwords or accounts.
   Sections:
     1. Checking a nickname
     2. Welcome screen
     3. Settings (change nickname)
     4. Setting up the buttons
   ========================================================================== */

// --------------------------------------------------------------------------
// 1. Checking a nickname
// Returns { ok: true/false, nickname: cleaned text, message: error text }
// --------------------------------------------------------------------------
function validateNickname(text) {
  const cleaned = String(text).trim();

  if (cleaned === "") {
    return { ok: false, nickname: "", message: "Please enter a nickname to begin." };
  } else if (cleaned.length > MAX_NICKNAME_LENGTH) {
    return { ok: false, nickname: "", message: "Nicknames can be at most " + MAX_NICKNAME_LENGTH + " characters." };
  }
  return { ok: true, nickname: cleaned, message: "" };
}

// True if this player already has progress from an older version
function hasExistingProgress() {
  return playerLevel > 1 || playerXP > 0 || playerCoins > 0 || totalQuestsCompleted > 0 || ownedItemIds.length > 0;
}

// --------------------------------------------------------------------------
// 2. Welcome screen
// --------------------------------------------------------------------------

// Shows the welcome screen and hides the game
function showWelcomeScreen() {
  // No pop-up or preview should stay on top of the welcome screen
  closeAllModals();
  stopThemePreview();

  document.getElementById("welcome-character").innerHTML = buildCharacterSvg(equippedItems);
  document.getElementById("welcome-error").textContent = "";
  document.getElementById("welcome-nickname").value = "";

  // Returning players from Version 1-3 get a friendly note that their progress is safe
  const returningNote = document.getElementById("welcome-returning");
  if (hasExistingProgress()) {
    returningNote.textContent = "Welcome back! Your Level " + playerLevel + " progress is safe. Choose a nickname to continue.";
    returningNote.classList.remove("hidden");
  } else {
    returningNote.classList.add("hidden");
  }

  document.getElementById("welcome-screen").classList.remove("hidden");
  document.getElementById("app-container").classList.add("hidden");
}

// Hides the welcome screen and shows the game
function hideWelcomeScreen() {
  document.getElementById("welcome-screen").classList.add("hidden");
  document.getElementById("app-container").classList.remove("hidden");
}

// "Start Your Adventure" button
function startAdventure() {
  const result = validateNickname(document.getElementById("welcome-nickname").value);

  if (!result.ok) {
    document.getElementById("welcome-error").textContent = result.message;
    return;
  }

  playerNickname = result.nickname;
  addTimelineEvent("start", "Started the Adventure Journal as " + playerNickname);
  saveGameData();

  hideWelcomeScreen();
  refreshAllScreens();
  showTab("home");
  clearNotifications();
  showNotification("Welcome, " + playerNickname + "! Your adventure begins.", "reward");
}

// --------------------------------------------------------------------------
// 3. Settings (change nickname later)
// --------------------------------------------------------------------------
function openSettings() {
  document.getElementById("settings-nickname").value = playerNickname;
  document.getElementById("settings-error").textContent = "";
  openModal("settings-modal");
}

function saveNicknameChange() {
  const result = validateNickname(document.getElementById("settings-nickname").value);

  if (!result.ok) {
    document.getElementById("settings-error").textContent = result.message;
    return;
  }

  playerNickname = result.nickname;
  saveGameData();
  closeModal("settings-modal");
  refreshAllScreens();
  clearNotifications();
  showNotification("Nickname changed to " + playerNickname + ".", "info");
}

// --------------------------------------------------------------------------
// 4. Setting up the buttons (called once by startGame)
// --------------------------------------------------------------------------

// Fills the small decoration rows with pixel icons (stars, coins, books...)
function renderDecorations() {
  const decorationNames = ["star", "coin", "INT", "STR", "DISC", "crown", "star"];
  const rowIds = ["header-icons", "welcome-icons"];

  for (let r = 0; r < rowIds.length; r++) {
    let html = "";
    for (let i = 0; i < decorationNames.length; i++) {
      html = html + '<span class="decor-icon">' + buildIconSvg(pixelIcons[decorationNames[i]]) + "</span>";
    }
    document.getElementById(rowIds[r]).innerHTML = html;
  }
}

function setUpWelcomeAndSettings() {
  renderDecorations();

  document.getElementById("welcome-start-btn").addEventListener("click", startAdventure);

  // Pressing Enter in the nickname box also starts the adventure
  document.getElementById("welcome-nickname").addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      startAdventure();
    }
  });

  document.getElementById("settings-btn").addEventListener("click", openSettings);
  document.getElementById("settings-save-btn").addEventListener("click", saveNicknameChange);
  document.getElementById("settings-cancel-btn").addEventListener("click", function () {
    closeModal("settings-modal");
  });
  document.getElementById("settings-nickname").addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      saveNicknameChange();
    }
  });
  setUpModalCloseOnBackground("settings-modal", function () {
    closeModal("settings-modal");
  });
}
