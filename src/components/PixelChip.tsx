import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import { colors, fonts, metrics } from '../theme';
import { IconName } from '../theme/icons';
import PixelIcon from './PixelIcon';

export type PixelChipTone = 'neutral' | 'ok' | 'warn' | 'bad' | 'gold';

interface Props {
  label: string;
  tone?: PixelChipTone;
  icon?: IconName;
  style?: ViewStyle;
}

const TONES: Record<PixelChipTone, string> = {
  neutral: colors.surfaceAlt,
  ok: colors.success,
  warn: colors.accentBright,
  bad: colors.dangerBright,
  gold: colors.accentPale,
};

/** Small status tag (GPS, permissions, rewards). */
const PixelChip: React.FC<Props> = ({ label, tone = 'neutral', icon, style }) => (
  <View style={[styles.chip, { backgroundColor: TONES[tone] }, style]}>
    {icon && <PixelIcon name={icon} size={12} color={colors.text} />}
    <Text style={styles.label} numberOfLines={1}>
      {label}
    </Text>
  </View>
);

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 4,
    borderWidth: metrics.borderThin,
    borderColor: colors.border,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  label: { fontFamily: fonts.pixel, fontSize: 14, lineHeight: 18, color: colors.text },
});

export default PixelChip;
