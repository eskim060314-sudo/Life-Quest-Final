/* ==========================================================================
   LIFE QUEST — Adventure Journal (journal.js)
   Records real gameplay (never previews) and shows it like a diary.
   Sections:
     1. Recording history
     2. Date helpers
     3. Adventure Overview
     4. Quest History
     5. Growth Timeline
     6. Drawing the whole journal
   ========================================================================== */

const MONTH_NAMES = ["January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"];

// Which pixel icon each timeline event type uses (icons are in items.js)
const timelineIcons = {
  level: "star",
  title: "scroll",
  achievement: "trophy",
  purchase: "coin",
  start: "INT"
};

// --------------------------------------------------------------------------
// 1. Recording history
// These are ONLY called from real actions (completing a quest, buying,
// leveling up, unlocking an achievement, choosing a nickname).
// Nothing is recorded while loading the page, so refreshing never
// creates duplicate entries.
// --------------------------------------------------------------------------

// Adds one milestone to the Growth Timeline
function addTimelineEvent(eventType, description) {
  growthTimeline.push({
    date: getTodayDateString(),
    type: eventType,
    description: description
  });
}

// Adds one completed quest to the Quest History
function recordQuestHistory(quest) {
  questHistory.push({
    date: getTodayDateString(),
    title: quest.title,
    xp: quest.xpReward,
    coins: quest.coinReward,
    statCategory: quest.statCategory,
    statReward: quest.statReward
  });
}

// Remembers today as a day with activity (only once per day)
function recordActiveDate() {
  const today = getTodayDateString();
  if (!isIdInList(activeDates, today)) {
    activeDates.push(today);
  }
}

// --------------------------------------------------------------------------
// 2. Date helpers
// --------------------------------------------------------------------------

// Turns "2026-12-07" into "December 7, 2026"
function formatJournalDate(dateString) {
  const parts = dateString.split("-");
  if (parts.length !== 3) {
    return dateString;
  }
  const year = parts[0];
  const monthIndex = parseInt(parts[1], 10) - 1;
  const day = parseInt(parts[2], 10);

  if (monthIndex < 0 || monthIndex > 11) {
    return dateString;
  }
  return MONTH_NAMES[monthIndex] + " " + day + ", " + year;
}

// --------------------------------------------------------------------------
// 3. Adventure Overview
// --------------------------------------------------------------------------

// Builds one small stat box for the overview
function createOverviewBox(label, value, iconName) {
  const box = document.createElement("div");
  box.className = "overview-box";

  const icon = document.createElement("span");
  icon.className = "overview-icon";
  icon.innerHTML = buildIconSvg(pixelIcons[iconName]);

  const valueEl = document.createElement("div");
  valueEl.className = "overview-value";
  valueEl.textContent = value;

  const labelEl = document.createElement("div");
  labelEl.className = "overview-label";
  labelEl.textContent = label;

  box.appendChild(icon);
  box.appendChild(valueEl);
  box.appendChild(labelEl);
  return box;
}

// Draws the overview (an array of boxes, made with a loop)
function renderJournalOverview() {
  const container = document.getElementById("journal-overview");
  container.innerHTML = "";

  const overviewData = [
    { label: "Adventurer", value: getDisplayName(), icon: "INT" },
    { label: "Current Level", value: playerLevel, icon: "star" },
    { label: "Current Title", value: getCharacterTitle(), icon: "scroll" },
    { label: "Quests Completed", value: totalQuestsCompleted, icon: "DISC" },
    { label: "Total XP Earned", value: totalXPEarned, icon: "star" },
    { label: "Total Coins Earned", value: totalCoinsEarned, icon: "coin" },
    { label: "Coins in Purse (spendable)", value: playerCoins, icon: "coin" },
    { label: "Items Purchased", value: totalItemsPurchased, icon: "crown" },
    { label: "Achievements", value: unlockedAchievementIds.length + " / " + achievementList.length, icon: "trophy" },
    { label: "Days with Activity", value: activeDates.length, icon: "STR" }
  ];

  for (let i = 0; i < overviewData.length; i++) {
    const data = overviewData[i];
    container.appendChild(createOverviewBox(data.label, data.value, data.icon));
  }

  // Honest note for players who started before Version 4
  const note = document.getElementById("journal-tracking-note");
  if (hasFullHistory) {
    note.textContent = "Your journal began on " + formatJournalDate(trackingStartDate) + ".";
  } else {
    note.textContent = "History tracking began with Version 4 on " + formatJournalDate(trackingStartDate) +
      ". Your earlier level, coins, stats, items and quest count are kept, but XP earned, coins earned, " +
      "active days and quest history were not recorded before that date.";
  }
}

