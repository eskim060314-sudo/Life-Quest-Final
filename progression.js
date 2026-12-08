/* ==========================================================================
   LIFE QUEST — Progression Guide (progression.js)
   Shows players what they can achieve in the future.
   Sections:
     1. Small helpers
     2. Next milestone (Home page)
     3. Level Roadmap (Levels 1-10)
     4. Title Collection
     5. Title Simulator ("Preview Your Future Title")
     6. Achievement Collection (shared with the Adventure Journal)
     7. Opening the guide and switching sections
   Uses data from items.js and functions from script.js and shop.js.
   ========================================================================== */

const ROADMAP_LAST_LEVEL = 10;            // the roadmap shows Levels 1-10
const GUIDE_SECTIONS = ["roadmap", "titles", "achievements"];
const SIMULATOR_MAX_STAT = 40;            // highest value on the simulator sliders

// --------------------------------------------------------------------------
// 1. Small helpers
// --------------------------------------------------------------------------

// Joins names like ["A", "B", "C"] into "A, B, and C"
function joinNames(names) {
  let text = "";
  for (let i = 0; i < names.length; i++) {
    if (i === 0) {
      text = names[i];
    } else if (i === names.length - 1 && names.length === 2) {
      text = text + " and " + names[i];
    } else if (i === names.length - 1) {
      text = text + ", and " + names[i];
    } else {
      text = text + ", " + names[i];
    }
  }
  return text;
}

// Returns all shop items that unlock at exactly this level (from shopItems)
function getItemsForLevel(level) {
  const items = [];
  for (let i = 0; i < shopItems.length; i++) {
    if (shopItems[i].requiredLevel === level) {
      items.push(shopItems[i]);
    }
  }
  return items;
}

// Returns all achievements that are earned by reaching exactly this level
function getAchievementsForLevel(level) {
  const found = [];
  for (let i = 0; i < achievementList.length; i++) {
    if (achievementList[i].type === "level" && achievementList[i].target === level) {
      found.push(achievementList[i]);
    }
  }
  return found;
}

// Creates a simple progress bar element. "current" and "target" are numbers.
function createProgressBar(current, target) {
  const track = document.createElement("div");
  track.className = "mini-progress-track";

  const fill = document.createElement("div");
  fill.className = "mini-progress-fill";
  let percent = 0;
  if (target > 0) {
    percent = (current / target) * 100;
  }
  if (percent > 100) {
    percent = 100;
  }
  fill.style.width = percent + "%";

  track.appendChild(fill);
  return track;
}

// --------------------------------------------------------------------------
// 2. Next milestone (shown on the Home page)
// --------------------------------------------------------------------------

// Finds the next level that unlocks shop items. Returns null if none are left.
function getNextMilestone() {
  let nextLevel = null;

  // Find the smallest required level that is higher than the player's level
  for (let i = 0; i < shopItems.length; i++) {
    const level = shopItems[i].requiredLevel;
    if (level > playerLevel) {
      if (nextLevel === null || level < nextLevel) {
        nextLevel = level;
      }
    }
  }

  if (nextLevel === null) {
    return null;
  }
  return { level: nextLevel, items: getItemsForLevel(nextLevel) };
}

// Updates the "Next Milestone" box on the Home page
function renderNextMilestone() {
  const titleElement = document.getElementById("milestone-title");
  const textElement = document.getElementById("milestone-text");
  const xpElement = document.getElementById("milestone-xp");

  const milestone = getNextMilestone();

  if (milestone === null) {
    titleElement.textContent = "All Rewards Unlocked!";
    textElement.textContent = "Every shop item is available. Keep leveling up to grow even stronger.";
    xpElement.textContent = "";
    return;
  }

  // Make a list of the item names
  const names = [];
  for (let i = 0; i < milestone.items.length; i++) {
    names.push(milestone.items[i].name);
  }

  // XP still needed: the levels left times 50, minus the XP you already have
  const xpNeeded = (milestone.level - playerLevel) * XP_FOR_NEXT_LEVEL - playerXP;

  titleElement.textContent = "Next Milestone: Level " + milestone.level;
  textElement.textContent = "Unlock " + joinNames(names) + ".";
  xpElement.textContent = xpNeeded + " XP to go";
}

