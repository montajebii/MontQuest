import React from 'react';
import { Pressable, StyleSheet, View, ViewStyle } from 'react-native';
import { colors, metrics } from '../theme';
import { IconName } from '../theme/icons';
import PixelIcon from './PixelIcon';

export type PixelIconButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';

interface Props {
  icon: IconName;
  onPress?: () => void;
  accessibilityLabel: string;
  size?: number;
  variant?: PixelIconButtonVariant;
  style?: ViewStyle;
  disabled?: boolean;
}

const FILLS: Record<PixelIconButtonVariant, { background: string; icon: string }> = {
  primary: { background: colors.accentBright, icon: colors.text },
  secondary: { background: colors.surface, icon: colors.text },
  danger: { background: colors.dangerBright, icon: colors.text },
  ghost: { background: 'transparent', icon: colors.text },
};

/** Square icon-only 8-bit button (FABs, top-bar shortcuts, compass). */
const PixelIconButton: React.FC<Props> = ({
  icon,
  onPress,
  accessibilityLabel,
  size = 56,
  variant = 'secondary',
  style,
  disabled,
}) => {
  const fill = FILLS[variant];
  const step = metrics.shadowSmall;
  return (
    <Pressable
      onPress={disabled ? undefined : onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled: !!disabled }}
      hitSlop={size >= metrics.minTap ? undefined : (metrics.minTap - size) / 2}
      style={[
        { width: size + step, height: size + step },
        style,
      ]}>
      {({ pressed }) => (
        <>
          {!pressed && (
            <View
              pointerEvents="none"
              style={[styles.shadow, { top: step, left: step, width: size, height: size }]}
            />
          )}
          <View
            style={[
              styles.face,
              {
                width: size,
                height: size,
                backgroundColor: fill.background,
                borderWidth: variant === 'ghost' ? metrics.borderThin : metrics.border,
              },
              pressed && { transform: [{ translateX: step }, { translateY: step }] },
              disabled && styles.disabled,
            ]}>
            <PixelIcon name={icon} size={Math.round(size / 2)} color={fill.icon} />
          </View>
        </>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  shadow: {
    position: 'absolute',
    backgroundColor: colors.shadow,
  },
  face: {
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: metrics.radius,
  },
  disabled: { opacity: 0.4 },
});

export default PixelIconButton;
