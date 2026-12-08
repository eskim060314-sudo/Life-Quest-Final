/* ==========================================================================
   LIFE QUEST — Main Game Logic (Vanilla JavaScript)
   ========================================================================== */

// Key name used to store our saved game inside browser localStorage
const STORAGE_KEY = "lifeQuestSaveData";

// Constant number of XP points needed to reach the next level
const XP_FOR_NEXT_LEVEL = 50;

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

// --------------------------------------------------------------------------
// 2b. Daily Quest Variables (Version 2: the player CHOOSES their quests)
// --------------------------------------------------------------------------

// How many quest options are shown each day, and how many the player must pick
const NUMBER_OF_OPTIONS = 8;
const NUMBER_TO_CHOOSE = 4;

let questOptions = [];          // the 8 quest objects offered today
let selectedQuestIds = [];      // IDs of the quests the player has clicked (before confirming)
let selectionConfirmed = false; // true after the player presses "Start Today's Adventure"
let lockedQuestIds = [];        // IDs that cannot be deselected (only used for old Version 1 saves)
let dailyQuests = [];           // the 4 confirmed quests the player will complete today
let completedQuestIds = [];     // IDs of quests the player has finished today
let questDate = "";             // the date (YYYY-MM-DD) the options were generated

// --------------------------------------------------------------------------
// 2c. Version 3 Variables: inventory, appearance, theme, achievements
// --------------------------------------------------------------------------

// The names of the six parts of the character that can be customized
const lookSlotNames = ["skin", "eyes", "hairColor", "hairstyle", "outfit", "accessory"];

// All option lists in one place, so one function can search any of them.
// (The lists themselves are in items.js)
const optionListsBySlot = {
  skin: skinToneOptions,
  eyes: eyeColorOptions,
  hairColor: hairColorOptions,
  hairstyle: hairstyleOptions,
  outfit: outfitOptions,
  accessory: accessoryOptions,
  theme: themeOptions
};

// Returns the starting look (all of these options are free)
function getDefaultLook() {
  return {
    skin: "light",
    eyes: "brown",
    hairColor: "brown",
    hairstyle: "short",
    outfit: "basic",
    accessory: "none"
  };
}

let ownedItemIds = [];                  // IDs of shop items the player bought
let equippedItems = getDefaultLook();   // what the character is wearing now
let activeTheme = "cozy";               // which website theme is on
let unlockedAchievementIds = [];        // IDs of achievements the player earned
let totalQuestsCompleted = 0;           // every quest ever completed
let totalItemsPurchased = 0;            // every shop item ever bought

// --------------------------------------------------------------------------
// 2d. Version 4 Variables: player profile and Adventure Journal history
// --------------------------------------------------------------------------
const MAX_NICKNAME_LENGTH = 20;

let playerNickname = "";        // chosen on the welcome screen ("" = not chosen yet)
let questHistory = [];          // quests completed since Version 4: { date, title, xp, coins, statCategory, statReward }
let growthTimeline = [];        // milestones: { date, type, description }
let totalXPEarned = 0;          // all XP earned since tracking started
let totalCoinsEarned = 0;       // all coins earned (NOT the same as the coins you can spend)
let activeDates = [];           // dates (YYYY-MM-DD) when at least one quest was completed
let trackingStartDate = "";     // the date history tracking began
let hasFullHistory = true;      // false for players who started before Version 4

// --------------------------------------------------------------------------
// 2e. TEMPORARY PREVIEW STATE (never saved to localStorage!)
// These variables are only for "try before you buy" features.
// The real game state above is never changed by a preview.
// --------------------------------------------------------------------------
let previewItemId = null;    // shop item shown in the Item Preview window (null = closed)
let previewThemeId = null;   // theme shown on the website during a theme preview (null = no preview)
let previewTitleStats = { INT: 0, STR: 0, DISC: 0 };  // values used by the title simulator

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
// 4. Quest Option Helpers (random options, ID checks)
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

// Randomly picks unique quests from allQuests until the list has "totalNeeded" quests.
// "startingQuests" are quests that must stay in the list (empty for a normal new day).
function selectRandomQuests(totalNeeded, startingQuests) {
  const chosenQuests = [];

  // Copy the starting quests into the new list
  for (let i = 0; i < startingQuests.length; i++) {
    chosenQuests.push(startingQuests[i]);
  }

  // Keep picking random quests until we have enough (no duplicates)
  while (chosenQuests.length < totalNeeded) {
    const randomIndex = Math.floor(Math.random() * allQuests.length);
    const candidateQuest = allQuests[randomIndex];

    if (!isQuestAlreadyChosen(chosenQuests, candidateQuest.id)) {
      chosenQuests.push(candidateQuest);
    }
  }

  return chosenQuests;
}

// Checks if a value (a quest ID or an item ID) is inside an array of IDs
function isIdInList(idList, id) {
  for (let i = 0; i < idList.length; i++) {
    if (idList[i] === id) {
      return true;
    }
  }
  return false;
}

