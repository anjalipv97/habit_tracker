import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useApp } from '../lib/store';
import { useError } from '../components/ui';
import { AlertLine, Canvas, FText, Tabs, useDesign } from '../components/figma';
export default function Favorites() {
    const { profile, t, change } = useApp();
    const favorites = profile.habits.filter(h => h.favorite);
    const router = useRouter();
    const d = useDesign();
    const formatError = useError();
    const [error, setError] = useState('');
    const unstar = async (id: string) => { try {
        setError('');
        await change(p => ({ ...p, habits: p.habits.map(h => h.id === id ? { ...h, favorite: false } : h) }));
    }
    catch (e) {
        setError(formatError(e));
    } };
    const english = profile.prefs.language === 'en';
    const name = (value: string) => english && value === 'Read 20 minutes' ? 'Read for 20 minutes' : english && value === 'Exercise 30 minutes' ? 'Exercise for 30 minutes' : english && value === 'Sleep 8 hours' ? 'Sleep for 8 hours' : value;
    return <Canvas>
  <View style={{ marginTop: d.px(50), alignSelf: 'center', width: d.px(349), minHeight: d.px(481), backgroundColor: d.cream, borderColor: d.lightBorder, borderWidth: 1, borderRadius: d.px(12), paddingHorizontal: d.px(9), paddingTop: d.px(10), paddingBottom: d.px(40) }}>
   <FText size={25} weight="500" style={{ marginLeft: d.px(14), marginBottom: d.px(22) }}>{t('favorites')} ♡</FText>
   <AlertLine message={error} error/>
   <View style={{ gap: d.px(4) }}>{favorites.length ? favorites.map(h => <View key={h.id} style={{ backgroundColor: d.dark ? d.paper : '#FFFEFB', borderColor: d.lightBorder, borderWidth: 1, borderRadius: d.px(12), minHeight: d.px(64), flexDirection: 'row', alignItems: 'center', paddingHorizontal: d.px(11), gap: d.px(8) }}>
    <Pressable accessibilityRole="button" onPress={() => router.push({ pathname: '/detail', params: { id: h.id } })} style={{ flex: 1, minHeight: d.px(61), justifyContent: 'center', paddingVertical: d.px(7) }}><FText size={20} weight="500">{name(h.name)}</FText></Pressable>
    <Pressable accessibilityRole="button" accessibilityLabel={t('unfavorite')} onPress={() => unstar(h.id)} style={{ width: d.px(34), height: d.px(44), alignItems: 'center', justifyContent: 'center' }}><FText color={d.purple} size={25}>♥</FText></Pressable>
   </View>) : <FText size={15} color={d.muted}>{t('noFavorites')}</FText>}</View>
   <Tabs active="favorites" style={{ backgroundColor: d.bg, borderColor: d.lightBorder, borderWidth: 1, marginTop: d.px(26) }}/>
  </View>
 </Canvas>;
}
