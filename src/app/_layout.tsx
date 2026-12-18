import React from 'react';
import { ActivityIndicator, View, Text } from 'react-native';
import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Store, useApp } from '../lib/store';
import { usePalette } from '../components/ui';
function Routes() {
    const { ready, fatal, account } = useApp();
    const c = usePalette();
    if (!ready || fatal)
        return <View style={{ flex: 1, backgroundColor: c.bg, alignItems: 'center', justifyContent: 'center', padding: 24 }}>{fatal ? <Text style={{ color: c.text }}>{fatal}</Text> : <ActivityIndicator color={c.primary}/>}</View>;
    return <><StatusBar style={c.dark ? 'light' : 'dark'}/><Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: c.bg } }}>
 <Stack.Protected guard={!account}><Stack.Screen name="login"/><Stack.Screen name="signup"/></Stack.Protected>
 <Stack.Protected guard={!!account}><Stack.Screen name="index"/><Stack.Screen name="detail"/><Stack.Screen name="habit-form"/><Stack.Screen name="favorites"/><Stack.Screen name="profile"/><Stack.Screen name="settings-menu"/><Stack.Screen name="settings"/><Stack.Screen name="api"/><Stack.Screen name="notifications"/><Stack.Screen name="privacy"/></Stack.Protected>
 </Stack></>;
}
export default function Layout() { return <SafeAreaProvider><Store><Routes /></Store></SafeAreaProvider>; }
