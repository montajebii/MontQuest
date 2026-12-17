const FA_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

/**
 * Latin digits → Persian digits for display text. Inputs, coordinates and
 * anything parsed back stay in Latin digits.
 */
export const faDigits = (value: string | number): string =>
  String(value).replace(/\d/g, d => FA_DIGITS[Number(d)]);
