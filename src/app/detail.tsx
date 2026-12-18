import React, { useEffect, useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useApp } from '../lib/store';
import { replaceHabit, removeHabit, toggleCompleted } from '../lib/model.mjs';
import { useError } from '../components/ui';
import { AlertLine, BackLink, Canvas, FButton, FText, Meter, useDesign } from '../components/figma';
export default function DetailScreen() {
    const { id, reminderWarning } = useLocalSearchParams<{
        id: string;
        reminderWarning?: string;
    }>();
    const { profile, t, day, change } = useApp();
    const router = useRouter();
    const d = useDesign();
    const formatError = useError();
    const habit = profile.habits.find(h => h.id === id);
    const [notes, setNotes] = useState(habit?.notes || ''), [status, setStatus] = useState(reminderWarning === '1' ? t('reminderFailed') : ''), [isError, setIsError] = useState(reminderWarning === '1'), [busy, setBusy] = useState(false), [confirm, setConfirm] = useState(false);
    useEffect(() => setNotes(habit?.notes || ''), [habit?.id, habit?.notes]);
    if (!habit)
        return <Canvas style={{ padding: d.px(23) }}><BackLink /><FText size={20} weight="700">{t('details')}</FText><FText>{t('invalidLink')}</FText><FButton label={t('goHome')} onPress={() => router.replace('/')}/></Canvas>;
    const done = habit.completedDays.includes(day), english = profile.prefs.language === 'en';
    const time = (value: string) => { const [h, m] = value.split(':').map(Number); return Number.isFinite(h) && Number.isFinite(m) ? (h % 12 || 12).toString().padStart(2, '0') + ':' + m.toString().padStart(2, '0') + (h >= 12 ? ' PM' : ' AM') : value; };
    const goal = habit.name.replace(/^(Drink |Read for |Read |Exercise for |Exercise |Sleep for |Sleep )/i, '');
    const update = async (action: 'done' | 'notes' | 'star' | 'delete') => {
        if (busy)
            return;
        setBusy(true);
        setStatus('');
        try {
            const ok = await change(p => ({ ...p, habits: action === 'delete' ? removeHabit(p.habits, id) : action === 'done' ? p.habits.map(h => h.id === id ? toggleCompleted(h, day) : h) : action === 'star' ? p.habits.map(h => h.id === id ? { ...h, favorite: !h.favorite } : h) : replaceHabit(p.habits, id, { notes: notes.trim() }) }));
            if (action === 'delete') {
                router.replace('/');
                return;
            }
            setIsError(!ok);
            setStatus(t(ok ? 'noteSaved' : 'reminderFailed'));
        }
        catch (e) {
            setIsError(true);
            setStatus(formatError(e));
        }
        finally {
            setBusy(false);
        }
    };
    return <Canvas style={{ paddingTop: d.px(17), paddingHorizontal: d.px(23), paddingBottom: d.px(28) }}>
  <View><BackLink /></View>
  <View style={{ marginTop: d.px(27), flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
   <FText size={16} weight="700">{english ? 'Habit Details' : t('details')}</FText>
   <Pressable accessibilityRole="button" accessibilityLabel={t(habit.favorite ? 'unfavorite' : 'favorite')} onPress={() => update('star')} disabled={busy} style={{ width: d.px(38), height: d.px(34), alignItems: 'center', justifyContent: 'center' }}><FText size={24} color={d.purple}>{habit.favorite ? '♥' : '♡'}</FText></Pressable>
  </View>
  <FText size={21} weight="700" style={{ marginTop: d.px(7) }}>{habit.name}</FText>
  {!!habit.description && <FText size={14} style={{ marginTop: d.px(10), maxWidth: '100%', minHeight: d.px(34) }}>{habit.description}</FText>}
  <View style={{ backgroundColor: d.pale, borderRadius: d.px(16), width: '100%', minHeight: d.px(100), padding: d.px(8), paddingTop: d.px(18), marginTop: d.px(13) }}>
   <FText color={d.dark ? d.text : '#333333'} size={16}>{english ? 'Daily Goal' : t('dailyHabits')}</FText>
   <FText size={21} weight="700" style={{ marginTop: d.px(12) }}>{goal}</FText>
  </View>
  <View style={{ marginTop: d.px(33) }}>
   <FText size={16} weight="600">{english ? "Today's Progress" : t('progress')}</FText>
   <FText size={16}>{done ? 1 : 0} / 1 {english ? 'daily goal completed' : t('completed')}</FText>
   <Meter pct={done ? 100 : 0} style={{ width: '100%', marginTop: d.px(26) }} fill={d.lavender}/>
   <FButton label={english ? (done ? 'Completed · tap to undo' : 'Mark as Completed') : t(done ? 'undoDone' : 'markDone')} accessibilityLabel={t(done ? 'undoDone' : 'markDone')} onPress={() => update('done')} disabled={busy} radius={12} style={{ width: '100%', minHeight: d.px(48), marginTop: d.px(30) }}/>
   <View style={{ width: '100%', marginTop: d.px(22) }}>
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: d.px(8), marginBottom: d.px(8) }}>
     <FText size={14}>{english ? 'Notes' : t('notes')}</FText>
     <Pressable accessibilityRole="button" onPress={() => update('notes')} disabled={busy} style={{ minHeight: d.px(25), justifyContent: 'center' }}><FText color={d.link} size={13} weight="600">{t('save')}</FText></Pressable>
    </View>
    <TextInput accessibilityLabel={t('notes')} placeholder={english ? 'Add your notes here.......' : t('notes')} placeholderTextColor={d.muted} value={notes} onChangeText={setNotes} multiline maxLength={1000} style={{ height: d.px(60), backgroundColor: d.softGray, borderWidth: 1, borderColor: d.lightBorder, borderRadius: d.px(8), fontSize: d.px(14), color: d.text, paddingHorizontal: d.px(15), paddingVertical: d.px(12), textAlignVertical: 'top' }}/>
   </View>
   <Pressable accessibilityRole="button" accessibilityLabel={t('edit') + ' ' + t('reminder')} onPress={() => router.push({ pathname: '/habit-form', params: { id } })} style={{ width: '100%', minHeight: d.px(64), backgroundColor: d.dark ? d.pink : '#F5EFEF', borderColor: d.lightBorder, borderWidth: 1, borderRadius: d.px(12), marginTop: d.px(42), padding: d.px(8), gap: d.px(12) }}>
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}><FText size={16} weight="500">{english ? 'Daily Reminder' : t('reminder')}</FText><FText size={13} color={d.link}>{t('edit')} ›</FText></View>
    <FText color={d.button} size={16}>◷ {time(habit.reminderTime)}{habit.reminderEnabled ? '' : ' · ' + (english ? 'off' : 'ഓഫ്')}</FText>
   </Pressable>
   <AlertLine message={status} error={isError}/>
   {confirm ? <View style={{ width: '100%', marginTop: d.px(25), gap: d.px(8) }}><FText>{t('confirmDelete')}</FText><FButton label={t('deleteConfirm')} background={d.pink} color={d.danger} onPress={() => update('delete')} disabled={busy}/><FButton label={t('cancel')} background={d.bg} color={d.link} onPress={() => setConfirm(false)}/></View> :
            <FButton label={'🗑 ' + (english ? 'Delete Habit' : t('delete'))} background={d.pink} color={d.danger} size={14} radius={12} onPress={() => setConfirm(true)} style={{ width: '100%', minHeight: d.px(45), marginTop: d.px(35), borderWidth: 1, borderColor: d.lightBorder }}/>}
  </View>
 </Canvas>;
}
