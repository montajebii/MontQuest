import React, { ReactNode } from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { colors, metrics } from '../theme';

export type PixelPanelVariant = 'paper' | 'raised' | 'sunken' | 'dark' | 'gold' | 'danger';

interface Props {
  children: ReactNode;
  variant?: PixelPanelVariant;
  /** Stepped hard shadow (no blur) drawn as an offset block. */
  shadow?: 'none' | 'sm' | 'md';
  style?: ViewStyle;
  contentStyle?: ViewStyle;
  accessibilityLabel?: string;
}

const VARIANTS: Record<PixelPanelVariant, ViewStyle> = {
  paper: { backgroundColor: colors.bg },
  raised: { backgroundColor: colors.surface },
  sunken: { backgroundColor: colors.surfaceAlt },
  dark: { backgroundColor: colors.text },
  gold: { backgroundColor: colors.accentPale },
  danger: { backgroundColor: colors.dangerBright },
};

/**
 * The base 8-bit surface: hard 3px ink border, zero radius and an optional
 * stepped shadow (a solid offset block, never a blurred Material shadow).
 */
const PixelPanel: React.FC<Props> = ({
  children,
  variant = 'raised',
  shadow = 'sm',
  style,
  contentStyle,
  accessibilityLabel,
}) => {
  const step =
    shadow === 'none' ? 0 : shadow === 'sm' ? metrics.shadowSmall : metrics.shadow;
  return (
    <View style={[step > 0 && { paddingRight: step, paddingBottom: step }, style]}>
      {step > 0 && (
        <View
          pointerEvents="none"
          style={[styles.shadow, { top: step, left: step }]}
        />
      )}
      <View
        accessibilityLabel={accessibilityLabel}
        style={[styles.panel, VARIANTS[variant], contentStyle]}>
        {children}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  shadow: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    backgroundColor: colors.shadow,
  },
  panel: {
    borderWidth: metrics.border,
    borderRadius: metrics.radius,
  },
});

export default PixelPanel;