// --------------------------------------------------------------------------
// 3. Level Roadmap
// --------------------------------------------------------------------------

// Builds one small reward card for the roadmap
function createRoadmapItem(item) {
  const box = document.createElement("div");
  box.className = "roadmap-item rarity-border-" + item.rarity.toLowerCase();

  const preview = document.createElement("div");
  preview.className = "roadmap-item-preview";
  preview.innerHTML = buildItemPreviewHtml(item);   // from shop.js

  const name = document.createElement("div");
  name.className = "roadmap-item-name";
  name.textContent = item.name;

  const rarity = document.createElement("span");
  rarity.className = "rarity-label rarity-" + item.rarity.toLowerCase();
  rarity.textContent = item.rarity;

  // Status of this item for the player
  const status = document.createElement("div");
  status.className = "roadmap-item-status";
  if (isIdInList(ownedItemIds, item.id)) {
    status.textContent = "✓ Owned";
  } else if (playerLevel >= item.requiredLevel) {
    status.textContent = "Available · " + item.price + " Coins";
  } else {
    status.textContent = "Locked · " + item.price + " Coins";
  }

  // Preview button (same preview as in the shop)
  const previewButton = document.createElement("button");
  previewButton.type = "button";
  previewButton.className = "link-btn";
  previewButton.textContent = "Preview";
  previewButton.addEventListener("click", function () {
    previewShopItem(item.id);
  });

  box.appendChild(preview);
  box.appendChild(name);
  box.appendChild(rarity);
  box.appendChild(status);
  box.appendChild(previewButton);
  return box;
}

// Draws Levels 1-10 as a timeline
function renderLevelRoadmap() {
  const container = document.getElementById("roadmap-list");
  container.innerHTML = "";

  for (let level = 1; level <= ROADMAP_LAST_LEVEL; level++) {
    // Is this level completed, the current one, or still ahead?
    let status = "";
    let statusText = "";
    if (level < playerLevel) {
      status = "completed";
      statusText = "✓ Completed";
    } else if (level === playerLevel) {
      status = "current";
      statusText = "★ You are here";
    } else {
      status = "upcoming";
      statusText = "Upcoming";
    }

    const row = document.createElement("div");
    row.className = "roadmap-level " + status;

    // Left side: level badge
    const badge = document.createElement("div");
    badge.className = "roadmap-badge";
    badge.textContent = level;

    // Right side: details
    const details = document.createElement("div");
    details.className = "roadmap-details";

    const header = document.createElement("div");
    header.className = "roadmap-header";
    header.textContent = "Level " + level;

    const statusLabel = document.createElement("span");
    statusLabel.className = "roadmap-status";
    statusLabel.textContent = statusText;
    header.appendChild(statusLabel);
    details.appendChild(header);

    // Items that unlock at this level
    const items = getItemsForLevel(level);
    if (items.length > 0) {
      const itemRow = document.createElement("div");
      itemRow.className = "roadmap-items";
      for (let i = 0; i < items.length; i++) {
        itemRow.appendChild(createRoadmapItem(items[i]));
      }
      details.appendChild(itemRow);
    } else if (level === 1) {
      const starter = document.createElement("p");
      starter.className = "roadmap-note";
      starter.textContent = "Starter look: all skin tones, eye colors, hair colors, Short Hair, Long Hair and Basic Adventurer are free.";
      details.appendChild(starter);
    } else {
      const none = document.createElement("p");
      none.className = "roadmap-note";
      none.textContent = "No new shop items at this level. Keep questing!";
      details.appendChild(none);
    }

    // Achievements for reaching this level
    const levelAchievements = getAchievementsForLevel(level);
    for (let i = 0; i < levelAchievements.length; i++) {
      const achievement = levelAchievements[i];
      const note = document.createElement("p");
      note.className = "roadmap-achievement";
      if (isIdInList(unlockedAchievementIds, achievement.id)) {
        note.textContent = "Achievement: " + achievement.name + " ✓ Unlocked";
      } else {
        note.textContent = "Achievement: " + achievement.name + " (reach Level " + level + ")";
      }
      details.appendChild(note);
    }

    row.appendChild(badge);
    row.appendChild(details);
    container.appendChild(row);
  }

  // A final note: leveling does not stop at 10
  const beyond = document.createElement("p");
  beyond.className = "roadmap-beyond";
  if (playerLevel > ROADMAP_LAST_LEVEL) {
    beyond.textContent = "★ You are Level " + playerLevel + "! You have passed every level on the roadmap. Each new level still needs " + XP_FOR_NEXT_LEVEL + " XP.";
  } else {
    beyond.textContent = "Beyond Level " + ROADMAP_LAST_LEVEL + ": you can keep leveling up forever. Every level needs " + XP_FOR_NEXT_LEVEL + " XP.";
  }
  container.appendChild(beyond);
}

