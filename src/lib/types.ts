export type Lang = 'en' | 'ml';
export type Prefs = {
    theme: 'light' | 'dark';
    language: Lang;
    notifications: boolean;
    dailyReminder: boolean;
    reminderTime: string;
    habitAlerts: boolean;
};
export type Habit = {
    id: string;
    name: string;
    description: string;
    reminderTime: string;
    reminderEnabled: boolean;
    favorite: boolean;
    notes: string;
    completedDays: string[];
};
export type Profile = {
    habits: Habit[];
    prefs: Prefs;
};
export type Account = {
    id: string;
    name: string;
    email: string;
    salt: string;
    verifier: string;
};
export type Reminder = {
    id: string;
    time: string;
    habit: string | null;
};
