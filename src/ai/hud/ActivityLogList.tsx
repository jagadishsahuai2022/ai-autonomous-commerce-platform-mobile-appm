import { FlatList, Text, View } from 'react-native';
import { useAiActivityStore, type AiEvent, type AiEventLevel } from '@/store/useAiActivityStore';

const LEVEL_TONE: Record<AiEventLevel, string> = {
    info: 'text-ink-muted',
    match: 'text-primary-soft',
    warn: 'text-warning',
    success: 'text-success',
};

export interface ActivityLogListProps {
    /** Filter to events at-or-above these levels. */
    levels?: AiEventLevel[];
    height?: number;
}

/**
 * Terminal-styled streaming log of AI events.
 * Pure renderer — driven entirely by `useAiActivityStore.events`.
 */
export function ActivityLogList({ levels, height = 320 }: ActivityLogListProps) {
    const events = useAiActivityStore((s) => s.events);
    const filtered = levels && levels.length ? events.filter((e) => levels.includes(e.level)) : events;

    return (
        <View style={{ height }}>
            <FlatList
                data={filtered}
                keyExtractor={(e) => e.id}
                contentContainerStyle={{ padding: 12 }}
                renderItem={({ item }) => <LogRow event={item} />}
                ListEmptyComponent={
                    <Text className="text-ink-faint font-mono text-[11px]">No AI events yet. Browse to see live activity.</Text>
                }
            />
        </View>
    );
}

function LogRow({ event }: { event: AiEvent }) {
    return (
        <View className="flex-row mb-1">
            <Text className="text-ink-faint font-mono text-[10px] mr-2">
                [{new Date(event.ts).toLocaleTimeString()}]
            </Text>
            <Text className={`font-mono text-[11px] flex-1 ${LEVEL_TONE[event.level]}`}>{event.message}</Text>
        </View>
    );
}
