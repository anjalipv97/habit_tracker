import React, { useState } from 'react';
import { TextInput, View } from 'react-native';
import { useApp } from '../lib/store';
import { validTime } from '../lib/model.mjs';
import { supportsNativeReminders } from '../lib/notifications';
import { useError } from '../components/ui';
import { AlertLine, BackLink, Canvas, FButton, FText, SwitchPill, useDesign } from '../components/figma';
export default function NotificationsScreen() {
    const { profile, t, change, test } = useApp();
    const formatError = useError();
    const d = useDesign();
    const [enabled, setEnabled] = useState(profile.prefs.notifications), [daily, setDaily] = useState(profile.prefs.dailyReminder), [habits, setHabits] = useState(profile.prefs.habitAlerts), [time, setTime] = useState(profile.prefs.reminderTime), [status, setStatus] = useState(''), [error, setError] = useState(false), [busy, setBusy] = useState(false), [showTime, setShowTime] = useState(false);
    const apply = async () => {
        if (!validTime(time)) {
            setError(true);
            setStatus(t('timeError'));
            return;
        }
        setBusy(true);
        try {
            const ok = await change(p => ({ ...p, prefs: { ...p.prefs, notifications: enabled, dailyReminder: daily, habitAlerts: habits, reminderTime: time } }), true);
            setError(!ok);
            setStatus(t(!ok ? 'reminderFailed' : supportsNativeReminders ? 'scheduled' : 'nativeOnly'));
        }
        catch (e) {
            setError(true);
            setStatus(formatError(e));
        }
        finally {
            setBusy(false);
        }
    };
    const testAlert = async () => { setBusy(true); try {
        await test();
        setError(false);
        setStatus(t('testScheduled'));
    }
    catch (e) {
        setError(true);
        setStatus(formatError(e));
    }
    finally {
        setBusy(false);
    } };
    const english = profile.prefs.language === 'en';
    const rows = [{ label: english ? 'Enable Notifications' : t('enabled'), value: enabled, action: setEnabled, disabled: busy },
        { label: english ? 'Daily Reminder' : t('dailyReminder'), value: daily, action: setDaily, disabled: !enabled || busy },
        { label: english ? 'Reminder Time' : t('reminderTime'), value: showTime, action: setShowTime, disabled: !enabled || !daily || busy },
        { label: english ? 'Habit Alerts' : t('habitsReminder'), value: habits, action: setHabits, disabled: !enabled || busy }];
    return <Canvas style={{ paddingTop: d.px(7), paddingHorizontal: d.px(22) }}>
  <FText size={24} weight="600" style={{ color: d.dark ? d.text : '#1A1A1A' }}>{t('notifications')}</FText>
  <View style={{ marginTop: d.px(22), width: '100%', gap: d.px(11) }}>
   {rows.map((row, i) => <React.Fragment key={i}><View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: d.px(25), gap: d.px(6) }}><FText size={16} weight="500" style={{ flex: 1 }}>{row.label}</FText><SwitchPill label={row.label} value={row.value} onChange={row.action} disabled={row.disabled}/></View>
    {i === 2 && showTime && <TextInput accessibilityLabel={t('reminderTime')} value={time} onChangeText={setTime} maxLength={5} placeholder="08:00" editable={enabled && daily && !busy} style={{ width: d.px(160), height: d.px(44), paddingHorizontal: d.px(10), backgroundColor: d.softGray, borderColor: d.lightBorder, borderWidth: 1, borderRadius: d.px(8), fontSize: d.px(17), color: d.text }}/>}
   </React.Fragment>)}
  </View>
  <View style={{ marginTop: d.px(34), width: '100%', gap: d.px(10) }}>
   <FButton label={t('apply')} onPress={apply} busy={busy}/>
   <FButton label={t('testNotification')} background={d.pink} color={d.link} onPress={testAlert} disabled={!supportsNativeReminders || !enabled || busy}/>
   {!supportsNativeReminders && <FText size={12} color={d.muted}>{t('nativeOnly')}</FText>}
   <AlertLine message={status} error={error}/>
   <BackLink />
  </View>
 </Canvas>;
}
