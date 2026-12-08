/* ==========================================================================
   LIFE QUEST — Reward Shop (shop.js)
   Draws the shop and handles buying items.
   Uses variables and helper functions from script.js and items.js.
   Sections:
     1. Previews
     2. Button status
     3. Drawing the shop
     4. Buying an item
   ========================================================================== */

// The shop is split into these groups (key = category name in shopItems)
const shopCategories = [
  { key: "hairstyle", title: "Hairstyles" },
  { key: "outfit",    title: "Outfits" },
  { key: "accessory", title: "Accessories" },
  { key: "theme",     title: "Website Themes" }
];

// --------------------------------------------------------------------------
// 1. Previews
// --------------------------------------------------------------------------

// Makes a copy of the character's current look
function copyLook(look) {
  const newLook = {};
  for (let i = 0; i < lookSlotNames.length; i++) {
    newLook[lookSlotNames[i]] = look[lookSlotNames[i]];
  }
  return newLook;
}

// Returns the look the character would have with one option swapped in
function getLookWithOption(slot, optionId) {
  const look = copyLook(equippedItems);
  look[slot] = optionId;
  return look;
}

// Draws a small grid of colored squares that shows a theme's colors
function buildThemeSwatchHtml(themeOption) {
  let html = '<span class="theme-swatches">';
  for (let i = 0; i < themeOption.swatches.length; i++) {
    html = html + '<span class="theme-swatch" style="background-color:' + themeOption.swatches[i] + '"></span>';
  }
  html = html + "</span>";
  return html;
}

// Returns the preview picture for a shop item
function buildItemPreviewHtml(item) {
  if (item.category === "theme") {
    return buildThemeSwatchHtml(findOptionById(themeOptions, item.value));
  }
  // For clothes and hair, show YOUR character wearing the item
  return buildCharacterSvg(getLookWithOption(item.category, item.value));
}

// --------------------------------------------------------------------------
// 2. Button status
// --------------------------------------------------------------------------

// Decides what the purchase button says and whether it can be clicked.
function getShopButtonStatus(item) {
  if (isIdInList(ownedItemIds, item.id)) {
    return { label: "Owned", canBuy: false, status: "owned" };
  } else if (playerLevel < item.requiredLevel) {
    return { label: "Unlocks at Level " + item.requiredLevel, canBuy: false, status: "locked" };
  } else if (playerCoins < item.price) {
    return { label: "Not Enough Coins", canBuy: false, status: "poor" };
  } else {
    return { label: "Purchase", canBuy: true, status: "available" };
  }
}

// --------------------------------------------------------------------------
// 3. Drawing the shop
// --------------------------------------------------------------------------

