import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useApp } from '../lib/store';
import { progress, toggleCompleted } from '../lib/model.mjs';
import type { Habit } from '../lib/types';
import { useError } from '../components/ui';
import { AlertLine, Canvas, FText, Mark, Meter, Tabs, useDesign } from '../components/figma';
export default function HomeScreen() {
    const { profile, t, day, change } = useApp();
    const router = useRouter();
    const d = useDesign();
    const formatError = useError();
    const [error, setError] = useState('');
    const { done, total } = progress(profile.habits, day);
    const pct = total ? Math.round(done / total * 100) : 0;
    const toggle = async (habit: Habit) => { try {
        setError('');
        await change(p => ({ ...p, habits: p.habits.map(h => h.id === habit.id ? toggleCompleted(h, day) : h) }));
    }
    catch (e) {
        setError(formatError(e));
    } };
    const english = profile.prefs.language === 'en';
    const hour = new Date().getHours();
    const greeting = hour < 12 ? 'Good morning!' : hour < 18 ? 'Good afternoon!' : 'Good evening!';
    const habitTitle = (h: Habit) => english && h.name === 'Read 20 minutes' ? 'Read for 20 minutes' : english && h.name === 'Exercise 30 minutes' ? 'Exercise for 30 minutes' : english && h.name === 'Sleep 8 hours' ? 'Sleep for 8 hours' : h.name;
    return <Canvas style={{ paddingTop: d.px(41), paddingHorizontal: d.px(22), paddingBottom: d.px(10) }} footer={
  <View style={{ backgroundColor: d.pink, width: d.px(349), alignSelf: 'center', paddingTop: d.px(38), paddingBottom: d.px(6) }}>
   <Pressable accessibilityRole="button" accessibilityLabel={t('add')} onPress={() => router.push('/habit-form')} style={{ position: 'absolute', top: d.px(0), right: d.px(9), width: d.px(36), height: d.px(36), borderRadius: d.px(18), backgroundColor: d.accent, alignItems: 'center', justifyContent: 'center', zIndex: 2 }}><FText color="#FFFFFF" size={21}>+</FText></Pressable>
   <Tabs active="home" style={{ width: '100%', minHeight: d.px(48) }}/>
  </View>
  }>
  <View style={{ flexDirection: 'row', alignItems: 'center', gap: d.px(8) }}><Mark /><FText mono weight="700" size={16}>Habitt</FText>
   <Pressable accessibilityLabel={t('menu')} accessibilityRole="button" onPress={() => router.push('/settings-menu')} style={{ marginLeft: 'auto', width: d.px(44), height: d.px(38), alignItems: 'center', justifyContent: 'center' }}><FText size={24} weight="600">☰</FText></Pressable>
  </View>
  <View style={{ marginTop: d.px(21) }}><FText mono size={16} weight="600">{english ? greeting : t('welcomeName')}</FText><FText mono size={16} weight="600">{english ? "Let’s build healthy habits." : t('tagline')}</FText></View>
  <FText mono weight="600" size={16} style={{ marginTop: d.px(31) }}>{english ? "Today's Progress" : t('progress')}</FText>
  <View style={{ marginTop: d.px(14), width: '100%', minHeight: d.px(123), borderRadius: d.px(20), backgroundColor: d.lavender, paddingHorizontal: d.px(12), paddingTop: d.px(12) }}>
   <FText mono weight="700" color={d.dark ? '#FFFFFF' : '#6D28D9'} size={16}>{pct}% {english ? 'Completed' : t('completed')}</FText>
   <Meter pct={pct} height={21} track={d.bar} fill="#FFFFFF" style={{ marginTop: d.px(16), width: '100%' }}/>
  </View>
  <FText size={23} style={{ marginTop: d.px(62), marginBottom: d.px(4) }}>{english ? 'My Daily Habits' : t('dailyHabits')}</FText>
  <View style={{ width: '100%', backgroundColor: d.pink, paddingTop: d.px(25), paddingHorizontal: d.px(9), gap: d.px(13), paddingBottom: d.px(10) }}>
   <AlertLine error message={error}/>
   {profile.habits.length ? profile.habits.map(h => {
            const completed = h.completedDays.includes(day);
            return <View key={h.id} style={{ borderColor: d.border, borderWidth: 1, borderRadius: d.px(12), backgroundColor: d.bg, minHeight: d.px(60), flexDirection: 'row', alignItems: 'center', paddingHorizontal: d.px(8), gap: d.px(12) }}>
     <Pressable accessibilityRole="checkbox" accessibilityLabel={h.name + ' ' + t('markDone')} accessibilityState={{ checked: completed }} onPress={() => toggle(h)} hitSlop={4} style={{ width: d.px(40), height: d.px(38), borderRadius: d.px(8), borderWidth: d.px(4), borderColor: d.accent, backgroundColor: completed ? d.accent : d.softGray, alignItems: 'center', justifyContent: 'center' }}>
      {completed && <FText size={23} weight="700" color="#FFFFFF">✓</FText>}
     </Pressable>
     <Pressable accessibilityRole="button" onPress={() => router.push({ pathname: '/detail', params: { id: h.id } })} style={{ flex: 1, minHeight: d.px(58), justifyContent: 'center', paddingVertical: d.px(8) }}><FText size={16} weight="500">{habitTitle(h)}</FText></Pressable>
    </View>;
        }) : <FText size={15}>{t('empty')}</FText>}
  </View>
 </Canvas>;
}