// --------------------------------------------------------------------------
// 4. Title Collection
// --------------------------------------------------------------------------

// Text like "1–9 INT" or "25+ INT"
function getTierRangeText(tier, statCode) {
  if (tier.max === null) {
    return tier.min + "+ " + statCode;
  }
  return tier.min + "–" + tier.max + " " + statCode;
}

// Builds one title card
function createTitleCard(path, tier) {
  const statValue = getStatValue(path.statCode);
  const activeTitle = getCharacterTitle();

  // Work out the status of this title
  let status = "";
  let statusText = "";
  if (tier.name === activeTitle) {
    status = "active";
    statusText = "★ Active Title";
  } else if (statValue >= tier.min && (tier.max === null || statValue <= tier.max)) {
    status = "met";
    statusText = "Requirement met, but " + path.statCode + " is not your highest stat (or it is tied)";
  } else if (tier.max !== null && statValue > tier.max) {
    status = "passed";
    statusText = "Passed: you have outgrown this title";
  } else {
    status = "locked";
    statusText = "Locked";
  }

  const card = document.createElement("div");
  card.className = "title-card " + status;

  const top = document.createElement("div");
  top.className = "title-card-top";

  const icon = document.createElement("span");
  icon.className = "title-icon";
  icon.innerHTML = buildIconSvg(pixelIcons[path.statCode]);

  const name = document.createElement("span");
  name.className = "title-name";
  name.textContent = tier.name;

  top.appendChild(icon);
  top.appendChild(name);

  const requirement = document.createElement("div");
  requirement.className = "title-requirement";
  requirement.textContent = path.statName + ": " + getTierRangeText(tier, path.statCode);

  // Progress toward the lowest value of this title
  let shownValue = statValue;
  if (shownValue > tier.min) {
    shownValue = tier.min;
  }
  const progressText = document.createElement("div");
  progressText.className = "title-progress-text";
  progressText.textContent = "Progress: " + shownValue + " / " + tier.min + " " + path.statCode;

  const statusLabel = document.createElement("div");
  statusLabel.className = "title-status";
  statusLabel.textContent = statusText;

  card.appendChild(top);
  card.appendChild(requirement);
  card.appendChild(progressText);
  card.appendChild(createProgressBar(shownValue, tier.min));
  card.appendChild(statusLabel);
  return card;
}

