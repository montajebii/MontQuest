import React, { useCallback, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import PixelIcon from './PixelIcon';
import { colors, fonts, metrics } from '../theme';

export interface SearchHit {
  name: string;
  latitude: number;
  longitude: number;
}

interface Props {
  /** Called with the chosen result — the parent flies the camera there. */
  onPick: (hit: SearchHit) => void;
}

/**
 * Place search over the free Nominatim (OpenStreetMap) API. Runs on
 * submit only (Nominatim's usage policy forbids autocomplete-style
 * request storms). Results are capped at 5.
 */
const MapSearch = ({ onPick }: Props) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchHit[]>([]);
  const [busy, setBusy] = useState(false);

  const runSearch = useCallback(async () => {
    const q = query.trim();
    if (!q || busy) {return;}
    setBusy(true);
    setResults([]);
    try {
      const url =
        'https://nominatim.openstreetmap.org/search?format=json&limit=5&q=' +
        encodeURIComponent(q);
      const response = await fetch(url, {
        headers: { 'User-Agent': 'MontQuest/1.0 (offline quest game)' },
      });
      if (!response.ok) {throw new Error(`nominatim ${response.status}`);}
      const json = (await response.json()) as Array<{
        display_name: string;
        lat: string;
        lon: string;
      }>;
      setResults(
        json.map((hit) => ({
          name: hit.display_name,
          latitude: parseFloat(hit.lat),
          longitude: parseFloat(hit.lon),
        })),
      );
    } catch {
      setResults([]);
    } finally {
      setBusy(false);
    }
  }, [query, busy]);

  return (
    <View style={styles.wrap} pointerEvents="box-none">
      <View style={styles.bar}>
        <TextInput
          style={styles.input}
          value={query}
          onChangeText={setQuery}
          placeholder="جستجوی مکان…"
          placeholderTextColor={colors.textMuted}
          returnKeyType="search"
          onSubmitEditing={runSearch}
          accessibilityLabel="جستجوی مکان روی نقشه"
        />
        <TouchableOpacity
          style={styles.goBtn}
          accessibilityRole="button"
          accessibilityLabel="اجرای جستجو"
          onPress={runSearch}>
          {busy ? (
            <Text style={styles.busyTxt}>…</Text>
          ) : (
            <PixelIcon name="search" size={20} />
          )}
        </TouchableOpacity>
      </View>
      {results.length > 0 && (
        <ScrollView style={styles.results} nestedScrollEnabled>
          {results.map((hit, i) => (
            <TouchableOpacity
              key={`${hit.latitude},${hit.longitude},${i}`}
              style={styles.resultRow}
              accessibilityRole="button"
              accessibilityLabel={`پرواز به ${hit.name}`}
              onPress={() => {
                setResults([]);
                onPick(hit);
              }}>
              <Text style={styles.resultTxt} numberOfLines={2}>
                {hit.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: { position: 'absolute', top: 8, left: 8, right: 8 },
  bar: {
    flexDirection: 'row-reverse',
    backgroundColor: colors.surface,
    borderWidth: metrics.border,
    borderColor: colors.border,
    minHeight: metrics.minTap,
  },
  input: {
    flex: 1,
    color: colors.text,
    fontFamily: fonts.pixel,
    fontSize: 18,
    paddingHorizontal: 10,
    paddingVertical: 8,
    textAlign: 'right',
  },
  goBtn: {
    width: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRightWidth: metrics.borderThin,
    borderRightColor: colors.border,
    backgroundColor: colors.accentBright,
  },
  busyTxt: {
    fontFamily: fonts.pixel,
    fontSize: 22,
    color: colors.text,
  },
  results: {
    marginTop: 4,
    maxHeight: 180,
    backgroundColor: colors.surface,
    borderWidth: metrics.border,
    borderColor: colors.border,
  },
  resultRow: {
    minHeight: metrics.minTap,
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderBottomWidth: 2,
    borderBottomColor: colors.borderSoft,
  },
  resultTxt: {
    color: colors.text,
    fontFamily: fonts.pixel,
    fontSize: 16,
    lineHeight: 20,
    textAlign: 'right',
  },
});

export default MapSearch;
