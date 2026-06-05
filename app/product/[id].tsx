import { useEffect } from 'react';
import { Alert, Image, Pressable, ScrollView, Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { productService } from '@/services/products';
import { cartService } from '@/services/cart';
import { mock } from '@/lib/mock';
import { LoadingView } from '@/components/LoadingView';
import { ConfidenceBadge } from '@/components/ConfidenceBadge';
import { useAiActivityStore } from '@/store/useAiActivityStore';

export default function ProductDetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const productId = Number(id);
    const qc = useQueryClient();
    const push = useAiActivityStore((s) => s.push);

    const { data, isLoading } = useQuery({
        queryKey: ['product', productId],
        queryFn: () =>
            productService
                .byId(productId)
                .catch(() => mock.products.find((p) => p.id === productId) ?? mock.products[0]!),
        enabled: Number.isFinite(productId),
    });

    useEffect(() => {
        if (data) {
            void productService.logView(data.id);
            push({ level: 'info', message: `Viewing ${data.name}` });
        }
    }, [data, push]);

    const add = useMutation({
        mutationFn: () => cartService.add(productId, 1),
        onSuccess: (cart) => {
            qc.setQueryData(['cart'], cart);
            Alert.alert('Added to cart');
        },
        onError: () => Alert.alert('Could not add', 'Please try again.'),
    });

    if (isLoading || !data) return <LoadingView />;

    return (
        <ScrollView className="flex-1 bg-bg">
            {data.imageUrl && <Image source={{ uri: data.imageUrl }} className="w-full h-80" resizeMode="cover" />}
            <View className="p-4">
                <View className="flex-row items-start justify-between">
                    <Text className="text-ink text-xl font-bold flex-1 pr-2">{data.name}</Text>
                    <ConfidenceBadge score={0.88} />
                </View>
                <Text className="text-ink-muted text-xs mt-1">{data.brand} · {data.category}</Text>

                <View className="flex-row items-baseline mt-3 gap-2">
                    <Text className="text-ink text-2xl font-bold">₹{data.price.toLocaleString()}</Text>
                    {data.originalPrice && <Text className="text-ink-faint line-through">₹{data.originalPrice.toLocaleString()}</Text>}
                </View>
                <Text className="text-ink-muted mt-1">★ {data.rating.toFixed(1)} ({data.reviewCount} reviews)</Text>

                <View className="bg-bg-card rounded-2xl p-3 mt-4">
                    <Text className="text-primary-soft font-semibold mb-1">✨ Why this is recommended</Text>
                    <Text className="text-ink-muted text-sm">
                        Matches your budget, premium brand preference, and has the strongest reviews in this category.
                    </Text>
                </View>

                {data.description && <Text className="text-ink-muted mt-4 leading-5">{data.description}</Text>}

                <Pressable
                    onPress={() => add.mutate()}
                    disabled={add.isPending || !data.inStock}
                    className={`rounded-xl py-3 items-center mt-6 ${data.inStock ? 'bg-primary' : 'bg-bg-card'}`}
                >
                    <Text className="text-white font-semibold">
                        {!data.inStock ? 'Out of stock' : add.isPending ? 'Adding…' : 'Add to cart'}
                    </Text>
                </Pressable>
            </View>
        </ScrollView>
    );
}