// Draws all 9 titles, grouped into the 3 paths (loops over titlePaths)
function renderTitleCollection() {
  const container = document.getElementById("title-collection");
  container.innerHTML = "";

  document.getElementById("guide-current-title").textContent = getCharacterTitle();

  for (let p = 0; p < titlePaths.length; p++) {
    const path = titlePaths[p];

    const column = document.createElement("div");
    column.className = "title-path";

    const heading = document.createElement("h4");
    heading.className = "title-path-heading";
    heading.textContent = path.pathName + " (your " + path.statCode + ": " + getStatValue(path.statCode) + ")";
    column.appendChild(heading);

    for (let t = 0; t < path.tiers.length; t++) {
      column.appendChild(createTitleCard(path, path.tiers[t]));
    }

    container.appendChild(column);
  }
}

// --------------------------------------------------------------------------
// 5. Title Simulator — "Preview Your Future Title"
// Uses previewTitleStats (temporary). It never changes real stats,
// never unlocks achievements, and is never saved.
// --------------------------------------------------------------------------

// Keeps a number between 0 and the slider's maximum
function clampSimulatorValue(value, maximum) {
  if (isNaN(value) || value < 0) {
    return 0;
  }
  if (value > maximum) {
    return maximum;
  }
  return value;
}

// Reads the three sliders and shows the resulting title
function updateTitleSimulator() {
  const statCodes = ["INT", "STR", "DISC"];

  for (let i = 0; i < statCodes.length; i++) {
    const code = statCodes[i];
    const slider = document.getElementById("sim-" + code.toLowerCase());
    const value = clampSimulatorValue(parseInt(slider.value, 10), parseInt(slider.max, 10));
    previewTitleStats[code] = value;
    document.getElementById("sim-" + code.toLowerCase() + "-value").textContent = value;
  }

  // Reuse the SAME title rules as the real character
  const previewTitle = getTitleForStats(previewTitleStats.INT, previewTitleStats.STR, previewTitleStats.DISC);
  document.getElementById("sim-result").textContent = previewTitle;
}

// Puts the sliders back to the player's real stats
function resetTitleSimulator() {
  const realStats = { INT: statIntelligence, STR: statStrength, DISC: statDiscipline };
  const statCodes = ["INT", "STR", "DISC"];

  for (let i = 0; i < statCodes.length; i++) {
    const code = statCodes[i];
    const slider = document.getElementById("sim-" + code.toLowerCase());

    // If a real stat is above 40, make the slider longer so it still fits
    let maximum = SIMULATOR_MAX_STAT;
    if (realStats[code] > maximum) {
      maximum = realStats[code];
    }
    slider.max = maximum;
    slider.value = realStats[code];
  }

  updateTitleSimulator();
}

// --------------------------------------------------------------------------
// 6. Achievement Collection (used by the guide AND the Adventure Journal)
// --------------------------------------------------------------------------

// Builds one achievement card (locked or unlocked)
function createAchievementCard(achievement) {
  const unlocked = isIdInList(unlockedAchievementIds, achievement.id);
  const progress = getAchievementProgress(achievement);

  const card = document.createElement("div");
  card.className = "collection-card";
  if (unlocked) {
    card.className = "collection-card unlocked";
  } else {
    card.className = "collection-card locked";
  }

  const iconBox = document.createElement("div");
  iconBox.className = "achievement-icon-box";
  iconBox.innerHTML = buildIconSvg(achievement.icon);

  const textBox = document.createElement("div");
  textBox.className = "collection-text";

  const name = document.createElement("div");
  name.className = "achievement-name";
  name.textContent = achievement.name;

  const requirement = document.createElement("div");
  requirement.className = "achievement-description";
  requirement.textContent = "Requirement: " + achievement.description;

  textBox.appendChild(name);
  textBox.appendChild(requirement);

  // Numbers (target above 1) get a progress bar; simple ones get a status line
  if (achievement.target > 1) {
    const progressText = document.createElement("div");
    progressText.className = "collection-progress-text";
    if (achievement.type === "perfectDay") {
      progressText.textContent = "Today: " + progress.current + " / " + progress.target + " daily quests";
    } else {
      progressText.textContent = "Progress: " + progress.current + " / " + progress.target;
    }
    textBox.appendChild(progressText);
    textBox.appendChild(createProgressBar(progress.current, progress.target));
  } else {
    const completion = document.createElement("div");
    completion.className = "collection-progress-text";
    if (progress.current >= progress.target) {
      completion.textContent = "Status: Completed";
    } else {
      completion.textContent = "Status: Not completed yet";
    }
    textBox.appendChild(completion);
  }

  const badge = document.createElement("span");
  badge.className = "collection-badge";
  if (unlocked) {
    badge.textContent = "✓ Unlocked";
  } else {
    badge.textContent = "Locked";
  }

  card.appendChild(iconBox);
  card.appendChild(textBox);
  card.appendChild(badge);
  return card;
}

