/* ==========================================================================
   LIFE QUEST — Main Game Logic (Vanilla JavaScript)
   ========================================================================== */

// Key name used to store our saved game inside browser localStorage
const STORAGE_KEY = "lifeQuestSaveData";

// Constant number of XP points needed to reach the next level
const XP_FOR_NEXT_LEVEL = 100;

// --------------------------------------------------------------------------
// 1. Quest Database (Array of 15 Quest Objects)
// --------------------------------------------------------------------------
const allQuests = [
  {
    id: 1,
    title: "Read for 15 minutes",
    description: "Open a book, article, or story and enjoy quiet reading time.",
    xpReward: 20,
    coinReward: 10,
    statCategory: "INT",
    statReward: 1
  },
  {
    id: 2,
    title: "Learn something new",
    description: "Explore a new topic, tutorial, or fun fact today.",
    xpReward: 25,
    coinReward: 15,
    statCategory: "INT",
    statReward: 1
  },
  {
    id: 3,
    title: "Study for 30 minutes",
    description: "Focus on coursework, notes, or practicing a class subject.",
    xpReward: 30,
    coinReward: 15,
    statCategory: "INT",
    statReward: 2
  },
  {
    id: 4,
    title: "Go for a 10-minute walk",
    description: "Step out and move your body for at least 10 minutes.",
    xpReward: 20,
    coinReward: 10,
    statCategory: "STR",
    statReward: 1
  },
  {
    id: 5,
    title: "Stretch for 5 minutes",
    description: "Gently stretch your arms, back, and legs to release tension.",
    xpReward: 10,
    coinReward: 5,
    statCategory: "STR",
    statReward: 1
  },
  {
    id: 6,
    title: "Clean your desk",
    description: "Clear away clutter and tidy up your workspace.",
    xpReward: 15,
    coinReward: 10,
    statCategory: "DISC",
    statReward: 1
  },
  {
    id: 7,
    title: "Make your bed",
    description: "Start or refresh your room by neatly making your bed.",
    xpReward: 10,
    coinReward: 5,
    statCategory: "DISC",
    statReward: 1
  },
  {
    id: 8,
    title: "Finish a small task",
    description: "Complete one lingering chore or item on your to-do list.",
    xpReward: 25,
    coinReward: 15,
    statCategory: "DISC",
    statReward: 2
  },
  {
    id: 9,
    title: "Organize your bag",
    description: "Sort through your backpack or tote and pack what you need.",
    xpReward: 15,
    coinReward: 10,
    statCategory: "DISC",
    statReward: 1
  },
  {
    id: 10,
    title: "Take a screen break",
    description: "Rest your eyes away from phones and laptops for 10 minutes.",
    xpReward: 10,
    coinReward: 5,
    statCategory: "DISC",
    statReward: 1
  },
  {
    id: 11,
    title: "Write journal notes",
    description: "Jot down thoughts, ideas, or three things you noticed today.",
    xpReward: 15,
    coinReward: 10,
    statCategory: "INT",
    statReward: 1
  },
  {
    id: 12,
    title: "Practice a skill for 20 minutes",
    description: "Spend time drawing, coding, playing music, or crafting.",
    xpReward: 25,
    coinReward: 15,
    statCategory: "INT",
    statReward: 2
  },
  {
    id: 13,
    title: "Drink a full glass of water",
    description: "Refill your cup and stay hydrated on your quest.",
    xpReward: 10,
    coinReward: 5,
    statCategory: "STR",
    statReward: 1
  },
  {
    id: 14,
    title: "Do 15 minutes of light exercise",
    description: "Get your heart rate up with yoga, dancing, or bodyweight moves.",
    xpReward: 25,
    coinReward: 15,
    statCategory: "STR",
    statReward: 2
  },
  {
    id: 15,
    title: "Step outside for fresh air",
    description: "Take a few deep breaths outdoors and enjoy a change of scenery.",
    xpReward: 15,
    coinReward: 10,
    statCategory: "STR",
    statReward: 1
  }
];

// --------------------------------------------------------------------------
// 2. Player State Variables (Starting Values)
// --------------------------------------------------------------------------
let playerLevel = 1;
let playerXP = 0;
let playerCoins = 0;

