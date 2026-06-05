import { Text, View } from 'react-native';

export function ConfidenceBadge({ score }: { score: number }) {
    const pct = Math.round(score * 100);
    const tone = pct >= 85 ? 'bg-success' : pct >= 65 ? 'bg-primary' : 'bg-warning';
    return (
        <View className={`${tone} px-2 py-0.5 rounded-pill`}>
            <Text className="text-white text-[10px] font-semibold">{pct}% match</Text>
        </View>
    );
}
