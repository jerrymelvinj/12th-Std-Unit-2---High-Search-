/**
 * Google Fonts (Noto Serif Tamil + Plus Jakarta Sans), bundled in
 * `public/fonts` so renders work offline / behind firewalls.
 * Both are variable fonts, so one file covers every weight.
 */
import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

export const tamilFont = "Noto Serif Tamil";
export const sansFont = "Plus Jakarta Sans";

const TAMIL_RANGE = "U+0964-0965, U+0B82-0BFA, U+200C-200D, U+20B9, U+25CC";
const LATIN_RANGE =
  "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD";

export const fontsReady = Promise.all([
  loadFont({ family: tamilFont, url: staticFile("fonts/NotoSerifTamil-tamil.woff2"), weight: "100 900", unicodeRange: TAMIL_RANGE }),
  loadFont({ family: tamilFont, url: staticFile("fonts/NotoSerifTamil-latin.woff2"), weight: "100 900", unicodeRange: LATIN_RANGE }),
  loadFont({ family: sansFont, url: staticFile("fonts/PlusJakartaSans.woff2"), weight: "200 800" }),
  loadFont({ family: sansFont, url: staticFile("fonts/PlusJakartaSans-Italic.woff2"), weight: "200 800", style: "italic" }),
]);

export const GOLD = "#FFD166";