let statIntelligence = 0;
let statStrength = 0;
let statDiscipline = 0;

// Daily quest tracking variables
let dailyQuests = [];
let completedQuestIds = [];
let questDate = "";

// --------------------------------------------------------------------------
// 3. Date Helper Functions
// --------------------------------------------------------------------------

// Returns the local calendar date as "YYYY-MM-DD" (example: "2026-11-30")
function getTodayDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return year + "-" + month + "-" + day;
}

// Formats today's date nicely for the header display
function formatDisplayDate() {
  const now = new Date();
  const options = { weekday: "short", month: "short", day: "numeric", year: "numeric" };
  return now.toLocaleDateString("en-US", options);
}

// --------------------------------------------------------------------------
// 4. Daily Quest Selection (3 Unique Random Quests)
// --------------------------------------------------------------------------

// Checks if a quest ID is already inside an array of quest objects
function isQuestAlreadyChosen(questList, questId) {
  for (let i = 0; i < questList.length; i++) {
    if (questList[i].id === questId) {
      return true;
    }
  }
  return false;
}

// Randomly selects 3 different quests from allQuests without duplicates
function selectThreeRandomQuests() {
  const chosenQuests = [];

  while (chosenQuests.length < 3) {
    const randomIndex = Math.floor(Math.random() * allQuests.length);
    const candidateQuest = allQuests[randomIndex];

    // Only add the quest if it has not already been picked today
    if (!isQuestAlreadyChosen(chosenQuests, candidateQuest.id)) {
      chosenQuests.push(candidateQuest);
    }
  }

  return chosenQuests;
}

// Checks if a quest ID has been completed today
function isQuestCompleted(questId) {
  for (let i = 0; i < completedQuestIds.length; i++) {
    if (completedQuestIds[i] === questId) {
      return true;
    }
  }
  return false;
}

// --------------------------------------------------------------------------
// 5. Saving and Loading Progress with localStorage
// --------------------------------------------------------------------------

// Saves all player progress and daily quest data to localStorage
function saveGameData() {
  const saveObject = {
    level: playerLevel,
    xp: playerXP,
    coins: playerCoins,
    stats: {
      INT: statIntelligence,
      STR: statStrength,
      DISC: statDiscipline
    },
    dailyQuests: dailyQuests,
    completedQuests: completedQuestIds,
    questDate: questDate
  };

  // Convert the JavaScript object into a JSON string before saving
  const jsonString = JSON.stringify(saveObject);
  localStorage.setItem(STORAGE_KEY, jsonString);
}

// Loads saved progress from localStorage and checks if the date changed
function loadGameData() {
  const today = getTodayDateString();
  const savedText = localStorage.getItem(STORAGE_KEY);

  if (savedText !== null) {
    try {
      // Convert the JSON string back into a JavaScript object
      const savedData = JSON.parse(savedText);

      // Restore player stats and progress
      if (typeof savedData.level === "number") {
        playerLevel = savedData.level;
      }
      if (typeof savedData.xp === "number") {
        playerXP = savedData.xp;
      }
      if (typeof savedData.coins === "number") {
        playerCoins = savedData.coins;
      }

      if (savedData.stats) {
        statIntelligence = savedData.stats.INT || 0;
        statStrength = savedData.stats.STR || 0;
        statDiscipline = savedData.stats.DISC || 0;
      }

      // Keep the same daily quests if the saved date matches today's local date
      if (
        savedData.questDate === today &&
        Array.isArray(savedData.dailyQuests) &&
        savedData.dailyQuests.length === 3
      ) {
        dailyQuests = savedData.dailyQuests;
        completedQuestIds = Array.isArray(savedData.completedQuests) ? savedData.completedQuests : [];
        questDate = savedData.questDate;
        return;
      }
    } catch (error) {
      // If saved data cannot be parsed, we will start fresh below
    }
  }

  // Generate 3 new quests if there is no save or if a new calendar day started
  dailyQuests = selectThreeRandomQuests();
  completedQuestIds = [];
  questDate = today;
  saveGameData();
}

// --------------------------------------------------------------------------
// 6. Displaying Data on the Website (DOM Updates)
// --------------------------------------------------------------------------

