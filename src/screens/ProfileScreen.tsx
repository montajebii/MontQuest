import React, { useCallback } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import PixelAvatar from '../components/PixelAvatar';
import PixelButton from '../components/PixelButton';
import PixelChip from '../components/PixelChip';
import PixelIcon from '../components/PixelIcon';
import PixelPanel from '../components/PixelPanel';
import XPBar from '../components/XPBar';
import { getQuestHistoryWithTitles } from '../db/quests';
import { useGame } from '../state/GameContext';
import { AVATAR_SPRITES, getAvatarTier } from '../utils/avatars';
import { faDigits } from '../utils/numbers';
import { colors, fonts } from '../theme';
import { IconName } from '../theme/icons';

const StatRow: React.FC<{ icon: IconName; label: string; value: string }> = ({
  icon,
  label,
  value,
}) => (
  <View style={styles.statRow}>
    <PixelIcon name={icon} size={16} />
    <Text style={styles.statLabel}>{label}</Text>
    <Text style={styles.statValue}>{value}</Text>
  </View>
);

/**
 * Pixel avatar profile (Could-have #2): the hero evolves every 5 levels
 * (سرگردان → شمشیرزن → نگهبان → قهرمان → پادشاه) plus run stats.
 */
const ProfileScreen = ({ navigation }: any) => {
  const { profile, refreshProfile } = useGame();

  useFocusEffect(
    useCallback(() => {
      refreshProfile().catch(() => {});
    }, [refreshProfile]),
  );

  if (!profile) {
    return (
      <View style={styles.emptyScreen}>
        <PixelIcon name="warning" size={32} color={colors.textMuted} />
        <Text style={styles.empty}>پروفایل هنوز آماده نیست.</Text>
      </View>
    );
  }

  const tier = getAvatarTier(profile.level);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <PixelPanel variant="gold" shadow="md" contentStyle={styles.avatarFrame}>
        <PixelAvatar level={profile.level} />
      </PixelPanel>

      <Text style={styles.tier}>رده: {AVATAR_SPRITES[tier].name}</Text>
      <PixelChip tone="gold" icon="star" label={`لول ${faDigits(profile.level)}`} />
      <Text style={styles.hint}>هر ۵ لول، قهرمان شما ارتقا می‌یابد</Text>

      <PixelPanel variant="raised" contentStyle={styles.statsBox}>
        <XPBar />
        <StatRow icon="coin" label="سکه‌ها" value={faDigits(profile.coins)} />
        <StatRow icon="star" label="مجموع XP" value={faDigits(profile.total_xp)} />
        <CompletedStat />
      </PixelPanel>

      <PixelButton
        icon="back"
        title="بازگشت"
        accessibilityLabel="بازگشت به صفحهٔ اصلی"
        onPress={() => navigation.goBack()}
      />
    </ScrollView>
  );
};

const CompletedStat = () => {
  const [count, setCount] = React.useState<number | null>(null);
  useFocusEffect(
    useCallback(() => {
      getQuestHistoryWithTitles()
        .then((rows) => setCount(rows.length))
        .catch(() => setCount(null));
    }, []),
  );
  return (
    <StatRow
      icon="trophy"
      label="کوئست‌های تکمیل‌شده"
      value={count == null ? '…' : faDigits(count)}
    />
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 20, gap: 10, alignItems: 'center', paddingBottom: 32 },
  avatarFrame: { padding: 10 },
  tier: {
    fontFamily: fonts.pixel,
    fontSize: 22,
    lineHeight: 26,
    color: colors.text,
    textAlign: 'center',
  },
  hint: {
    fontFamily: fonts.pixel,
    fontSize: 14,
    lineHeight: 18,
    color: colors.textMuted,
    textAlign: 'center',
  },
  statsBox: { alignSelf: 'stretch', padding: 10, gap: 8, marginVertical: 6 },
  statRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 6,
    borderBottomWidth: 2,
    borderBottomColor: colors.borderSoft,
    paddingBottom: 4,
  },
  statLabel: {
    fontFamily: fonts.pixel,
    fontSize: 16,
    lineHeight: 20,
    color: colors.textSoft,
    flex: 1,
    textAlign: 'right',
  },
  statValue: {
    fontFamily: fonts.pixel,
    fontSize: 18,
    lineHeight: 22,
    color: colors.text,
  },
  emptyScreen: {
    flex: 1,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: 24,
  },
  empty: {
    fontFamily: fonts.pixel,
    fontSize: 18,
    color: colors.textMuted,
    textAlign: 'center',
  },
});

export default ProfileScreen;
