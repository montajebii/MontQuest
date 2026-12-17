import React from 'react';
import { StyleSheet, View } from 'react-native';
import { colors } from '../theme';
import { ICON_PALETTE, ICON_SPRITES, IconName } from '../theme/icons';

interface Props {
  name: IconName;
  /** Rendered box height in dp; each pixel cell is size/8. */
  size?: number;
  /** Color of 'X' pixels (defaults to the ink text color). */
  color?: string;
}

/**
 * 8×8 code-driven pixel icon: renders a sprite grid as square Views.
 * Decorative by default (hidden from screen readers) — the surrounding
 * Pressable/Text carries the accessibility label.
 */
const PixelIcon: React.FC<Props> = ({ name, size = 24, color = colors.text }) => {
  const cell = Math.max(1, Math.round(size / 8));
  return (
    <View
      style={styles.grid}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants">
      {ICON_SPRITES[name].map((row, y) => (
        <View key={y} style={styles.row}>
          {row.split('').map((ch, x) => (
            <View
              key={x}
              // eslint-disable-next-line react-native/no-inline-styles -- cell size/color are per-icon runtime values
              style={{
                width: cell,
                height: cell,
                backgroundColor:
                  ch === '.' ? 'transparent' : ch === 'X' ? color : ICON_PALETTE[ch] ?? color,
              }}
            />
          ))}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  grid: { flexDirection: 'column' },
  row: { flexDirection: 'row' },
});

export default PixelIcon;
