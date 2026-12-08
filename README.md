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

---

# Version 4 — Final Version

## How to Run the Website
1. Open the `life quest` folder.
2. Double-click `index.html` to open it in Chrome, Safari, Firefox or Edge. Or run a local server in the folder with `python3 -m http.server 8765` and open http://localhost:8765.
3. No internet, packages, accounts or backend are needed. All progress is saved in your browser's `localStorage`.
4. All 9 script files must stay in the same folder as `index.html`.

## Summary of New Features
1. **Progression Guide** (a pop-up window opened with **★ View Progression** on Home) with three sections:
   - **Level Roadmap**: Levels 1–10 as a timeline. It shows the items unlocked at each level (with previews, rarity, price and status), level achievements, and whether each level is completed, current ("★ You are here") or upcoming. A note explains that leveling continues past Level 10.
   - **Character Titles**: all 9 titles in 3 paths. Each card shows the stat range, an icon, its status (Active, Requirement met, Passed or Locked) and a progress bar. The active title is highlighted in gold.
   - **Preview Your Future Title**: sliders for INT/STR/DISC that show the title those stats would give. It uses the same title rules as the real game, never changes real progress, and has a "Reset to My Real Stats" button.
   - **Achievements**: the full collection (shared with the Journal).
2. **Next Milestone box** on Home, for example "Next Milestone: Level 3 — Unlock Wizard Hat, Braided Hair, Mage Robe, and Knight Armor. 30 XP to go". It updates automatically.
3. **Achievement Collection**: all 8 achievements, locked and unlocked. Each card shows the requirement, progress (a bar for number goals, a status line for simple goals) and a Locked / ✓ Unlocked badge, plus a total ("Achievements: 3 / 8").
4. **Shop item previews**: every shop card has a **Preview** button, even for locked or unaffordable items. The preview window shows your current look next to your look with the item, labeled "Preview Only — Item Not Equipped". You can buy from there using the same purchase rules as the shop.
5. **Theme previews**: Preview on a theme recolors the whole website and shows a banner at the bottom with the theme name, PREVIEW MODE, required level, price, and Purchase / Equip / Exit Preview buttons.
6. **Adventure Journal tab**: Adventure Overview (10 stat boxes), Quest History (grouped by date, newest first), Growth Timeline (level-ups, title changes, achievements, purchases) and the Achievement Collection.
7. **Welcome screen and nickname**: first-time players (and players coming from Versions 1–3) choose a nickname of 1–20 characters. The nickname appears above the character's title. **⚙ Settings** in the header lets you change it later.
8. **Visual polish**: pixel icons (stars, coins, books, hearts, shields, crowns), a lined-paper journal, a golden style for unlocked achievements and the active title, lock ribbons that make locked items look like goals, and gentle animations (tab fade, XP bar growth, pop-in notifications, a glow on level-up and achievement messages, preview transitions). Animations are turned off if the computer is set to reduce motion.

## Final Website Structure
```
Welcome Screen (first visit / after reset)
└── Game
    ├── Header: title, pixel icons, date, coins, ⚙ Settings
    ├── Navigation: Home | Shop | Wardrobe | Adventure Journal
    ├── Home: character (nickname, title, level, XP, ★ View Progression,
    │         Next Milestone, stats, reset) + daily quests + unlocked achievements
    ├── Shop: 17 items in 4 categories, each with Preview + Purchase
    ├── Wardrobe: large preview + 7 customization sections
    ├── Adventure Journal: overview, quest history, growth timeline, achievements
    └── Pop-ups: Progression Guide, Item Preview, Settings, Theme Preview banner
```

## Design Decisions
- **The Progression Guide is a pop-up, not a 5th tab.** This keeps the navigation simple, and it opens right from the XP area where players think about leveling.
- **One source of truth.** The roadmap and milestone read `shopItems`, and the title cards and title rules both read `titlePaths`. Changing a price or level in `items.js` updates every screen.
- **Previews only use separate "preview" variables.** They never touch the real game variables (explained below).
- **Honest history.** Older saves have no dated history, so nothing is invented. The journal shows when tracking began.
- **A local profile, not an account.** The nickname is just a saved string, with no passwords.
- **No external fonts or images.** All icons and characters are SVG pixel art drawn by the project's own code.

