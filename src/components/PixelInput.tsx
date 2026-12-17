import React from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from 'react-native';
import { colors, fonts, metrics } from '../theme';

interface Props extends TextInputProps {
  label: string;
  containerStyle?: ViewStyle;
}

/**
 * Labeled 8-bit text field: pixel label above a hard-bordered input frame.
 * All TextInput props (value, onChangeText, keyboardType, multiline…) pass
 * through unchanged, so form behavior stays identical.
 */
const PixelInput: React.FC<Props> = ({ label, containerStyle, style, ...rest }) => (
  <View style={containerStyle}>
    <Text style={styles.label}>{label}</Text>
    <View style={styles.frame}>
      <TextInput
        {...rest}
        placeholderTextColor={colors.textMuted}
        style={[styles.input, style]}
      />
    </View>
  </View>
);

const styles = StyleSheet.create({
  label: {
    fontFamily: fonts.pixel,
    fontSize: 18,
    lineHeight: 22,
    color: colors.text,
    textAlign: 'right',
    marginBottom: 4,
  },
  frame: {
    borderWidth: metrics.border,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    minHeight: metrics.minTap,
    justifyContent: 'center',
  },
  input: {
    fontFamily: fonts.pixel,
    fontSize: 18,
    lineHeight: 22,
    color: colors.text,
    paddingHorizontal: 10,
    paddingVertical: 8,
    textAlign: 'right',
  },
});

export default PixelInput;