// Checks if a quest ID has been completed today
function isQuestCompleted(questId) {
  return isIdInList(completedQuestIds, questId);
}

// Turns a stat code like "INT" into a friendly category name
function getCategoryName(statCode) {
  if (statCode === "INT") {
    return "Intelligence (INT)";
  } else if (statCode === "STR") {
    return "Strength (STR)";
  } else {
    return "Discipline (DISC)";
  }
}

// Starts a brand new quest day: 8 new options, nothing selected, nothing confirmed
function setUpNewQuestDay() {
  questOptions = selectRandomQuests(NUMBER_OF_OPTIONS, []);
  selectedQuestIds = [];
  lockedQuestIds = [];
  selectionConfirmed = false;
  dailyQuests = [];
  completedQuestIds = [];
  questDate = getTodayDateString();
}

// --------------------------------------------------------------------------
// 5. Shop and Customization Helpers (shared by the shop and the wardrobe)
// --------------------------------------------------------------------------

// Finds a shop item by its id. Returns null if there is no such item.
function findShopItemById(itemId) {
  for (let i = 0; i < shopItems.length; i++) {
    if (shopItems[i].id === itemId) {
      return shopItems[i];
    }
  }
  return null;
}

// Finds the shop item that unlocks a customization option.
// Returns null when the option is free (not sold in the shop).
function findShopItemByOption(slot, optionId) {
  for (let i = 0; i < shopItems.length; i++) {
    if (shopItems[i].category === slot && shopItems[i].value === optionId) {
      return shopItems[i];
    }
  }
  return null;
}

// Can the player use this option? True if it exists and is either free or owned.
function isOptionAvailable(slot, optionId) {
  const optionList = optionListsBySlot[slot];
  if (optionList === undefined) {
    return false;
  }

  // Step 1: does the option exist?
  let optionExists = false;
  for (let i = 0; i < optionList.length; i++) {
    if (optionList[i].id === optionId) {
      optionExists = true;
    }
  }
  if (!optionExists) {
    return false;
  }

  // Step 2: free options are always available
  const shopItem = findShopItemByOption(slot, optionId);
  if (shopItem === null) {
    return true;
  }

  // Step 3: shop options are only available if the player owns them
  return isIdInList(ownedItemIds, shopItem.id);
}

// --------------------------------------------------------------------------
// 6. Character Titles, Level Progression, and Achievements
// --------------------------------------------------------------------------

// Works out the title for ANY three stat values.
// The real character AND the title simulator both use this function,
// so there is only one set of title rules.
function getTitleForStats(intValue, strValue, discValue) {
  // Step 1: find the highest stat value
  let highestValue = intValue;
  if (strValue > highestValue) {
    highestValue = strValue;
  }
  if (discValue > highestValue) {
    highestValue = discValue;
  }

  // New players with all zero stats are just "Adventurer"
  if (highestValue <= 0) {
    return "Adventurer";
  }

  // Step 2: count how many stats share the highest value
  let numberTied = 0;
  if (intValue === highestValue) {
    numberTied = numberTied + 1;
  }
  if (strValue === highestValue) {
    numberTied = numberTied + 1;
  }
  if (discValue === highestValue) {
    numberTied = numberTied + 1;
  }

  // A tie for the highest stat means no special title
  if (numberTied >= 2) {
    return "Adventurer";
  }

  // Step 3: which stat is the highest?
  let winningStat = "";
  if (intValue === highestValue) {
    winningStat = "INT";
  } else if (strValue === highestValue) {
    winningStat = "STR";
  } else {
    winningStat = "DISC";
  }

  // Step 4: look up the title for that stat and value (titlePaths is in items.js)
  return getTitleFromPath(winningStat, highestValue);
}

// Finds the title in titlePaths for one stat code and value.
// The tiers are listed from lowest to highest, so the last tier the value
// reaches is the right one.
function getTitleFromPath(statCode, statValue) {
  let title = "Adventurer";
  for (let p = 0; p < titlePaths.length; p++) {
    if (titlePaths[p].statCode === statCode) {
      const tiers = titlePaths[p].tiers;
      for (let t = 0; t < tiers.length; t++) {
        if (statValue >= tiers[t].min) {
          title = tiers[t].name;
        }
      }
    }
  }
  return title;
}

// The title of the REAL character (uses the real stats)
function getCharacterTitle() {
  return getTitleForStats(statIntelligence, statStrength, statDiscipline);
}

// Gives the player a level for every 50 XP (handles several level-ups at once).
// Extra XP is kept.
function processLevelUps() {
  while (playerXP >= XP_FOR_NEXT_LEVEL) {
    playerXP = playerXP - XP_FOR_NEXT_LEVEL;
    playerLevel = playerLevel + 1;
  }
}

