import React from 'react';
import { StyleSheet, View } from 'react-native';
import { colors, metrics } from '../theme';

interface Props {
  value: number;
  max: number;
  /** Chunky 8-bit fill: the bar is a row of hard segments. */
  segments?: number;
  color?: string;
  height?: number;
}

/** Segmented 8-bit progress bar (XP, radius preview, etc.). */
const PixelBar: React.FC<Props> = ({
  value,
  max,
  segments = 12,
  color = colors.success,
  height = 12,
}) => {
  const ratio = max > 0 ? Math.max(0, Math.min(1, value / max)) : 0;
  const filled = Math.round(ratio * segments);
  return (
    <View
      style={[styles.track, { height }]}
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max, now: value }}>
      {Array.from({ length: segments }, (_, i) => (
        <View
          key={i}
          style={[
            styles.segment,
            i < filled ? { backgroundColor: color } : null,
          ]}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  track: {
    flexDirection: 'row',
    gap: 2,
    borderWidth: metrics.borderThin,
    borderColor: colors.border,
    backgroundColor: colors.surfaceDeep,
    padding: 2,
  },
  segment: { flex: 1, backgroundColor: colors.surfaceAlt },
});

export default PixelBar;
