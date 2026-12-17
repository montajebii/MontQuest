import React, { ReactNode } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fonts, metrics } from '../theme';
import { IconName } from '../theme/icons';
import PixelIcon from './PixelIcon';
import PixelPanel from './PixelPanel';

interface Props {
  visible: boolean;
  title: string;
  icon?: IconName;
  onRequestClose?: () => void;
  /** Shows a close (×) button in the title bar. */
  onClose?: () => void;
  children: ReactNode;
  tone?: 'default' | 'danger' | 'gold';
}

const TONE_HEAD: Record<
  NonNullable<Props['tone']>,
  { background: string; text: string }
> = {
  default: { background: colors.text, text: colors.textInverse },
  danger: { background: colors.dangerBright, text: colors.text },
  gold: { background: colors.accentBright, text: colors.text },
};

/**
 * 8-bit dialog: dimmed backdrop + bordered panel with an ink title bar.
 * Behavior mirrors the old inline Modals (back button closes, no
 * backdrop-dismiss so a quest confirm can never be lost to a stray tap).
 */
const PixelDialog: React.FC<Props> = ({
  visible,
  title,
  icon,
  onRequestClose,
  onClose,
  children,
  tone = 'default',
}) => {
  const head = TONE_HEAD[tone];
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onRequestClose}>
      <View style={styles.backdrop}>
        <PixelPanel
          variant="paper"
          shadow="md"
          style={styles.dialog}
          contentStyle={styles.dialogContent}>
          <View style={[styles.head, { backgroundColor: head.background }]}>
            <View style={styles.headTitle}>
              {icon && <PixelIcon name={icon} size={20} color={head.text} />}
              <Text style={[styles.headTxt, { color: head.text }]} numberOfLines={1}>
                {title}
              </Text>
            </View>
            {onClose && (
              <Pressable
                onPress={onClose}
                accessibilityRole="button"
                accessibilityLabel="بستن"
                hitSlop={8}
                style={styles.closeBtn}>
                <PixelIcon name="cross" size={16} color={head.text} />
              </Pressable>
            )}
          </View>
          <View style={styles.body}>{children}</View>
        </PixelPanel>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'center',
    padding: 20,
  },
  dialog: { width: '100%' },
  dialogContent: { backgroundColor: colors.bg },
  head: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderBottomWidth: metrics.border,
    borderBottomColor: colors.border,
  },
  headTitle: { flexDirection: 'row-reverse', alignItems: 'center', gap: 6, flexShrink: 1 },
  headTxt: {
    fontFamily: fonts.pixel,
    fontSize: 20,
    lineHeight: 24,
    letterSpacing: 0.5,
  },
  closeBtn: { padding: 4 },
  body: { padding: 12, gap: 8 },
});

export default PixelDialog;
