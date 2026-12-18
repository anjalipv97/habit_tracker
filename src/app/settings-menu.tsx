import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useApp } from '../lib/store';
import { useError } from '../components/ui';
import { AlertLine, Canvas, FText, useDesign } from '../components/figma';
export default function Menu() {
    const { t, logout, profile } = useApp();
    const router = useRouter();
    const d = useDesign();
    const formatError = useError();
    const [error, setError] = useState(''), [busy, setBusy] = useState(false);
    const items = [['settings', '⚙', '/settings'], ['favorites', '♡', '/favorites'], ['notifications', '🔔', '/notifications'], ['profile', '👤', '/profile']] as const;
    const exit = async () => { if (busy)
        return; setBusy(true); try {
        await logout();
    }
    catch (e) {
        setError(formatError(e));
    }
    finally {
        setBusy(false);
    } };
    return <Canvas>
  <View style={{ marginTop: d.px(22), alignSelf: 'center', width: d.px(353), minHeight: d.px(453), backgroundColor: d.pink, borderWidth: 1, borderColor: d.lightBorder, paddingHorizontal: d.px(9), paddingTop: d.px(10), paddingBottom: d.px(48) }}>
   <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginHorizontal: d.px(7) }}>
    <FText size={24} weight="500">{profile.prefs.language === 'en' ? 'Settings Menu' : t('menu')}</FText>
    <Pressable accessibilityRole="button" accessibilityLabel={t('goHome')} onPress={() => router.replace('/')} style={{ width: d.px(36), height: d.px(40), alignItems: 'center', justifyContent: 'center' }}><FText size={23} weight="700">≡</FText></Pressable>
   </View>
   <View style={{ marginTop: d.px(11), width: '100%', backgroundColor: d.paper, borderRadius: d.px(12), borderColor: d.lightBorder, borderWidth: 1 }}>
    {items.map(([key, symbol, path]) => <Pressable key={key} accessibilityRole="button" onPress={() => router.push(path)} style={{ minHeight: d.px(76), paddingLeft: d.px(15), paddingTop: d.px(8), justifyContent: 'flex-start' }}><FText weight="700" size={16}>{symbol} {t(key)}</FText></Pressable>)}
    <Pressable accessibilityRole="button" accessibilityLabel={t('logout')} onPress={exit} disabled={busy} style={{ minHeight: d.px(36), paddingLeft: d.px(15), justifyContent: 'center' }}><FText color={d.danger} weight="700" size={16}>↪ {t('logout')}</FText></Pressable>
   </View>
   <AlertLine message={error} error/>
  </View>
  <Pressable accessibilityRole="button" accessibilityLabel={t('inspiration')} onPress={() => router.push('/api')} style={{ alignSelf: 'center', marginTop: d.px(12), width: d.px(333), minHeight: d.px(44), alignItems: 'center', justifyContent: 'center', borderColor: d.lightBorder, borderRadius: d.px(10), borderWidth: 1, backgroundColor: d.paper }}><FText size={15} weight="600" color={d.link}>✧ {t('inspiration')}</FText></Pressable>
 </Canvas>;
}