## Modified and New Files
| File | Status | What it does |
|---|---|---|
| `progression.js` | **New** | Progression Guide: roadmap, next milestone, title collection, title simulator, achievement cards (shared) |
| `preview.js` | **New** | Item preview window and theme preview banner |
| `journal.js` | **New** | Records history and draws the Adventure Journal |
| `welcome.js` | **New** | Welcome screen, nickname checks, Settings, header decorations |
| `script.js` | Modified | New variables, shared title function, achievement progress, saving/loading V4 data, pop-up helpers, history hooks in `completeQuest`, 4th tab, reset |
| `items.js` | Modified | Added `titlePaths` and `pixelIcons` |
| `shop.js` | Modified | Preview button and lock ribbon on cards; purchases recorded in the timeline |
| `wardrobe.js` | Modified | `applyTheme` shows a preview theme without changing the real one; equipping a theme ends a preview |
| `index.html` | Modified | Welcome screen, Settings button, Journal tab, View Progression button, milestone box, pop-ups, theme banner; loads 9 scripts |
| `style.css` | Modified | Styles for everything above, plus animations |
| `character.js` | Unchanged | Same layered character art |

Script order: `items.js` → `character.js` → `script.js` → `shop.js` → `wardrobe.js` → `progression.js` → `preview.js` → `journal.js` → `welcome.js`.

## Important Variables (new in Version 4, `script.js`)
**Real game state (saved):**
- `playerNickname`: the nickname (`""` means not chosen yet, so the welcome screen appears).
- `questHistory`: array of `{ date, title, xp, coins, statCategory, statReward }`.
- `growthTimeline`: array of `{ date, type, description }`. Type is `"level"`, `"title"`, `"achievement"`, `"purchase"` or `"start"`.
- `totalXPEarned` and `totalCoinsEarned`: all-time earnings. These are different from `playerCoins`, the coins you can still spend.
- `activeDates`: the days on which you completed at least one quest.
- `trackingStartDate` and `hasFullHistory`: when the journal started, and whether it has everything from day one.
- `MAX_NICKNAME_LENGTH` = 20.

**Temporary preview state (NEVER saved):** `previewItemId`, `previewThemeId`, `previewTitleStats`.

Other constants: `ROADMAP_LAST_LEVEL` = 10, `GUIDE_SECTIONS`, `SIMULATOR_MAX_STAT` = 40 (progression.js), and `MONTH_NAMES` (journal.js).

## Important Arrays and Objects
- `titlePaths` (items.js): 3 path objects, each with `statCode`, `statName`, `pathName` and `tiers` (`{ name, min, max }`).
- `pixelIcons` (items.js): 8 × 8 pixel art for INT/STR/DISC, star, coin, crown, scroll, trophy and lock.
- `timelineIcons` (journal.js): which icon each timeline event type uses.
- The overview list in `renderJournalOverview` is an array of `{ label, value, icon }` that a loop turns into boxes.
- Existing arrays reused: `shopItems` (roadmap, milestone), `achievementList` (collection) and `tabNames` (now 4 tabs).

## New and Modified Functions
- **script.js (new):**
  - `getTitleForStats`, `getTitleFromPath`, `getAchievementProgress`, `restoreVersion4Data`, `getDisplayName`
  - Pop-up helpers: `openModal`, `closeModal`, `isModalOpen`, `closeAllModals`, `setUpModalCloseOnBackground`
- **script.js (modified):**
  - `getCharacterTitle` now calls `getTitleForStats`.
  - `checkAchievements` records unlocks in the timeline.
  - `completeQuest` records history, totals, active days, level-ups and title changes.
  - `saveGameData` and `loadGameData` handle the new data.
  - `updateCharacterDisplay` and `renderAchievements` show the nickname and the count.
  - `refreshAllScreens` also redraws the milestone, journal, guide and previews.
  - `showTab` now has 4 tabs.
  - `resetSavedProgress` clears everything and returns to the welcome screen.
  - `startGame` connects the new parts.
