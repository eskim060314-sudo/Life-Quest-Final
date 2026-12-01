# Life Quest — Turn Your Life Into an RPG (Prototype v1)

Life Quest is a cozy, pixel-art RPG productivity prototype built with plain **HTML**, **CSS**, and **Vanilla JavaScript**. Everyday tasks become daily quests that award XP, coins, and character stats (`INT`, `STR`, `DISC`).

---

## How to Run the Website

1. Open the project folder containing `index.html`, `style.css`, and `script.js`.
2. Double-click `index.html` to open it directly in any modern web browser (Chrome, Safari, Firefox, Edge), **or** open the folder in VS Code and run it with Live Server.
3. No internet connection, frameworks, packages, or backend servers are needed.

---

## What Each File Does

- **`index.html`** — Defines the structure and content of the page: the header (title, subtitle, date, coin balance), notification area, left Character Panel (pixel-art SVG character illustration, level, XP bar, `INT`/`STR`/`DISC` stats, Reward Shop placeholder button, and test reset button), and right Daily Quest Panel container. The pixel-art SVG illustration lives here so visual artwork stays separate from the JavaScript game logic.
- **`style.css`** — Styles the website like a cozy, nostalgic pixel-art RPG journal using cream and warm beige backgrounds, soft browns, muted green, pastel pink, golden yellow accents, pixel-style borders/buttons, decorative stars/sparkles, and distinct styling for completed quests.
- **`script.js`** — Holds the 15-quest list, tracks player progress variables, picks 3 unique daily quests, handles completing quests and leveling up, updates the HTML page, and saves/loads data with `localStorage`.

---

## Code Explanation (In Simple English)

### 1. Where Variables Are Used
At the top of `script.js`, variables store the player's current game state:
- `playerLevel` (starts at `1`)
- `playerXP` (starts at `0`)
- `playerCoins` (starts at `0`)
- `statIntelligence`, `statStrength`, `statDiscipline` (all start at `0`)
- `dailyQuests` (holds the 3 quests selected for today)
- `completedQuestIds` (holds the IDs of quests finished today)
- `questDate` (stores today's local date string, such as `"2026-11-30"`)
- `XP_FOR_NEXT_LEVEL` (set to `100`) and `STORAGE_KEY` (`"lifeQuestSaveData"`) are constants that stay the same.

### 2. How Arrays and Objects Store Quests
- `allQuests` is an **array** (a list) containing **15 quest objects**.
- Each quest **object** groups related details together using key-value pairs: `id`, `title`, `description`, `xpReward`, `coinReward`, `statCategory` (`"INT"`, `"STR"`, or `"DISC"`), and `statReward`.
- `dailyQuests` is an array of 3 quest objects picked for the current day, and `completedQuestIds` is an array of numbers representing completed quest IDs.

### 3. How Loops Display Quests (and Pick Them)
- **`for` loop in `renderDailyQuests()`**: Goes through `dailyQuests` one item at a time (`i = 0`, `1`, `2`). For each quest object, it creates an HTML card with the title, description, XP/Coin/Stat tags, and a `Complete` button (or a `✓` checkmark and disabled `Completed` button if already finished).
- **`while` loop in `selectThreeRandomQuests()`**: Keeps picking a random quest from `allQuests` until `chosenQuests` has 3 quests. Inside it, `isQuestAlreadyChosen()` uses a `for` loop to prevent duplicate quests on the same day.
- **`for` loops in `isQuestCompleted()` and `completeQuest()`**: Search arrays to check whether a quest was already completed or to find a quest by its `id`.

### 4. How `if` Statements Manage Rewards and Level-Ups
- **Preventing duplicate completion**: `if (isQuestCompleted(questId)) { return; }` stops the function immediately if the player already finished that quest today.
- **Matching the stat category**: An `if / else if` chain checks whether `selectedQuest.statCategory` is `"INT"`, `"STR"`, or `"DISC"`, and adds `selectedQuest.statReward` to the matching stat variable.
- **Level-up check**:
  ```js
  if (playerXP >= XP_FOR_NEXT_LEVEL) {
    playerLevel = playerLevel + 1;
    playerXP = playerXP - XP_FOR_NEXT_LEVEL;
    showNotification("★ LEVEL UP! You are now Level " + playerLevel + "! ★", "levelup");
  }
  ```
  When XP reaches or passes `100`, the player gains 1 level, `100` is subtracted from `playerXP` (carrying over any extra XP), and a `"LEVEL UP!"` notification appears.
- **Date check on load**: An `if` statement compares `savedData.questDate === today`. If it matches today's local date, the same 3 quests stay; if the calendar date changed, 3 new quests are generated.

### 5. How Functions Connect Different Parts of the Game
1. When the page finishes loading, `startGame()` runs.
2. `startGame()` calls `loadGameData()`, then `updateCharacterDisplay()`, then `renderDailyQuests()`, and hooks up `resetSavedProgress()` to the test reset button.
3. When the player clicks a quest's **Complete** button, `completeQuest(quest.id)` runs: it updates the variables, calls `showNotification()`, checks for level-up, calls `updateCharacterDisplay()` and `renderDailyQuests()` to refresh the screen, and calls `saveGameData()` to store the new progress.

### 6. How `localStorage` Saves and Restores Progress
- **Saving (`saveGameData`)**: Combines `playerLevel`, `playerXP`, `playerCoins`, `stats`, `dailyQuests`, `completedQuestIds`, and `questDate` into one object (`saveObject`). `JSON.stringify(saveObject)` turns it into text, and `localStorage.setItem(STORAGE_KEY, jsonString)` saves it in the browser.
- **Restoring (`loadGameData`)**: `localStorage.getItem(STORAGE_KEY)` reads the saved text, and `JSON.parse(savedText)` turns it back into a JavaScript object. The variables are restored, and if `questDate` still matches today's local date, today's quests and completion marks stay intact across page refreshes.

---

## Record of Implemented Features (Prototype v1)

- **Header**: Displays `LIFE QUEST`, subtitle `"Make your everyday life an adventure."`, current local date, and live coin balance with a pixel-art coin icon.
- **Character Panel**: Separate pixel-art SVG adventurer illustration, `Adventurer` name, current level, XP progress bar (`current XP / 100 XP`), and `INT` / `STR` / `DISC` stats with pixel icons.
- **Daily Quest Panel**: Displays 3 unique random daily quests from a pool of 15 quests (covering `INT`, `STR`, and `DISC`), each with title, description, XP reward, coin reward, stat reward, and `Complete` button.
- **Completion & Feedback**: Marks finished quests visually with a checkmark and disabled button, prevents repeat completion, and displays reward and `LEVEL UP!` banners.
- **Persistence**: Saves and restores level, XP, coins, stats, daily quests, completed quest IDs, and local calendar date using `localStorage`, `JSON.stringify()`, and `JSON.parse()`.
- **Future Placeholder & Testing Control**: Disabled `"Reward Shop — Coming Soon"` button and a `"Reset Saved Progress (Test)"` button with confirmation dialog.

