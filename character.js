/* ==========================================================================
   LIFE QUEST — Character Art (character.js)
   Draws the layered pixel-art character with SVG.

   HOW IT WORKS (simple version):
   - Every piece of art is a list of text rows. Each letter is one pixel.
     "." means see-through. Other letters are colors (see the color maps).
   - Every layer uses the SAME grid: 24 pixels wide and 28 pixels tall.
     That is why all the layers line up perfectly.
   - Layers are stacked in this order (bottom to top):
       1. Back hair   2. Body + skin   3. Outfit   4. Eyes
       5. Front hair  6. Accessory
   Sections:
     1. Grid helpers and drawPixelArt()
     2. Art for body, eyes, hair
     3. Art for outfits
     4. Art for accessories
     5. Putting the layers together
   ========================================================================== */

// --------------------------------------------------------------------------
// 1. Grid helpers
// --------------------------------------------------------------------------
const GRID_WIDTH = 24;
const GRID_HEIGHT = 28;
const OUTLINE_COLOR = "#4a3222";

// Makes one empty row (24 dots) using a loop
function makeBlankRow() {
  let row = "";
  for (let i = 0; i < GRID_WIDTH; i++) {
    row = row + ".";
  }
  return row;
}
const BLANK = makeBlankRow();

// Turns a piece of pixel art into SVG <rect> shapes.
//   artPiece = { top: first row number, rows: [text rows] }
//   colorMap = { letter: "#color" }
// A while loop joins neighbouring pixels of the same color into one rect.
function drawPixelArt(artPiece, colorMap) {
  let svgShapes = "";

  // Go through every row of text
  for (let rowNumber = 0; rowNumber < artPiece.rows.length; rowNumber++) {
    const rowText = artPiece.rows[rowNumber];
    const y = artPiece.top + rowNumber;
    let column = 0;

    // Go through every letter in the row
    while (column < rowText.length) {
      const letter = rowText.charAt(column);

      if (letter === "." || colorMap[letter] === undefined) {
        // See-through pixel: skip it
        column = column + 1;
      } else {
        // Find how many same-colored pixels are in a row
        let lastColumn = column;
        while (lastColumn + 1 < rowText.length && rowText.charAt(lastColumn + 1) === letter) {
          lastColumn = lastColumn + 1;
        }
        const width = lastColumn - column + 1;
        svgShapes = svgShapes + '<rect x="' + column + '" y="' + y + '" width="' + width +
          '" height="1" fill="' + colorMap[letter] + '"/>';
        column = lastColumn + 1;
      }
    }
  }

  return svgShapes;
}

// Finds an option object (like a skin tone) in a list by its id
function findOptionById(optionList, optionId) {
  for (let i = 0; i < optionList.length; i++) {
    if (optionList[i].id === optionId) {
      return optionList[i];
    }
  }
  return optionList[0]; // fall back to the first option
}

// --------------------------------------------------------------------------
// 2a. Body art (head, neck, hands, legs)  S = skin, s = shade, B = blush, M = mouth
// --------------------------------------------------------------------------
const bodyArt = {
  top: 3,
  rows: [
    "......OOOOOOOOOOOO......", // 3
    "....OOSSSSSSSSSSSSOO....", // 4
    "...OSSSSSSSSSSSSSSSSO...", // 5
    "...OSSSSSSSSSSSSSSSSO...", // 6
    "...OSSSSSSSSSSSSSSSSO...", // 7
    "...OSSSSSSSSSSSSSSSSO...", // 8
    "...OSSSSSSSSSSSSSSSSO...", // 9
    "...OSSSSSSSSSSSSSSSSO...", // 10
    "...OSSSSSSSSSSSSSSSSO...", // 11
    "...OSBBSSSSSSSSSSBBSO...", // 12  (cheeks)
    "...OSSSSSSSMMSSSSSSSO...", // 13  (mouth)
    "....OSSSSSSSSSSSSSSO....", // 14
    "......OOSSSSSSSSOO......", // 15  (chin)
    "........OOssssOO........", // 16  (neck)
    BLANK,                     // 17 (the outfit covers the body here)
    BLANK,                     // 18
    BLANK,                     // 19
    BLANK,                     // 20
    BLANK,                     // 21
    ".....OSSO......OSSO.....", // 22  (hands)
    "........OSSOOSSO........", // 23  (legs)
    "........OSSOOSSO........"  // 24
  ]
};

