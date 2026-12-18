// Shared presentation primitives sized from the original 393 pt Figma frames.
import React from 'react';
import { ActivityIndicator, Platform, Pressable, ScrollView, Text, TextInput, View, useWindowDimensions, type StyleProp, type TextInputProps, type TextStyle, type ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useApp } from '../lib/store';
export function useDesign() {
    const { width } = useWindowDimensions();
    const { profile } = useApp();
    const dark = profile.prefs.theme === 'dark';
    const factor = Math.min(393, Math.max(240, width)) / 393;
    const px = (value: number) => Math.round(value * factor * 100) / 100;
    const palette = dark ? {
        bg: '#151320', text: '#F7F4FD', muted: '#B7AFC8', input: '#322D3E', paper: '#252131', pink: '#2A2533', pale: '#30263F', cream: '#2C2830',
        lavender: '#6D4EA1', bar: '#533F77', track: '#453B56', purple: '#D0B9FF', accent: '#A476F3', button: '#8B5CF6', link: '#C5A4FF',
        border: '#A69AB9', lightBorder: '#50465D', danger: '#FF9DAD', buttonText: '#FFFFFF', softGray: '#302A3A'
    } : {
        bg: '#FFFFFF', text: '#000000', muted: '#696969', input: '#D9D9D9', paper: '#FDFBFB', pink: '#F6EDED', pale: '#E2D5F5', cream: '#FFFBEB',
        lavender: '#B18AF5', bar: '#D0BCFF', track: '#E5E5E5', purple: '#6D28D9', accent: '#A476F3', button: '#8B5CF6', link: '#711FFF',
        border: '#625B71', lightBorder: '#D9D9D9', danger: '#DF292D', buttonText: '#FFFFFF', softGray: '#F2F2F7'
    };
    return { px, ...palette, dark, monofont: Platform.OS === 'ios' ? 'Menlo' : 'monospace' };
}
export function Canvas({ children, style, footer }: {
    children: React.ReactNode;
    style?: StyleProp<ViewStyle>;
    footer?: React.ReactNode;
}) {
    const d = useDesign();
    return <SafeAreaView edges={['top', 'bottom', 'left', 'right']} style={{ flex: 1, backgroundColor: d.bg }}>
    <ScrollView style={footer ? { flex: 1 } : undefined} keyboardShouldPersistTaps="handled" contentContainerStyle={{ flexGrow: 1, alignItems: 'center' }} showsVerticalScrollIndicator={false}>
      <View style={[{ width: '100%', maxWidth: 393, minHeight: footer ? undefined : d.px(852), backgroundColor: d.bg }, style]}>{children}</View>
    </ScrollView>
    {footer && <View style={{ width: '100%', maxWidth: 393, alignSelf: 'center', flexShrink: 0, backgroundColor: d.bg }}>{footer}</View>}
  </SafeAreaView>;
}
export function FText({ children, size = 16, weight = '400', mono = false, color, style, lines }: {
    children: React.ReactNode;
    size?: number;
    weight?: TextStyle['fontWeight'];
    mono?: boolean;
    color?: string;
    style?: StyleProp<TextStyle>;
    lines?: number;
}) {
    const d = useDesign();
    return <Text numberOfLines={lines} style={[{ color: color || d.text, fontSize: d.px(size), fontWeight: weight, lineHeight: d.px(size * 1.24), fontFamily: mono ? d.monofont : undefined }, style]}>{children}</Text>;
}
export function FButton({ label, onPress, busy = false, disabled = false, style, color, background, radius = 10, size = 16, mono = false, accessibilityLabel }: {
    label: string;
    accessibilityLabel?: string;
    onPress: () => void;
    busy?: boolean;
    disabled?: boolean;
    style?: StyleProp<ViewStyle>;
    color?: string;
    background?: string;
    radius?: number;
    size?: number;
    mono?: boolean;
}) {
    const d = useDesign();
    return <Pressable accessibilityRole="button" accessibilityLabel={accessibilityLabel || label} accessibilityState={{ disabled: disabled || busy, busy }} onPress={onPress} disabled={disabled || busy} style={({ pressed }) => [{
                backgroundColor: background || d.button, borderRadius: d.px(radius), minHeight: d.px(44), alignItems: 'center', justifyContent: 'center', paddingHorizontal: d.px(8), opacity: (disabled || busy) ? 0.6 : pressed ? 0.8 : 1
            }, style]}>
  {busy ? <ActivityIndicator color={color || d.buttonText}/> : <FText size={size} weight="600" mono={mono} color={color || d.buttonText} style={{ textAlign: 'center' }}>{label}</FText>}
  </Pressable>;
}
export function AuthField({ label, mono = true, accessibilityLabel, ...props }: TextInputProps & {
    label: string;
    mono?: boolean;
}) {
    const d = useDesign();
    return <TextInput {...props} accessibilityLabel={accessibilityLabel || label} placeholder={label} placeholderTextColor={d.dark ? d.muted : '#303030'} style={[{ backgroundColor: d.input, height: d.px(45), fontSize: d.px(20), paddingHorizontal: d.px(14), paddingVertical: 0, fontFamily: mono ? d.monofont : undefined, color: d.text, borderRadius: 0 }, props.style]}/>;
}
export function Mark({ size = 32 }: {
    size?: number;
}) {
    const d = useDesign();
    return <View style={{ width: d.px(size), height: d.px(size), backgroundColor: d.button, borderRadius: d.px(size / 2), alignItems: 'center', justifyContent: 'center' }}>
  <FText weight="700" mono color="#000000" size={16}>H</FText></View>;
}
export function AlertLine({ message, error = false }: {
    message: string;
    error?: boolean;
}) {
    const d = useDesign();
    if (!message)
        return null;
    return <Text accessibilityRole="alert" style={{ color: error ? d.danger : d.purple, fontSize: d.px(13), paddingVertical: d.px(6) }}>{message}</Text>;
}
export function BackLink({ onPress }: {
    onPress?: () => void;
}) {
    const d = useDesign();
    const router = useRouter();
    const { t } = useApp();
    return <Pressable accessibilityRole="button" onPress={onPress || (() => router.canGoBack() ? router.back() : router.replace('/'))} style={{ minHeight: d.px(34), justifyContent: 'center', alignSelf: 'flex-start' }}>
 <FText size={16} weight="600" color={d.button}>←  {t('back')}</FText></Pressable>;
}
export function Tabs({ active, style }: {
    active?: 'home' | 'favorites' | 'profile';
    style?: StyleProp<ViewStyle>;
}) {
    const d = useDesign();
    const { t } = useApp();
    const router = useRouter();
    const items = [{ key: 'home', path: '/', icon: '⌂' }, { key: 'favorites', path: '/favorites', icon: '♡' }, { key: 'profile', path: '/profile', icon: '○' }] as const;
    return <View style={[{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', paddingHorizontal: d.px(4), minHeight: d.px(64) }, style]}>{items.map(item => <Pressable key={item.key} accessibilityRole="tab" accessibilityState={{ selected: item.key === active }} accessibilityLabel={t(item.key)} onPress={() => { if (item.key !== active)
            router.replace(item.path); }} style={{ flex: 1, minHeight: d.px(44), justifyContent: 'center', alignItems: 'center', paddingHorizontal: d.px(1) }}>
 <FText lines={2} color={d.link} size={18} style={{ textAlign: 'center' }}>{t(item.key)} {item.icon}</FText></Pressable>)}</View>;
}
export function Meter({ pct, style, track, fill, height = 12 }: {
    pct: number;
    style?: StyleProp<ViewStyle>;
    track?: string;
    fill?: string;
    height?: number;
}) {
    const d = useDesign();
    return <View style={[{ height: d.px(height), borderRadius: d.px(height / 2), backgroundColor: track || d.track, overflow: 'hidden' }, style]}>
 <View style={{ height: '100%', width: (Math.max(0, Math.min(100, pct)) + '%') as `${number}%`, backgroundColor: fill || d.lavender, borderRadius: d.px(height / 2) }}/></View>;
}
export function SwitchPill({ value, onChange, disabled = false, label }: {
    value: boolean;
    onChange: (value: boolean) => void;
    disabled?: boolean;
    label: string;
}) {
    const d = useDesign();
    return <Pressable accessibilityRole="switch" accessibilityLabel={label} accessibilityState={{ checked: value, disabled }} disabled={disabled} onPress={() => onChange(!value)} hitSlop={6} style={{ width: d.px(44), height: d.px(24), borderRadius: d.px(16), padding: d.px(4), backgroundColor: value ? d.accent : d.input, justifyContent: 'center', alignItems: value ? 'flex-end' : 'flex-start', opacity: disabled ? 0.55 : 1 }}>
 <View style={{ width: d.px(17), height: d.px(17), borderRadius: d.px(9), backgroundColor: d.dark ? '#F5EFEF' : '#F6F1F1' }}/>
 </Pressable>;
}