// Shows LEVEL UP and tells the player which shop items just unlocked.
// "oldLevel" is the level the player had BEFORE the level-up.
function announceLevelUp(oldLevel) {
  if (playerLevel <= oldLevel) {
    return; // no level-up happened
  }

  showNotification("★ LEVEL UP! You are now Level " + playerLevel + "! ★", "levelup");

  // Collect the names of shop items that unlocked between the old and new level
  const newItemNames = [];
  for (let i = 0; i < shopItems.length; i++) {
    const item = shopItems[i];
    if (item.requiredLevel > oldLevel && item.requiredLevel <= playerLevel) {
      newItemNames.push(item.name);
    }
  }

  if (newItemNames.length > 0) {
    showNotification("New in the Shop: " + newItemNames.join(", ") + ". Buy them with coins!", "info");
  }
}

// Returns the number for one stat code ("INT", "STR" or "DISC")
function getStatValue(statCode) {
  if (statCode === "INT") {
    return statIntelligence;
  } else if (statCode === "STR") {
    return statStrength;
  } else {
    return statDiscipline;
  }
}

// True when every one of today's daily quests has been completed
function areAllDailyQuestsCompleted() {
  if (!selectionConfirmed || dailyQuests.length < NUMBER_TO_CHOOSE) {
    return false;
  }
  for (let i = 0; i < dailyQuests.length; i++) {
    if (!isQuestCompleted(dailyQuests[i].id)) {
      return false;
    }
  }
  return true;
}

// Checks one achievement's rule. Each achievement has a "type" (see items.js).
function isAchievementEarned(achievement) {
  if (achievement.type === "totalQuests") {
    return totalQuestsCompleted >= achievement.target;
  } else if (achievement.type === "perfectDay") {
    return areAllDailyQuestsCompleted();
  } else if (achievement.type === "stat") {
    return getStatValue(achievement.statCode) >= achievement.target;
  } else if (achievement.type === "level") {
    return playerLevel >= achievement.target;
  } else if (achievement.type === "itemsPurchased") {
    return totalItemsPurchased >= achievement.target;
  }
  return false;
}

// Looks at every achievement and unlocks the new ones.
// An achievement that is already unlocked is skipped, so there are no repeats.
function checkAchievements() {
  for (let i = 0; i < achievementList.length; i++) {
    const achievement = achievementList[i];
    const alreadyUnlocked = isIdInList(unlockedAchievementIds, achievement.id);

    if (!alreadyUnlocked && isAchievementEarned(achievement)) {
      unlockedAchievementIds.push(achievement.id);
      showNotification("Achievement Unlocked: " + achievement.name + "!", "achievement");
      addTimelineEvent("achievement", "Unlocked the achievement " + achievement.name);
    }
  }
}

// Returns how close the player is to an achievement: { current, target }.
// Used by the achievement cards to draw progress bars.
function getAchievementProgress(achievement) {
  let current = 0;

  if (achievement.type === "totalQuests") {
    current = totalQuestsCompleted;
  } else if (achievement.type === "perfectDay") {
    // Count today's confirmed quests that are completed
    if (selectionConfirmed) {
      for (let i = 0; i < dailyQuests.length; i++) {
        if (isQuestCompleted(dailyQuests[i].id)) {
          current = current + 1;
        }
      }
    }
  } else if (achievement.type === "stat") {
    current = getStatValue(achievement.statCode);
  } else if (achievement.type === "level") {
    current = playerLevel;
  } else if (achievement.type === "itemsPurchased") {
    current = totalItemsPurchased;
  }

  // Unlocked achievements always show as complete (they are permanent)
  if (isIdInList(unlockedAchievementIds, achievement.id)) {
    current = achievement.target;
  }

  // Never show more than the target (for example 12 / 10)
  if (current > achievement.target) {
    current = achievement.target;
  }

  return { current: current, target: achievement.target };
}

// --------------------------------------------------------------------------
// 7. Saving and Loading Progress with localStorage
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
    questOptions: questOptions,
    selectedQuestIds: selectedQuestIds,
    selectionConfirmed: selectionConfirmed,
    lockedQuestIds: lockedQuestIds,
    dailyQuests: dailyQuests,
    completedQuests: completedQuestIds,
    questDate: questDate,
    // Version 3 data
    ownedItemIds: ownedItemIds,
    equipped: equippedItems,
    activeTheme: activeTheme,
    unlockedAchievementIds: unlockedAchievementIds,
    totalQuestsCompleted: totalQuestsCompleted,
    totalItemsPurchased: totalItemsPurchased,
    // Version 4 data (preview variables are NOT saved on purpose)
    nickname: playerNickname,
    questHistory: questHistory,
    growthTimeline: growthTimeline,
    totalXPEarned: totalXPEarned,
    totalCoinsEarned: totalCoinsEarned,
    activeDates: activeDates,
    trackingStartDate: trackingStartDate,
    hasFullHistory: hasFullHistory
  };

  // Convert the JavaScript object into a JSON string before saving
  const jsonString = JSON.stringify(saveObject);
  localStorage.setItem(STORAGE_KEY, jsonString);
}

