/* ==========================================================================
   LIFE QUEST — Game Data (items.js)
   This file only stores DATA (arrays of objects). It has no game logic.
   Sections:
     1. Achievements
     2. Character customization options (free + shop)
     3. Shop items
   ========================================================================== */

// --------------------------------------------------------------------------
// 1. Achievements
// Each achievement has: id, name, description, a "type" and "target" that tell
// the game how to check it, and an 8x8 pixel-art icon.
// Icon letters are colors from achievementIconColors ("." = see-through).
// --------------------------------------------------------------------------
const achievementIconColors = {
  O: "#4a3222", // dark brown outline
  Y: "#f2c14e", // gold
  P: "#f08aa4", // pink
  R: "#d9556b", // red
  G: "#6b8e6b", // green
  B: "#7da0c4", // blue
  W: "#fdf6e3", // cream
  N: "#8b5a3c"  // brown
};

const achievementList = [
  {
    id: "first-step",
    name: "The First Step",
    description: "Complete your first quest.",
    type: "totalQuests",
    target: 1,
    icon: [
      "..OO....",
      ".OYYO...",
      ".OYYO...",
      "..OO.OO.",
      "....OYYO",
      "....OYYO",
      ".....OO.",
      "........"
    ]
  },
  {
    id: "perfect-day",
    name: "A Perfect Day",
    description: "Complete all four daily quests.",
    type: "perfectDay",
    target: 4,
    icon: [
      "...OO...",
      "..OYYO..",
      "OOYYYYOO",
      ".OYYYYO.",
      "..OYYO..",
      ".OYOOYO.",
      ".OO..OO.",
      "........"
    ]
  },
  {
    id: "bookworm",
    name: "Bookworm",
    description: "Reach 10 INT.",
    type: "stat",
    statCode: "INT",
    target: 10,
    icon: [
      ".OOOOOO.",
      "OBBBBBBO",
      "OBWWWBBO",
      "OBBBBBBO",
      "OBWWWBBO",
      "OBBBBBBO",
      "OWWWWWWO",
      ".OOOOOO."
    ]
  },
  {
    id: "strong-spirit",
    name: "Strong Spirit",
    description: "Reach 10 STR.",
    type: "stat",
    statCode: "STR",
    target: 10,
    icon: [
      "........",
      ".OO..OO.",
      "OPPOOPPO",
      "OPPPPPPO",
      ".OPPPPO.",
      "..OPPO..",
      "...OO...",
      "........"
    ]
  },
  {
    id: "master-of-routine",
    name: "Master of Routine",
    description: "Reach 10 DISC.",
    type: "stat",
    statCode: "DISC",
    target: 10,
    icon: [
      "OOOOOOOO",
      "OGGGGGGO",
      "OGGYYGGO",
      "OGGYYGGO",
      ".OGGGGO.",
      ".OGGGGO.",
      "..OGGO..",
      "...OO..."
    ]
  },
  {
    id: "rising-hero",
    name: "Rising Hero",
    description: "Reach Level 5.",
    type: "level",
    target: 5,
    icon: [
      "...OO...",
      "..OYYO..",
      ".OYYYYO.",
      "OYYYYYYO",
      "OOOYYOOO",
      "..OYYO..",
      "..OYYO..",
      "..OOOO.."
    ]
  },
  {
    id: "legendary-adventurer",
    name: "Legendary Adventurer",
    description: "Reach Level 10.",
    type: "level",
    target: 10,
    icon: [
      "O..OO..O",
      "OYOYYOYO",
      "OYYYYYYO",
      "OYRYYRYO",
      "OYYYYYYO",
      "OOOOOOOO",
      "........",
      "........"
    ]
  },
  {
    id: "collector",
    name: "Collector",
    description: "Purchase five different items.",
    type: "itemsPurchased",
    target: 5,
    icon: [
      "........",
      ".OOOOOO.",
      "ONNNNNNO",
      "ONNNNNNO",
      "OOOYYOOO",
      "ONNYYNNO",
      "ONNNNNNO",
      ".OOOOOO."
    ]
  }
];

// --------------------------------------------------------------------------
// 2. Character customization options
// Colors are used by character.js. Items that are listed in shopItems (below)
// must be bought first. Everything else here is FREE.
// --------------------------------------------------------------------------
const skinToneOptions = [
  { id: "fair",   name: "Fair",   main: "#fde5d8", shade: "#f0c8b4" },
  { id: "light",  name: "Light",  main: "#f9d5b8", shade: "#e8b898" },
  { id: "medium", name: "Medium", main: "#e0ac80", shade: "#c88f64" },
  { id: "tan",    name: "Tan",    main: "#c68a5a", shade: "#a96f45" },
  { id: "deep",   name: "Deep",   main: "#8d5a3a", shade: "#6f4129" }
];

