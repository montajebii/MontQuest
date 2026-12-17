import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import PixelButton from './PixelButton';
import PixelChip from './PixelChip';
import PixelDialog from './PixelDialog';
import PixelIcon from './PixelIcon';
import EdgeFlashOverlay from './EdgeFlashOverlay';
import { useProximityMonitor } from '../hooks/useProximityMonitor';
import { COINS_PER_QUEST, XP_PER_QUEST } from '../utils/constants';
import { faDigits } from '../utils/numbers';
import { colors, fonts } from '../theme';

/**
 * App-level "nearby quest" UX (spec §4/§6): blinking edge overlay + the
 * confirmation dialog. Mounted once in App (inside GameProvider) so it is
 * reachable from every screen, not just the map.
 */
const NearbyQuestOverlay = () => {
  const {
    nearbyQuest,
    isDialogVisible,
    confirmEnabled,
    edgeFlash,
    confirm,
    notNow,
  } = useProximityMonitor();

  return (
    <>
      <EdgeFlashOverlay visible={edgeFlash} />
      <PixelDialog
        visible={isDialogVisible}
        title="کوئست نزدیک!"
        icon="warning"
        tone="gold"
        onRequestClose={notNow}>
        <View style={styles.questHead}>
          <PixelIcon name="pin" size={24} />
          <Text
            style={styles.questTitle}
            accessibilityLiveRegion="polite"
            numberOfLines={2}>
            {nearbyQuest?.title}
          </Text>
        </View>

        <Text style={styles.question}>آیا کار این کوئست را انجام دادید؟</Text>

        <View style={styles.rewards}>
          <PixelChip
            tone="gold"
            icon="coin"
            label={`+${faDigits(COINS_PER_QUEST)} سکه`}
          />
          <PixelChip tone="ok" icon="star" label={`+${faDigits(XP_PER_QUEST)} XP`} />
        </View>

        <PixelButton
          variant="primary"
          icon="check"
          title={confirmEnabled ? 'تأیید' : 'کمی صبر…'}
          accessibilityLabel="تأیید انجام کوئست و دریافت جایزه"
          disabled={!confirmEnabled}
          onPress={confirm}
        />
        <PixelButton
          variant="ghost"
          title="فعلاً نه"
          accessibilityLabel="رد کردن کوئست، یادآوری بعد از دو دقیقه"
          onPress={notNow}
        />
      </PixelDialog>
    </>
  );
};

const styles = StyleSheet.create({
  questHead: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 6,
  },
  questTitle: {
    fontFamily: fonts.pixel,
    fontSize: 24,
    lineHeight: 28,
    color: colors.text,
    flex: 1,
    textAlign: 'right',
  },
  question: {
    fontFamily: fonts.pixel,
    fontSize: 18,
    lineHeight: 22,
    color: colors.textSoft,
    textAlign: 'right',
  },
  rewards: { flexDirection: 'row-reverse', gap: 8 },
});

export default NearbyQuestOverlay;
