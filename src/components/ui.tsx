import React from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View, type TextInputProps, type ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useApp } from '../lib/store';
import type { Key } from '../lib/i18n';
export function usePalette() {
    const { profile } = useApp();
    const dark = profile.prefs.theme === 'dark';
    return dark ? { dark, bg: '#151320', card: '#211E2E', text: '#F7F4FD', muted: '#B7AFC8', primary: '#D0B9FF', onPrimary: '#281A45', soft: '#36274D', line: '#3A344A', green: '#8CE0AC', red: '#FF9DAD' } :
        { dark, bg: '#FFFFFF', card: '#FDFBFB', text: '#000000', muted: '#696969', primary: '#8B5CF6', onPrimary: '#FFFFFF', soft: '#E2D5F5', line: '#D9D9D9', green: '#15734B', red: '#DF292D' };
}
export function Screen({ children, title, back = false, right }: {
    children: React.ReactNode;
    title?: string;
    back?: boolean;
    right?: React.ReactNode;
}) {
    const c = usePalette();
    const router = useRouter();
    const { t } = useApp();
    return <SafeAreaView style={{ flex: 1, backgroundColor: c.bg }} edges={['top', 'bottom', 'left', 'right']}>
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: 22, paddingBottom: 40, minHeight: '100%' }}>
      <View style={{ width: '100%', maxWidth: 393, alignSelf: 'center', gap: 18 }}>
        {(title || back || right) && <View style={s.header}>
          <View style={{ flex: 1, gap: 8 }}>{back && <Pressable accessibilityRole="button" onPress={() => router.canGoBack() ? router.back() : router.replace('/')} style={{ minHeight: 44, justifyContent: 'center' }}><Text style={{ color: c.primary, fontWeight: '700' }}>‹ {t('back')}</Text></Pressable>}
          {title && <Text accessibilityRole="header" style={{ fontSize: 29, fontWeight: '800', color: c.text }}>{title}</Text>}</View>{right}
        </View>}
        {children}
      </View>
    </ScrollView>
  </SafeAreaView>;
}
export function Brand() {
    const c = usePalette();
    return <View style={{ alignItems: 'center', gap: 8, marginVertical: 12 }}>
  <View style={{ width: 60, height: 60, borderRadius: 18, backgroundColor: c.primary, alignItems: 'center', justifyContent: 'center' }}><Text style={{ fontSize: 34, fontWeight: '900', color: c.onPrimary }}>H</Text></View>
  <Text style={{ fontSize: 25, fontWeight: '800', color: c.text }}>Habitt</Text>
    </View>;
}
export function Card({ children, style }: {
    children: React.ReactNode;
    style?: ViewStyle;
}) { const c = usePalette(); return <View style={[{ backgroundColor: c.card, borderColor: c.line, borderWidth: 1, borderRadius: 20, padding: 18, gap: 14 }, style]}>{children}</View>; }
export function Body({ children, muted = false }: {
    children: React.ReactNode;
    muted?: boolean;
}) { const c = usePalette(); return <Text style={{ fontSize: 16, lineHeight: 24, color: muted ? c.muted : c.text }}>{children}</Text>; }
export function Heading({ children }: {
    children: React.ReactNode;
}) { const c = usePalette(); return <Text accessibilityRole="header" style={{ fontSize: 20, fontWeight: '800', color: c.text }}>{children}</Text>; }
export function Field({ label, ...props }: TextInputProps & {
    label: string;
}) { const c = usePalette(); return <View style={{ gap: 6 }}><Text style={{ fontSize: 14, fontWeight: '600', color: c.text }}>{label}</Text><TextInput {...props} accessibilityLabel={label} placeholderTextColor={c.muted} style={[{ borderWidth: 1, borderColor: c.line, backgroundColor: c.card, borderRadius: 12, padding: 14, minHeight: 52, color: c.text, fontSize: 16 }, props.multiline ? { minHeight: 96, textAlignVertical: 'top' } : null, props.style]}/></View>; }
export function Button({ label, onPress, secondary = false, danger = false, disabled = false, busy = false }: {
    label: string;
    onPress: () => void;
    secondary?: boolean;
    danger?: boolean;
    disabled?: boolean;
    busy?: boolean;
}) {
    const c = usePalette();
    const bg = secondary || danger ? c.card : c.primary;
    return <Pressable accessibilityRole="button" accessibilityState={{ disabled: disabled || busy, busy }} onPress={onPress} disabled={disabled || busy} style={({ pressed }) => ({ backgroundColor: bg, borderRadius: 12, minHeight: 52, padding: 14, alignItems: 'center', justifyContent: 'center', borderWidth: secondary || danger ? 1 : 0, borderColor: danger ? c.red : c.line, opacity: (pressed || disabled || busy) ? 0.65 : 1 })}>
    {busy ? <ActivityIndicator color={secondary ? c.primary : c.onPrimary}/> : <Text style={{ color: danger ? c.red : secondary ? c.primary : c.onPrimary, fontWeight: '700', fontSize: 16, textAlign: 'center' }}>{label}</Text>}
  </Pressable>;
}
export function Notice({ message, error = false }: {
    message: string;
    error?: boolean;
}) { const c = usePalette(); if (!message)
    return null; return <Text accessibilityRole="alert" style={{ color: error ? c.red : c.green, backgroundColor: c.card, borderRadius: 10, padding: 12, lineHeight: 21 }}>{message}</Text>; }
export function Toggle({ label, value, onChange, disabled = false }: {
    label: string;
    value: boolean;
    onChange: (v: boolean) => void;
    disabled?: boolean;
}) {
    const c = usePalette();
    return <View style={s.row}><Text style={{ color: c.text, fontSize: 16, flex: 1 }}>{label}</Text><Switch accessibilityLabel={label} value={value} onValueChange={onChange} disabled={disabled} trackColor={{ false: c.line, true: c.primary }}/></View>;
}
export function MenuRow({ label, onPress, symbol }: {
    label: string;
    onPress: () => void;
    symbol: string;
}) { const c = usePalette(); return <Pressable accessibilityRole="button" onPress={onPress} style={[s.row, { paddingVertical: 14, minHeight: 52, borderBottomWidth: 1, borderBottomColor: c.line }]}><Text style={{ fontSize: 21, color: c.primary, width: 28 }}>{symbol}</Text><Text style={{ fontSize: 16, color: c.text, fontWeight: '600', flex: 1 }}>{label}</Text><Text style={{ color: c.muted, fontSize: 22 }}>›</Text></Pressable>; }
export function useError() { const { t } = useApp(); return (e: unknown) => { if (e instanceof Error) {
    const key = e.message as Key;
    const result = t(key);
    if (result)
        return result;
} return t('error'); }; }
export const s = StyleSheet.create({ row: { flexDirection: 'row', alignItems: 'center', gap: 12 }, header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 } });
