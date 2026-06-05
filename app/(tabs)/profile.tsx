import { Pressable, ScrollView, Text, View, Alert } from 'react-native';
import { router } from 'expo-router';
import { Ghost, MonitorSmartphone, Layers, EyeOff, ChevronRight } from 'lucide-react-native';
import { useAuthStore } from '@/store/useAuthStore';
import { useUiStore, type AiMode } from '@/store/useUiStore';

const MODES: { key: AiMode; label: string; icon: typeof Ghost }[] = [
    { key: 'ghost', label: 'Ghost (ambient suggestions)', icon: Ghost },
    { key: 'hud', label: 'HUD (live activity feed)', icon: MonitorSmartphone },
    { key: 'both', label: 'Both', icon: Layers },
    { key: 'off', label: 'Off', icon: EyeOff },
];

export default function ProfileScreen() {
    const user = useAuthStore((s) => s.user);
    const signOut = useAuthStore((s) => s.signOut);
    const aiMode = useUiStore((s) => s.aiMode);
    const setAiMode = useUiStore((s) => s.setAiMode);

    return (
        <ScrollView className="flex-1 bg-bg" contentContainerStyle={{ padding: 16 }}>
            <View className="bg-bg-card rounded-2xl p-4 mb-4">
                <Text className="text-ink text-xl font-bold">{user?.name ?? 'Guest'}</Text>
                <Text className="text-ink-muted">{user?.email ?? '—'}</Text>
                <Text className="text-accent text-xs mt-2">{user?.subscriptionPlan ?? 'BASIC'} plan</Text>
            </View>

            <Text className="text-ink-muted px-1 mb-2 uppercase text-xs">AI Mode</Text>
            <View className="bg-bg-card rounded-2xl overflow-hidden mb-4">
                {MODES.map((m, i) => {
                    const Icon = m.icon;
                    const active = aiMode === m.key;
                    return (
                        <Pressable
                            key={m.key}
                            onPress={() => setAiMode(m.key)}
                            className={`flex-row items-center px-4 py-3 ${i > 0 ? 'border-t border-bg-soft' : ''}`}
                        >
                            <Icon size={18} color={active ? '#8B8DF7' : '#9AA0B4'} />
                            <Text className={`ml-3 flex-1 ${active ? 'text-primary-soft font-semibold' : 'text-ink'}`}>{m.label}</Text>
                            {active && <Text className="text-primary-soft text-xs">●</Text>}
                        </Pressable>
                    );
                })}
            </View>

            <Text className="text-ink-muted px-1 mb-2 uppercase text-xs">Account</Text>
            <View className="bg-bg-card rounded-2xl overflow-hidden mb-4">
                <Pressable
                    onPress={() => router.push('/settings')}
                    className="flex-row items-center px-4 py-3"
                >
                    <Text className="flex-1 text-ink">Settings</Text>
                    <ChevronRight size={18} color="#9AA0B4" />
                </Pressable>
            </View>

            <Pressable
                onPress={() => Alert.alert('Sign out?', undefined, [
                    { text: 'Cancel', style: 'cancel' },
                    { text: 'Sign out', style: 'destructive', onPress: () => { void signOut().then(() => router.replace('/(auth)/sign-in')); } },
                ])}
                className="bg-danger/20 rounded-xl py-3 items-center mt-2"
            >
                <Text className="text-danger font-semibold">Sign out</Text>
            </Pressable>
        </ScrollView>
    );
}