// Converts an old Version 1 save (3 daily quests, no options) into the new system.
// The 3 old quests stay selected and locked so their progress is not lost.
function convertOldSave(savedData) {
  const oldQuests = savedData.dailyQuests;

  // Keep the 3 old quests and add 5 more random options (8 total)
  questOptions = selectRandomQuests(NUMBER_OF_OPTIONS, oldQuests);

  selectedQuestIds = [];
  lockedQuestIds = [];
  for (let i = 0; i < oldQuests.length; i++) {
    selectedQuestIds.push(oldQuests[i].id);
    lockedQuestIds.push(oldQuests[i].id);
  }

  // The player still needs to choose 1 more quest, so it is not confirmed yet
  selectionConfirmed = false;
  dailyQuests = [];
  completedQuestIds = Array.isArray(savedData.completedQuests) ? savedData.completedQuests : [];
  questDate = savedData.questDate;
}

// Restores level, XP, coins and stats from a save.
// Old saves used 100 XP per level. Now a level needs 50 XP, so leftover XP
// is turned into extra levels (the extra XP is carried over, nothing is lost).
function restorePlayerData(savedData) {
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

  const levelBeforeConversion = playerLevel;
  processLevelUps();
  announceLevelUp(levelBeforeConversion);
}

// Restores the Version 3 data. Any value missing from an older save gets a
// safe default, so old saves keep working.
function restoreVersion3Data(savedData) {
  // Owned items: keep only IDs that really exist in the shop
  ownedItemIds = [];
  if (Array.isArray(savedData.ownedItemIds)) {
    for (let i = 0; i < savedData.ownedItemIds.length; i++) {
      const itemId = savedData.ownedItemIds[i];
      if (findShopItemById(itemId) !== null && !isIdInList(ownedItemIds, itemId)) {
        ownedItemIds.push(itemId);
      }
    }
  }

  // Equipped items: use the saved option only if the player may use it
  equippedItems = getDefaultLook();
  if (savedData.equipped && typeof savedData.equipped === "object") {
    for (let i = 0; i < lookSlotNames.length; i++) {
      const slot = lookSlotNames[i];
      if (isOptionAvailable(slot, savedData.equipped[slot])) {
        equippedItems[slot] = savedData.equipped[slot];
      }
    }
  }

  // Theme
  activeTheme = "cozy";
  if (isOptionAvailable("theme", savedData.activeTheme)) {
    activeTheme = savedData.activeTheme;
  }

  // Achievements: keep only IDs that really exist
  unlockedAchievementIds = [];
  if (Array.isArray(savedData.unlockedAchievementIds)) {
    for (let i = 0; i < achievementList.length; i++) {
      if (isIdInList(savedData.unlockedAchievementIds, achievementList[i].id)) {
        unlockedAchievementIds.push(achievementList[i].id);
      }
    }
  }

  // Totals: old saves did not have them, so start from what we can know
  if (typeof savedData.totalQuestsCompleted === "number") {
    totalQuestsCompleted = savedData.totalQuestsCompleted;
  } else if (Array.isArray(savedData.completedQuests)) {
    totalQuestsCompleted = savedData.completedQuests.length;
  } else {
    totalQuestsCompleted = 0;
  }

  if (typeof savedData.totalItemsPurchased === "number") {
    totalItemsPurchased = savedData.totalItemsPurchased;
  } else {
    totalItemsPurchased = ownedItemIds.length;
  }
}

// Restores the Version 4 data (nickname and history).
// Older saves have no history, so we start recording from today and
// remember that earlier progress was not recorded (hasFullHistory = false).
// We never invent past quests or dates.
function restoreVersion4Data(savedData) {
  playerNickname = "";
  if (typeof savedData.nickname === "string") {
    playerNickname = savedData.nickname.trim().slice(0, MAX_NICKNAME_LENGTH);
  }

  questHistory = Array.isArray(savedData.questHistory) ? savedData.questHistory : [];
  growthTimeline = Array.isArray(savedData.growthTimeline) ? savedData.growthTimeline : [];
  activeDates = Array.isArray(savedData.activeDates) ? savedData.activeDates : [];
  totalXPEarned = typeof savedData.totalXPEarned === "number" ? savedData.totalXPEarned : 0;
  totalCoinsEarned = typeof savedData.totalCoinsEarned === "number" ? savedData.totalCoinsEarned : 0;

  if (typeof savedData.trackingStartDate === "string" && savedData.trackingStartDate !== "") {
    // A Version 4 save: keep its information
    trackingStartDate = savedData.trackingStartDate;
    hasFullHistory = savedData.hasFullHistory === true;
  } else {
    // An older save: tracking starts today
    trackingStartDate = getTodayDateString();
    hasFullHistory = false;
  }
}

