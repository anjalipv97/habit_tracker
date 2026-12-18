import React, { useState } from 'react';
import { useApp } from '../lib/store';
import { Screen, Card, Heading, Body, Button, Notice, useError } from '../components/ui';
import { Tabs } from '../components/figma';
export default function Profile() {
    const { account, profile, t, logout } = useApp();
    const [error, setError] = useState(''), [busy, setBusy] = useState(false);
    const formatError = useError();
    const exit = async () => { setBusy(true); try {
        await logout();
    }
    catch (e) {
        setError(formatError(e));
    }
    finally {
        setBusy(false);
    } };
    return <Screen title={t('profile')} back><Card><Heading>{account?.name}</Heading><Body>{account?.email}</Body><Body muted>{t('localAccount')}</Body></Card>
 <Card><Heading>{t('overview')}</Heading><Body>{t('totalHabits')}: {profile.habits.length}</Body><Body>{t('savedHabits')}: {profile.habits.filter(h => h.favorite).length}</Body></Card><Notice message={error} error/><Button label={t('logout')} danger busy={busy} onPress={exit}/><Tabs active="profile"/></Screen>;
}
