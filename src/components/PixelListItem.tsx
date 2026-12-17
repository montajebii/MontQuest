import React, { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { colors, fonts } from '../theme';
import { IconName } from '../theme/icons';
import PixelIcon from './PixelIcon';
import PixelPanel from './PixelPanel';

interface Props {
  title: string;
  subtitle?: string;
  meta?: string;
  icon?: IconName;
  iconColor?: string;
  onPress?: () => void;
  accessibilityLabel?: string;
  /** live = active quest, done = history row (dimmed). */
  tone?: 'live' | 'done';
  trailing?: ReactNode;
  style?: ViewStyle;
}

/** 8-bit list row used by quests, history and settings summaries. */
const PixelListItem: React.FC<Props> = ({
  title,
  subtitle,
  meta,
  icon,
  iconColor,
  onPress,
  accessibilityLabel,
  tone = 'live',
  trailing,
  style,
}) => {
  const body = (
    <>
      {icon && (
        <View style={[styles.iconBox, tone === 'done' && styles.iconBoxDone]}>
          <PixelIcon name={icon} size={20} color={iconColor ?? colors.text} />
        </View>
      )}
      <View style={styles.body}>
        <Text
          style={[styles.title, tone === 'done' && styles.titleDone]}
          numberOfLines={1}>
          {title}
        </Text>
        {subtitle ? (
          <Text style={styles.subtitle} numberOfLines={2}>
            {subtitle}
          </Text>
        ) : null}
        {meta ? (
          <Text style={styles.meta} numberOfLines={1}>
            {meta}
          </Text>
        ) : null}
      </View>
      {trailing ?? (
        <PixelIcon
          name="chevron"
          size={16}
          color={tone === 'done' ? colors.borderSoft : colors.textMuted}
        />
      )}
    </>
  );

  const panel = (
    <PixelPanel
      variant={tone === 'done' ? 'sunken' : 'raised'}
      shadow={tone === 'done' ? 'none' : 'sm'}
      contentStyle={styles.panel}>
      {body}
    </PixelPanel>
  );

  if (!onPress) {
    return <View style={style}>{panel}</View>;
  }
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? title}
      style={({ pressed }) => [style, pressed && styles.pressed]}>
      {panel}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  panel: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 8,
    padding: 8,
  },
  pressed: { transform: [{ translateY: 2 }] },
  iconBox: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.border,
    backgroundColor: colors.surfaceAlt,
  },
  iconBoxDone: { opacity: 0.6 },
  body: { flex: 1, minWidth: 0 },
  title: {
    fontFamily: fonts.pixel,
    fontSize: 18,
    lineHeight: 22,
    color: colors.text,
    textAlign: 'right',
  },
  titleDone: { color: colors.textMuted },
  subtitle: {
    fontFamily: fonts.body,
    fontSize: 12,
    lineHeight: 18,
    color: colors.textSoft,
    textAlign: 'right',
    marginTop: 2,
  },
  meta: {
    fontFamily: fonts.pixel,
    fontSize: 14,
    lineHeight: 18,
    color: colors.textMuted,
    textAlign: 'right',
    marginTop: 2,
  },
});

export default PixelListItem;