// Loads saved progress from localStorage and checks if the date changed
function loadGameData() {
  const today = getTodayDateString();
  const savedText = localStorage.getItem(STORAGE_KEY);

  // A brand-new player: history is complete from the very first day
  trackingStartDate = today;
  hasFullHistory = true;

  if (savedText !== null) {
    try {
      // Convert the JSON string back into a JavaScript object
      const savedData = JSON.parse(savedText);

      // Restore player progress and customization (kept even when a new day starts)
      restoreVersion3Data(savedData);
      restoreVersion4Data(savedData);
      restorePlayerData(savedData);

      // Only reuse the saved quests if they were made today
      if (savedData.questDate === today) {

        if (Array.isArray(savedData.questOptions) && savedData.questOptions.length === NUMBER_OF_OPTIONS) {
          // Version 2 or 3 save: restore the options, selection, and confirmation
          questOptions = savedData.questOptions;
          selectedQuestIds = Array.isArray(savedData.selectedQuestIds) ? savedData.selectedQuestIds : [];
          lockedQuestIds = Array.isArray(savedData.lockedQuestIds) ? savedData.lockedQuestIds : [];
          selectionConfirmed = savedData.selectionConfirmed === true;
          dailyQuests = Array.isArray(savedData.dailyQuests) ? savedData.dailyQuests : [];
          completedQuestIds = Array.isArray(savedData.completedQuests) ? savedData.completedQuests : [];
          questDate = savedData.questDate;
          return;
        }

        if (Array.isArray(savedData.dailyQuests) && savedData.dailyQuests.length === 3) {
          // Version 1 save: convert it so the player keeps their progress
          convertOldSave(savedData);
          return;
        }
      }
    } catch (error) {
      // If saved data cannot be parsed, we will start fresh below
    }
  }

  // No save, or a new calendar day started: generate 8 new quest options
  setUpNewQuestDay();
}

// --------------------------------------------------------------------------
// 8. Displaying Data on the Website (DOM Updates)
// --------------------------------------------------------------------------

// Updates header info, character level, title, XP bar, and character stats
function updateCharacterDisplay() {
  // Update header date and coin balance
  document.getElementById("current-date").textContent = formatDisplayDate();
  document.getElementById("coin-balance").textContent = playerCoins;

  // Update nickname, character level, title and XP numbers
  const title = getCharacterTitle();
  document.getElementById("home-nickname").textContent = getDisplayName();
  document.getElementById("wardrobe-nickname").textContent = getDisplayName();
  document.getElementById("player-level").textContent = playerLevel;
  document.getElementById("character-title").textContent = title;
  document.getElementById("wardrobe-title").textContent = title;
  document.getElementById("wardrobe-level").textContent = playerLevel;
  document.getElementById("current-xp").textContent = playerXP;
  document.getElementById("required-xp").textContent = XP_FOR_NEXT_LEVEL;

  // Update XP progress bar width percentage
  const xpPercentage = (playerXP / XP_FOR_NEXT_LEVEL) * 100;
  const xpBarFill = document.getElementById("xp-bar-fill");
  const xpBarTrack = document.getElementById("xp-bar-track");

  xpBarFill.style.width = xpPercentage + "%";
  xpBarTrack.setAttribute("aria-valuenow", playerXP);
  xpBarTrack.setAttribute("aria-valuemax", XP_FOR_NEXT_LEVEL);

  // Update character stats
  document.getElementById("stat-int").textContent = statIntelligence;
  document.getElementById("stat-str").textContent = statStrength;
  document.getElementById("stat-disc").textContent = statDiscipline;
}

// Draws the customized character on the Home tab and the Wardrobe tab.
// Both use the same "equippedItems" so they always match.
function renderCharacterPreviews() {
  const characterSvg = buildCharacterSvg(equippedItems);
  document.getElementById("home-character-preview").innerHTML = characterSvg;
  document.getElementById("wardrobe-character-preview").innerHTML = characterSvg;
}

// The name shown above the character's title
function getDisplayName() {
  if (playerNickname === "") {
    return "Adventurer";
  }
  return playerNickname;
}

// Draws the unlocked achievements on the Home tab (small badges).
// The full collection (locked + unlocked) is in the Adventure Journal.
function renderAchievements() {
  const listElement = document.getElementById("achievement-list");
  listElement.innerHTML = "";

  document.getElementById("achievement-count").textContent =
    "Achievements: " + unlockedAchievementIds.length + " / " + achievementList.length;

  // Loop through every achievement and draw only the unlocked ones
  for (let i = 0; i < achievementList.length; i++) {
    const achievement = achievementList[i];

    if (isIdInList(unlockedAchievementIds, achievement.id)) {
      const card = document.createElement("div");
      card.className = "achievement-card";

      const iconBox = document.createElement("div");
      iconBox.className = "achievement-icon-box";
      iconBox.innerHTML = buildIconSvg(achievement.icon);

      const textBox = document.createElement("div");

      const nameEl = document.createElement("div");
      nameEl.className = "achievement-name";
      nameEl.textContent = achievement.name;

      const descEl = document.createElement("div");
      descEl.className = "achievement-description";
      descEl.textContent = achievement.description;

      textBox.appendChild(nameEl);
      textBox.appendChild(descEl);
      card.appendChild(iconBox);
      card.appendChild(textBox);
      listElement.appendChild(card);
    }
  }

  // Friendly message when nothing is unlocked yet
  if (unlockedAchievementIds.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "achievement-empty";
    emptyMessage.textContent = "Complete quests to unlock your first achievement!";
    listElement.appendChild(emptyMessage);
  }
}