const eyeColorOptions = [
  { id: "brown",  name: "Brown",  main: "#8b5a3c", dark: "#5c3a20" },
  { id: "blue",   name: "Blue",   main: "#5b9bd5", dark: "#3d6fa8" },
  { id: "green",  name: "Green",  main: "#6aaa64", dark: "#487f43" },
  { id: "pink",   name: "Pink",   main: "#f08cb0", dark: "#c2628a" },
  { id: "purple", name: "Purple", main: "#9b7fd4", dark: "#6f55a8" }
];

const hairColorOptions = [
  { id: "brown",  name: "Brown",  main: "#7a4e2d", shade: "#5c3a20", light: "#a06b40" },
  { id: "black",  name: "Black",  main: "#2e2a35", shade: "#1c1922", light: "#4a4458" },
  { id: "blonde", name: "Blonde", main: "#f2cf6e", shade: "#d9aa44", light: "#fbe6a0" },
  { id: "pink",   name: "Pink",   main: "#f4a6c0", shade: "#e07fa0", light: "#ffd0e0" },
  { id: "silver", name: "Silver", main: "#d5d8e3", shade: "#a8adc0", light: "#f4f5fa" }
];

const hairstyleOptions = [
  { id: "short",      name: "Short Hair" },
  { id: "long",       name: "Long Hair" },
  { id: "bob",        name: "Bob Cut" },
  { id: "twin-tails", name: "Twin Tails" },
  { id: "wavy",       name: "Long Wavy Hair" },
  { id: "braided",    name: "Braided Hair" }
];

const outfitOptions = [
  { id: "basic",       name: "Basic Adventurer" },
  { id: "sweater",     name: "Cozy Sweater" },
  { id: "traveler",    name: "Traveler's Outfit" },
  { id: "mage-robe",   name: "Mage Robe" },
  { id: "knight",      name: "Knight Armor" },
  { id: "royal-dress", name: "Royal Dress" },
  { id: "celestial",   name: "Celestial Outfit" }
];

const accessoryOptions = [
  { id: "none",         name: "No Accessory" },
  { id: "ribbon",       name: "Pink Ribbon" },
  { id: "glasses",      name: "Round Glasses" },
  { id: "flower-crown", name: "Flower Crown" },
  { id: "wizard-hat",   name: "Wizard Hat" },
  { id: "gold-crown",   name: "Golden Crown" }
];

// Website themes. The colors themselves live in style.css (CSS variables).
// "swatches" are only used to draw a small color preview.
const themeOptions = [
  { id: "cozy",     name: "Cozy Journal",     swatches: ["#fdf6e3", "#6b8e6b", "#f4b8c4", "#5c4033"] },
  { id: "forest",   name: "Enchanted Forest", swatches: ["#c9d9b8", "#3f6b45", "#d9a441", "#2f3b25"] },
  { id: "midnight", name: "Midnight",         swatches: ["#161a35", "#8c7fd0", "#f2d27a", "#ece8ff"] }
];

// --------------------------------------------------------------------------
// 3. Shop items (array of objects)
//   id            - unique name used for saving ownership
//   name          - text shown to the player
//   category      - "hairstyle", "outfit", "accessory", or "theme"
//   price         - cost in coins
//   requiredLevel - player level needed before it can be bought
//   rarity        - Common (Lv1), Uncommon (Lv2), Rare (Lv3-4),
//                   Epic (Lv5-7), Legendary (Lv10)
//   value         - the customization option id this item unlocks
// --------------------------------------------------------------------------
const shopItems = [
  // Accessories
  { id: "pink-ribbon",   name: "Pink Ribbon",       category: "accessory", price: 20,  requiredLevel: 1,  rarity: "Common",    value: "ribbon" },
  { id: "round-glasses", name: "Round Glasses",     category: "accessory", price: 25,  requiredLevel: 1,  rarity: "Common",    value: "glasses" },
  { id: "flower-crown",  name: "Flower Crown",      category: "accessory", price: 60,  requiredLevel: 2,  rarity: "Uncommon",  value: "flower-crown" },
  { id: "wizard-hat",    name: "Wizard Hat",        category: "accessory", price: 80,  requiredLevel: 3,  rarity: "Rare",      value: "wizard-hat" },
  { id: "golden-crown",  name: "Golden Crown",      category: "accessory", price: 300, requiredLevel: 10, rarity: "Legendary", value: "gold-crown" },

  // Hairstyles
  { id: "bob-cut",       name: "Bob Cut",           category: "hairstyle", price: 35,  requiredLevel: 1,  rarity: "Common",    value: "bob" },
  { id: "twin-tails",    name: "Twin Tails",        category: "hairstyle", price: 45,  requiredLevel: 2,  rarity: "Uncommon",  value: "twin-tails" },
  { id: "long-wavy",     name: "Long Wavy Hair",    category: "hairstyle", price: 50,  requiredLevel: 2,  rarity: "Uncommon",  value: "wavy" },
  { id: "braided-hair",  name: "Braided Hair",      category: "hairstyle", price: 80,  requiredLevel: 3,  rarity: "Rare",      value: "braided" },

  // Outfits
  { id: "cozy-sweater",  name: "Cozy Sweater",      category: "outfit",    price: 30,  requiredLevel: 1,  rarity: "Common",    value: "sweater" },
  { id: "traveler",      name: "Traveler's Outfit", category: "outfit",    price: 70,  requiredLevel: 2,  rarity: "Uncommon",  value: "traveler" },
  { id: "mage-robe",     name: "Mage Robe",         category: "outfit",    price: 100, requiredLevel: 3,  rarity: "Rare",      value: "mage-robe" },
  { id: "knight-armor",  name: "Knight Armor",      category: "outfit",    price: 120, requiredLevel: 3,  rarity: "Rare",      value: "knight" },
  { id: "royal-dress",   name: "Royal Dress",       category: "outfit",    price: 200, requiredLevel: 5,  rarity: "Epic",      value: "royal-dress" },
  { id: "celestial",     name: "Celestial Outfit",  category: "outfit",    price: 350, requiredLevel: 10, rarity: "Legendary", value: "celestial" },

  // Website themes
  { id: "forest-theme",   name: "Enchanted Forest Theme", category: "theme", price: 150, requiredLevel: 4, rarity: "Rare", value: "forest" },
  { id: "midnight-theme", name: "Midnight Theme",         category: "theme", price: 250, requiredLevel: 7, rarity: "Epic", value: "midnight" }
];


