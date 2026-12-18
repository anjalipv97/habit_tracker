import React, { useState } from 'react';
import { useApp } from '../lib/store';
import { Screen, Card, Heading, Body, Button, Notice, useError } from '../components/ui';
export default function Privacy() {
    const { t, deleteAccount } = useApp();
    const [confirm, setConfirm] = useState(false), [error, setError] = useState(''), [busy, setBusy] = useState(false);
    const formatError = useError();
    const remove = async () => { setBusy(true); try {
        await deleteAccount();
    }
    catch (e) {
        setError(formatError(e));
    }
    finally {
        setBusy(false);
    } };
    return <Screen title={t('privacy')} back><Card><Heading>{t('about')}</Heading><Body>{t('privacyText')}</Body></Card><Notice error message={error}/>
 {confirm ? <Card><Body>{t('confirmAccount')}</Body><Button label={t('deleteConfirm')} danger busy={busy} onPress={remove}/><Button label={t('cancel')} secondary onPress={() => setConfirm(false)}/></Card> : <Button label={t('deleteAccount')} danger onPress={() => setConfirm(true)}/>}</Screen>;
}