// Builds the row of reward tags (XP, Coins, Stat) used by every quest card
function createRewardTags(quest) {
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

  return rewardsDiv;
}

// Decides which screen to show: the quest board (choosing) or the daily quests (confirmed)
function renderQuestPanel() {
  const selectionArea = document.getElementById("selection-area");
  const questList = document.getElementById("quest-list");
  const introText = document.getElementById("quest-intro");

  if (selectionConfirmed) {
    selectionArea.classList.add("hidden");
    questList.classList.remove("hidden");
    introText.textContent = "Complete today’s quests to earn XP, coins, and build your adventurer stats!";
    renderDailyQuests();
  } else {
    selectionArea.classList.remove("hidden");
    questList.classList.add("hidden");
    introText.textContent = "Choose " + NUMBER_TO_CHOOSE + " quests from today’s quest board.";
    renderQuestOptions();
  }
}

// Loops through the 8 quest options and draws a clickable card for each one
function renderQuestOptions() {
  const optionsElement = document.getElementById("quest-options");
  optionsElement.innerHTML = "";

  for (let i = 0; i < questOptions.length; i++) {
    const quest = questOptions[i];
    const isSelected = isIdInList(selectedQuestIds, quest.id);
    const isLocked = isIdInList(lockedQuestIds, quest.id);
    const alreadyDone = isQuestCompleted(quest.id);

    // The whole card is a button so it can be clicked (or reached with the keyboard)
    const card = document.createElement("button");
    card.type = "button";
    card.className = "option-card";
    if (isSelected) {
      card.className = "option-card selected";
    }
    card.setAttribute("aria-pressed", isSelected ? "true" : "false");

    // Top row: checkbox square (shows a checkmark when selected) + title
    const titleRow = document.createElement("span");
    titleRow.className = "option-title-row";

    const checkBox = document.createElement("span");
    checkBox.className = "option-checkbox";
    checkBox.textContent = isSelected ? "✓" : "";

    const titleEl = document.createElement("span");
    titleEl.className = "option-title";
    titleEl.textContent = quest.title;

    titleRow.appendChild(checkBox);
    titleRow.appendChild(titleEl);

    // Category label
    const categoryEl = document.createElement("span");
    categoryEl.className = "option-category";
    categoryEl.textContent = "Category: " + getCategoryName(quest.statCategory);

    // Description
    const descEl = document.createElement("span");
    descEl.className = "quest-description option-description";
    descEl.textContent = quest.description;

    card.appendChild(titleRow);
    card.appendChild(categoryEl);
    card.appendChild(descEl);
    card.appendChild(createRewardTags(quest));

    // Small note for quests carried over from Version 1 saves
    if (isLocked) {
      const lockNote = document.createElement("span");
      lockNote.className = "option-note";
      if (alreadyDone) {
        lockNote.textContent = "Already chosen and completed today";
      } else {
        lockNote.textContent = "Already chosen for today";
      }
      card.appendChild(lockNote);
    }

    // Clicking the card selects or deselects it
    card.addEventListener("click", function () {
      toggleQuestSelection(quest.id);
    });

    optionsElement.appendChild(card);
  }

  updateSelectionCounter();
}

// Updates the "Selected: X / 4" text and enables the start button only when X is 4
function updateSelectionCounter() {
  const counterElement = document.getElementById("selection-counter");
  const startButton = document.getElementById("start-adventure-btn");

  counterElement.textContent = "Selected: " + selectedQuestIds.length + " / " + NUMBER_TO_CHOOSE;

  if (selectedQuestIds.length === NUMBER_TO_CHOOSE && !selectionConfirmed) {
    startButton.disabled = false;
  } else {
    startButton.disabled = true;
  }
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

    bottomSection.appendChild(createRewardTags(quest));
    bottomSection.appendChild(completeBtn);

    card.appendChild(topSection);
    card.appendChild(bottomSection);

    questListElement.appendChild(card);
  }
}

// Redraws everything that depends on coins, level, items, or appearance.
// (renderShop and renderWardrobe are in shop.js and wardrobe.js)
// Version 4 adds the milestone box, the journal, the progression guide and previews.
function refreshAllScreens() {
  updateCharacterDisplay();
  renderCharacterPreviews();
  renderAchievements();
  renderNextMilestone();
  renderShop();
  renderWardrobe();
  renderJournal();
  refreshProgressionGuideIfOpen();
  refreshPreviewDisplays();
}

// --------------------------------------------------------------------------
// 8b. Pop-up Windows (modals)
// --------------------------------------------------------------------------

// The ids of all pop-up windows (only ONE may be open at a time)
const modalIds = ["progression-modal", "item-preview-modal", "settings-modal"];

// Opens a pop-up window by its id.
// Any other open pop-up is closed first, so two windows never stack.
function openModal(modalId) {
  for (let i = 0; i < modalIds.length; i++) {
    if (modalIds[i] !== modalId && isModalOpen(modalIds[i])) {
      if (modalIds[i] === "item-preview-modal") {
        previewItemId = null;   // forget the old item preview too
      }
      closeModal(modalIds[i]);
    }
  }
  document.getElementById(modalId).classList.remove("hidden");
}

