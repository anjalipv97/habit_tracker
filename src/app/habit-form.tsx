import React, { useState } from 'react';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as Crypto from 'expo-crypto';
import { useApp } from '../lib/store';
import { createHabit, replaceHabit, validateHabit } from '../lib/model.mjs';
import type { Habit } from '../lib/types';
import { Screen, Card, Field, Button, Toggle, Notice, useError } from '../components/ui';
export default function HabitForm() {
    const { id } = useLocalSearchParams<{
        id?: string;
    }>();
    const { profile, t, change } = useApp();
    const router = useRouter();
    const formatError = useError();
    const old = profile.habits.find(h => h.id === id);
    const [name, setName] = useState(old?.name || ''), [description, setDescription] = useState(old?.description || ''), [time, setTime] = useState(old?.reminderTime || '08:00'), [remind, setRemind] = useState(old?.reminderEnabled || false), [busy, setBusy] = useState(false), [error, setError] = useState('');
    const save = async () => {
        if (busy)
            return;
        setError('');
        const invalid = validateHabit(name, description, time);
        if (invalid) {
            setError(t(invalid));
            return;
        }
        setBusy(true);
        try {
            const newId = old?.id || Crypto.randomUUID();
            const ok = await change(p => ({ ...p, habits: old ? replaceHabit(p.habits, newId, { name: name.trim(), description: description.trim(), reminderTime: time, reminderEnabled: remind }) as Habit[] : [...p.habits, createHabit(newId, name, description, time, remind) as Habit] }));
            router.replace({ pathname: '/detail', params: { id: newId, reminderWarning: ok ? '0' : '1' } });
        }
        catch (e) {
            setError(formatError(e));
        }
        finally {
            setBusy(false);
        }
    };
    return <Screen title={t(old ? 'edit' : 'addTitle')} back><Card>
  <Field label={t('habitName')} value={name} onChangeText={setName} maxLength={80}/>
  <Field label={t('description')} value={description} onChangeText={setDescription} maxLength={500} multiline/>
  <Toggle label={t('reminder')} value={remind} onChange={setRemind}/>
  <Field label={t('reminderTime')} value={time} onChangeText={setTime} placeholder="08:00" maxLength={5}/>
  <Notice message={error} error/><Button label={t('save')} busy={busy} onPress={save}/><Button label={t('cancel')} secondary onPress={() => router.canGoBack() ? router.back() : router.replace('/')}/>
 </Card></Screen>;
}
