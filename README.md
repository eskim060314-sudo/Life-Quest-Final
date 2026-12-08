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


---

# Version 2 — Daily Quest Selection System

> Note: the Version 1 sections above describe the original system (3 random quests). Version 2 replaces that part: the player now **chooses 4 quests out of 8 options**. Everything else (XP, coins, stats, leveling, reset button) works the same.

## Summary of Changes
- Each day the game randomly creates **8 unique quest options** from the 15-quest database.
- The player clicks cards to select/deselect them. A counter shows `Selected: 2 / 4`. No more than 4 can be selected.
- The **Start Today's Adventure** button is only enabled when exactly 4 are selected.
- After pressing it, the 4 quests become the daily quests (with COMPLETE buttons) and the selection can no longer be changed.
- Option cards show title, description, category, XP, coins, and stat reward. Selected cards get a solid green border and a ✓; unselected cards have a dashed border; cards lift slightly on hover.
- Descriptions and instructions are bigger and bold (no italics).
- localStorage now also saves the options, the current selection (even before confirming), whether it is confirmed, and the 4 confirmed quests.
- Old Version 1 saves still work (see "Compatibility").

## Modified Files
- `index.html` — new quest board area (counter, option cards container, start button); footer says Prototype v2.
- `style.css` — new styles at the bottom (option cards, selected state, hover, counter, start button, `.hidden`); bigger bold descriptions.
- `script.js` — new variables and functions (below).
- `README.md` — this log.

## New and Modified Functions (`script.js`)
New:
- `selectRandomQuests(totalNeeded, startingQuests)` — picks unique random quests (replaces `selectThreeRandomQuests`).
- `isIdInList(idList, questId)` — checks if an ID is in an array of IDs.
- `getCategoryName(statCode)` — turns `"INT"` into `"Intelligence (INT)"`.
- `setUpNewQuestDay()` — creates 8 options and clears the selection for a new day.
- `convertOldSave(savedData)` — upgrades a Version 1 save.
- `createRewardTags(quest)` — builds the XP/Coins/Stat tags (shared by both kinds of card).
- `renderQuestPanel()` — decides whether to show the quest board or the daily quests.
- `renderQuestOptions()` — draws the 8 clickable cards.
- `updateSelectionCounter()` — updates the counter and enables/disables the start button.
- `toggleQuestSelection(questId)` — select/deselect with the max-4 rule.
- `confirmSelection()` — locks in the 4 quests.

Modified:
- `saveGameData()` / `loadGameData()` — save and restore the new data; detect old saves and new days.
- `renderDailyQuests()` — now uses `createRewardTags()`; works for any number of quests (no hard-coded 3).
- `completeQuest()` — also refuses to work before the selection is confirmed. Reward logic is unchanged.
- `resetSavedProgress()` and `startGame()` — use the new system and connect the start button.
- `isQuestCompleted()` — now reuses `isIdInList()`.

## New Variables
- `NUMBER_OF_OPTIONS` (8) and `NUMBER_TO_CHOOSE` (4) — constants so the numbers are not repeated everywhere.
- `questOptions` — array of today's 8 quest objects.
- `selectedQuestIds` — array of IDs the player has clicked.
- `selectionConfirmed` — `true`/`false`: has the player pressed Start?
- `lockedQuestIds` — IDs that cannot be deselected (only used for old-save players).
- `dailyQuests` — now holds the 4 confirmed quests (empty until confirmed).

## New Loops and If Statements
Loops:
- `for` in `selectRandomQuests` — copies the starting quests into the new list.
- `while` in `selectRandomQuests` — keeps picking random quests until there are enough, skipping duplicates.
- `for` in `isIdInList` — searches an ID array.
- `for` in `renderQuestOptions` — draws one card per option.
- `for` in `convertOldSave` — records the 3 old quest IDs as selected and locked.
- `for` in `toggleQuestSelection` — rebuilds the selected list without the deselected ID.
- `for` in `confirmSelection` — collects the 4 selected quest objects from the 8 options.

If statements:
- `toggleQuestSelection`: stops if already confirmed; stops if the quest is locked; if already selected → deselect; else if 4 already selected → show a warning; else → select.
- `confirmSelection`: stops unless not yet confirmed and exactly 4 selected.
- `updateSelectionCounter`: enables the button only when the count is exactly 4.
- `renderQuestPanel`: shows the quest board or the daily quests depending on `selectionConfirmed`.
- `loadGameData`: same date? → new save format (restore) or old format (convert); otherwise a new day.
- `completeQuest`: unchanged rules plus a check that the selection is confirmed.