// Updates header info, character level, XP bar, and character stats
function updateCharacterDisplay() {
  // Update header date and coin balance
  document.getElementById("current-date").textContent = formatDisplayDate();
  document.getElementById("coin-balance").textContent = playerCoins;

  // Update character level and XP numbers
  document.getElementById("player-level").textContent = playerLevel;
  document.getElementById("current-xp").textContent = playerXP;
  document.getElementById("required-xp").textContent = XP_FOR_NEXT_LEVEL;

  // Update XP progress bar width percentage
  const xpPercentage = (playerXP / XP_FOR_NEXT_LEVEL) * 100;
  const xpBarFill = document.getElementById("xp-bar-fill");
  const xpBarTrack = document.getElementById("xp-bar-track");

  xpBarFill.style.width = xpPercentage + "%";
  xpBarTrack.setAttribute("aria-valuenow", playerXP);

  // Update character stats
  document.getElementById("stat-int").textContent = statIntelligence;
  document.getElementById("stat-str").textContent = statStrength;
  document.getElementById("stat-disc").textContent = statDiscipline;
}

// Loops through dailyQuests and creates HTML quest cards on the page
function renderDailyQuests() {
  const questListElement = document.getElementById("quest-list");

  // Clear previous quest cards before drawing them again
  questListElement.innerHTML = "";

  for (let i = 0; i < dailyQuests.length; i++) {
    const quest = dailyQuests[i];
    const completed = isQuestCompleted(quest.id);

    // Create the main quest card container
    const card = document.createElement("article");
    card.className = "quest-card";
    if (completed) {
      card.className = "quest-card completed";
    }

    // Top part: Title, optional checkmark, and description
    const topSection = document.createElement("div");
    topSection.className = "quest-card-top";

    const textWrapper = document.createElement("div");
    const titleRow = document.createElement("div");
    titleRow.className = "quest-title-row";

    if (completed) {
      const checkmark = document.createElement("span");
      checkmark.className = "quest-checkmark";
      checkmark.textContent = "✓";
      checkmark.setAttribute("aria-label", "Completed");
      titleRow.appendChild(checkmark);
    }

    const titleEl = document.createElement("h3");
    titleEl.className = "quest-title";
    titleEl.textContent = quest.title;
    titleRow.appendChild(titleEl);

    const descEl = document.createElement("p");
    descEl.className = "quest-description";
    descEl.textContent = quest.description;

    textWrapper.appendChild(titleRow);
    textWrapper.appendChild(descEl);
    topSection.appendChild(textWrapper);

    // Bottom part: Reward tags and COMPLETE button
    const bottomSection = document.createElement("div");
    bottomSection.className = "quest-card-bottom";

    const rewardsDiv = document.createElement("div");
    rewardsDiv.className = "quest-rewards";

    const xpTag = document.createElement("span");
    xpTag.className = "reward-tag reward-xp";
    xpTag.textContent = "+" + quest.xpReward + " XP";

    const coinTag = document.createElement("span");
    coinTag.className = "reward-tag reward-coins";
    coinTag.textContent = "+" + quest.coinReward + " Coins";

    const statTag = document.createElement("span");
    statTag.className = "reward-tag reward-stat";
    statTag.textContent = quest.statCategory + " +" + quest.statReward;

    rewardsDiv.appendChild(xpTag);
    rewardsDiv.appendChild(coinTag);
    rewardsDiv.appendChild(statTag);

    // Complete button
    const completeBtn = document.createElement("button");
    completeBtn.type = "button";
    completeBtn.className = "pixel-btn btn-complete";

    if (completed) {
      completeBtn.textContent = "Completed";
      completeBtn.disabled = true;
    } else {
      completeBtn.textContent = "Complete";
      // Call completeQuest when the player clicks this button
      completeBtn.addEventListener("click", function () {
        completeQuest(quest.id);
      });
    }

    bottomSection.appendChild(rewardsDiv);
    bottomSection.appendChild(completeBtn);

    card.appendChild(topSection);
    card.appendChild(bottomSection);

    questListElement.appendChild(card);
  }
}

// --------------------------------------------------------------------------
// 7. Notifications, Quest Completion, and Level-Up System
// --------------------------------------------------------------------------

