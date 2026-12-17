/** 4px grid. Every margin, padding and size in the UI is a multiple of 4. */
export const grid = 4;

export const space = {
  none: 0,
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 40,
  giant: 48,
} as const;

/** Hard-edged 8-bit geometry: chunky borders, stepped shadows, no radius. */
export const metrics = {
  border: 3,
  borderThin: 2,
  borderThick: 4,
  shadow: 4,
  shadowSmall: 3,
  shadowLarge: 6,
  radius: 0,
  /** Minimum touch target (dp) per accessibility guidance. */
  minTap: 48,
} as const;