// Builds one item card
function createShopCard(item) {
  const buttonStatus = getShopButtonStatus(item);

  const card = document.createElement("article");
  card.className = "shop-card rarity-border-" + item.rarity.toLowerCase();
  if (buttonStatus.status === "locked") {
    card.className = card.className + " locked";
  }
  if (buttonStatus.status === "owned") {
    card.className = card.className + " owned";
  }

  // Preview picture
  const previewBox = document.createElement("div");
  previewBox.className = "shop-preview";
  if (item.category === "theme") {
    previewBox.className = "shop-preview theme-preview";
  }
  previewBox.innerHTML = buildItemPreviewHtml(item);

  // Name
  const nameEl = document.createElement("h4");
  nameEl.className = "shop-item-name";
  nameEl.textContent = item.name;

  // Rarity label
  const rarityEl = document.createElement("span");
  rarityEl.className = "rarity-label rarity-" + item.rarity.toLowerCase();
  rarityEl.textContent = item.rarity;

  // Price and required level
  const infoEl = document.createElement("div");
  infoEl.className = "shop-info";
  infoEl.textContent = item.price + " Coins  ·  Level " + item.requiredLevel;

  // Ownership status text
  const statusEl = document.createElement("div");
  statusEl.className = "shop-status";
  if (buttonStatus.status === "owned") {
    statusEl.textContent = "✓ You own this";
  } else if (buttonStatus.status === "locked") {
    statusEl.textContent = "Locked";
  } else {
    statusEl.textContent = "Not owned";
  }

  // Purchase button
  const buyButton = document.createElement("button");
  buyButton.type = "button";
  buyButton.className = "pixel-btn btn-buy";
  buyButton.textContent = buttonStatus.label;
  buyButton.disabled = !buttonStatus.canBuy;
  buyButton.addEventListener("click", function () {
    purchaseItem(item.id);
  });

  // Preview button: ALWAYS available, even for locked or unaffordable items.
  // Previewing never buys or equips anything (see preview.js).
  const previewButton = document.createElement("button");
  previewButton.type = "button";
  previewButton.className = "pixel-btn btn-preview";
  previewButton.textContent = "Preview";
  previewButton.addEventListener("click", function () {
    previewShopItem(item.id);
  });

  // Small lock ribbon so locked items look like a goal, not a dead end
  if (buttonStatus.status === "locked") {
    const lockRibbon = document.createElement("span");
    lockRibbon.className = "lock-ribbon";
    lockRibbon.textContent = "Level " + item.requiredLevel;
    card.appendChild(lockRibbon);
  }

  card.appendChild(previewBox);
  card.appendChild(nameEl);
  card.appendChild(rarityEl);
  card.appendChild(infoEl);
  card.appendChild(statusEl);
  card.appendChild(previewButton);
  card.appendChild(buyButton);

  return card;
}

// Draws the whole shop: one section for each category
function renderShop() {
  document.getElementById("shop-coins").textContent = playerCoins;
  document.getElementById("shop-level").textContent = playerLevel;

  const shopElement = document.getElementById("shop-items");
  shopElement.innerHTML = "";

  // Loop through the categories...
  for (let c = 0; c < shopCategories.length; c++) {
    const category = shopCategories[c];

    const section = document.createElement("section");
    section.className = "shop-section";

    const heading = document.createElement("h3");
    heading.className = "section-subheading";
    heading.textContent = category.title;
    section.appendChild(heading);

    const grid = document.createElement("div");
    grid.className = "shop-grid";

    // ...and for each category, loop through all items that belong to it
    for (let i = 0; i < shopItems.length; i++) {
      if (shopItems[i].category === category.key) {
        grid.appendChild(createShopCard(shopItems[i]));
      }
    }

    section.appendChild(grid);
    shopElement.appendChild(section);
  }
}

// --------------------------------------------------------------------------
// 4. Buying an item
// --------------------------------------------------------------------------

// Tries to buy an item. Every rule is checked, in this order.
function purchaseItem(itemId) {
  const item = findShopItemById(itemId);
  if (item === null) {
    return;
  }

  // Rule 1: the player must have the required level
  if (playerLevel < item.requiredLevel) {
    clearNotifications();
    showNotification("Unlocks at Level " + item.requiredLevel, "info");
    return;
  }

  // Rule 2: the player must not own it already
  if (isIdInList(ownedItemIds, item.id)) {
    clearNotifications();
    showNotification("You already own " + item.name + ".", "info");
    return;
  }

  // Rule 3: the player must have enough coins
  if (playerCoins < item.price) {
    clearNotifications();
    showNotification("Not Enough Coins for " + item.name + ".", "info");
    return;
  }

  // All checks passed: pay, give the item, and count the purchase
  playerCoins = playerCoins - item.price;
  ownedItemIds.push(item.id);
  totalItemsPurchased = totalItemsPurchased + 1;

  clearNotifications();
  showNotification("Purchased " + item.name + "! -" + item.price + " Coins. Equip it in the Wardrobe.", "reward");

  // Write the purchase in the Growth Timeline (journal.js)
  addTimelineEvent("purchase", "Purchased " + item.name);

  // Collector achievement and other checks
  checkAchievements();

  // Update the screens and save
  refreshAllScreens();
  saveGameData();
}