// --------------------------------------------------------------------------
// 2b. Eyes  K = lashes, W = sparkle, E = eye color, e = darker eye color
// --------------------------------------------------------------------------
const eyesArt = {
  top: 9,
  rows: [
    ".......KKK....KKK.......",
    ".......WEE....WEE.......",
    ".......EEE....EEE.......",
    ".......eee....eee......."
  ]
};

// --------------------------------------------------------------------------
// 2c. Hair. H = main, h = shade, l = highlight, R = hair tie
// FRONT hair = fringe (always the same) + side pieces (length depends on style)
// BACK hair = the part behind the head and shoulders (different per style)
// --------------------------------------------------------------------------
const hairFringeRows = [
  "......OOOOOOOOOOOO......", // 2
  "....OOHHHHHHHHHHHHOO....", // 3
  "...OHHHHHHHHHHHHHHHHO...", // 4
  "...OHHllHHHHHHHHHHHHO...", // 5
  "...OHHHHHHHHHHHHHHHHO...", // 6
  "...OHHHHHHHHHHHHHHHHO...", // 7
  "...OHHHHHHH..HHHHHHHO..."  // 8
];
const hairSideRow = "...OHH............HHO...";

// How many rows of side hair each hairstyle has
const hairSideLength = {
  "short": 2,
  "long": 3,
  "bob": 5,
  "twin-tails": 2,
  "wavy": 4,
  "braided": 3
};

// Rows that every back hair shares
const backCapRows = [
  "......OOOOOOOOOOOO......", // 3
  "....OOHHHHHHHHHHHHOO...."  // 4
];
const backWideRow = ".OHHHHHHHHHHHHHHHHHHHHO.";
const backShoulderRow = ".OHHHHHHH......HHHHHHHO.";
const backStrandRow = ".OHHO..............OHHO.";

// Builds the list of rows for the back hair of one hairstyle
function getBackHairArt(hairstyleId) {
  const rows = [];

  // Hairstyles with no back hair
  if (hairstyleId === "short") {
    return null;
  }

  // Top of the head (rows 3-4)
  for (let i = 0; i < backCapRows.length; i++) {
    rows.push(backCapRows[i]);
  }

  if (hairstyleId === "twin-tails") {
    // Two tails on the sides (rows 5-19)
    for (let r = 5; r <= 19; r++) {
      if (r <= 6) {
        rows.push("OHH..................HHO");
      } else if (r === 7) {
        rows.push("RRR..................RRR");
      } else if (r <= 17) {
        rows.push("OHH..................HHO");
      } else if (r === 18) {
        rows.push(".OH..................HO.");
      } else {
        rows.push("..O..................O..");
      }
    }
    return { top: 3, rows: rows };
  }

  // The rest of the styles share the wide head part (rows 5-14)
  for (let r = 5; r <= 14; r++) {
    if (hairstyleId === "wavy" && r >= 13) {
      rows.push("OHHHHHHHHHHHHHHHHHHHHHHO");
    } else {
      rows.push(backWideRow);
    }
  }

  // Shoulder strands (rows 15-17)
  for (let r = 15; r <= 17; r++) {
    rows.push(backShoulderRow);
  }

  if (hairstyleId === "bob") {
    rows.push(".OOOOOOO........OOOOOOO."); // row 18: bob ends at the chin
  } else if (hairstyleId === "long") {
    for (let r = 18; r <= 23; r++) {
      rows.push(backStrandRow);
    }
    rows.push(".OOOO..............OOOO."); // row 24
  } else if (hairstyleId === "wavy") {
    // Strands zig-zag left and right to look wavy (rows 18-23)
    for (let r = 18; r <= 23; r++) {
      if (r % 2 === 0) {
        rows.push("OHhO................OhHO");
      } else {
        rows.push(".OHhO..............OhHO.");
      }
    }
    rows.push(".OOO...............OOO.."); // row 24 (end of the wavy hair)
  } else if (hairstyleId === "braided") {
    // Two braids with a hair tie near the bottom (rows 18-25)
    for (let r = 18; r <= 25; r++) {
      if (r === 22) {
        rows.push(".ORRO..............ORRO.");
      } else if (r === 25) {
        rows.push(".OOOO..............OOOO.");
      } else if (r % 2 === 0) {
        rows.push(".OHhO..............OhHO.");
      } else {
        rows.push(".OhHO..............OHhO.");
      }
    }
  }

  return { top: 3, rows: rows };
}

