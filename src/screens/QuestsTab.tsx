import React, { useCallback, useState } from 'react';
import {
  Alert,
  FlatList,
  Share,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import PixelButton from '../components/PixelButton';
import PixelChip from '../components/PixelChip';
import PixelDialog from '../components/PixelDialog';
import PixelIcon from '../components/PixelIcon';
import PixelListItem from '../components/PixelListItem';
import PixelPanel from '../components/PixelPanel';
import {
  deleteQuest,
  getActiveQuests,
  getQuestHistoryWithTitles,
} from '../db/quests';
import {
  completeQuestAndReward,
  onQuestCompleted,
} from '../services/rewardService';
import { removeQuestGeofence, syncGeofences } from '../services/locationService';
import { useGame } from '../state/GameContext';
import { buildHistoryCsv } from '../utils/csv';
import { COINS_PER_QUEST, XP_PER_QUEST } from '../utils/constants';
import { faDigits } from '../utils/numbers';
import { colors, fonts } from '../theme';
import { Quest, QuestHistoryEntry } from '../types';

interface Props {
  navigation: any;
  /** Notify the parent (MapScreen) so map markers stay in sync. */
  onChanged?: () => void;
}

/**
 * Hermes may not support the fa-IR Intl locale on every device — a throw
 * here was the prime QuestsTab crash suspect. Fall back to ISO formatting.
 */
const formatDate = (ts: number): string => {
  const date = new Date(ts);
  if (Number.isNaN(date.getTime())) {return '—';}
  try {
    return date.toLocaleString('fa-IR');
  } catch {
    return date.toISOString();
  }
};

const InfoRow: React.FC<{ label: string; value?: string }> = ({ label, value }) => (
  <View style={styles.infoRow}>
    <Text style={styles.infoKey}>{label}</Text>
    <Text style={styles.infoVal}>{value ?? '—'}</Text>
  </View>
);

/**
 * Quests tab (spec §4/§3-15): live quests + completed history.
 * Tapping a live quest opens the detail dialog with manual completion
 * (same +10/+25 reward, per user decision) and delete (active quests only).
 */
const QuestsTab = ({ navigation, onChanged }: Props) => {
  const { refreshProfile } = useGame();
  const [live, setLive] = useState<Quest[]>([]);
  const [history, setHistory] = useState<QuestHistoryEntry[]>([]);
  const [selected, setSelected] = useState<Quest | null>(null);

  const load = useCallback(async () => {
    try {
      setLive(await getActiveQuests());
      setHistory(await getQuestHistoryWithTitles());
    } catch (e) {
      // Never crash the tab on a DB hiccup (legacy rows, migration race).
      console.error('[MontQuest] quests tab load failed:', e);
      setLive([]);
      setHistory([]);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      load().catch(() => {});
      // Keep live/history fresh when a quest completes via the App-level
      // confirm dialog while this tab is already visible.
      return onQuestCompleted(() => {
        load().catch(() => {});
      });
    }, [load]),
  );

  const refreshAll = useCallback(async () => {
    await load();
    onChanged?.();
  }, [load, onChanged]);

  const handleComplete = async () => {
    if (!selected) {return;}
    try {
      const reward = await completeQuestAndReward(selected.id);
      if (!reward) {
        Alert.alert('توجه', 'این کوئست قبلاً تکمیل شده است.');
      } else {
        await refreshProfile();
        await syncGeofences();
        await refreshAll();
      }
    } catch (e) {
      Alert.alert('خطا', 'ثبت پاداش انجام نشد.');
    }
    setSelected(null);
  };

  const handleDelete = async () => {
    if (!selected) {return;}
    try {
      await removeQuestGeofence(selected.id);
      await deleteQuest(selected.id);
      await syncGeofences();
      await refreshAll();
    } catch (e) {
      Alert.alert('خطا', 'حذف کوئست انجام نشد.');
    }
    setSelected(null);
  };

  /** Share quest_history as CSV (Could-have #3) — no extra permissions. */
  const handleExportCsv = useCallback(async () => {
    if (history.length === 0) {
      Alert.alert('تاریخچه خالی است', 'هنوز کوئستی تکمیل نشده تا خروجی گرفته شود.');
      return;
    }
    try {
      await Share.share({
        title: 'MontQuest — تاریخچهٔ کوئست‌ها',
        message: buildHistoryCsv(history),
      });
    } catch (e) {
      Alert.alert('خطا', 'اشتراک‌گذاری خروجی CSV انجام نشد.');
    }
  }, [history]);

  const renderLive = ({ item }: { item: Quest }) => (
    <PixelListItem
      icon="pin"
      title={item.title}
      subtitle={item.task}
      meta={`شعاع ${faDigits(item.radius)} متر · ${item.latitude.toFixed(4)}, ${item.longitude.toFixed(4)}`}
      accessibilityLabel={`کوئست ${item.title} — مشاهدهٔ جزئیات`}
      onPress={() => setSelected(item)}
      style={styles.listItem}
    />
  );

  const renderHistory = ({ item }: { item: QuestHistoryEntry }) => (
    <PixelListItem
      tone="done"
      icon="check"
      title={item.title ?? 'کوئست حذف‌شده'}
      meta={`${formatDate(item.completed_at)} · ${faDigits(item.coins_awarded)} سکه · ${faDigits(item.xp_awarded)} XP`}
      trailing={<PixelIcon name="trophy" size={16} color={colors.borderSoft} />}
      style={styles.listItem}
    />
  );

  return (
    <View style={styles.container}>
      <View style={styles.toolbar}>
        <PixelButton
          variant="primary"
          icon="plus"
          title="کوئست جدید"
          onPress={() => navigation.navigate('AddQuest')}
        />
      </View>

      <View style={styles.sectionHead}>
        <PixelIcon name="pin" size={16} />
        <Text style={styles.section}>
          کوئست‌های زنده ({faDigits(live.length)})
        </Text>
      </View>
      <FlatList
        data={live}
        keyExtractor={(q) => String(q.id)}
        renderItem={renderLive}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <PixelIcon name="map" size={24} color={colors.textMuted} />
            <Text style={styles.empty}>کوئست فعالی وجود ندارد.</Text>
          </View>
        }
        style={styles.list}
        contentContainerStyle={styles.listContent}
      />

      <View style={styles.sectionHead}>
        <PixelIcon name="trophy" size={16} />
        <Text style={styles.section}>تاریخچه ({faDigits(history.length)})</Text>
        {history.length > 0 && (
          <PixelButton
            compact
            title="Export CSV"
            accessibilityLabel="خروجی گرفتن از تاریخچهٔ کوئست‌ها به‌صورت CSV"
            style={styles.csvBtn}
            onPress={handleExportCsv}
          />
        )}
      </View>
      <FlatList
        data={history}
        keyExtractor={(h) => String(h.id)}
        renderItem={renderHistory}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <PixelIcon name="clock" size={24} color={colors.textMuted} />
            <Text style={styles.empty}>هنوز کوئستی تکمیل نشده.</Text>
          </View>
        }
        style={styles.list}
        contentContainerStyle={styles.listContent}
      />

      <PixelDialog
        visible={selected !== null}
        title="جزئیات کوئست"
        icon="scroll"
        onRequestClose={() => setSelected(null)}
        onClose={() => setSelected(null)}>
        <View style={styles.dialogTitleRow}>
          <PixelIcon name="pin" size={20} />
          <Text style={styles.dialogTitle} numberOfLines={2}>
            {selected?.title ?? '—'}
          </Text>
        </View>

        <PixelPanel variant="sunken" shadow="none" contentStyle={styles.infoBox}>
          <InfoRow label="شرح" value={selected?.task} />
          <InfoRow
            label="موقعیت"
            value={
              selected
                ? `${selected.latitude.toFixed(5)}, ${selected.longitude.toFixed(5)}`
                : '—'
            }
          />
          <InfoRow
            label="شعاع"
            value={selected ? `${faDigits(selected.radius)} متر` : '—'}
          />
          <InfoRow
            label="ایجاد"
            value={selected ? formatDate(selected.created_at) : '—'}
          />
        </PixelPanel>

        <View style={styles.rewardRow}>
          <PixelChip tone="gold" icon="coin" label={`${faDigits(COINS_PER_QUEST)} سکه`} />
          <PixelChip tone="ok" icon="star" label={`${faDigits(XP_PER_QUEST)} XP`} />
        </View>

        <PixelButton
          variant="primary"
          icon="check"
          title="تکمیل دستی"
          onPress={handleComplete}
        />
        <PixelButton
          icon="gear"
          title="ویرایش"
          accessibilityLabel="ویرایش عنوان، شرح، موقعیت یا شعاع این کوئست"
          onPress={() => {
            const id = selected?.id;
            setSelected(null);
            if (id != null) {
              navigation.navigate('AddQuest', { questId: id });
            }
          }}
        />
        <PixelButton
          variant="danger"
          icon="cross"
          title="حذف کوئست"
          onPress={handleDelete}
        />
        <PixelButton variant="ghost" title="بستن" onPress={() => setSelected(null)} />
      </PixelDialog>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  toolbar: { paddingHorizontal: 12, paddingTop: 12 },
  sectionHead: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingTop: 12,
    paddingBottom: 6,
  },
  section: {
    fontFamily: fonts.pixel,
    fontSize: 18,
    lineHeight: 22,
    color: colors.text,
    flex: 1,
    textAlign: 'right',
  },
  csvBtn: { marginVertical: 0 },
  list: { flex: 1 },
  listContent: { paddingHorizontal: 12, paddingBottom: 8 },
  listItem: { marginBottom: 8 },
  emptyBox: { alignItems: 'center', gap: 6, paddingVertical: 12 },
  empty: {
    fontFamily: fonts.pixel,
    fontSize: 16,
    lineHeight: 20,
    color: colors.textMuted,
    textAlign: 'center',
  },
  dialogTitleRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 6,
  },
  dialogTitle: {
    fontFamily: fonts.pixel,
    fontSize: 22,
    lineHeight: 26,
    color: colors.text,
    flex: 1,
    textAlign: 'right',
  },
  infoBox: { padding: 8, gap: 4 },
  infoRow: { flexDirection: 'row-reverse', alignItems: 'flex-start', gap: 8 },
  infoKey: {
    fontFamily: fonts.pixel,
    fontSize: 16,
    lineHeight: 20,
    color: colors.textMuted,
    minWidth: 44,
    textAlign: 'right',
  },
  infoVal: {
    fontFamily: fonts.pixel,
    fontSize: 16,
    lineHeight: 20,
    color: colors.text,
    flex: 1,
    textAlign: 'right',
  },
  rewardRow: { flexDirection: 'row-reverse', gap: 8 },
});

export default QuestsTab;