// Draws every achievement into a container (by id) and returns the count text
function renderAchievementCollection(containerId) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";

  for (let i = 0; i < achievementList.length; i++) {
    container.appendChild(createAchievementCard(achievementList[i]));
  }

  return "Achievements: " + unlockedAchievementIds.length + " / " + achievementList.length;
}

// --------------------------------------------------------------------------
// 7. Opening the guide and switching sections
// --------------------------------------------------------------------------

// Draws every part of the guide
function renderProgressionGuide() {
  document.getElementById("guide-level").textContent = playerLevel;
  renderLevelRoadmap();
  renderTitleCollection();
  document.getElementById("guide-achievement-count").textContent = renderAchievementCollection("guide-achievement-list");
}

// Opens the guide on one section ("roadmap", "titles" or "achievements")
function openProgressionGuide(sectionName) {
  renderProgressionGuide();
  resetTitleSimulator();
  showGuideSection(sectionName);
  openModal("progression-modal");
}

// Shows one section of the guide and hides the others
function showGuideSection(sectionName) {
  for (let i = 0; i < GUIDE_SECTIONS.length; i++) {
    const name = GUIDE_SECTIONS[i];
    const section = document.getElementById("guide-" + name);
    const button = document.getElementById("guide-tab-" + name);

    if (name === sectionName) {
      section.classList.remove("hidden");
      button.classList.add("active");
    } else {
      section.classList.add("hidden");
      button.classList.remove("active");
    }
  }
}

// If the guide is open, redraw it (for example after completing a quest)
function refreshProgressionGuideIfOpen() {
  if (isModalOpen("progression-modal")) {
    renderProgressionGuide();
  }
}

// Connects all buttons and sliders of the guide (called once by startGame)
function setUpProgressionGuide() {
  document.getElementById("view-progression-btn").addEventListener("click", function () {
    openProgressionGuide("roadmap");
  });
  document.getElementById("milestone-roadmap-btn").addEventListener("click", function () {
    openProgressionGuide("roadmap");
  });
  document.getElementById("home-collection-btn").addEventListener("click", function () {
    showTab("journal");
  });
  document.getElementById("close-progression-btn").addEventListener("click", function () {
    closeModal("progression-modal");
  });
  setUpModalCloseOnBackground("progression-modal", function () {
    closeModal("progression-modal");
  });

  // Section buttons inside the guide
  for (let i = 0; i < GUIDE_SECTIONS.length; i++) {
    setUpGuideTabButton(GUIDE_SECTIONS[i]);
  }

  // Simulator sliders and reset button
  const sliderIds = ["sim-int", "sim-str", "sim-disc"];
  for (let i = 0; i < sliderIds.length; i++) {
    document.getElementById(sliderIds[i]).addEventListener("input", updateTitleSimulator);
  }
  document.getElementById("sim-reset-btn").addEventListener("click", resetTitleSimulator);
}

// Connects one section button inside the guide
function setUpGuideTabButton(sectionName) {
  document.getElementById("guide-tab-" + sectionName).addEventListener("click", function () {
    showGuideSection(sectionName);
  });
}