- **progression.js:**
  - `joinNames`, `getItemsForLevel`, `getAchievementsForLevel`, `createProgressBar`
  - `getNextMilestone`, `renderNextMilestone`, `createRoadmapItem`, `renderLevelRoadmap`
  - `getTierRangeText`, `createTitleCard`, `renderTitleCollection`
  - `clampSimulatorValue`, `updateTitleSimulator`, `resetTitleSimulator`
  - `createAchievementCard`, `renderAchievementCollection`
  - `renderProgressionGuide`, `openProgressionGuide`, `showGuideSection`, `refreshProgressionGuideIfOpen`, `setUpProgressionGuide`, `setUpGuideTabButton`
- **preview.js:**
  - `previewShopItem`, `getPurchaseAvailabilityText`
  - `openItemPreview`, `renderItemPreview`, `purchaseFromItemPreview`, `closeItemPreview`
  - `startThemePreview`, `renderThemeBanner`, `purchaseFromThemePreview`, `equipFromThemePreview`, `stopThemePreview`
  - `refreshPreviewDisplays`, `setUpPreviews`
- **journal.js:**
  - `addTimelineEvent`, `recordQuestHistory`, `recordActiveDate`, `formatJournalDate`
  - `createOverviewBox`, `renderJournalOverview`, `renderQuestHistory`, `renderGrowthTimeline`, `renderJournal`
- **welcome.js:**
  - `validateNickname`, `hasExistingProgress`, `showWelcomeScreen`, `hideWelcomeScreen`, `startAdventure`
  - `openSettings`, `saveNicknameChange`, `renderDecorations`, `setUpWelcomeAndSettings`
- **shop.js:** `createShopCard` adds the Preview button and lock ribbon. `purchaseItem` adds a timeline entry.
- **wardrobe.js:** `applyTheme` handles the preview theme. `equipOption` ends a theme preview.

## Repeat Loops
- **`renderLevelRoadmap`**: `for (let level = 1; level <= 10; level++)` builds one roadmap row per level. Inside it, the helper `getItemsForLevel` loops through `shopItems`, and `getAchievementsForLevel` loops through `achievementList`.
- **`getNextMilestone`**: a `for` loop through `shopItems` that remembers the smallest `requiredLevel` above the player's level.
- **`renderTitleCollection`**: nested loops. The outer loop goes through the 3 paths and the inner loop through the 3 tiers, giving 9 cards.
- **`getTitleFromPath`**: loops through the tiers and keeps the last one the stat value reaches.
- **`renderQuestHistory` / `renderGrowthTimeline`**: loop **backwards** (`i--`) so the newest entries come first. A new date heading starts whenever the date changes.
- **`completeQuest`**: `for (let level = levelBeforeQuest + 1; level <= playerLevel; level++)` writes one "Reached Level N" entry for each level gained.
- **`renderAchievementCollection`**: one card for each achievement, used by both the Journal and the Guide.
- **`updateTitleSimulator` / `resetTitleSimulator`**: loop through `["INT", "STR", "DISC"]` to read or set each slider.
- **`renderJournalOverview` / `renderDecorations`**: loops that turn data arrays into boxes and icons.