// Builds the front hair (fringe + side pieces)
function getFrontHairArt(hairstyleId) {
  const rows = [];
  for (let i = 0; i < hairFringeRows.length; i++) {
    rows.push(hairFringeRows[i]);
  }
  const sideLength = hairSideLength[hairstyleId];
  for (let i = 0; i < sideLength; i++) {
    rows.push(hairSideRow);
  }
  return { top: 2, rows: rows };
}

// --------------------------------------------------------------------------
// 3. Outfits
// Two body shapes (tunic = has legs and boots, dress = long skirt).
// Letters: O outline, M main, m shade, A collar, G belt/trim, B/b boots
// Each outfit has its own colors plus a small "decoration" layer on top.
// Fancier (higher level) outfits have more decoration.
// --------------------------------------------------------------------------
const tunicShape = {
  top: 17,
  rows: [
    ".......OOOAAAAOOO.......", // 17
    ".....OMMMMAAAAMMMMO.....", // 18
    ".....OMmOMMMMMMOmMO.....", // 19
    ".....OMmOMMMMMMOmMO.....", // 20
    ".....OmmOGGGGGGOmmO.....", // 21
    "........OMMMMMMO........", // 22
    BLANK,                     // 23
    BLANK,                     // 24
    ".......OBBBOOBBBO.......", // 25
    ".......ObbbOObbbO.......", // 26
    ".......OOOOOOOOOO......."  // 27
  ]
};

const dressShape = {
  top: 17,
  rows: [
    ".......OOOAAAAOOO.......", // 17
    ".....OMMMMAAAAMMMMO.....", // 18
    ".....OMmOMMMMMMOmMO.....", // 19
    ".....OMmOMMMMMMOmMO.....", // 20
    ".....OmmOGGGGGGOmmO.....", // 21
    "........OMMMMMMO........", // 22
    ".......OMMMMMMMMO.......", // 23
    "......OMMMMMMMMMMO......", // 24
    ".....OMMMMMMMMMMMMO.....", // 25
    ".....OmmmmmmmmmmmmO.....", // 26
    ".....OOOOOOOOOOOOOO....."  // 27
  ]
};

