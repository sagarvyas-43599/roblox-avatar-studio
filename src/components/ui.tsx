import React from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { colors, pageHorizontalPadding } from '../constants/theme';
import { useAppState } from '../state/AppContext';

export function AppFrame({ children }: { children: React.ReactNode }) {
  const { storageError } = useAppState();
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right', 'bottom']}>
      <StatusBar style="light" />
      <View style={styles.frame}>
        {storageError ? (
          <Text accessibilityRole="alert" style={styles.storageNotice}>{storageError}</Text>
        ) : null}
        <View style={styles.content}>{children}</View>
      </View>
    </SafeAreaView>
  );
}

export function ScreenHeader({
  title,
  subtitle,
  onBack,
  trailing,
}: {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  trailing?: React.ReactNode;
}) {
  return (
    <View style={styles.header}>
      {onBack ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          onPress={onBack}
          style={styles.backButton}
        >
          <Text style={styles.backText}>‹</Text>
        </Pressable>
      ) : null}
      <View style={styles.headerCopy}>
        <Text style={[styles.headerTitle, onBack && styles.headerTitleCentered]}>{title}</Text>
        {subtitle ? (
          <Text style={[styles.headerSubtitle, onBack && styles.headerSubtitleCentered]}>{subtitle}</Text>
        ) : null}
      </View>
      {trailing ?? (onBack ? <View style={styles.backSpacer} /> : null)}
    </View>
  );
}

export function AppScroll({
  children,
  contentStyle,
}: {
  children: React.ReactNode;
  contentStyle?: ViewStyle;
}) {
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[styles.scrollContent, contentStyle]}
      keyboardShouldPersistTaps="handled"
    >
      {children}
    </ScrollView>
  );
}

export function SectionTitle({
  title,
  action,
  onAction,
}: {
  title: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <View style={styles.sectionTitleRow}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {action && onAction ? (
        <Pressable onPress={onAction} accessibilityRole="button">
          <Text style={styles.sectionAction}>{action} ›</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

export function PrimaryButton({
  label,
  onPress,
  secondary = false,
  compact = false,
  style,
}: {
  label: string;
  onPress: () => void;
  secondary?: boolean;
  compact?: boolean;
  style?: ViewStyle;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={[
        styles.primaryButton,
        secondary && styles.secondaryButton,
        compact && styles.compactButton,
        style,
      ]}
    >
      <Text style={[styles.primaryButtonText, secondary && styles.secondaryButtonText]}>
        {label}
      </Text>
    </Pressable>
  );
}

export function Surface({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: ViewStyle;
}) {
  return <View style={[styles.surface, style]}>{children}</View>;
}

export function Tag({ label, color = colors.purpleLight }: { label: string; color?: string }) {
  return (
    <View style={[styles.tag, { borderColor: `${color}66`, backgroundColor: `${color}1A` }]}>
      <Text style={[styles.tagText, { color }]}>{label}</Text>
    </View>
  );
}

export const uiStyles = StyleSheet.create({
  muted: { color: colors.muted, fontSize: 13, lineHeight: 19 },
  row: { flexDirection: 'row', alignItems: 'center' },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
  },
  screenTop: { paddingHorizontal: pageHorizontalPadding, paddingTop: 16 },
});

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  frame: {
    flex: 1,
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
    backgroundColor: colors.background,
  },
  content: { flex: 1 },
  scrollContent: {
    paddingHorizontal: pageHorizontalPadding,
    paddingTop: 16,
    paddingBottom: 28,
    gap: 20,
  },
  header: {
    minHeight: 54,
    paddingHorizontal: pageHorizontalPadding,
    paddingTop: 10,
    paddingBottom: 7,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  backButton: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    backgroundColor: '#5420A3',
  },
  backText: { color: colors.text, fontSize: 31, lineHeight: 33, marginTop: -4 },
  headerCopy: { flex: 1 },
  headerTitle: { color: colors.text, fontSize: 21, fontWeight: '800', letterSpacing: 0.1 },
  headerSubtitle: { color: colors.muted, fontSize: 12, marginTop: 3 },
  headerTitleCentered: { textAlign: 'center' },
  headerSubtitleCentered: { textAlign: 'center' },
  backSpacer: { width: 38 },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: -8,
  },
  sectionTitle: { color: colors.text, fontWeight: '800', fontSize: 17 },
  sectionAction: { color: colors.purpleLight, fontSize: 12, fontWeight: '700' },
  primaryButton: {
    minHeight: 46,
    paddingHorizontal: 18,
    borderRadius: 15,
    backgroundColor: colors.purple,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: { color: '#FFFFFF', fontSize: 14, fontWeight: '800' },
  secondaryButton: { backgroundColor: colors.surfaceRaised, borderWidth: 1, borderColor: colors.border },
  secondaryButtonText: { color: colors.text },
  compactButton: { minHeight: 38, borderRadius: 13, paddingHorizontal: 13 },
  surface: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 18,
  },
  storageNotice: {
    color: '#FFD4D4',
    backgroundColor: '#54252D',
    borderBottomWidth: 1,
    borderBottomColor: '#8C3943',
    paddingHorizontal: 15,
    paddingVertical: 9,
    fontSize: 11,
    lineHeight: 16,
  },
  tag: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  tagText: { fontSize: 9, fontWeight: '800', letterSpacing: 0.5 },
});
