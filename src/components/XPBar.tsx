import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useGame } from '../state/GameContext';
import { xpForLevel } from '../utils/leveling';
import { faDigits } from '../utils/numbers';
import { colors, fonts, metrics } from '../theme';
import PixelBar from './PixelBar';
import PixelIcon from './PixelIcon';

/** TopBar: Coins | Level | XP progress (spec §4 MapScreen / HomeScreen). */
const XPBar: React.FC = () => {
  const { profile } = useGame();
  if (!profile) {return null;}
  const need = xpForLevel(profile.level);
  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        <View style={styles.stat}>
          <PixelIcon name="coin" size={16} />
          <Text style={styles.value}>{faDigits(profile.coins)}</Text>
        </View>
        <View style={styles.levelChip}>
          <Text style={styles.levelTxt}>Lv {faDigits(profile.level)}</Text>
        </View>
        <Text style={styles.xp}>
          {faDigits(profile.current_xp)}/{faDigits(need)} XP
        </Text>
      </View>
      <PixelBar
        value={profile.current_xp}
        max={need}
        segments={10}
        color={colors.success}
        height={14}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: {
    padding: 6,
    backgroundColor: colors.surface,
    borderWidth: metrics.border,
    borderColor: colors.border,
    gap: 4,
  },
  row: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  stat: { flexDirection: 'row-reverse', alignItems: 'center', gap: 4 },
  value: { fontFamily: fonts.pixel, fontSize: 18, lineHeight: 20, color: colors.accentInk },
  levelChip: {
    backgroundColor: colors.text,
    paddingHorizontal: 6,
    paddingVertical: 1,
  },
  levelTxt: {
    fontFamily: fonts.pixel,
    fontSize: 16,
    lineHeight: 20,
    color: colors.textInverse,
  },
  xp: { fontFamily: fonts.pixel, fontSize: 16, lineHeight: 20, color: colors.textSoft },
});

export default XPBar;
