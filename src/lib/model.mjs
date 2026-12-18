// Pure domain logic shared by the app and dependency-free tests.
export const DEFAULT_PREFS = Object.freeze({
    theme: 'light', language: 'en', notifications: false,
    dailyReminder: true, reminderTime: '08:00', habitAlerts: false
});
export function normalizeEmail(value) { return value.trim().toLowerCase(); }
export function validEmail(value) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizeEmail(value)); }
export function validTime(value) { return /^([01]\d|2[0-3]):[0-5]\d$/.test(value); }
export function localDay(date = new Date()) {
    return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
}
export function seedHabits() {
    return [
        ['water', 'Drink 8 glasses of water', 'Stay hydrated throughout your day.', '08:00'],
        ['read', 'Read 20 minutes', 'Build a daily reading habit.', '19:00'],
        ['exercise', 'Exercise 30 minutes', 'Move in a way that feels right for you.', '17:00'],
        ['sleep', 'Sleep 8 hours', 'Maintain a consistent bedtime.', '21:30']
    ].map(([id, name, description, reminderTime]) => ({ id, name, description, reminderTime, reminderEnabled: false, favorite: false, notes: '', completedDays: [] }));
}
export function newProfile() { return { habits: seedHabits(), prefs: { ...DEFAULT_PREFS } }; }
export function normalizeProfile(profile) {
    if (!profile || !Array.isArray(profile.habits))
        return newProfile();
    return { habits: profile.habits.map(h => ({ ...h, completedDays: Array.isArray(h.completedDays) ? h.completedDays : [], notes: h.notes ?? '', reminderEnabled: Boolean(h.reminderEnabled) })), prefs: { ...DEFAULT_PREFS, ...profile.prefs } };
}
export function validateHabit(name, description, reminderTime) {
    if (!name.trim() || name.trim().length > 80)
        return 'habitNameError';
    if (description.length > 500)
        return 'habitDescriptionError';
    if (!validTime(reminderTime))
        return 'timeError';
    return null;
}
export function createHabit(id, name, description, reminderTime, reminderEnabled = false) {
    const error = validateHabit(name, description, reminderTime);
    if (error)
        throw new Error(error);
    return { id, name: name.trim(), description: description.trim(), reminderTime, reminderEnabled, favorite: false, notes: '', completedDays: [] };
}
export function toggleCompleted(habit, day = localDay()) {
    return { ...habit, completedDays: habit.completedDays.includes(day) ? habit.completedDays.filter(d => d !== day) : [...habit.completedDays, day] };
}
export function progress(habits, day = localDay()) { return { done: habits.filter(h => h.completedDays.includes(day)).length, total: habits.length }; }
export function replaceHabit(habits, id, patch) { return habits.map(h => h.id === id ? { ...h, ...patch, id: h.id } : h); }
export function removeHabit(habits, id) { return habits.filter(h => h.id !== id); }
export function reminderPlan(profile) {
    const p = profile.prefs;
    if (!p.notifications)
        return [];
    const plan = [];
    if (p.dailyReminder && validTime(p.reminderTime))
        plan.push({ id: 'daily', time: p.reminderTime, habit: null });
    if (p.habitAlerts)
        for (const h of profile.habits)
            if (h.reminderEnabled && validTime(h.reminderTime))
                plan.push({ id: h.id, time: h.reminderTime, habit: h.name });
    return plan;
}
export function validateRegistration(name, email, password, confirm) {
    if (name.trim().length < 2 || name.trim().length > 60)
        return 'nameError';
    if (!validEmail(email))
        return 'emailError';
    if (password.length < 8 || password.length > 128)
        return 'passwordError';
    if (password !== confirm)
        return 'passwordMismatch';
    return null;
}
