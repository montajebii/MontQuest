import React, { Component, ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import PixelButton from './PixelButton';
import PixelIcon from './PixelIcon';
import PixelPanel from './PixelPanel';
import { colors, fonts } from '../theme';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

/**
 * Crash guard (device-QA fix): catches render errors anywhere below the
 * navigator (e.g. malformed legacy DB rows) and shows a recoverable
 * pixel-styled screen instead of the red crash screen. The error is
 * logged to the console for adb logcat reporting.
 */
class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): Partial<State> {
    return { hasError: true, message: error.message };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('[MontQuest] render crash:', error.message, info.componentStack);
  }

  handleRetry = () => {
    this.setState({ hasError: false, message: '' });
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }
    return (
      <View style={styles.container}>
        <PixelPanel variant="paper" shadow="md" contentStyle={styles.panel}>
          <PixelIcon name="skull" size={40} color={colors.danger} />
          <Text style={styles.title}>آخ! خطای غیرمنتظره</Text>
          <Text style={styles.message} numberOfLines={4}>
            {this.state.message}
          </Text>
          <Text style={styles.hint}>
            این خطا در logcat ثبت شده — با اجرای دوباره اپ یا دکمهٔ زیر ادامه دهید.
          </Text>
          <PixelButton
            variant="danger"
            icon="check"
            title="تلاش مجدد"
            accessibilityLabel="تلاش مجدد برای رندر صفحه"
            onPress={this.handleRetry}
            style={styles.retryBtn}
          />
        </PixelPanel>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  panel: { alignSelf: 'stretch', alignItems: 'center', padding: 16, gap: 10 },
  title: {
    color: colors.danger,
    fontFamily: fonts.pixel,
    fontSize: 24,
    lineHeight: 28,
    textAlign: 'center',
  },
  message: {
    color: colors.text,
    fontFamily: fonts.pixel,
    fontSize: 16,
    lineHeight: 20,
    textAlign: 'center',
  },
  hint: {
    color: colors.textMuted,
    fontFamily: fonts.pixel,
    fontSize: 14,
    lineHeight: 18,
    textAlign: 'center',
  },
  retryBtn: { alignSelf: 'stretch' },
});

export default ErrorBoundary;