// Decoration rows are listed from row 17 down to row 27 (11 rows)
const outfitDefinitions = {
  "basic": {
    shape: tunicShape,
    colors: { M: "#6b8e6b", m: "#557a55", A: "#f4b8c4", G: "#5c4033", B: "#8b5a3c", b: "#6b4129", Y: "#f2c14e" },
    decoration: [BLANK, BLANK, BLANK, BLANK,
      "...........YY...........", // gold belt buckle
      BLANK, BLANK, BLANK, BLANK, BLANK, BLANK]
  },
  "sweater": {
    shape: tunicShape,
    colors: { M: "#f0a8bc", m: "#d88aa2", A: "#fdf6e3", G: "#d88aa2", B: "#8b5a3c", b: "#6b4129", D: "#fdf6e3" },
    decoration: [BLANK, BLANK,
      "......DD.DDDDDD.DD......", // cream stripe
      BLANK, BLANK, BLANK, BLANK, BLANK, BLANK, BLANK, BLANK]
  },
  "traveler": {
    shape: tunicShape,
    colors: { M: "#b08a5c", m: "#8c6a42", A: "#6b8e6b", G: "#5c4033", B: "#5c4033", b: "#3f2b1f", D: "#5c4033" },
    decoration: [BLANK,
      "........D...............", // bag strap
      ".........D..............",
      "..........D.............",
      BLANK, BLANK, BLANK, BLANK, BLANK, BLANK, BLANK]
  },
  "mage-robe": {
    shape: dressShape,
    colors: { M: "#6a63b8", m: "#4f4896", A: "#f2c14e", G: "#f2c14e", Y: "#f2e08a" },
    decoration: [BLANK, BLANK,
      "..........Y.............", // little stars
      "..............Y.........",
      BLANK, BLANK, BLANK,
      "........Y......Y........",
      "............Y...........",
      BLANK, BLANK]
  },
  "knight": {
    shape: tunicShape,
    colors: { M: "#c9ced6", m: "#9aa1ad", A: "#7a8290", G: "#f2c14e", B: "#7a8290", b: "#5d6573", Y: "#f2c14e", R: "#d9556b" },
    decoration: [BLANK,
      ".....GGGG......GGGG.....", // gold shoulder plates
      "...........RR...........", // red chest emblem
      "...........RR...........",
      BLANK, BLANK, BLANK, BLANK, BLANK, BLANK, BLANK]
  },
  "royal-dress": {
    shape: dressShape,
    colors: { M: "#f4a6bd", m: "#e08aa5", A: "#fffaf0", G: "#f2c14e", J: "#e84a7a", W: "#fffaf0", Y: "#f2c14e" },
    decoration: [BLANK, BLANK,
      "...........JJ...........", // heart jewel
      BLANK, BLANK, BLANK, BLANK,
      "........W.W..W.W........", // pearls
      BLANK,
      ".....OYYYYYYYYYYYYO.....", // gold hem
      BLANK]
  },
  "celestial": {
    shape: dressShape,
    colors: { M: "#3b3478", m: "#2b255c", A: "#f9f3c8", G: "#f2c14e", Y: "#ffe27a", W: "#ffffff", L: "#b9a8ff" },
    decoration: [BLANK,
      "..........YWWY..........", // starry collar
      ".........W....W.........",
      "..........W..Y..........",
      BLANK, BLANK,
      ".........Y....W.........",
      "........W..Y..W.........",
      "......Y....W....Y.......",
      ".....OLLLLLLLLLLLLO.....", // glowing hem
      BLANK]
  }
};

// --------------------------------------------------------------------------
// 4. Accessories
// --------------------------------------------------------------------------
const accessoryDefinitions = {
  "ribbon": {
    art: {
      top: 1,
      rows: [
        "..............OOO.OOO...",
        "..............ORRKRRO...",
        "..............OORKROO...",
        "...............OO.OO...."
      ]
    },
    colors: { R: "#f4a0b8", K: "#d9708c" }
  },
  "glasses": {
    art: {
      top: 8,
      rows: [
        ".......FFF....FFF.......",
        "......F...F..F...F......",
        "......F...FFFF...F......",
        "......F...F..F...F......",
        "......F...F..F...F......",
        ".......FFF....FFF......."
      ]
    },
    colors: { F: "#e0a83a" }
  },
  "flower-crown": {
    art: {
      top: 2,
      rows: [
        ".....GPPGYYGGVVGPPG.....",
        "....GPPYPGGGGGGPYPPG....",
        "...G................G..."
      ]
    },
    colors: { G: "#6b8e6b", P: "#f4a0b8", Y: "#f2c14e", V: "#b9a0e8" }
  },
  "wizard-hat": {
    art: {
      top: 0,
      rows: [
        "..........OOOO..........",
        ".........OHHHHO.........",
        "........OHHYHHHO........",
        ".......OHHHHHHHHO.......",
        "..OOYYYYYYYYYYYYYYYYOO..",
        ".OHHHHHHHHHHHHHHHHHHHHO.",
        ".OOOOOOOOOOOOOOOOOOOOOO."
      ]
    },
    colors: { H: "#5b4fa8", Y: "#f2c14e" }
  },
  "gold-crown": {
    art: {
      top: 1,
      rows: [
        ".....Y..Y..YY..Y..Y.....",
        ".....YYYYYYYYYYYYYY.....",
        ".....YYJYYYJJYYYJYY.....",
        ".....yyyyyyyyyyyyyy....."
      ]
    },
    colors: { Y: "#f2c14e", y: "#d99b26", J: "#e8508a" }
  }
};

