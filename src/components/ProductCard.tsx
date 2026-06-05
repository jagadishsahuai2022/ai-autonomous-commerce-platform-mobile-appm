import { Image, Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import type { Product } from '@/types/api';
import { ConfidenceBadge } from './ConfidenceBadge';

export interface ProductCardProps {
    product: Product;
    score?: number;
    reason?: string;
}

export function ProductCard({ product, score, reason }: ProductCardProps) {
    return (
        <Pressable
            onPress={() => router.push(`/product/${product.id}`)}
            className="bg-bg-card rounded-2xl overflow-hidden mb-3"
        >
            <View className="aspect-square bg-bg-soft">
                {product.imageUrl ? (
                    <Image source={{ uri: product.imageUrl }} className="w-full h-full" resizeMode="cover" />
                ) : (
                    <View className="flex-1 items-center justify-center"><Text className="text-ink-faint">No image</Text></View>
                )}
                {typeof score === 'number' && (
                    <View className="absolute top-2 right-2"><ConfidenceBadge score={score} /></View>
                )}
            </View>
            <View className="px-3 py-2">
                <Text numberOfLines={1} className="text-ink font-semibold">{product.name}</Text>
                <View className="flex-row items-center justify-between mt-1">
                    <Text className="text-ink font-bold">₹{product.price.toLocaleString()}</Text>
                    <Text className="text-ink-muted text-xs">★ {product.rating.toFixed(1)}</Text>
                </View>
                {reason && <Text numberOfLines={2} className="text-ink-muted text-xs mt-1">✨ {reason}</Text>}
            </View>
        </Pressable>
    );
}
