import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import PixelButton from '../components/PixelButton';
import PixelIcon from '../components/PixelIcon';
import XPBar from '../components/XPBar';
import { moveAppToBackground } from '../utils/appLifecycle';
import { stopTracking } from '../services/locationService';
import { colors, fonts, metrics } from '../theme';

/**
 * Home (spec §4): Play / Options / Exit.
 * Exit = stop tracking completely + send the app to the background
 * (spec §7). Tracking resumes on the next open unless disabled in Options
 * (GameContext handles the STOPPED → IDLE transition).
 */
const HomeScreen = ({ navigation }: any) => {
  const handleExit = async () => {
    try {
      await stopTracking();
    } catch {}
    moveAppToBackground();
  };

  return (
    <View style={styles.screen}>
      <View style={styles.hero}>
        <View style={styles.crest}>
          <PixelIcon name="sword" size={40} />
        </View>
        <Text style={styles.logo}>منت‌کوئست</Text>
        <Text style={styles.logoLatin}>MONTQUEST</Text>
        <Text style={styles.tagline}>دفترچهٔ کوئست ۸-بیتی</Text>
      </View>

      <XPBar />

      <View style={styles.menu}>
        <PixelButton
          variant="primary"
          icon="sword"
          title="شروع بازی"
          onPress={() => navigation.navigate('Map')}
        />
        <PixelButton
          icon="star"
          title="پروفایل"
          accessibilityLabel="مشاهدهٔ پروفایل و آواتار قهرمان"
          onPress={() => navigation.navigate('Profile')}
        />
        <PixelButton
          icon="gear"
          title="تنظیمات"
          onPress={() => navigation.navigate('Settings')}
        />
        <PixelButton
          variant="ghost"
          icon="cross"
          title="خروج"
          onPress={handleExit}
        />
      </View>

      <Text style={styles.footer}>v۰٫۹٫۰ · ساختهٔ M0NT</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bg,
    paddingHorizontal: 20,
    paddingTop: 32,
    paddingBottom: 16,
    gap: 16,
  },
  hero: { alignItems: 'center', gap: 4, marginBottom: 4 },
  crest: {
    width: 56,
    height: 56,
    borderWidth: metrics.border,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  logo: {
    fontFamily: fonts.pixel,
    fontSize: 52,
    lineHeight: 56,
    letterSpacing: 2,
    color: colors.text,
    textAlign: 'center',
    textShadowColor: colors.accentBright,
    textShadowOffset: { width: 4, height: 4 },
    textShadowRadius: 0,
  },
  logoLatin: {
    fontFamily: fonts.pixel,
    fontSize: 18,
    lineHeight: 22,
    letterSpacing: 8,
    color: colors.accent,
    textAlign: 'center',
  },
  tagline: {
    fontFamily: fonts.pixel,
    fontSize: 16,
    lineHeight: 20,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: 2,
  },
  menu: { gap: 10, marginTop: 4 },
  footer: {
    marginTop: 'auto',
    fontFamily: fonts.pixel,
    fontSize: 14,
    lineHeight: 18,
    color: colors.textMuted,
    textAlign: 'center',
  },
});

export default HomeScreen;
