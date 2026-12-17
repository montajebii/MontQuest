import { Platform, TextStyle } from 'react-native';
import { palette } from './colors';

/**
 * One 8-bit family for the whole UI. Handjet (SIL OFL) is bundled on Android
 * (android/app/src/main/assets/fonts/Handjet-Regular.ttf) and covers both
 * Persian/Arabic and Latin/digits. If it is not installed the platform falls
 * back to the system font without breaking layout.
 */
export const fonts = {
  pixel: 'Handjet',
  /** Long-form Persian paragraphs only — system font stays readable. */
  body: Platform.select({ ios: 'System', android: 'sans-serif', default: 'System' }) as string,
};

export const fontSizes = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 22,
  xxl: 26,
  display: 44,
} as const;

export const lineHeights = {
  xs: 16,
  sm: 18,
  md: 20,
  lg: 24,
  xl: 28,
  xxl: 32,
  display: 52,
} as const;

/**
 * Type presets. Pixel text sizes are tuned for Handjet's narrow glyphs;
 * `body` is the only non-pixel face and is used for help paragraphs.
 */
export const text: Record<string, TextStyle> = {
  display: {
    fontFamily: fonts.pixel,
    fontSize: fontSizes.display,
    lineHeight: lineHeights.display,
    color: palette.ink,
    letterSpacing: 2,
  },
  title: {
    fontFamily: fonts.pixel,
    fontSize: fontSizes.xxl,
    lineHeight: lineHeights.xxl,
    color: palette.ink,
    letterSpacing: 0.5,
  },
  heading: {
    fontFamily: fonts.pixel,
    fontSize: fontSizes.xl,
    lineHeight: lineHeights.xl,
    color: palette.ink,
  },
  label: {
    fontFamily: fonts.pixel,
    fontSize: fontSizes.lg,
    lineHeight: lineHeights.lg,
    color: palette.ink,
  },
  pixel: {
    fontFamily: fonts.pixel,
    fontSize: fontSizes.md,
    lineHeight: lineHeights.md,
    color: palette.ink,
  },
  pixelSmall: {
    fontFamily: fonts.pixel,
    fontSize: fontSizes.sm,
    lineHeight: lineHeights.sm,
    color: palette.inkFaint,
  },
  numeric: {
    fontFamily: fonts.pixel,
    fontSize: fontSizes.xl,
    lineHeight: lineHeights.xl,
    color: palette.ink,
  },
  body: {
    fontFamily: fonts.body,
    fontSize: fontSizes.sm,
    lineHeight: 22,
    color: palette.inkSoft,
    textAlign: 'right',
  },
  bodySmall: {
    fontFamily: fonts.body,
    fontSize: fontSizes.xs,
    lineHeight: 20,
    color: palette.inkFaint,
    textAlign: 'right',
  },
};
