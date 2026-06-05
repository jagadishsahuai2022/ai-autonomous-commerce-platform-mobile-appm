import { Pressable, Text, View, Image } from 'react-native';
import { router } from 'expo-router';
import { Sparkles, Info } from 'lucide-react-native';
import type { Recommendation } from '@/types/api';
import { ConfidenceBadge } from './ConfidenceBadge';
import { useState } from 'react';

export interface RecommendationCardProps {
    rec: Recommendation;
}

/**
 * Recommendation grid card with a "Why?" toggle that reveals the AI explanation.
 */
export function RecommendationCard({ rec }: RecommendationCardProps) {
    const [showWhy, setShowWhy] = useState(false);
    const { product, score, explanation } = rec;

    return (
        <Pressable
            onPress={() => router.push(`/product/${product.id}`)}
            className="bg-bg-card rounded-2xl overflow-hidden mb-3"
        >
            <View className="aspect-square bg-bg-soft">
                {product.imageUrl ? (
                    <Image source={{ uri: product.imageUrl }} className="w-full h-full" resizeMode="cover" />
                ) : (
                    <View className="flex-1 items-center justify-center">
                        <Text className="text-ink-faint">No image</Text>
                    </View>
                )}
                <View className="absolute top-2 right-2">
                    <ConfidenceBadge score={score} />
                </View>
                {explanation?.summary && (
                    <Pressable
                        onPress={(e) => { e.stopPropagation(); setShowWhy((v) => !v); }}
                        hitSlop={8}
                        className="absolute top-2 left-2 bg-black/40 rounded-full px-2 py-1 flex-row items-center"
                    >
                        <Info size={11} color="#F5F6FB" />
                        <Text className="text-white text-[10px] ml-1 font-semibold">Why?</Text>
                    </Pressable>
                )}
            </View>
            <View className="px-3 py-2">
                <Text numberOfLines={1} className="text-ink font-semibold">{product.name}</Text>
                <View className="flex-row items-center justify-between mt-1">
                    <Text className="text-ink font-bold">₹{product.price.toLocaleString()}</Text>
                    <Text className="text-ink-muted text-xs">★ {product.rating.toFixed(1)}</Text>
                </View>
                {showWhy && explanation?.summary && (
                    <View className="mt-2 bg-primary/10 rounded-lg p-2 flex-row">
                        <Sparkles size={12} color="#8B8DF7" />
                        <Text className="text-primary-soft text-xs ml-1 flex-1">{explanation.summary}</Text>
                    </View>
                )}
            </View>
        </Pressable>
    );
}
