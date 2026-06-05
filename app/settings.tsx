import { Pressable, ScrollView, Text, View } from 'react-native';
import { Ghost, MonitorSmartphone, Layers, EyeOff } from 'lucide-react-native';
import { useUiStore, type AiMode } from '@/store/useUiStore';

const MODES: { key: AiMode; label: string; hint: string; icon: typeof Ghost }[] = [
    { key: 'ghost', label: 'Ghost only', hint: 'Ambient suggestions (default)', icon: Ghost },
    { key: 'hud', label: 'HUD only', hint: 'Live activity feed', icon: MonitorSmartphone },
    { key: 'both', label: 'Both', hint: 'Ghost + HUD', icon: Layers },
    { key: 'off', label: 'Off', hint: 'Disable AI surfaces', icon: EyeOff },
];

export default function SettingsScreen() {
    const aiMode = useUiStore((s) => s.aiMode);
    const setAiMode = useUiStore((s) => s.setAiMode);

    return (
        <ScrollView className="flex-1 bg-bg" contentContainerStyle={{ padding: 16 }}>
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
                            <View className="flex-1 ml-3">
                                <Text className={active ? 'text-primary-soft font-semibold' : 'text-ink'}>{m.label}</Text>
                                <Text className="text-ink-muted text-xs mt-0.5">{m.hint}</Text>
                            </View>
                            {active && <Text className="text-primary-soft text-xs">●</Text>}
                        </Pressable>
                    );
                })}
            </View>

            <View className="bg-bg-card rounded-2xl p-4 mb-3">
                <Text className="text-ink font-semibold mb-1">App version</Text>
                <Text className="text-ink-muted">0.1.0 (development)</Text>
            </View>
            <View className="bg-bg-card rounded-2xl p-4">
                <Text className="text-ink font-semibold mb-1">About</Text>
                <Text className="text-ink-muted">DelegateCart — AI Commerce.</Text>
            </View>
        </ScrollView>
    );
}
