import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fonts, metrics } from '../theme';
import { IconName } from '../theme/icons';
import PixelIcon from './PixelIcon';

interface Props {
  label: string;
  value: boolean;
  onToggle: () => void;
  icon?: IconName;
  onLabel?: string;
  offLabel?: string;
  accessibilityLabel?: string;
}

const TRACK_W = 56;
const TRACK_H = 28;
const BORDER = metrics.border;
const KNOB = 18;

/**
 * Chunky 8-bit switch row: label on the right, a hard-edged track with a
 * square knob on the left. Knob position is absolute (physical, not RTL)
 * so it behaves identically on both platforms.
 */
const PixelToggle: React.FC<Props> = ({
  label,
  value,
  onToggle,
  icon,
  onLabel = 'روشن',
  offLabel = 'خاموش',
  accessibilityLabel,
}) => (
  <Pressable
    onPress={onToggle}
    accessibilityRole="switch"
    accessibilityLabel={accessibilityLabel ?? label}
    accessibilityState={{ checked: value }}
    style={styles.row}>
    {icon && <PixelIcon name={icon} size={20} color={colors.text} />}
    <View style={styles.texts}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.state}>
        {value ? onLabel : offLabel}
      </Text>
    </View>
    <View style={[styles.track, value ? styles.trackOn : styles.trackOff]}>
      <View style={[styles.knob, { left: value ? TRACK_W - BORDER - KNOB - 1 : BORDER + 1 }]} />
    </View>
  </Pressable>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 8,
    minHeight: metrics.minTap,
    borderWidth: metrics.border,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  texts: { flex: 1 },
  label: {
    fontFamily: fonts.pixel,
    fontSize: 18,
    lineHeight: 22,
    color: colors.text,
    textAlign: 'right',
  },
  state: {
    fontFamily: fonts.pixel,
    fontSize: 14,
    lineHeight: 16,
    color: colors.textMuted,
    textAlign: 'right',
  },
  track: {
    width: TRACK_W,
    height: TRACK_H,
    borderWidth: BORDER,
    borderColor: colors.border,
  },
  trackOn: { backgroundColor: colors.accentBright },
  trackOff: { backgroundColor: colors.surfaceAlt },
  knob: {
    position: 'absolute',
    top: 2,
    width: KNOB,
    height: KNOB,
    backgroundColor: colors.text,
  },
});

export default PixelToggle;
