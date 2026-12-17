import React, { useCallback, useState } from 'react';
import { Alert, Linking, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import PixelButton from '../components/PixelButton';
import PixelChip, { PixelChipTone } from '../components/PixelChip';
import PixelIcon from '../components/PixelIcon';
import PixelInput from '../components/PixelInput';
import PixelPanel from '../components/PixelPanel';
import PixelToggle from '../components/PixelToggle';
import { setSetting } from '../db/settings';
import {
  getCheckIntervalMinutes,
  getDefaultRadiusMeters,
  getPermissionSummary,
  isTrackingEnabled,
  PermissionSummary,
  requestBackgroundPermission,
  startTracking,
  stopTracking,
} from '../services/locationService';
import {
  isSoundEnabled,
  playSfx,
  setSoundEnabled,
} from '../services/soundService';
import {
  DEFAULT_GEOFENCE_RADIUS_M,
  DEFAULT_TRACKING_INTERVAL_MINUTES,
  SETTING_CHECK_INTERVAL_MINUTES,
  SETTING_DEFAULT_RADIUS_METERS,
  SETTING_TRACKING_ENABLED,
} from '../utils/constants';
import { colors, fonts } from '../theme';

const PERMISSION_STATUS: Record<
  PermissionSummary['location'],
  { label: string; tone: PixelChipTone }
> = {
  always: { label: 'همیشه', tone: 'ok' },
  when_in_use: { label: 'فقط هنگام استفاده', tone: 'warn' },
  denied: { label: 'رد شده', tone: 'bad' },
  unknown: { label: 'نامشخص', tone: 'neutral' },
};

/**
 * Options screen (spec §4 / Should-have 1-3, 6): check interval, default
 * geofence radius, tracking On/Off + live status, permissions and battery
 * guidance. Values persist to the `settings` table.
 */
const SettingsScreen = () => {
  const [interval, setIntervalValue] = useState(
    String(DEFAULT_TRACKING_INTERVAL_MINUTES),
  );
  const [radius, setRadiusValue] = useState(String(DEFAULT_GEOFENCE_RADIUS_M));
  const [trackingEnabled, setTrackingEnabled] = useState(true);
  const [soundOn, setSoundOn] = useState(true);
  const [summary, setSummary] = useState<PermissionSummary | null>(null);

  const reload = useCallback(async () => {
    setIntervalValue(String(await getCheckIntervalMinutes()));
    setRadiusValue(String(await getDefaultRadiusMeters()));
    setTrackingEnabled(await isTrackingEnabled());
    setSoundOn(await isSoundEnabled());
    setSummary(await getPermissionSummary());
  }, []);

  useFocusEffect(
    useCallback(() => {
      reload().catch(() => {});
    }, [reload]),
  );

  const handleSave = async () => {
    const n = parseInt(interval, 10);
    if (!Number.isFinite(n) || n < 1) {
      Alert.alert('خطا', 'بازهٔ بررسی باید عددی ≥ ۱ دقیقه باشد');
      return;
    }
    const r = parseFloat(radius);
    if (!Number.isFinite(r) || r <= 0) {
      Alert.alert('خطا', 'شعاع پیش‌فرض باید عددی مثبت باشد');
      return;
    }
    await setSetting(SETTING_CHECK_INTERVAL_MINUTES, String(n));
    await setSetting(SETTING_DEFAULT_RADIUS_METERS, String(r));
    Alert.alert(
      'ذخیره شد',
      'بازهٔ بررسی از چرخهٔ بعدی اعمال می‌شود؛ شعاع پیش‌فرض روی کوئست‌های جدید اعمال می‌شود.',
    );
    await reload();
  };

  const handleToggleTracking = async () => {
    const next = !trackingEnabled;
    try {
      if (next) {
        await startTracking();
      } else {
        await stopTracking();
      }
      await setSetting(SETTING_TRACKING_ENABLED, String(next));
      setTrackingEnabled(next);
      setSummary(await getPermissionSummary());
    } catch (e) {
      Alert.alert('خطا', 'تغییر وضعیت ردیابی ناموفق بود.');
    }
  };

  const handleToggleSound = async () => {
    const next = !soundOn;
    try {
      await setSoundEnabled(next);
      setSoundOn(next);
      if (next) {
        playSfx('reward').catch(() => {}); // instant audible feedback
      }
    } catch (e) {
      Alert.alert('خطا', 'تغییر وضعیت صدا ناموفق بود.');
    }
  };

  const handleRequestPermission = async () => {
    const ok = await requestBackgroundPermission();
    if (!ok) {
      Alert.alert(
        'مجوز پس‌زمینه لازم است',
        'برای اطلاع‌رسانی کوئست‌ها در پس‌زمینه، مجوز موقعیت «همیشه» را در تنظیمات سیستم فعال کنید.',
        [
          { text: 'باز کردن تنظیمات', onPress: () => Linking.openSettings() },
          { text: 'بستن', style: 'cancel' },
        ],
      );
    }
    setSummary(await getPermissionSummary());
  };

  const locationStatus = PERMISSION_STATUS[summary?.location ?? 'unknown'];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled">
      <PixelPanel variant="raised" contentStyle={styles.statusPanel}>
        <View style={styles.statusRow}>
          <PixelIcon name="target" size={20} />
          <Text style={styles.statusLabel}>وضعیت ردیابی</Text>
          <PixelChip
            tone={summary?.trackingEnabled ? 'ok' : 'bad'}
            icon={summary?.trackingEnabled ? 'check' : 'cross'}
            label={summary?.trackingEnabled ? 'در حال بررسی' : 'متوقف'}
          />
        </View>
        <View style={styles.statusDivider} />
        <View style={styles.statusRow}>
          <PixelIcon name="pin" size={20} />
          <Text style={styles.statusLabel}>مجوز موقعیت</Text>
          <PixelChip tone={locationStatus.tone} label={locationStatus.label} />
        </View>
        {summary?.location === 'when_in_use' && (
          <Text style={styles.statusHint}>
            پس‌زمینه کار نمی‌کند! برای اطلاع‌رسانی در پس‌زمینه مجوز «همیشه» لازم است.
          </Text>
        )}
      </PixelPanel>

      <Text style={styles.section}>تنظیمات پایش</Text>
      <PixelInput
        label="بازهٔ بررسی موقعیت (دقیقه)"
        value={interval}
        onChangeText={setIntervalValue}
        keyboardType="numeric"
      />
      <PixelInput
        label="شعاع پیش‌فرض ژئوفنس (متر)"
        value={radius}
        onChangeText={setRadiusValue}
        keyboardType="numeric"
      />

      <PixelButton variant="primary" icon="check" title="ذخیرهٔ تنظیمات" onPress={handleSave} />

      <PixelToggle
        icon="target"
        label="ردیابی موقعیت"
        value={trackingEnabled}
        onToggle={handleToggleTracking}
      />
      <PixelToggle
        icon="sound"
        label="افکت‌های صوتی"
        value={soundOn}
        onToggle={handleToggleSound}
        accessibilityLabel={
          soundOn ? 'خاموش کردن افکت‌های صوتی' : 'روشن کردن افکت‌های صوتی'
        }
      />

      <PixelButton
        icon="pin"
        title="درخواست مجوز پس‌زمینه"
        onPress={handleRequestPermission}
      />

      <Text style={styles.section}>راهنمای باتری و محدودیت‌ها</Text>
      <PixelPanel variant="sunken" shadow="none" contentStyle={styles.helpPanel}>
        <Text style={styles.help}>
          برخی برندها (شیائومی، سامسونگ، هواوی و…) سرویس‌های پس‌زمینه را متوقف
          می‌کنند. برای عملکرد پایدار: اپ را از «بهینه‌سازی باتری» مستثنا کنید،
          «شروع خودکار (Autostart)» را فعال کنید و نوتیفیکیشن اپ را قفل نکنید.
          در iOS اگر اپ توسط سیستم kill شود، اطلاع‌رسانی پس‌زمینه تضمین‌شده نیست.
        </Text>
      </PixelPanel>
      <PixelButton
        variant="ghost"
        title="باز کردن تنظیمات سیستم"
        onPress={() => Linking.openSettings()}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 16, gap: 12, paddingBottom: 32 },
  statusPanel: { padding: 10, gap: 6 },
  statusRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 8,
  },
  statusLabel: {
    fontFamily: fonts.pixel,
    fontSize: 18,
    lineHeight: 22,
    color: colors.text,
    flex: 1,
    textAlign: 'right',
  },
  statusDivider: {
    height: 2,
    backgroundColor: colors.borderSoft,
    marginVertical: 2,
  },
  statusHint: {
    fontFamily: fonts.body,
    fontSize: 12,
    lineHeight: 18,
    color: colors.danger,
    textAlign: 'right',
  },
  section: {
    fontFamily: fonts.pixel,
    fontSize: 20,
    lineHeight: 24,
    color: colors.text,
    marginTop: 8,
    textAlign: 'right',
  },
  helpPanel: { padding: 10 },
  help: {
    fontFamily: fonts.body,
    fontSize: 12,
    lineHeight: 20,
    color: colors.textSoft,
    textAlign: 'right',
  },
});

export default SettingsScreen;
