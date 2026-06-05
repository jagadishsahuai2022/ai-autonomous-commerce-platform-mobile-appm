import '../global.css';
import { useEffect } from 'react';
import { Stack, SplashScreen } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/lib/queryClient';
import { GhostOverlay } from '@/ai/ghost/GhostOverlay';
import { HudDrawer } from '@/ai/hud/HudDrawer';
import { useAuthStore } from '@/store/useAuthStore';

SplashScreen.preventAutoHideAsync().catch(() => undefined);

export default function RootLayout() {
    const hydrate = useAuthStore((s) => s.hydrate);
    useEffect(() => {
        void hydrate().finally(() => SplashScreen.hideAsync().catch(() => undefined));
    }, [hydrate]);

    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <SafeAreaProvider>
                <QueryClientProvider client={queryClient}>
                    <StatusBar style="light" />
                    <Stack
                        screenOptions={{
                            headerStyle: { backgroundColor: '#0B0B12' },
                            headerTintColor: '#F5F6FB',
                            contentStyle: { backgroundColor: '#0B0B12' },
                        }}
                    >
                        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
                        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                        <Stack.Screen name="product/[id]" options={{ title: 'Product' }} />
                        <Stack.Screen name="orders/[id]" options={{ title: 'Order' }} />
                        <Stack.Screen name="checkout" options={{ title: 'Checkout' }} />
                        <Stack.Screen name="settings" options={{ title: 'Settings' }} />
                    </Stack>
                    <GhostOverlay />
                    <HudDrawer />
                </QueryClientProvider>
            </SafeAreaProvider>
        </GestureHandlerRootView>
    );
}
