/* ==========================================================================
   LIFE QUEST — Previews (preview.js)
   "Try before you buy" for shop items and website themes.

   IMPORTANT RULE: previews only use the TEMPORARY variables
   previewItemId and previewThemeId (see script.js, section 2e).
   They never change equippedItems, activeTheme, ownedItemIds or coins,
   and they are never saved. Closing a preview simply sets them back to null.

   Sections:
     1. Choosing the right kind of preview
     2. Character item preview (pop-up window)
     3. Website theme preview (banner)
     4. Keeping previews up to date
     5. Setting up the buttons
   ========================================================================== */

// --------------------------------------------------------------------------
// 1. Choosing the right kind of preview
// --------------------------------------------------------------------------

// Called by every "Preview" button in the shop and roadmap
function previewShopItem(itemId) {
  const item = findShopItemById(itemId);
  if (item === null) {
    return;
  }

  if (item.category === "theme") {
    startThemePreview(itemId);
  } else {
    openItemPreview(itemId);
  }
}

// Text that explains whether the player can buy an item (reuses shop rules)
function getPurchaseAvailabilityText(item) {
  const status = getShopButtonStatus(item);   // from shop.js
  if (status.status === "owned") {
    return "You own this item. Equip it in the Wardrobe.";
  } else if (status.status === "locked") {
    return "Unlocks at Level " + item.requiredLevel;
  } else if (status.status === "poor") {
    return "Not Enough Coins (you have " + playerCoins + ")";
  } else {
    return "Ready to purchase!";
  }
}

// --------------------------------------------------------------------------
// 2. Character item preview (pop-up window)
// --------------------------------------------------------------------------

// Opens the preview window for a hairstyle, outfit or accessory
function openItemPreview(itemId) {
  previewItemId = itemId;
  renderItemPreview();
  openModal("item-preview-modal");
}

// Draws the preview window: current look vs. look with the item
function renderItemPreview() {
  if (previewItemId === null) {
    return;
  }
  const item = findShopItemById(previewItemId);

  // Current look: the real equippedItems
  document.getElementById("preview-current").innerHTML = buildCharacterSvg(equippedItems);

  // Preview look: a COPY of equippedItems with only this one item swapped in
  const previewLook = getLookWithOption(item.category, item.value);   // from shop.js
  document.getElementById("preview-new").innerHTML = buildCharacterSvg(previewLook);

  // Item details
  document.getElementById("preview-item-name").textContent = item.name;
  const rarityLabel = document.getElementById("preview-item-rarity");
  rarityLabel.textContent = item.rarity;
  rarityLabel.className = "rarity-label rarity-" + item.rarity.toLowerCase();
  document.getElementById("preview-item-price").textContent = item.price + " Coins";
  document.getElementById("preview-item-level").textContent = "Level " + item.requiredLevel;

  if (isIdInList(ownedItemIds, item.id)) {
    document.getElementById("preview-item-owned").textContent = "Owned";
  } else {
    document.getElementById("preview-item-owned").textContent = "Not owned";
  }
  document.getElementById("preview-item-availability").textContent = getPurchaseAvailabilityText(item);

  // Purchase button: only enabled when every shop rule is met
  const status = getShopButtonStatus(item);
  const buyButton = document.getElementById("preview-buy-btn");
  buyButton.disabled = !status.canBuy;
  if (status.canBuy) {
    buyButton.textContent = "Purchase for " + item.price + " Coins";
  } else {
    buyButton.textContent = status.label;
  }
}

// Buys the previewed item using the normal purchase function and its checks
function purchaseFromItemPreview() {
  if (previewItemId === null) {
    return;
  }
  purchaseItem(previewItemId);   // from shop.js: checks level, ownership and coins
}

// Closes the preview window. The real character was never changed,
// so we only need to forget the preview and redraw the real look.
function closeItemPreview() {
  previewItemId = null;
  closeModal("item-preview-modal");
  renderCharacterPreviews();
}

// --------------------------------------------------------------------------
// 3. Website theme preview (banner at the bottom of the screen)
// --------------------------------------------------------------------------

// Shows a theme on the whole website WITHOUT changing activeTheme
function startThemePreview(itemId) {
  const item = findShopItemById(itemId);
  if (item === null || item.category !== "theme") {
    return;
  }

  previewThemeId = item.value;
  closeAllModals();        // close pop-ups so the whole themed website is visible
  applyTheme();            // wardrobe.js: shows previewThemeId while it is set
  renderThemeBanner();
  document.getElementById("theme-preview-banner").classList.remove("hidden");
}

// Fills in the banner text and buttons
function renderThemeBanner() {
  if (previewThemeId === null) {
    return;
  }
  const item = findShopItemByOption("theme", previewThemeId);
  const status = getShopButtonStatus(item);

  document.getElementById("theme-banner-name").textContent = "Previewing: " + item.name;
  document.getElementById("theme-banner-details").textContent =
    "Unlocks at Level " + item.requiredLevel + " — " + item.price + " Coins · " + getPurchaseAvailabilityText(item);

  const buyButton = document.getElementById("theme-banner-buy-btn");
  const equipButton = document.getElementById("theme-banner-equip-btn");

  if (status.status === "owned") {
    // Already owned: offer to equip it for real instead of buying
    buyButton.classList.add("hidden");
    equipButton.classList.remove("hidden");
  } else {
    buyButton.classList.remove("hidden");
    equipButton.classList.add("hidden");
    buyButton.disabled = !status.canBuy;
    if (status.canBuy) {
      buyButton.textContent = "Purchase for " + item.price + " Coins";
    } else {
      buyButton.textContent = status.label;
    }
  }
}

// Buys the previewed theme using the normal purchase function and its checks
function purchaseFromThemePreview() {
  if (previewThemeId === null) {
    return;
  }
  const item = findShopItemByOption("theme", previewThemeId);
  purchaseItem(item.id);
}

// Equips the previewed theme for real (only works if it is owned)
function equipFromThemePreview() {
  if (previewThemeId === null) {
    return;
  }
  equipOption("theme", previewThemeId);   // wardrobe.js: also ends the preview
}

// Ends the theme preview and shows the real, saved theme again
function stopThemePreview() {
  previewThemeId = null;
  document.getElementById("theme-preview-banner").classList.add("hidden");
  applyTheme();
}

// --------------------------------------------------------------------------
// 4. Keeping previews up to date (for example after buying an item)
// --------------------------------------------------------------------------
function refreshPreviewDisplays() {
  if (previewItemId !== null) {
    renderItemPreview();
  }
  if (previewThemeId !== null) {
    renderThemeBanner();
  }
}

// --------------------------------------------------------------------------
// 5. Setting up the buttons (called once by startGame)
// --------------------------------------------------------------------------
function setUpPreviews() {
  document.getElementById("preview-close-btn").addEventListener("click", closeItemPreview);
  document.getElementById("preview-buy-btn").addEventListener("click", purchaseFromItemPreview);
  setUpModalCloseOnBackground("item-preview-modal", closeItemPreview);

  document.getElementById("theme-banner-exit-btn").addEventListener("click", stopThemePreview);
  document.getElementById("theme-banner-buy-btn").addEventListener("click", purchaseFromThemePreview);
  document.getElementById("theme-banner-equip-btn").addEventListener("click", equipFromThemePreview);
}

