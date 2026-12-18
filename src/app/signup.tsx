import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useError } from '../components/ui';
import { AlertLine, AuthField, Canvas, FButton, FText, useDesign } from '../components/figma';
import { useApp } from '../lib/store';
export default function SignupScreen() {
    const { register, t } = useApp();
    const router = useRouter();
    const formatError = useError();
    const d = useDesign();
    const [name, setName] = useState(''), [email, setEmail] = useState(''), [password, setPassword] = useState(''), [confirmation, setConfirmation] = useState(''), [error, setError] = useState(''), [busy, setBusy] = useState(false);
    const submit = async () => { if (busy)
        return; setError(''); setBusy(true); try {
        await register(name, email, password, confirmation);
    }
    catch (e) {
        setError(formatError(e));
    }
    finally {
        setBusy(false);
    } };
    return <Canvas style={{ paddingTop: d.px(177) }}>
  <FText size={36} mono weight="600" style={{ width: d.px(300), alignSelf: 'center' }}>Create Account</FText>
  <View style={{ width: d.px(300), alignSelf: 'center', marginTop: d.px(110), gap: d.px(27) }}>
   <AuthField label="Username." accessibilityLabel={t('username')} autoComplete="name" value={name} onChangeText={setName} maxLength={60}/>
   <AuthField label="Email Address" accessibilityLabel={t('email')} autoComplete="email" autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail}/>
   <AuthField label="Password" accessibilityLabel={t('password')} autoComplete="new-password" secureTextEntry value={password} onChangeText={setPassword}/>
   <AuthField label="Confirm Password" accessibilityLabel={t('confirm')} secureTextEntry value={confirmation} onChangeText={setConfirmation} onSubmitEditing={submit}/>
   <AlertLine error message={error}/>
   <FButton label="REGISTER" accessibilityLabel={t('signup')} background={d.accent} radius={0} mono busy={busy} onPress={submit} style={{ marginTop: d.px(6), minHeight: d.px(45) }}/>
  </View>
  <Pressable accessibilityRole="button" onPress={() => router.replace('/login')} style={{ marginTop: d.px(23), alignSelf: 'center', width: d.px(300), minHeight: d.px(44), alignItems: 'center', justifyContent: 'center' }}><FText size={14} mono color={d.link}>{t('loginLink')}</FText></Pressable>
  <FText size={12} color={d.muted} style={{ alignSelf: 'center', width: d.px(300) }}>{t('localAccount')}</FText>
 </Canvas>;
}
