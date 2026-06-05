import { Text, View } from 'react-native';

export function EmptyState({ title, body }: { title: string; body?: string }) {
    return (
        <View className="flex-1 items-center justify-center p-8">
            <Text className="text-ink text-lg font-semibold mb-1">{title}</Text>
            {body && <Text className="text-ink-muted text-center">{body}</Text>}
        </View>
    );
}