// Closes a pop-up window by its id
function closeModal(modalId) {
  document.getElementById(modalId).classList.add("hidden");
}

// True if a pop-up window is open
function isModalOpen(modalId) {
  return !document.getElementById(modalId).classList.contains("hidden");
}

// Closes whichever pop-up is open (used by the Escape key)
function closeAllModals() {
  if (isModalOpen("item-preview-modal")) {
    closeItemPreview();
  }
  closeModal("progression-modal");
  closeModal("settings-modal");
}

// Clicking the dark area around a pop-up closes it
function setUpModalCloseOnBackground(modalId, closeFunction) {
  const overlay = document.getElementById(modalId);
  overlay.addEventListener("click", function (event) {
    if (event.target === overlay) {
      closeFunction();
    }
  });
}

// --------------------------------------------------------------------------
// 9. Notifications
// --------------------------------------------------------------------------

// Clears existing notifications
function clearNotifications() {
  const notificationArea = document.getElementById("notification-area");
  notificationArea.innerHTML = "";
}

// Displays a small message banner.
// type: "reward", "levelup", "achievement" or "info"
function showNotification(message, type) {
  const notificationArea = document.getElementById("notification-area");

  const toast = document.createElement("div");

  if (type === "levelup") {
    toast.className = "toast-message toast-levelup";
  } else if (type === "achievement") {
    toast.className = "toast-message toast-achievement";
  } else if (type === "info") {
    toast.className = "toast-message toast-info";
  } else {
    toast.className = "toast-message toast-reward";
  }

  toast.textContent = message;
  notificationArea.appendChild(toast);

  // Automatically remove this notification after 5 seconds
  setTimeout(function () {
    if (toast.parentNode === notificationArea) {
      notificationArea.removeChild(toast);
    }
  }, 5000);
}

// --------------------------------------------------------------------------
// 10. Quest Selection (choosing 4 of the 8 options)
// --------------------------------------------------------------------------

// Selects or deselects a quest when its card is clicked
function toggleQuestSelection(questId) {
  // After confirming, the selection can no longer change
  if (selectionConfirmed) {
    return;
  }

  // Quests carried over from Version 1 cannot be removed
  if (isIdInList(lockedQuestIds, questId)) {
    clearNotifications();
    showNotification("This quest was already chosen for today and can't be removed.", "info");
    return;
  }

  if (isIdInList(selectedQuestIds, questId)) {
    // Already selected -> deselect it by rebuilding the list without this ID
    const newSelectedIds = [];
    for (let i = 0; i < selectedQuestIds.length; i++) {
      if (selectedQuestIds[i] !== questId) {
        newSelectedIds.push(selectedQuestIds[i]);
      }
    }
    selectedQuestIds = newSelectedIds;
  } else if (selectedQuestIds.length >= NUMBER_TO_CHOOSE) {
    // Not selected, but 4 are already chosen -> do not allow a 5th
    clearNotifications();
    showNotification("You can only choose " + NUMBER_TO_CHOOSE + " quests. Deselect one first.", "info");
    return;
  } else {
    // Not selected and there is room -> select it
    selectedQuestIds.push(questId);
  }

  saveGameData();
  renderQuestOptions();
}

// Confirms the 4 selected quests and turns them into today's daily quests
function confirmSelection() {
  // Only works once, and only with exactly 4 quests selected
  if (selectionConfirmed) {
    return;
  }
  if (selectedQuestIds.length !== NUMBER_TO_CHOOSE) {
    return;
  }

  // Copy the selected quest objects out of the 8 options
  dailyQuests = [];
  for (let i = 0; i < questOptions.length; i++) {
    if (isIdInList(selectedQuestIds, questOptions[i].id)) {
      dailyQuests.push(questOptions[i]);
    }
  }

  selectionConfirmed = true;

  saveGameData();
  renderQuestPanel();

  clearNotifications();
  showNotification("Adventure started! Complete your 4 quests.", "reward");
}

// --------------------------------------------------------------------------
// 11. Quest Completion and Level-Up System
// --------------------------------------------------------------------------

