import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fonts, metrics } from '../theme';
import { IconName } from '../theme/icons';
import PixelIcon from './PixelIcon';

export interface PixelTab {
  key: string;
  label: string;
  icon: IconName;
}

interface Props {
  tabs: PixelTab[];
  active: string;
  onChange: (key: string) => void;
}

/** Bottom navigation: chunky tabs, active one filled gold. */
const PixelTabs: React.FC<Props> = ({ tabs, active, onChange }) => (
  <View style={styles.bar}>
    {tabs.map((tab, i) => {
      const isActive = tab.key === active;
      return (
        <Pressable
          key={tab.key}
          accessibilityRole="tab"
          accessibilityLabel={`نمایش ${tab.label}`}
          accessibilityState={{ selected: isActive }}
          onPress={() => onChange(tab.key)}
          style={[
            styles.tab,
            i < tabs.length - 1 && styles.tabDivider,
            isActive && styles.tabActive,
          ]}>
          <PixelIcon
            name={tab.icon}
            size={20}
            color={isActive ? colors.text : colors.textMuted}
          />
          <Text style={[styles.label, isActive && styles.labelActive]}>{tab.label}</Text>
        </Pressable>
      );
    })}
  </View>
);

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row-reverse',
    borderTopWidth: metrics.border,
    borderTopColor: colors.border,
    backgroundColor: colors.surface,
  },
  tab: {
    flex: 1,
    minHeight: 60,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  tabDivider: { borderLeftWidth: metrics.border, borderLeftColor: colors.border },
  tabActive: { backgroundColor: colors.accentBright },
  label: { fontFamily: fonts.pixel, fontSize: 18, lineHeight: 22, color: colors.textMuted },
  labelActive: { color: colors.text },
});

export default PixelTabs;