## If Statements
- **`getTitleForStats`**: if all stats are 0 → "Adventurer". If 2 or more stats tie for highest → "Adventurer". Otherwise `if / else if` picks the winning stat.
- **`createTitleCard`**: `if / else if` picks the status: Active → Requirement met → Passed → Locked.
- **`renderLevelRoadmap`**: `if (level < playerLevel)` completed, `else if (level === playerLevel)` current, `else` upcoming.
- **`createAchievementCard`**: if the target is above 1, show a progress bar, otherwise show a status line. If unlocked, use the golden style.
- **`previewShopItem`**: if the item is a theme, preview the theme, otherwise open the item preview.
- **`applyTheme`**: if a preview theme is set, show it, otherwise show the real theme.
- **`renderThemeBanner`**: if the theme is already owned, show Equip, otherwise show Purchase (disabled with the reason if it can't be bought).
- **`validateNickname`**: an empty nickname is an error, more than 20 characters is an error, otherwise it is valid.
- **`restoreVersion4Data`**: if the save has a tracking start date, keep it. Otherwise it is an older save, so tracking starts today and `hasFullHistory` is false.
- **`recordActiveDate`**: only adds today if it is not already in the list.

## Preview State vs. Actual Game State
The game keeps two separate groups of variables:

| Real game state (saved) | Preview state (never saved) |
|---|---|
| `equippedItems`, `activeTheme`, `ownedItemIds`, `playerCoins`, stats, achievements… | `previewItemId`, `previewThemeId`, `previewTitleStats` |

- **Item preview**: `getLookWithOption()` makes a **copy** of `equippedItems` with one item swapped in, and only that copy is drawn. Closing the preview sets `previewItemId = null`. The real look was never changed, so nothing needs to be restored.
- **Theme preview**: `applyTheme()` shows `previewThemeId` while it is set, otherwise `activeTheme`. `saveGameData()` only saves `activeTheme`, so refreshing during a preview shows the real theme again.
- **Title simulator**: it passes the slider values into `getTitleForStats()`, the same rules as the real character, but never writes them into the real stats.
- **Buying from a preview** calls the normal `purchaseItem()`, so the level, ownership and coin checks can't be skipped. Buying does not equip the item.

## localStorage and History Tracking
- Everything real is saved as one JSON object under the key `lifeQuestSaveData`, using `JSON.stringify` to save and `JSON.parse` to load.
- History is written **only from real actions**:
  - `completeQuest` adds a quest history entry, the totals, the active day, level-ups and title changes.
  - `purchaseItem` adds a purchase entry.
  - `checkAchievements` adds an achievement unlock.
  - `startAdventure` adds the first journal entry.
- Nothing is written while the page loads, so refreshing never creates duplicate entries. Achievements can only unlock once, and `recordActiveDate` checks for duplicates.
- **Older saves**: `restoreVersion4Data` keeps all old progress, starts empty history lists, and records today as the tracking start date with `hasFullHistory = false`. The journal then says "History tracking began with Version 4 on …". No past quests or dates are invented. The old `totalQuestsCompleted` from Version 3 is kept.
- **Reset** clears all of this (after the existing confirmation) and returns to the welcome screen.

## Technical Challenges and Solutions
1. **One set of title rules for two uses.** The Version 3 title function only read the real stats, but the simulator needs hypothetical stats. I split it into `getTitleForStats(int, str, disc)`, which works for any numbers, and a small `getCharacterTitle()` that passes in the real stats. A test compared the new function against the Version 3 rules for hundreds of stat combinations, and they all matched.
2. **Keeping previews from leaking into the real game.** I kept separate preview variables and drew the preview from a copied look. Tests confirm the save file never contains preview data and that refreshing mid-preview restores the real theme.
3. **Honest history for old players.** I added `trackingStartDate` and `hasFullHistory` instead of making up past entries.
4. **Avoiding duplicate timeline entries.** History is only recorded inside action functions, never during loading. Tests refresh the game twice and compare the history.
5. **Files reverting during development (Version 3).** I made a Git checkpoint before starting Version 4 (commit `0365db0`, tag `v3-checkpoint`) and another after it (commit `288a9f7`). I also checked line counts and that every file contains its key functions.
6. **Small test problems.** Two early test failures came from the test setup, not the game. One test reused a game where the level had already been set to 12, which correctly unlocked level achievements. The other created a second game, which replaced the first one's data. I fixed the tests, not the game code.
7. **Editor formatting.** The editor changed some spacing in `script.js`, so a few edits had to target the exact text on disk.

## Testing Results
**Automated logic tests: 212 passed, 0 failed.** These are the 97 Version 3 tests plus 115 new Version 4 tests. They run the real project files against a simulated page and simulated localStorage in macOS's built-in JavaScript engine. **This is not a real browser.** The tests cover:
- Version 2–3 features still work: daily quest selection and completion, XP/coins/stats, leveling (including past Level 10), titles, achievements, the shop, the wardrobe, themes, old saves, and reset.
- Roadmap accuracy: 10 levels, all 17 items at the right levels, completed/current/upcoming, level achievements. Milestone text and "XP to go" for Levels 1, 2, 3 and 10.
- Title collection statuses and progress, the title simulator's results (including ties), and that the simulator never changes stats, achievements or the save.
- Achievement progress values (for example 4 / 10 and 2 / 5), locked and unlocked cards, and the same collection in the Journal and the Guide.
- Item previews for locked and unaffordable items, that the equipped look never changes, that previews can't skip purchase rules, buying from a preview, closing, and the Preview button on all 17 cards.
- Theme previews: the site shows the preview theme while the real theme stays the same, nothing is saved, a refresh mid-preview restores the real theme, exiting works, buying and equipping from the banner work, and equipping in the Wardrobe ends a preview.
- Quest history fields, totals, active days, timeline events (title, level-ups including multi-level jumps, purchases, achievements), no duplicates after two refreshes, grouping by date with newest first, and empty states.
- Nickname checks (empty, too long, extra spaces), the welcome screen showing or not showing, Settings, Version 3 saves (welcome note, all progress kept, honest tracking note), broken save data, and reset (clears everything and returns to the welcome screen).
- Every element ID used in the JavaScript exists in `index.html`, and every file contains its expected functions.

**NOT verified (the automated browser tool was unavailable). Please check by hand:**
1. Clear the site data (DevTools console: `localStorage.clear()`) and reload. Check the welcome screen, try an empty nickname, then start.
2. Home: choose 4 quests, complete some, and watch the XP bar, the notifications, and the milestone box updating.
3. ★ View Progression: check the pop-up fits the screen, scrolls, and closes with the button, Escape, or a click outside. Try the sliders and the reset button.
4. To unlock everything for testing, run `playerCoins = 1000; playerLevel = 10; refreshAllScreens(); saveGameData();` in the console.
5. Shop: preview the Golden Crown (compare the two looks), buy from the preview, then preview the Midnight theme and check the banner and readability. Refresh during a preview to check it returns to your real theme.
6. Wardrobe: equip items and themes, and check the character layers line up.
7. Journal: check the overview, history, timeline and collection in all 3 themes.
8. Look for overlapping elements or sideways scrolling at laptop width (about 1366 × 768).

## Remaining Limitations
- Not yet checked in a real browser (see above).
- No real pixel font. External font services weren't allowed, so headings use bold monospace text.
- History only starts with Version 4 for older players. Quest history keeps every entry, so after many months the list will get long (there are no pages or filters).
- Only one accessory at a time. Nicknames are only saved in this browser, so another browser or device starts fresh.
- The roadmap stops at Level 10 because no items need a higher level. Leveling itself continues forever.

---

# Final Presentation — Code Highlights

## Highlight 1 — Variables, arrays and a repeat loop
**File:** `progression.js` · **Function:** `getNextMilestone()` · **Lines 87–104**
```js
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
```
- **In simple English:** the variable `nextLevel` starts empty (`null`). The `for` loop visits all 17 objects in the `shopItems` array. For each item that needs a higher level than the player has, it keeps that level if it is the smallest one found so far.
- **What happens when it runs:** a Level 2 player ends with `nextLevel = 3`. The function then returns `{ level: 3, items: [Wizard Hat, Braided Hair, Mage Robe, Knight Armor] }`, which the Home page shows as "Next Milestone: Level 3". A Level 10 player gets `null`, and the page shows "All Rewards Unlocked!".
- **Why it matters:** it reads the same `shopItems` array as the shop. If I change a required level in `items.js`, the milestone, the roadmap and the shop all update together.

## Highlight 2 — Conditional logic with if statements
**File:** `script.js` · **Functions:** `getTitleForStats()`, `getTitleFromPath()`, `getCharacterTitle()` · **Lines 395–462**
```js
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
```
- **In simple English:** a chain of `if` statements answers four questions. What is the highest stat? Is everything 0? Is there a tie? Which stat won? Then `getTitleFromPath` looks up the tier (1–9, 10–24 or 25+) in the `titlePaths` data.
- **What happens when it runs:** with INT 15, STR 4, DISC 7, the highest is 15, there is no tie, and INT wins. 15 reaches the "Wise Mage" tier (min 10) but not "Grand Sage" (min 25), so the result is **Wise Mage**. With INT 12 and STR 12 there is a tie, so the result is **Adventurer**.
- **Why it matters:** this is how real-life habits change the character's identity. The same function serves the real character (`getCharacterTitle`) and the "Preview Your Future Title" simulator, so the two can never disagree.

## Highlight 3 — Preview state vs. real game state
**Files and lines:**
- `script.js`, preview variables: **lines 232–238**
- `wardrobe.js`, `applyTheme()`: **lines 35–41**
- `preview.js`, `startThemePreview()` / `stopThemePreview()`: **lines 122–132** and **183–187**
```js
// script.js — 2e. TEMPORARY PREVIEW STATE (never saved to localStorage!)
let previewItemId = null;    // shop item shown in the Item Preview window (null = closed)
let previewThemeId = null;   // theme shown on the website during a theme preview (null = no preview)
let previewTitleStats = { INT: 0, STR: 0, DISC: 0 };  // values used by the title simulator

// wardrobe.js
function applyTheme() {
  if (previewThemeId !== null) {
    document.body.setAttribute("data-theme", previewThemeId);
  } else {
    document.body.setAttribute("data-theme", activeTheme);
  }
}

// preview.js
function startThemePreview(itemId) {
  const item = findShopItemById(itemId);
  if (item === null || item.category !== "theme") {
    return;
  }

  previewThemeId = item.value;
  applyTheme();            // wardrobe.js: shows previewThemeId while it is set
  renderThemeBanner();
  document.getElementById("theme-preview-banner").classList.remove("hidden");
}

function stopThemePreview() {
  previewThemeId = null;
  document.getElementById("theme-preview-banner").classList.add("hidden");
  applyTheme();
}
```
- **In simple English:** the real theme is stored in `activeTheme`, and that is the one that gets saved. A preview only fills in a different variable, `previewThemeId`. `applyTheme()` uses one `if` statement: show the preview theme if there is one, otherwise show the real one.
- **What happens when it runs:** clicking Preview on Midnight sets `previewThemeId = "midnight"`, and the CSS variables turn the whole site navy. `activeTheme` is still `"cozy"`. Exiting sets `previewThemeId` back to `null`, and the site returns to Cozy. Refreshing also returns to Cozy, because `previewThemeId` is never saved.
- **Why it matters:** players can try anything without risk. A preview never costs coins, never equips an item, and never ends up in the save file.

## Hardest Technical Accomplishment
**Keeping one save file working across four versions while the game kept changing, and keeping previews out of it.**
- Each version changed the rules:
  - Version 1 saved 3 random quests.
  - Version 2 changed this to choosing 4 of 8 quests.
  - Version 3 changed leveling from 100 XP to 50 XP and added items, looks and themes.
  - Version 4 added history and the nickname.
- A player from any version can still open the game today without losing anything:
  - Old quests are converted.
  - Old XP is turned into levels with the extra XP kept.
  - Missing values get safe defaults.
  - Fake or broken values are ignored.
  - History starts honestly from Version 4 instead of being invented.
- On top of that, preview features had to be added without ever changing that saved data.
- This was hard to trust, especially after the Version 3 files unexpectedly reverted. So I built an automated test setup that loads real old saves from each version, checks every value, refreshes the game repeatedly, and confirms nothing is lost or duplicated. It ended with 212 passing checks, and I used Git checkpoints so the working version could always be recovered.

---

## Bug Fix — Version 4.1: Pop-ups and Overlays Always Visible

**Problem (found in a real browser):** the Settings, Item Preview and Progression Guide pop-ups, their dark backgrounds, and the Theme Preview banner were all visible at once, showing placeholder text ("Item", "Theme"). Save Nickname showed its notification but the Settings window stayed open, and other buttons seemed dead.

**Cause (a CSS cascade conflict):**
- JavaScript shows and hides elements by adding or removing the class `hidden`. In `style.css`, `.hidden { display: none; }` was written in the Version 2 section (around line 612).
- Version 4 added `.modal-overlay { display: flex; }`, `.theme-banner { display: flex; }` and `.welcome-screen { display: flex; }` much **later** in the same file.
- All of these selectors are equally strong (one class). When two equally strong rules disagree, CSS uses the one written later. So `display: flex` beat `display: none`, and every pop-up and the banner were visible even with the `hidden` class.
- The JavaScript was actually working. For example, `saveNicknameChange()` did add `hidden` to the Settings window, but the CSS ignored it. The visible full-screen overlays (`position: fixed; inset: 0`) sat on top of the page and caught every click, which is why buttons seemed unresponsive.
- The project doesn't use the HTML `hidden` attribute, so a `[hidden]` rule isn't needed.

**Why the 212 tests didn't catch it:** they checked that JavaScript added and removed the `hidden` class, but they never calculated what the CSS actually displays.

**Fix:**
1. `style.css`: `.hidden { display: none !important; }`. This class has only one job, hiding things, so it must win over any `display` rule, wherever that rule is in the file.
2. `style.css`: the only other `display: … !important` rule (`.option-title-row`, from Version 2) was replaced by a more specific selector, `.option-card > .option-title-row`. It looks the same, but nothing else can override `.hidden` anymore.
3. `script.js`: `openModal()` now closes any other open pop-up first (using a new `modalIds` list), so two windows can never stack. `startGame()` makes sure the page starts with no pop-up open and no preview active.
4. `preview.js`: `startThemePreview()` closes open pop-ups so the themed website is visible.
5. `welcome.js`: `showWelcomeScreen()` closes pop-ups and ends any theme preview.

No player data, save format or features changed. No z-index values or extra overlays were added.

**New regression tests (29 tests; total now 241 passed, 0 failed):**
- **CSS cascade simulator:** reads `style.css` and calculates the winning `display` value. It checks that all 13 elements marked `hidden` in `index.html` really compute to `display: none`, that `.modal-overlay` and `.theme-banner` are hidden by `.hidden`, and that every class with a `display` rule loses to `.hidden`.
- **The pop-ups really close:** Save Nickname, Cancel, Close Preview, the guide's Close button, Exit Preview, Escape, and clicking the dark background each close what they should. Clicking inside a window does not close it.
- **Only one pop-up at a time:** opening a second window always closes the first.
- **Nothing opens on its own:** refreshing, even during a theme preview, opens nothing and shows the real theme. The real item and theme names appear instead of the placeholders, and player data is kept.

**Manual browser check (the automated browser tool is still unavailable):**
1. Hard-refresh the page (Cmd+Shift+R) so the browser loads the new `style.css`. Confirm no pop-up, dark overlay or banner is visible and every button works.
2. ⚙ Settings → change the nickname → **Save Nickname**: the window closes and the name updates. Open it again → **Cancel**: it closes.
3. **★ View Progression** → **✕ Close**. Open it again → press **Escape**. Open it again → click the dark area outside the window. Each time it should close.
4. Shop → **Preview** on Golden Crown: the window shows "Golden Crown" (not "Item") → **Close Preview**.
5. Shop → **Preview** on Midnight Theme: only the bottom banner appears, showing "Previewing: Midnight Theme" → **Exit Preview**: the normal theme returns.
6. Open the guide, then press Preview on a roadmap item: only the item preview should be open, not both.
7. Start a theme preview and refresh the page: the site should load with your real theme and no banner.