// Handles completing a quest, awarding stats/XP/coins, and checking level-up
function completeQuest(questId) {
  // Quests can only be completed after the selection is confirmed
  if (!selectionConfirmed) {
    return;
  }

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

  // Remember the level and title before this quest, so we can tell if they change
  const levelBeforeQuest = playerLevel;
  const titleBeforeQuest = getCharacterTitle();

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
  totalQuestsCompleted = totalQuestsCompleted + 1;

  // Version 4: write it in the Adventure Journal (journal.js)
  totalXPEarned = totalXPEarned + selectedQuest.xpReward;
  totalCoinsEarned = totalCoinsEarned + selectedQuest.coinReward;
  recordQuestHistory(selectedQuest);
  recordActiveDate();

  // Clear old notifications and show the quest reward message
  clearNotifications();
  showNotification(
    "Quest Complete! +" + selectedQuest.xpReward + " XP, +" + selectedQuest.coinReward + " Coins",
    "reward"
  );

  // Level up (can happen more than once) and tell the player what unlocked
  processLevelUps();
  announceLevelUp(levelBeforeQuest);

  // Record every level gained in the Growth Timeline (one entry per level)
  for (let level = levelBeforeQuest + 1; level <= playerLevel; level++) {
    addTimelineEvent("level", "Reached Level " + level);
  }

  // Record a title change in the Growth Timeline
  const titleAfterQuest = getCharacterTitle();
  if (titleAfterQuest !== titleBeforeQuest) {
    if (titleAfterQuest === "Adventurer") {
      addTimelineEvent("title", "Title changed back to Adventurer (two stats are tied)");
    } else {
      addTimelineEvent("title", "Earned the title " + titleAfterQuest);
    }
  }

  // Unlock any achievements the player just earned
  checkAchievements();

  // 5. Update the website display
  refreshAllScreens();
  renderDailyQuests();

  // 6. Save the player's progress
  saveGameData();
}

// --------------------------------------------------------------------------
// 12. Navigation Tabs (Home / Shop / Wardrobe / Adventure Journal)
// --------------------------------------------------------------------------
const tabNames = ["home", "shop", "wardrobe", "journal"];

// Shows one tab and hides the others
function showTab(tabToShow) {
  for (let i = 0; i < tabNames.length; i++) {
    const tabName = tabNames[i];
    const tabSection = document.getElementById("tab-" + tabName);
    const tabButton = document.getElementById("nav-" + tabName);

    if (tabName === tabToShow) {
      tabSection.classList.remove("hidden");
      tabButton.classList.add("active");
    } else {
      tabSection.classList.add("hidden");
      tabButton.classList.remove("active");
    }
  }

  // Redraw the shop or wardrobe so they are always up to date
  if (tabToShow === "shop") {
    renderShop();
  } else if (tabToShow === "wardrobe") {
    renderWardrobe();
  } else if (tabToShow === "journal") {
    renderJournal();
  }
}

// Connects one navigation button to its tab
function setUpNavButton(tabName) {
  const tabButton = document.getElementById("nav-" + tabName);
  tabButton.addEventListener("click", function () {
    showTab(tabName);
  });
}

// --------------------------------------------------------------------------
// 13. Prototype Testing Reset Button
// --------------------------------------------------------------------------

// Resets all saved progress after user confirmation
function resetSavedProgress() {
  const confirmed = confirm(
    "Reset ALL saved Life Quest data (nickname, level, XP, coins, stats, quests, items, appearance, theme, achievements and journal history)?"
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

  // Reset Version 3 data
  ownedItemIds = [];
  equippedItems = getDefaultLook();
  activeTheme = "cozy";
  unlockedAchievementIds = [];
  totalQuestsCompleted = 0;
  totalItemsPurchased = 0;

  // Reset Version 4 data
  playerNickname = "";
  questHistory = [];
  growthTimeline = [];
  totalXPEarned = 0;
  totalCoinsEarned = 0;
  activeDates = [];
  trackingStartDate = getTodayDateString();
  hasFullHistory = true;

  // End any previews and close pop-ups
  closeAllModals();
  stopThemePreview();

  // Generate 8 fresh quest options (nothing selected or confirmed)
  setUpNewQuestDay();

  // Save fresh state and refresh the screen
  saveGameData();
  applyTheme();
  refreshAllScreens();
  renderQuestPanel();
  showTab("home");

  clearNotifications();

  // Go back to the welcome screen (welcome.js)
  showWelcomeScreen();
}

// --------------------------------------------------------------------------
// 14. Start the Game When the Page Loads
// --------------------------------------------------------------------------
function startGame() {
  loadGameData();

  // Old saves may already qualify for some achievements
  checkAchievements();
  saveGameData();

  applyTheme();
  refreshAllScreens();
  renderQuestPanel();

  // Connect the buttons
  for (let i = 0; i < tabNames.length; i++) {
    setUpNavButton(tabNames[i]);
  }
  showTab("home");

  const resetBtn = document.getElementById("reset-progress-btn");
  resetBtn.addEventListener("click", resetSavedProgress);

  const startBtn = document.getElementById("start-adventure-btn");
  startBtn.addEventListener("click", confirmSelection);

  // Version 4 buttons and windows (progression.js, preview.js, welcome.js)
  setUpProgressionGuide();
  setUpPreviews();
  setUpWelcomeAndSettings();

  // Make sure the page always starts with no pop-up open and no preview active
  closeAllModals();
  stopThemePreview();

  // The Escape key closes any open pop-up window
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeAllModals();
    }
  });

  // First visit (or no nickname yet): show the welcome screen
  if (playerNickname === "") {
    showWelcomeScreen();
  }
}

// Run startGame once the HTML document has finished loading
document.addEventListener("DOMContentLoaded", startGame);
