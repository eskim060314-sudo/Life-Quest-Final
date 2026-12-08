/* ==========================================================================
   LIFE QUEST — Wardrobe (wardrobe.js)
   Lets the player equip free and owned items, and choose a website theme.
   Uses variables and helper functions from script.js and items.js.
   Sections:
     1. Wardrobe sections
     2. Themes
     3. Drawing the wardrobe
     4. Equipping an option
   ========================================================================== */

// --------------------------------------------------------------------------
// 1. Wardrobe sections
//   slot  = which part of the character (or "theme")
//   style = how the buttons look: "color" (swatch), "look" (small picture), "theme"
// --------------------------------------------------------------------------
const wardrobeSections = [
  { slot: "skin",      title: "Skin Tone",     style: "color" },
  { slot: "eyes",      title: "Eye Color",     style: "color" },
  { slot: "hairColor", title: "Hair Color",    style: "color" },
  { slot: "hairstyle", title: "Hairstyle",     style: "look" },
  { slot: "outfit",    title: "Outfit",        style: "look" },
  { slot: "accessory", title: "Accessory",     style: "look" },
  { slot: "theme",     title: "Website Theme", style: "theme" }
];

// --------------------------------------------------------------------------
// 2. Themes
// --------------------------------------------------------------------------

// Switches the whole website to a theme.
// The colors for each theme are CSS variables in style.css.
// During a theme preview the PREVIEW theme is shown, but activeTheme
// (the real, saved theme) is not changed.
function applyTheme() {
  if (previewThemeId !== null) {
    document.body.setAttribute("data-theme", previewThemeId);
  } else {
    document.body.setAttribute("data-theme", activeTheme);
  }
}

// --------------------------------------------------------------------------
// 3. Drawing the wardrobe
// --------------------------------------------------------------------------

// Which option is currently equipped for a slot?
function getEquippedOptionId(slot) {
  if (slot === "theme") {
    return activeTheme;
  }
  return equippedItems[slot];
}

// Builds one clickable option button
function createWardrobeButton(section, option) {
  const isEquipped = getEquippedOptionId(section.slot) === option.id;

  const button = document.createElement("button");
  button.type = "button";
  button.className = "wardrobe-option";
  if (isEquipped) {
    button.className = "wardrobe-option equipped";
  }
  button.setAttribute("aria-pressed", isEquipped ? "true" : "false");

  // The picture part of the button
  const picture = document.createElement("span");

  if (section.style === "color") {
    picture.className = "wardrobe-picture color-swatch";
    picture.style.backgroundColor = option.main;
  } else if (section.style === "theme") {
    picture.className = "wardrobe-picture theme-picture";
    picture.innerHTML = buildThemeSwatchHtml(option);
  } else {
    picture.className = "wardrobe-picture look-picture";
    picture.innerHTML = buildCharacterSvg(getLookWithOption(section.slot, option.id));
  }

  // The name part of the button
  const label = document.createElement("span");
  label.className = "wardrobe-label";
  label.textContent = option.name;

  // "Equipped" marker
  const marker = document.createElement("span");
  marker.className = "equipped-marker";
  marker.textContent = isEquipped ? "✓ Equipped" : "";

  button.appendChild(picture);
  button.appendChild(label);
  button.appendChild(marker);

  button.addEventListener("click", function () {
    equipOption(section.slot, option.id);
  });

  return button;
}

// Counts the shop items of a slot that the player does not own yet
function countUnownedShopItems(slot) {
  let count = 0;
  for (let i = 0; i < shopItems.length; i++) {
    if (shopItems[i].category === slot && !isIdInList(ownedItemIds, shopItems[i].id)) {
      count = count + 1;
    }
  }
  return count;
}

// Draws all the wardrobe sections. Only free and owned options are shown.
function renderWardrobe() {
  const optionsElement = document.getElementById("wardrobe-options");
  optionsElement.innerHTML = "";

  // Loop through each section (skin, eyes, hair color, ...)
  for (let s = 0; s < wardrobeSections.length; s++) {
    const section = wardrobeSections[s];
    const optionList = optionListsBySlot[section.slot];

    const sectionElement = document.createElement("section");
    sectionElement.className = "wardrobe-section";

    const heading = document.createElement("h3");
    heading.className = "section-subheading";
    heading.textContent = section.title;
    sectionElement.appendChild(heading);

    const grid = document.createElement("div");
    grid.className = "wardrobe-grid";

    // Loop through the options and show the ones the player can use
    for (let i = 0; i < optionList.length; i++) {
      if (isOptionAvailable(section.slot, optionList[i].id)) {
        grid.appendChild(createWardrobeButton(section, optionList[i]));
      }
    }
    sectionElement.appendChild(grid);

    // Remind the player that more items are waiting in the shop
    const unownedCount = countUnownedShopItems(section.slot);
    if (unownedCount > 0) {
      const hint = document.createElement("p");
      hint.className = "wardrobe-hint";
      hint.textContent = unownedCount + " more in the Shop.";
      sectionElement.appendChild(hint);
    }

    optionsElement.appendChild(sectionElement);
  }
}

// --------------------------------------------------------------------------
// 4. Equipping an option
// --------------------------------------------------------------------------

// Equips an option (only if it is free or owned), then saves right away
function equipOption(slot, optionId) {
  if (!isOptionAvailable(slot, optionId)) {
    clearNotifications();
    showNotification("You don't own that item yet. Visit the Shop!", "info");
    return;
  }

  if (slot === "theme") {
    activeTheme = optionId;
    stopThemePreview(); // equipping a real theme ends any preview
    applyTheme();
  } else {
    equippedItems[slot] = optionId;
  }

  saveGameData();
  renderCharacterPreviews();
  renderWardrobe();
  renderShop();
}