// --------------------------------------------------------------------------
// 4. Character Title Paths (Version 4)
// This is the ONE place where title names and stat ranges are written down.
// getTitleForStats() in script.js and the Title Collection both read it.
//   min = lowest stat value for the title
//   max = highest stat value for the title (null means "no upper limit")
// --------------------------------------------------------------------------
const titlePaths = [
  {
    statCode: "INT",
    statName: "Intelligence",
    pathName: "Intelligence Path",
    tiers: [
      { name: "Curious Scholar", min: 1,  max: 9 },
      { name: "Wise Mage",       min: 10, max: 24 },
      { name: "Grand Sage",      min: 25, max: null }
    ]
  },
  {
    statCode: "STR",
    statName: "Strength",
    pathName: "Strength Path",
    tiers: [
      { name: "Brave Traveler",    min: 1,  max: 9 },
      { name: "Mighty Knight",     min: 10, max: 24 },
      { name: "Legendary Warrior", min: 25, max: null }
    ]
  },
  {
    statCode: "DISC",
    statName: "Discipline",
    pathName: "Discipline Path",
    tiers: [
      { name: "Dedicated Adventurer", min: 1,  max: 9 },
      { name: "Guardian",             min: 10, max: 24 },
      { name: "Master of Order",      min: 25, max: null }
    ]
  }
];

// --------------------------------------------------------------------------
// 5. Small pixel-art icons (8x8) for stats, the journal and decorations
// They use the same color letters as the achievement icons.
// --------------------------------------------------------------------------
const pixelIcons = {
  INT: [          // book
    ".OOOOOO.",
    "OBBBBBBO",
    "OBWWWBBO",
    "OBBBBBBO",
    "OBWWWBBO",
    "OBBBBBBO",
    "OWWWWWWO",
    ".OOOOOO."
  ],
  STR: [          // heart
    "........",
    ".OO..OO.",
    "OPPOOPPO",
    "OPPPPPPO",
    ".OPPPPO.",
    "..OPPO..",
    "...OO...",
    "........"
  ],
  DISC: [         // shield
    "OOOOOOOO",
    "OGGGGGGO",
    "OGGYYGGO",
    "OGGYYGGO",
    ".OGGGGO.",
    ".OGGGGO.",
    "..OGGO..",
    "...OO..."
  ],
  star: [
    "...OO...",
    "..OYYO..",
    "OOOYYOOO",
    "OYYYYYYO",
    ".OYYYYO.",
    ".OYOOYO.",
    "OYO..OYO",
    "OO....OO"
  ],
  coin: [
    "..OOOO..",
    ".OYYYYO.",
    "OYYWYYYO",
    "OYWYYNYO",
    "OYYYYNYO",
    "OYYYNNYO",
    ".OYYYYO.",
    "..OOOO.."
  ],
  crown: [
    "........",
    "O..OO..O",
    "OYOYYOYO",
    "OYYYYYYO",
    "OYRYYRYO",
    "OYYYYYYO",
    "OOOOOOOO",
    "........"
  ],
  scroll: [
    ".OOOOOO.",
    "OWWWWWWO",
    ".OWNNWO.",
    ".OWWWWO.",
    ".OWNNWO.",
    ".OWWWWO.",
    "OWWWWWWO",
    ".OOOOOO."
  ],
  trophy: [
    "OOOOOOOO",
    "OYYYYYYO",
    "OYYYYYYO",
    ".OYYYYO.",
    "..OYYO..",
    "...OO...",
    "..OYYO..",
    ".OOOOOO."
  ],
  lock: [
    "..OOOO..",
    ".O....O.",
    ".O....O.",
    "OOOOOOOO",
    "ONNNNNNO",
    "ONNYYNNO",
    "ONNNNNNO",
    "OOOOOOOO"
  ]
};
