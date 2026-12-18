import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { reminderPlan } from './model.mjs';
import { translate } from './i18n';
import type { Profile, Reminder } from './types';
export const supportsNativeReminders = true;
const CHANNEL = 'habitt-reminders';
Notifications.setNotificationHandler({
    handleNotification: async () => ({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: true, shouldSetBadge: false })
});
async function permission(prompt: boolean) {
    if (Platform.OS === 'android')
        await Notifications.setNotificationChannelAsync(CHANNEL, {
            name: 'Habitt reminders', importance: Notifications.AndroidImportance.DEFAULT
        });
    let status = await Notifications.getPermissionsAsync();
    if (!status.granted && prompt)
        status = await Notifications.requestPermissionsAsync();
    if (!status.granted && status.ios?.status !== Notifications.IosAuthorizationStatus.PROVISIONAL)
        throw new Error('permissionDenied');
}
export async function cancelReminders() {
    const all = await Notifications.getAllScheduledNotificationsAsync();
    await Promise.all(all.filter(n => n.content.data?.habitt === true).map(n => Notifications.cancelScheduledNotificationAsync(n.identifier)));
}
export async function applyReminders(profile: Profile, prompt = false) {
    const plan = reminderPlan(profile) as Reminder[];
    await cancelReminders();
    if (!profile.prefs.notifications || plan.length === 0)
        return;
    await permission(prompt);
    try {
        for (const entry of plan) {
            const [hour, minute] = entry.time.split(':').map(Number);
            const t = (key: 'reminderTitle' | 'reminderBody') => translate(profile.prefs.language, key);
            await Notifications.scheduleNotificationAsync({
                identifier: 'habitt-' + entry.id,
                content: { title: t('reminderTitle'), body: entry.habit || t('reminderBody'), sound: 'default', data: { habitt: true } },
                trigger: { type: Notifications.SchedulableTriggerInputTypes.DAILY, hour, minute, channelId: CHANNEL }
            });
        }
    }
    catch (error) {
        await cancelReminders();
        throw error;
    }
}
export async function sendTest(profile: Profile) {
    await permission(true);
    await Notifications.scheduleNotificationAsync({
        content: { title: translate(profile.prefs.language, 'reminderTitle'), body: translate(profile.prefs.language, 'reminderBody'), sound: 'default', data: { habitt: true } },
        trigger: { type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL, seconds: 5, channelId: CHANNEL }
    });
}