// Clears existing notifications
function clearNotifications() {
  const notificationArea = document.getElementById("notification-area");
  notificationArea.innerHTML = "";
}

// Displays a small message banner (reward or level-up)
function showNotification(message, type) {
  const notificationArea = document.getElementById("notification-area");

  const toast = document.createElement("div");
  toast.className = "toast-message";

  if (type === "levelup") {
    toast.className = "toast-message toast-levelup";
  } else {
    toast.className = "toast-message toast-reward";
  }

  toast.textContent = message;
  notificationArea.appendChild(toast);

  // Automatically remove this notification after 4 seconds
  setTimeout(function () {
    if (toast.parentNode === notificationArea) {
      notificationArea.removeChild(toast);
    }
  }, 4000);
}

// Handles completing a quest, awarding stats/XP/coins, and checking level-up
function completeQuest(questId) {
  // Prevent completing the same quest more than once
  if (isQuestCompleted(questId)) {
    return;
  }

  // Find the matching quest object from today's daily quests
  let selectedQuest = null;
  for (let i = 0; i < dailyQuests.length; i++) {
    if (dailyQuests[i].id === questId) {
      selectedQuest = dailyQuests[i];
      break;
    }
  }

  if (selectedQuest === null) {
    return;
  }

  // 1. Add the quest's XP reward
  playerXP = playerXP + selectedQuest.xpReward;

  // 2. Add the quest's coin reward
  playerCoins = playerCoins + selectedQuest.coinReward;

  // 3. Increase the corresponding character stat
  if (selectedQuest.statCategory === "INT") {
    statIntelligence = statIntelligence + selectedQuest.statReward;
  } else if (selectedQuest.statCategory === "STR") {
    statStrength = statStrength + selectedQuest.statReward;
  } else if (selectedQuest.statCategory === "DISC") {
    statDiscipline = statDiscipline + selectedQuest.statReward;
  }

  // 4. Mark the quest as completed
  completedQuestIds.push(selectedQuest.id);

  // Clear old notifications and show the quest reward message
  clearNotifications();
  showNotification(
    "Quest Complete! +" + selectedQuest.xpReward + " XP, +" + selectedQuest.coinReward + " Coins",
    "reward"
  );

  // Check if the player reached 100 XP to level up
  if (playerXP >= XP_FOR_NEXT_LEVEL) {
    playerLevel = playerLevel + 1;
    playerXP = playerXP - XP_FOR_NEXT_LEVEL;
    showNotification("★ LEVEL UP! You are now Level " + playerLevel + "! ★", "levelup");
  }

  // 5. Update the website display
  updateCharacterDisplay();
  renderDailyQuests();

  // 6. Save the player's progress
  saveGameData();
}

// --------------------------------------------------------------------------
// 8. Prototype Testing Reset Button
// --------------------------------------------------------------------------

// Resets all saved progress after user confirmation
function resetSavedProgress() {
  const confirmed = confirm(
    "Reset all saved Life Quest progress (level, XP, coins, stats, and today's quests)?"
  );

  if (!confirmed) {
    return;
  }

  // Clear saved data from localStorage
  localStorage.removeItem(STORAGE_KEY);

  // Reset all player variables back to starting values
  playerLevel = 1;
  playerXP = 0;
  playerCoins = 0;
  statIntelligence = 0;
  statStrength = 0;
  statDiscipline = 0;

  // Generate 3 fresh daily quests for today
  dailyQuests = selectThreeRandomQuests();
  completedQuestIds = [];
  questDate = getTodayDateString();

  // Save fresh state and refresh the screen
  saveGameData();
  updateCharacterDisplay();
  renderDailyQuests();

  clearNotifications();
  showNotification("Saved progress reset! New daily quests generated.", "reward");
}

// --------------------------------------------------------------------------
// 9. Start the Game When the Page Loads
// --------------------------------------------------------------------------
function startGame() {
  loadGameData();
  updateCharacterDisplay();
  renderDailyQuests();

  const resetBtn = document.getElementById("reset-progress-btn");
  resetBtn.addEventListener("click", resetSavedProgress);
}

// Run startGame once the HTML document has finished loading
document.addEventListener("DOMContentLoaded", startGame);

