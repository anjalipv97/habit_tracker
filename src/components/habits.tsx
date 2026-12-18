import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useApp } from '../lib/store';
import { replaceHabit, toggleCompleted, progress } from '../lib/model.mjs';
import type { Habit } from '../lib/types';
import { Body, Button, Card, Heading, Notice, usePalette, useError, s } from './ui';
export function Navigation({ active }: {
    active: 'home' | 'favorites' | 'profile';
}) {
    const { t } = useApp();
    const router = useRouter();
    const c = usePalette();
    const tabs = [{ key: 'home', path: '/', icon: '⌂' }, { key: 'favorites', path: '/favorites', icon: '♡' }, { key: 'profile', path: '/profile', icon: '◉' }] as const;
    return <Card style={{ padding: 8, flexDirection: 'row', gap: 6 }}>{tabs.map(tab => <Pressable key={tab.key} accessibilityRole="tab" accessibilityState={{ selected: active === tab.key }} onPress={() => { if (active !== tab.key)
        router.replace(tab.path); }} style={{ flex: 1, alignItems: 'center', gap: 4, borderRadius: 10, padding: 10, backgroundColor: active === tab.key ? c.soft : c.card }}><Text style={{ color: c.primary, fontSize: 22 }}>{tab.icon}</Text><Text style={{ color: c.text, fontSize: 12, fontWeight: active === tab.key ? '700' : '400' }}>{t(tab.key)}</Text></Pressable>)}</Card>;
}
export function HabitList({ habits }: {
    habits: Habit[];
}) {
    const { t, day, change } = useApp();
    const c = usePalette();
    const router = useRouter();
    const formatError = useError();
    const [error, setError] = useState('');
    const toggle = async (habit: Habit, kind: 'done' | 'star') => { try {
        setError('');
        await change(p => ({ ...p, habits: p.habits.map(h => h.id !== habit.id ? h : kind === 'done' ? toggleCompleted(h, day) as Habit : { ...h, favorite: !h.favorite }) }));
    }
    catch (e) {
        setError(formatError(e));
    } };
    return <View style={{ gap: 10 }}><Notice error message={error}/>{habits.map(h => {
            const done = h.completedDays.includes(day);
            return <Card key={h.id} style={{ padding: 14, gap: 10 }}><View style={s.row}>
   <Pressable accessibilityRole="checkbox" accessibilityLabel={h.name + ' ' + t('markDone')} accessibilityState={{ checked: done }} onPress={() => toggle(h, 'done')} hitSlop={8} style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: done ? c.green : c.soft, alignItems: 'center', justifyContent: 'center' }}><Text style={{ color: done ? (c.dark ? '#151320' : 'white') : c.primary, fontSize: 18, fontWeight: '800' }}>{done ? '✓' : '○'}</Text></Pressable>
   <Pressable accessibilityRole="button" onPress={() => router.push({ pathname: '/detail', params: { id: h.id } })} style={{ flex: 1, minHeight: 44, justifyContent: 'center', gap: 3 }}><Text style={{ color: c.text, fontSize: 16, fontWeight: '700', textDecorationLine: done ? 'line-through' : 'none' }}>{h.name}</Text>{!!h.description && <Text numberOfLines={1} style={{ color: c.muted, fontSize: 13 }}>{h.description}</Text>}</Pressable>
   <Pressable accessibilityRole="button" accessibilityLabel={t(h.favorite ? 'unfavorite' : 'favorite')} onPress={() => toggle(h, 'star')} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}><Text style={{ fontSize: 26, color: c.primary }}>{h.favorite ? '★' : '☆'}</Text></Pressable>
  </View>{h.reminderEnabled && <Text style={{ color: c.muted, fontSize: 12 }}>◷ {h.reminderTime}</Text>}</Card>;
        })}</View>;
}
export function ProgressCard() {
    const { profile, day, t } = useApp();
    const c = usePalette();
    const { done, total } = progress(profile.habits, day);
    const pct = total ? Math.round(done / total * 100) : 0;
    return <Card style={{ backgroundColor: c.soft, borderColor: c.soft, padding: 22 }}><Body>{t('progress')}</Body><View style={s.row}><Text style={{ fontSize: 40, fontWeight: '800', color: c.text }}>{done}/{total}</Text><View style={{ flex: 1 }}><Text style={{ color: c.primary, fontWeight: '800', textAlign: 'right', fontSize: 20 }}>{pct}%</Text></View></View><View style={{ height: 9, borderRadius: 8, overflow: 'hidden', backgroundColor: c.card }}><View style={{ height: 9, width: pct + '%' as `${number}%`, backgroundColor: c.primary, borderRadius: 8 }}/></View><Body muted>{t('dailyReset')}</Body></Card>;
}
