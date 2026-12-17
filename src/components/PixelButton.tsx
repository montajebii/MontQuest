import React from 'react';
import { Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { colors, fonts, metrics } from '../theme';
import { IconName } from '../theme/icons';
import PixelIcon from './PixelIcon';

export type PixelButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';

interface Props {
  title: string;
  onPress?: () => void;
  disabled?: boolean;
  style?: ViewStyle;
  /** Optional explicit label for screen readers; defaults to `title`. */
  accessibilityLabel?: string;
  variant?: PixelButtonVariant;
  icon?: IconName;
  /** Smaller visual height (still ≥48dp touch target via hitSlop). */
  compact?: boolean;
}

const VARIANTS: Record<
  PixelButtonVariant,
  { background: string; text: string; shadow: string; border: number }
> = {
  primary: {
    background: colors.accentBright,
    text: colors.text,
    shadow: colors.shadow,
    border: metrics.border,
  },
  secondary: {
    background: colors.surface,
    text: colors.text,
    shadow: colors.shadow,
    border: metrics.border,
  },
  danger: {
    background: colors.dangerBright,
    text: colors.text,
    shadow: colors.shadow,
    border: metrics.border,
  },
  ghost: {
    background: 'transparent',
    text: colors.text,
    shadow: 'transparent',
    border: metrics.borderThin,
  },
};

/**
 * The one 8-bit button: chunky ink border, hard stepped shadow and a
 * physical press (the face slides into its shadow). Variants only change
 * fill color; geometry is shared so screens stay consistent.
 */
const PixelButton: React.FC<Props> = ({
  title,
  onPress,
  disabled,
  style,
  accessibilityLabel,
  variant = 'secondary',
  icon,
  compact,
}) => {
  const v = VARIANTS[variant];
  const step = v.shadow === 'transparent' ? 0 : metrics.shadow;
  return (
    <Pressable
      onPress={disabled ? undefined : onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? title}
      accessibilityState={{ disabled: !!disabled }}
      hitSlop={compact ? 4 : undefined}
      style={[step > 0 && { paddingRight: step, paddingBottom: step }, style]}>
      {({ pressed }) => (
        <>
          {step > 0 && !pressed && (
            <View
              pointerEvents="none"
              style={[styles.shadow, { top: step, left: step, backgroundColor: v.shadow }]}
            />
          )}
          <View
            style={[
              styles.btn,
              {
                backgroundColor: v.background,
                borderWidth: v.border,
                borderColor: colors.border,
              },
              compact && styles.compact,
              pressed && step > 0 && { transform: [{ translateX: step }, { translateY: step }] },
              pressed && variant === 'ghost' && { backgroundColor: colors.surfaceAlt },
              disabled && styles.disabled,
            ]}>
            {icon && (
              <PixelIcon name={icon} size={compact ? 16 : 20} color={v.text} />
            )}
            <Text
              style={[styles.label, compact && styles.labelCompact, { color: v.text }]}
              numberOfLines={1}>
              {title}
            </Text>
          </View>
        </>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  shadow: { position: 'absolute', right: 0, bottom: 0 },
  btn: {
    minHeight: metrics.minTap,
    paddingHorizontal: 16,
    paddingVertical: 10,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: metrics.radius,
  },
  compact: { minHeight: 40, paddingVertical: 4, paddingHorizontal: 10 },
  disabled: { opacity: 0.4 },
  label: {
    fontFamily: fonts.pixel,
    fontSize: 20,
    lineHeight: 24,
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  labelCompact: { fontSize: 16, lineHeight: 20 },
});

export default PixelButton;