// --------------------------------------------------------------------------
// 5. Putting the layers together
// "look" is an object like:
//   { skin: "light", eyes: "brown", hairColor: "brown",
//     hairstyle: "short", outfit: "basic", accessory: "none" }
// --------------------------------------------------------------------------

// Returns the SVG markup for one full character
function buildCharacterSvg(look) {
  const skin = findOptionById(skinToneOptions, look.skin);
  const eyes = findOptionById(eyeColorOptions, look.eyes);
  const hair = findOptionById(hairColorOptions, look.hairColor);

  const skinColors = { O: OUTLINE_COLOR, S: skin.main, s: skin.shade, B: "#f4a0b0", M: "#c0606a" };
  const eyeColors = { K: "#3a2a1e", W: "#ffffff", E: eyes.main, e: eyes.dark };
  const hairColors = { O: OUTLINE_COLOR, H: hair.main, h: hair.shade, l: hair.light, R: "#f4a0b8" };

  let layers = "";

  // Layer 1: back hair
  const backHair = getBackHairArt(look.hairstyle);
  if (backHair !== null) {
    layers = layers + drawPixelArt(backHair, hairColors);
  }

  // Layer 2: body and skin
  layers = layers + drawPixelArt(bodyArt, skinColors);

  // Layer 3: outfit (shape first, then the decoration on top)
  const outfit = outfitDefinitions[look.outfit] || outfitDefinitions["basic"];
  const outfitColors = { O: OUTLINE_COLOR };
  for (const letter in outfit.colors) {
    outfitColors[letter] = outfit.colors[letter];
  }
  layers = layers + drawPixelArt(outfit.shape, outfitColors);
  layers = layers + drawPixelArt({ top: 17, rows: outfit.decoration }, outfitColors);

  // Layer 4: eyes
  layers = layers + drawPixelArt(eyesArt, eyeColors);

  // Layer 5: front hair
  layers = layers + drawPixelArt(getFrontHairArt(look.hairstyle), hairColors);

  // Layer 6: accessory (if one is equipped)
  const accessory = accessoryDefinitions[look.accessory];
  if (accessory !== undefined) {
    const accessoryColors = { O: OUTLINE_COLOR };
    for (const letter in accessory.colors) {
      accessoryColors[letter] = accessory.colors[letter];
    }
    layers = layers + drawPixelArt(accessory.art, accessoryColors);
  }

  return '<svg class="character-svg" viewBox="0 0 ' + GRID_WIDTH + ' ' + GRID_HEIGHT +
    '" shape-rendering="crispEdges" role="img" aria-label="Your pixel-art character">' +
    layers + '</svg>';
}

// Returns a small SVG for an achievement icon (8x8 pixels)
function buildIconSvg(iconRows) {
  const shapes = drawPixelArt({ top: 0, rows: iconRows }, achievementIconColors);
  return '<svg class="achievement-icon" viewBox="0 0 8 8" shape-rendering="crispEdges" aria-hidden="true">' +
    shapes + '</svg>';
}

