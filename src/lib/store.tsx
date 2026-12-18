import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Crypto from 'expo-crypto';
import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';
import { DEFAULT_PREFS, newProfile, normalizeEmail, normalizeProfile, validEmail, validateRegistration, reminderPlan, localDay } from './model.mjs';
import { makeCredentials, passwordVerifier, sameVerifier } from './auth';
import { applyReminders, cancelReminders, sendTest } from './notifications';
import { translate, type Key } from './i18n';
import type { Account, Profile, Prefs } from './types';
const STORAGE = 'habitt.v2.local';
type DB = {
    accounts: Account[];
    profiles: Record<string, Profile>;
    session: string | null;
};
const EMPTY: DB = { accounts: [], profiles: {}, session: null };
type App = {
    ready: boolean;
    fatal: string | null;
    account: Account | null;
    profile: Profile;
    day: string;
    t: (key: Key) => string;
    register: (name: string, email: string, password: string, confirmation: string) => Promise<void>;
    login: (email: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
    deleteAccount: () => Promise<void>;
    change: (updater: (profile: Profile) => Profile, prompt?: boolean) => Promise<boolean>;
    test: () => Promise<void>;
};
const Context = createContext<App | null>(null);
export function Store({ children }: {
    children: React.ReactNode;
}) {
    const [db, setDb] = useState<DB>(EMPTY);
    const ref = useRef<DB>(EMPTY);
    const [ready, setReady] = useState(false);
    const [fatal, setFatal] = useState<string | null>(null);
    const [day, setDay] = useState(localDay());
    const queue = useRef<Promise<unknown>>(Promise.resolve());
    const run = <T,>(action: () => Promise<T>): Promise<T> => {
        const next = queue.current.then(action, action);
        queue.current = next.catch(() => undefined);
        return next;
    };
    async function commit(next: DB) {
        try {
            await AsyncStorage.setItem(STORAGE, JSON.stringify(next));
        }
        catch {
            throw new Error('saveFailed');
        }
        ref.current = next;
        setDb(next);
    }
    useEffect(() => {
        let alive = true;
        (async () => {
            try {
                const raw = await AsyncStorage.getItem(STORAGE);
                if (!alive)
                    return;
                if (raw) {
                    const value = JSON.parse(raw) as DB;
                    if (!Array.isArray(value.accounts) || !value.profiles || typeof value.profiles !== 'object')
                        throw Error('Invalid storage');
                    if (!value.accounts.some(a => a.id === value.session))
                        value.session = null;
                    if (value.session)
                        value.profiles[value.session] = normalizeProfile(value.profiles[value.session]) as Profile;
                    ref.current = value;
                    setDb(value);
                }
            }
            catch {
                if (alive)
                    setFatal('Local data could not be loaded. Restart the app; do not clear its storage unless you intend to delete your data.');
            }
            finally {
                if (alive)
                    setReady(true);
            }
        })();
        const sub = AppState.addEventListener('change', () => setDay(localDay()));
        const interval = setInterval(() => setDay(localDay()), 15000);
        return () => { alive = false; sub.remove(); clearInterval(interval); };
    }, []);
    const account = db.accounts.find(a => a.id === db.session) || null;
    const profile: Profile = account ? db.profiles[account.id] || newProfile() as Profile : { habits: [], prefs: { ...DEFAULT_PREFS } as Prefs };
    async function register(name: string, email: string, password: string, confirmation: string) {
        return run(async () => {
            const invalid = validateRegistration(name, email, password, confirmation);
            if (invalid)
                throw new Error(invalid);
            const normalized = normalizeEmail(email);
            if (ref.current.accounts.some(a => a.email === normalized))
                throw new Error('existingAccount');
            const credentials = await makeCredentials(password);
            const id = Crypto.randomUUID();
            const a: Account = { id, name: name.trim(), email: normalized, ...credentials };
            const next = ref.current;
            await commit({ ...next, accounts: [...next.accounts, a], profiles: { ...next.profiles, [id]: newProfile() as Profile }, session: id });
        });
    }
    async function login(email: string, password: string) {
        return run(async () => {
            if (!validEmail(email) || password.length < 8 || password.length > 128)
                throw new Error('invalidLogin');
            const normalized = normalizeEmail(email);
            const a = ref.current.accounts.find(x => x.email === normalized);
            if (!a || !sameVerifier(await passwordVerifier(password, a.salt), a.verifier))
                throw new Error('invalidLogin');
            const profile = normalizeProfile(ref.current.profiles[a.id]) as Profile;
            await commit({ ...ref.current, session: a.id, profiles: { ...ref.current.profiles, [a.id]: profile } });
            try {
                await applyReminders(profile, false);
            }
            catch { /* settings exposes a retry */ }
        });
    }
    async function logout() {
        return run(async () => { await cancelReminders(); await commit({ ...ref.current, session: null }); });
    }
    async function deleteAccount() {
        return run(async () => {
            const state = ref.current;
            if (!state.session)
                return;
            await cancelReminders();
            const profiles = { ...state.profiles };
            delete profiles[state.session];
            await commit({ accounts: state.accounts.filter(a => a.id !== state.session), profiles, session: null });
        });
    }
    async function change(updater: (profile: Profile) => Profile, prompt = false) {
        return run(async () => {
            const state = ref.current;
            if (!state.session)
                throw new Error('invalidLogin');
            const old = normalizeProfile(state.profiles[state.session]) as Profile;
            const updated = updater(old);
            await commit({ ...state, profiles: { ...state.profiles, [state.session]: updated } });
            if (prompt || JSON.stringify(reminderPlan(old)) !== JSON.stringify(reminderPlan(updated)) || old.prefs.language !== updated.prefs.language) {
                try {
                    await applyReminders(updated, prompt);
                }
                catch {
                    return false;
                }
            }
            return true;
        });
    }
    const app: App = { ready, fatal, account, profile, day, t: key => translate(profile.prefs.language, key), register, login, logout, deleteAccount, change,
        test: () => run(async () => { const id = ref.current.session; if (!id)
            throw Error('invalidLogin'); await sendTest(ref.current.profiles[id]); }) };
    return <Context.Provider value={app}>{children}</Context.Provider>;
}
export function useApp() { const value = useContext(Context); if (!value)
    throw Error('Store missing'); return value; }