// --------------------------------------------------------------------------
// 4. Quest History (grouped by date, newest first)
// --------------------------------------------------------------------------
function renderQuestHistory() {
  const container = document.getElementById("journal-quest-history");
  container.innerHTML = "";

  if (questHistory.length === 0) {
    const empty = document.createElement("p");
    empty.className = "journal-empty";
    empty.textContent = "Your quest log is still blank. Complete a quest and it will be written here!";
    container.appendChild(empty);
    return;
  }

  let lastDate = "";
  let currentGroup = null;

  // Loop BACKWARDS so the newest entries come first
  for (let i = questHistory.length - 1; i >= 0; i--) {
    const entry = questHistory[i];

    // Start a new date group when the date changes
    if (entry.date !== lastDate) {
      currentGroup = document.createElement("div");
      currentGroup.className = "journal-day";

      const heading = document.createElement("h4");
      heading.className = "journal-date";
      heading.textContent = formatJournalDate(entry.date);
      currentGroup.appendChild(heading);

      container.appendChild(currentGroup);
      lastDate = entry.date;
    }

    const row = document.createElement("div");
    row.className = "journal-entry";

    const icon = document.createElement("span");
    icon.className = "journal-icon";
    icon.innerHTML = buildIconSvg(pixelIcons[entry.statCategory]);

    const text = document.createElement("div");
    text.className = "journal-entry-text";

    const title = document.createElement("div");
    title.className = "journal-entry-title";
    title.textContent = entry.title;

    const rewards = document.createElement("div");
    rewards.className = "journal-entry-rewards";
    rewards.textContent = "+" + entry.xp + " XP · +" + entry.coins + " Coins · " +
      entry.statCategory + " +" + entry.statReward;

    text.appendChild(title);
    text.appendChild(rewards);
    row.appendChild(icon);
    row.appendChild(text);
    currentGroup.appendChild(row);
  }
}

// --------------------------------------------------------------------------
// 5. Growth Timeline (newest first)
// --------------------------------------------------------------------------
function renderGrowthTimeline() {
  const container = document.getElementById("journal-timeline");
  container.innerHTML = "";

  if (growthTimeline.length === 0) {
    const empty = document.createElement("p");
    empty.className = "journal-empty";
    empty.textContent = "No milestones yet. Level up, earn titles, unlock achievements or buy items to fill your timeline.";
    container.appendChild(empty);
    return;
  }

  for (let i = growthTimeline.length - 1; i >= 0; i--) {
    const event = growthTimeline[i];

    const row = document.createElement("div");
    row.className = "timeline-entry timeline-" + event.type;

    // Pick the icon for this kind of event (default: star)
    let iconName = timelineIcons[event.type];
    if (iconName === undefined) {
      iconName = "star";
    }

    const icon = document.createElement("span");
    icon.className = "journal-icon";
    icon.innerHTML = buildIconSvg(pixelIcons[iconName]);

    const date = document.createElement("span");
    date.className = "timeline-date";
    date.textContent = formatJournalDate(event.date);

    const description = document.createElement("span");
    description.className = "timeline-description";
    description.textContent = event.description;

    row.appendChild(icon);
    row.appendChild(date);
    row.appendChild(description);
    container.appendChild(row);
  }
}

// --------------------------------------------------------------------------
// 6. Drawing the whole journal
// --------------------------------------------------------------------------
function renderJournal() {
  renderJournalOverview();
  renderQuestHistory();
  renderGrowthTimeline();
  document.getElementById("journal-achievement-count").textContent =
    renderAchievementCollection("journal-achievement-list");   // shared with the guide (progression.js)
}

