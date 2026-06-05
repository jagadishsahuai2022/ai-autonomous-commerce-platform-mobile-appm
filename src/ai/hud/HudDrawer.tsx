import { useMemo } from 'react';
import { Pressable, Text, View } from 'react-native';
import { ChevronDown, ChevronUp, Activity, Filter } from 'lucide-react-native';
import { useUiStore } from '@/store/useUiStore';
import { useAiActivityStore, type AiEvent } from '@/store/useAiActivityStore';
import { ActivityLogList } from './ActivityLogList';
import { useHudController } from './useHudController';

const LEVEL_TONE: Record<AiEvent['level'], string> = {
    info: 'text-ink-muted',
    match: 'text-primary-soft',
    warn: 'text-warning',
    success: 'text-success',
};

/**
 * HudDrawer — Concept B: terminal-style activity feed.
 * Default = collapsed 28px strip showing the most recent event.
 * Tap to expand to ~320px drawer with a streaming log.
 */
export function HudDrawer() {
    const aiMode = useUiStore((s) => s.aiMode);
    const enabled = aiMode === 'hud' || aiMode === 'both';
    const { expanded, toggle, levels, cycleLevels } = useHudController();
    const events = useAiActivityStore((s) => s.events);

    const latest = useMemo(() => events[0], [events]);

    if (!enabled) return null;

    return (
        <View
            pointerEvents="box-none"
            style={{ position: 'absolute', left: 0, right: 0, top: 0 }}
        >
            <Pressable
                onPress={toggle}
                className="bg-bg-soft border-b border-bg-card px-3"
                style={{ paddingTop: 36 }}
            >
                <View className="flex-row items-center" style={{ minHeight: 28 }}>
                    <Activity size={12} color="#06B6D4" />
                    <Text className="text-accent text-[10px] font-mono ml-2 mr-2 uppercase">AI</Text>
                    <Text className={`flex-1 text-[11px] font-mono ${latest ? LEVEL_TONE[latest.level] : 'text-ink-faint'}`} numberOfLines={1}>
                        {latest ? latest.message : 'idle…'}
                    </Text>
                    {expanded ? <ChevronUp size={14} color="#9AA0B4" /> : <ChevronDown size={14} color="#9AA0B4" />}
                </View>
            </Pressable>
            {expanded && (
                <View className="bg-bg-soft border-b border-bg-card">
                    <View className="flex-row items-center justify-between px-3 py-2 border-b border-bg-card">
                        <Text className="text-ink-faint font-mono text-[10px] uppercase">
                            Filter: {levels.join(' / ')}
                        </Text>
                        <Pressable onPress={cycleLevels} hitSlop={8} className="flex-row items-center">
                            <Filter size={12} color="#9AA0B4" />
                            <Text className="text-ink-muted font-mono text-[10px] ml-1">cycle</Text>
                        </Pressable>
                    </View>
                    <ActivityLogList levels={levels} />
                </View>
            )}
        </View>
    );
}
