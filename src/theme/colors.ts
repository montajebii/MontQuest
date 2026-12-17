/**
 * MontQuest UI v2 palette — «دفترچهٔ کوئست»: an 8-bit RPG questbook.
 *
 * The parchment tones match the 8-bit map style (src/assets/mapStyle8bit.json
 * uses #f8f4e8 for land, #2fbf3f grass, #2858e8 water), so the chrome and the
 * map read as one world. Ink is the single border/shadow color; gold is the
 * only "loud" accent and is reserved for primary actions and rewards.
 */
export const palette = {
  paper: '#F8F4E8',
  paperRaised: '#FFFDF4',
  paperSunken: '#EDE5CF',
  paperDeep: '#DED3B6',
  ink: '#1C1A24',
  inkSoft: '#3A3648',
  inkFaint: '#6B6455',
  line: '#C9BFA4',
  gold: '#C8971B',
  goldBright: '#F2C14E',
  goldPale: '#F8E6AE',
  /** Darkened gold for small text on paper (AA contrast ≥ 4.5). */
  goldInk: '#8A6410',
  green: '#2FBF3F',
  greenDark: '#1E7E2B',
  red: '#C0392B',
  redBright: '#E8505B',
  blue: '#2858E8',
  blueBright: '#6E93F5',
  white: '#FFFFFF',
} as const;

/** Semantic tokens — screens and components use these, never raw hex. */
export const colors = {
  bg: palette.paper,
  surface: palette.paperRaised,
  surfaceAlt: palette.paperSunken,
  surfaceDeep: palette.paperDeep,
  border: palette.ink,
  borderSoft: palette.line,
  text: palette.ink,
  textSoft: palette.inkSoft,
  textMuted: palette.inkFaint,
  textInverse: palette.paper,
  accent: palette.gold,
  accentBright: palette.goldBright,
  accentPale: palette.goldPale,
  accentInk: palette.goldInk,
  success: palette.green,
  successDark: palette.greenDark,
  danger: palette.red,
  dangerBright: palette.redBright,
  info: palette.blue,
  infoBright: palette.blueBright,
  overlay: 'rgba(28, 26, 36, 0.72)',
  shadow: palette.ink,
} as const;
