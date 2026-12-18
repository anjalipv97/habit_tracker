import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useApp } from '../lib/store';
import type { Prefs } from '../lib/types';
import { useError } from '../components/ui';
import { AlertLine, Canvas, FButton, FText, Tabs, useDesign } from '../components/figma';
export default function Settings() {
    const { profile, t, change } = useApp();
    const router = useRouter();
    const d = useDesign();
    const formatError = useError();
    const [status, setStatus] = useState(''), [error, setError] = useState(false), [busy, setBusy] = useState(false), [languageOpen, setLanguageOpen] = useState(false);
    const update = async (patch: Partial<Prefs>) => { if (busy)
        return; setBusy(true); try {
        const ok = await change(p => ({ ...p, prefs: { ...p.prefs, ...patch } }));
        setError(!ok);
        setStatus(t(ok ? 'noteSaved' : 'reminderFailed'));
    }
    catch (e) {
        setError(true);
        setStatus(formatError(e));
    }
    finally {
        setBusy(false);
    } };
    const english = profile.prefs.language === 'en';
    const rows = [
        { label: t('notifications'), symbol: '🔔', action: () => router.push('/notifications') },
        { label: english ? 'Dark Mode' : t('dark'), symbol: '🌙', action: () => update({ theme: profile.prefs.theme === 'dark' ? 'light' : 'dark' }) },
        { label: t('language'), symbol: '🌐', action: () => setLanguageOpen(v => !v) },
        { label: english ? 'Daily Reminder' : t('dailyReminder'), symbol: '⏰', action: () => router.push('/notifications') },
        { label: english ? 'Privacy' : t('privacy'), symbol: '🔒', action: () => router.push('/privacy') }
    ];
    return <Canvas>
  <View style={{ marginTop: d.px(15), alignSelf: 'center', width: d.px(349), minHeight: d.px(602), backgroundColor: d.dark ? d.pink : '#F5EFEF', borderColor: d.border, borderWidth: 1, paddingTop: d.px(14), paddingHorizontal: d.px(9), paddingBottom: d.px(20) }}>
   <FText size={24} weight="600" style={{ marginLeft: d.px(5), color: d.dark ? d.text : '#333333' }}>{t('settings')}</FText>
   <View style={{ marginTop: d.px(43), gap: d.px(28) }}>
    {rows.map((row, i) => <React.Fragment key={row.symbol}>
     <Pressable accessibilityRole={i === 1 ? "switch" : "button"} accessibilityLabel={i === 1 ? t('dark') : row.label} accessibilityState={i === 1 ? { checked: profile.prefs.theme === 'dark' } : undefined} onPress={row.action} disabled={busy} style={{ width: '100%', minHeight: d.px(55), borderRadius: d.px(12), borderWidth: 1, borderColor: d.border, flexDirection: 'row', alignItems: 'center', paddingHorizontal: d.px(15), gap: d.px(5) }}>
      <FText size={15}>{row.symbol}</FText><FText size={16} weight="500" style={{ flex: 1 }}>{row.label}</FText><FText size={22} weight="600" style={{ marginRight: d.px(5) }}>{i === 2 && languageOpen ? '⌄' : '›'}</FText>
     </Pressable>
     {i === 2 && languageOpen && <View style={{ width: '100%', gap: d.px(8), marginTop: d.px(-15) }}>
      <FButton label={t('english') + (profile.prefs.language === 'en' ? ' ✓' : '')} background={d.paper} color={d.link} onPress={() => { update({ language: 'en' }); setLanguageOpen(false); }}/>
      <FButton label={t('malayalam') + (profile.prefs.language === 'ml' ? ' ✓' : '')} background={d.paper} color={d.link} onPress={() => { update({ language: 'ml' }); setLanguageOpen(false); }}/>
     </View>}
    </React.Fragment>)}
   </View>
   <AlertLine message={status} error={error}/>
   <Tabs style={{ marginTop: d.px(20), minHeight: d.px(57) }}/>
  </View>
 </Canvas>;
}
