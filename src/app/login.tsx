import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useError } from '../components/ui';
import { AlertLine, AuthField, Canvas, FButton, FText, Mark, useDesign } from '../components/figma';
import { useApp } from '../lib/store';
export default function LoginScreen() {
    const { login, t } = useApp();
    const router = useRouter();
    const formatError = useError();
    const d = useDesign();
    const [email, setEmail] = useState(''), [password, setPassword] = useState(''), [error, setError] = useState(''), [busy, setBusy] = useState(false);
    const submit = async () => { if (busy)
        return; setError(''); setBusy(true); try {
        await login(email, password);
    }
    catch (e) {
        setError(formatError(e));
    }
    finally {
        setBusy(false);
    } };
    return <Canvas style={{ paddingTop: d.px(138) }}>
  <FText size={40} mono weight="600" style={{ width: d.px(300), alignSelf: 'center' }}>Login</FText>
  <View style={{ position: 'absolute', left: 0, top: d.px(259), width: d.px(20), height: d.px(97), backgroundColor: d.pink }}/>
  <View style={{ alignItems: 'center', alignSelf: 'center', width: d.px(354), marginTop: d.px(39) }}>
   <Mark /><FText size={32} weight="600" style={{ marginTop: d.px(10), textAlign: 'center' }}>Welcome Back!</FText>
   <FText size={15} style={{ textAlign: 'center' }}>Login to your account</FText>
  </View>
  <View style={{ alignSelf: 'center', width: d.px(300), marginTop: d.px(43) }}>
   <AuthField label="Email Address." accessibilityLabel={t('email')} autoCapitalize="none" autoComplete="email" keyboardType="email-address" value={email} onChangeText={setEmail}/>
   <AuthField label="Password" accessibilityLabel={t('password')} mono={false} secureTextEntry autoComplete="current-password" value={password} onChangeText={setPassword} onSubmitEditing={submit} style={{ marginTop: d.px(40) }}/>
   <AlertLine error message={error}/>
   <FButton label="LOGIN" accessibilityLabel={t('login')} radius={0} background={d.accent} busy={busy} onPress={submit} style={{ marginTop: d.px(71), minHeight: d.px(40) }}/>
   <Pressable accessibilityRole="button" accessibilityLabel={t('signUpLink')} onPress={() => router.push('/signup')} style={{ marginTop: d.px(45), minHeight: d.px(36), alignItems: 'center', justifyContent: 'center' }}>
    <FText mono color={d.link} size={15} weight="600" style={{ textAlign: 'center' }}>Don't have an account? Register</FText>
   </Pressable>
  </View>
 </Canvas>;
}