## Compatibility With Version 1 Saves
If a save from today has 3 daily quests but no options, `convertOldSave()` keeps those 3 as selected and locked, adds 5 more random options (8 total), and keeps the completed IDs. The player picks 1 more quest and confirms. Because completed IDs are kept, a quest already completed can never give its reward twice. Level, XP, coins, and stats are always kept, also on a new day.

## Technical Challenges and Solutions
- **Old saves had 3 quests and no options.** The old load code required exactly 3 quests. Solution: detect the old format and convert it (`convertOldSave`).
- **Avoiding duplicate rewards for old players.** Solution: keep `completedQuestIds` and lock the old quests so they cannot be removed.
- **Reusing code.** The random picker now takes a number and a starting list, so it serves both new days and old-save conversion. Reward tags are built by one shared function.
- **Preventing changes after confirming.** `toggleQuestSelection` returns right away when `selectionConfirmed` is true, and the start button gets disabled.
- **Testing without a browser.** Node.js and the browser tool were not available, so the logic was tested with a small fake page run in macOS's built-in JavaScript engine.

## Testing
Automated logic check (the script's logic run against a simulated page and localStorage, **not a real browser**): 21 checks passed, covering 8 unique options, select/deselect, the 4-quest limit, button enabled only at 4, locked after confirming, XP/coins awarded once, refresh keeping options/selection/progress, a new date generating new options while keeping progress, old Version 1 save conversion, and reset.

**Not tested automatically:** how it looks in a real browser (layout, colors, hover, checkmarks) and the real `confirm()` dialog. Please check these manually:
1. Open `index.html`. Confirm 8 different cards appear, the counter says `Selected: 0 / 4`, and the start button is disabled.
2. Click cards to select (green border + ✓) and click again to deselect. Try a 5th card: a message appears and it is not selected.
3. Refresh the page: the same 8 cards and your selection remain.
4. Select exactly 4 and press **Start Today's Adventure**. The 4 quests appear with COMPLETE buttons and the board disappears.
5. Complete a quest: XP, coins, stat, and progress bar update; the button becomes disabled. Refresh: everything is still there.
6. New day: in the browser console run
   `let d = JSON.parse(localStorage.lifeQuestSaveData); d.questDate = "2020-01-01"; localStorage.lifeQuestSaveData = JSON.stringify(d);`
   then refresh. You should see 8 new options with nothing selected, and your level/XP/coins/stats kept.
7. Old save: in the console run
   `localStorage.lifeQuestSaveData = JSON.stringify({level:2,xp:30,coins:20,stats:{INT:1,STR:0,DISC:0},dailyQuests:[allQuests[0],allQuests[3],allQuests[5]],completedQuests:[1],questDate:getTodayDateString()})`
   then refresh. 3 cards should be pre-selected and you pick 1 more.
8. Press **Reset Saved Progress (Test)** and confirm: level 1, 0 XP/coins/stats, 8 new options, nothing selected.

## Remaining Limitations
- Once confirmed, the choice cannot be changed until the next day (or the test reset button).
- Options are random, so a player may still not see quests that fit their life; there is no "refresh options" button yet.
- Completed-quest history is not stored: on a new day, yesterday's list is replaced.
- Old-save players cannot remove their 3 existing quests.
- Old saved quests keep the text they had when saved, even if the quest database changes later.
- The real-browser look still needs a manual check.

---

# Version 3 — Character Growth & Rewards

> Note: Version 3 changes some earlier rules. A level now needs **50 XP** (it was 100), and the "Reward Shop — Coming Soon" button has been replaced by a real Shop tab. The Version 1 and Version 2 notes above describe how the game worked at that time.

## Summary of Implemented Features
1. **Navigation**: Home / Shop / Wardrobe tabs on one page. Only one tab is shown at a time.
2. **Character titles**: a title under the character's name, based on the highest stat (for example "Curious Scholar", "Mighty Knight" or "Master of Order"). A tie, or all stats at 0, gives "Adventurer". The title updates every time stats change and does not change how the character looks.
3. **Achievements**: 8 achievements, each with a pixel-art icon. Unlocked ones appear on the Home tab with a notification. Each one unlocks only once and is saved.
4. **Layered character**: an original chibi pixel-art character drawn with SVG in 6 layers: back hair, body/skin, outfit, eyes, front hair, accessory. Options: 5 skin tones, 5 eye colors, 5 hair colors, 6 hairstyles, 7 outfits and 5 accessories (plus "No Accessory").
5. **Reward Shop**: 17 items in 4 categories (Hairstyles, Outfits, Accessories, Website Themes). Each card shows a preview, name, rarity, price, required level, ownership status and a button. The button says Purchase, Not Enough Coins, Unlocks at Level X, or Owned.
6. **Level progression**: 50 XP per level, with several level-ups possible at once and leftover XP kept. After a level-up, a notification lists the shop items that just became available. Unlocking an item does not give it to you; you still have to buy it.
7. **Wardrobe**: a large preview plus sections for skin, eyes, hair color, hairstyle, outfit, accessory and theme. Only free or owned options are shown. The equipped option has a solid green border and a "✓ Equipped" label. Changes are saved immediately.
8. **Themes**: Cozy Journal (default), Enchanted Forest (Level 4) and Midnight (Level 7). Each theme changes the CSS color variables for the whole site and the small decoration strip under the navigation.
9. **Save compatibility**: Version 1 and Version 2 saves load correctly. Missing values get defaults, and old XP is converted to the 50 XP system without losing anything.

## Design Decisions
- **Free starter items**: all skin tones, eye colors and hair colors are free, plus Short Hair, Long Hair, Basic Adventurer and No Accessory. Everything else is bought in the shop, so new players can still make a character that feels like their own.
- **Prices**: kept exactly as in the item list. Quests give 5–15 coins, so about 3–4 days of quests (roughly 160–200 coins) buys an Uncommon or Rare item. That felt fair.
- **Shop previews show YOUR character** wearing the item, so you can see exactly what you would get.
- **Art as text rows**: each layer is a list of text rows, and every letter is one colored pixel. All layers use the same 24 × 28 grid, so they always line up. It also makes the art easy to read and edit in code.
- **Themes use CSS variables**: each theme only redefines the color variables (`--bg-cream`, `--brown-dark`, and so on), and the rest of the stylesheet stays the same.
- **Notifications float at the top of the screen**, so messages such as "Purchased!" are visible from any tab.
- **Fonts**: no external font services are used (no external APIs were allowed). Headings use the existing bold, uppercase monospace style for the retro look. Body text stays a normal readable size.

## Modified and New Files
| File | Status | Responsibility |
|---|---|---|
| `items.js` | **New** | Data only: achievements, customization options, themes and shop items (arrays of objects) |
| `character.js` | **New** | Draws the layered pixel-art character and the achievement icons as SVG |
| `shop.js` | **New** | Draws the shop and handles buying |
| `wardrobe.js` | **New** | Draws the wardrobe, equips items and applies themes |
| `script.js` | Modified | Main game: quests, XP/levels, titles, achievements, saving/loading, tabs, reset |
| `index.html` | Modified | Navigation bar, Home/Shop/Wardrobe tabs, achievements section, character preview spots; loads 5 scripts in order |
| `style.css` | Modified | Theme variables, tabs, shop, wardrobe, rarity labels, achievements, 2 extra themes |
| `README.md` | Modified | This log |

Scripts load in this order: `items.js` → `character.js` → `script.js` → `shop.js` → `wardrobe.js`. The data must exist before the code that uses it.

## New Variables (`script.js`)
- `XP_FOR_NEXT_LEVEL` changed from 100 to **50**.
- `lookSlotNames`: the 6 customizable parts: `["skin", "eyes", "hairColor", "hairstyle", "outfit", "accessory"]`.
- `optionListsBySlot`: an object that connects each slot name to its list of options.
- `ownedItemIds`: array of IDs of shop items the player bought.
- `equippedItems`: object describing what the character wears, for example `{ skin: "light", hairstyle: "short", ... }`.
- `activeTheme`: `"cozy"`, `"forest"` or `"midnight"`.
- `unlockedAchievementIds`: array of IDs of earned achievements.
- `totalQuestsCompleted` and `totalItemsPurchased`: all-time counters, used by achievements.
- `tabNames`: `["home", "shop", "wardrobe"]`.
- In `character.js`: `GRID_WIDTH` (24), `GRID_HEIGHT` (28), `OUTLINE_COLOR`, and `BLANK` (an empty row).

## New Arrays and Objects
- `achievementList` (items.js): 8 objects with `id`, `name`, `description`, `type`, `target` (and `statCode` for the stat achievements), and an 8 × 8 `icon`.
- `shopItems` (items.js): 17 objects with `id`, `name`, `category`, `price`, `requiredLevel`, `rarity` and `value`. `value` is the customization option the item unlocks.
- `skinToneOptions`, `eyeColorOptions`, `hairColorOptions`, `hairstyleOptions`, `outfitOptions`, `accessoryOptions`, `themeOptions` (items.js): lists of `{ id, name, ...colors }`.
- `outfitDefinitions` and `accessoryDefinitions` (character.js): the pixel art and colors for each item.
- `shopCategories` (shop.js) and `wardrobeSections` (wardrobe.js): the order and titles of the sections on each tab.

## New and Modified Functions
**New in `script.js`:** `getDefaultLook`, `findShopItemById`, `findShopItemByOption`, `isOptionAvailable`, `getCharacterTitle`, `processLevelUps`, `announceLevelUp`, `getStatValue`, `areAllDailyQuestsCompleted`, `isAchievementEarned`, `checkAchievements`, `restorePlayerData`, `restoreVersion3Data`, `renderCharacterPreviews`, `renderAchievements`, `refreshAllScreens`, `showTab`, `setUpNavButton`.
**New in `character.js`:** `makeBlankRow`, `drawPixelArt`, `findOptionById`, `getBackHairArt`, `getFrontHairArt`, `buildCharacterSvg`, `buildIconSvg`.
**New in `shop.js`:** `copyLook`, `getLookWithOption`, `buildThemeSwatchHtml`, `buildItemPreviewHtml`, `getShopButtonStatus`, `createShopCard`, `renderShop`, `purchaseItem`.
**New in `wardrobe.js`:** `applyTheme`, `getEquippedOptionId`, `createWardrobeButton`, `countUnownedShopItems`, `renderWardrobe`, `equipOption`.
**Modified:**
- `completeQuest`: now also counts `totalQuestsCompleted`, uses `processLevelUps` and `announceLevelUp` (several levels at once), calls `checkAchievements`, and refreshes every screen.
- `saveGameData`: saves the new data.
- `loadGameData`: now uses `restoreVersion3Data` and `restorePlayerData`.
- `updateCharacterDisplay`: also shows the title.
- `showNotification`: has 2 new message styles ("achievement" and "info").
- `resetSavedProgress`: also resets items, look, theme, achievements and totals.
- `startGame`: connects the tabs and applies the theme.

## Important Loops
- **`while` in `processLevelUps`**: while XP is 50 or more, subtract 50 and add a level. This handles several level-ups at once, for example 120 XP → +2 levels with 20 XP left.
- **`for` in `announceLevelUp`**: goes through every shop item and collects the ones whose `requiredLevel` is above the old level and at or below the new level.
- **`for` in `checkAchievements`**: goes through all 8 achievements and unlocks the ones that are newly earned.
- **Nested `for` in `renderShop`**: the outer loop goes through the 4 categories, and the inner loop goes through the 17 items and adds the ones in that category.
- **Nested `for` in `renderWardrobe`**: the outer loop goes through the sections, and the inner loop goes through the options and shows only the ones the player can use.
- **`for` + `while` in `drawPixelArt`**: the `for` loop goes through each row of art. The `while` loop walks along the row and joins same-colored pixels into one rectangle.
- **`for` in `restoreVersion3Data`**: copies only valid item and achievement IDs from the save.

## Important If Statements
- **`getCharacterTitle`**: first finds the highest stat. If it is 0, the title is "Adventurer". If 2 or more stats share the highest value, the title is also "Adventurer". Otherwise an `if / else if` picks the stat, and a second `if / else if` picks the tier (25+, 10+, or 1–9).
- **`purchaseItem`**: 3 rules checked in order. Level too low → stop. Already owned → stop. Not enough coins → stop. Only if all three pass are the coins subtracted, so the balance can never go below 0.
- **`getShopButtonStatus`**: an `if / else if` chain that picks the button text: Owned → Unlocks at Level X → Not Enough Coins → Purchase.
- **`checkAchievements`**: `if (!alreadyUnlocked && isAchievementEarned(...))` unlocks an achievement only if it is not already unlocked. This prevents duplicate notifications.
- **`isAchievementEarned`**: an `if / else if` on the achievement's `type` decides which number to compare.
- **`isOptionAvailable` / `equipOption`**: an item can only be equipped if it is free or owned.
- **`restoreVersion3Data`**: if a value is missing or invalid in an old save, the default is used instead.

## Technical Challenges and Solutions
1. **Keeping 6 layers aligned.** Each layer is drawn on the same 24 × 28 grid, and I wrote a checker that makes sure every art row is exactly 24 pixels wide. It found 6 broken rows in the Long Wavy Hair art (25 pixels instead of 24), which I fixed.
2. **Round glasses were invisible on brown hair.** The frames were brown. I changed them to gold after checking a rendered preview image.
3. **Converting old XP.** Old saves used 100 XP per level. Running the same `while` loop on load turns leftover XP into new levels. Example: Level 2 with 80 XP becomes Level 3 with 30 XP, so nothing is lost.
4. **Old saves don't have the new fields.** `restoreVersion3Data` gives each missing value a default. It also ignores fake or invalid IDs, so a damaged save can't equip an item the player never bought.
5. **Making the character look the same on Home and Wardrobe.** Both are drawn from the same `equippedItems` object by the same function (`renderCharacterPreviews`).
6. **Code getting too long.** I split the code into 5 files with clear jobs: data, art, game, shop and wardrobe.
7. **Files were wiped during development.** Partway through, the new files became empty and the edits to `script.js`, `index.html` and `style.css` were undone. I rebuilt them from the tested versions and ran all the tests again.

## Testing Results
**Automated logic tests: 97 passed, 0 failed.** These run the real game files against a simulated page and simulated localStorage, using macOS's built-in JavaScript engine. **They are not a real browser.** They cover:
- Version 2 still works: 8 unique options, the 4-quest limit, deselecting, the start button only at 4, selection locked after confirming, and rewards given once.
- Every title tier for INT, STR and DISC, ties, and zero stats.
- Each achievement unlocks at the right moment, only once, without repeated notifications (also after a refresh).
- 50 XP leveling, multi-level jumps, the "new shop items" message, and that unlocking does not give ownership.
- All 17 shop items have the right data and rarity. Locked items, items you can't afford, and already-owned items can't be bought. Coin totals are exact and never negative. Collector unlocks at 5 items.
- Equipping: free and owned items work, unowned items are refused, accessories can be removed, starter items can be re-equipped, the preview updates, and Home and Wardrobe match.
- Themes: locked by level, must be bought, can be equipped, and can be switched back to Cozy.
- Refresh keeps everything. A new day gives new quests but keeps all progress and items. Version 1 and Version 2 saves load correctly. Damaged or corrupt saves are handled. Reset clears all data.
- All 252 hairstyle × outfit × accessory combinations produce valid SVGs on the same 24 × 28 grid.

**Visually checked:** rendered preview images of all hairstyles, outfits, accessories and several skin, eye and hair color combinations. The layers lined up correctly.

**NOT verified, please check manually in a browser:**
1. Open `index.html`. Click Home, Shop and Wardrobe, and check that only one tab shows at a time.
2. Choose 4 quests, start the adventure, and complete them. Watch XP, coins, stats, the title and the achievement notifications.
3. To test quickly, open the browser console and run `playerCoins = 2000; playerLevel = 10; refreshAllScreens(); saveGameData();`. Buy items, then equip them in the Wardrobe. Check that the character looks right and nothing overlaps.
4. Buy and equip both themes. Check that every tab stays readable (especially Midnight).
5. Refresh the page and check that everything is kept. Then press Reset and confirm.
6. Check the layout at a normal laptop width with no sideways scrolling.

## Remaining Limitations
- Not yet tested in a real browser (see the manual steps above).
- No real pixel font. External font services weren't allowed, so headings use bold monospace text.
- "A Perfect Day" requires completing a 4-quest day. Players converted from Version 1 can earn it once they have 4 confirmed quests.
- Only one accessory can be worn at a time.
- All achievements are listed on the Home tab. The full collection page is planned for Version 4 (Adventure Journal).
- The character's name is always "Adventurer". Choosing a nickname is planned for Version 4.

## Recommended Code for the 5-Minute Presentation
1. **`getCharacterTitle()`** in `script.js` (around line 371). *Shows: if / else if, variables.*
   It finds the highest of the three stats. If all are 0, or two of them tie for highest, it returns "Adventurer". Otherwise it checks which stat is highest, then how big the number is (25+, 10+, or less), and returns a title like "Wise Mage". This is how your real habits change your character's identity.
2. **`purchaseItem()`** in `shop.js` (around line 187). *Shows: if statements as rules, arrays.*
   It reads like a shopkeeper's checklist: "Is your level high enough? Do you already own it? Do you have enough coins?" If any answer is wrong, it stops and shows a message. Only after all three checks does it subtract the coins, add the item to `ownedItemIds`, and save.
3. **`processLevelUps()` + `announceLevelUp()`** in `script.js` (around lines 433–461). *Shows: a while loop and a for loop.*
   The `while` loop keeps giving levels as long as there are 50 XP to spend, so a big reward can give two levels at once. Then a `for` loop goes through every shop item and lists the ones that just unlocked. This connects completing quests to earning new rewards.

*(Bonus, if there is time: `drawPixelArt()` in `character.js` shows how text rows like `"..OSSO.."` become a picture.)*
