import { useEffect, useMemo } from 'react';
import { FlatList, Text, View, RefreshControl } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { recommendationService } from '@/services/recommendations';
import { useAuthStore } from '@/store/useAuthStore';
import { useAiActivityStore } from '@/store/useAiActivityStore';
import { ProductCard } from '@/components/ProductCard';
import { LoadingView } from '@/components/LoadingView';
import { mock } from '@/lib/mock';

export default function HomeScreen() {
    const user = useAuthStore((s) => s.user);
    const push = useAiActivityStore((s) => s.push);

    const { data, isLoading, refetch, isRefetching } = useQuery({
        queryKey: ['recommendations', user?.id ?? 0],
        queryFn: () => (user ? recommendationService.forUser(user.id) : Promise.resolve(mock.recommendations())),
        placeholderData: mock.recommendations(),
    });

    const items = useMemo(() => data ?? [], [data]);

    useEffect(() => {
        if (items[0]) {
            push({ level: 'info', message: `Loaded ${items.length} personalized picks` });
            const top = items[0];
            if (top.score >= 0.85) {
                push({ level: 'match', message: `Top pick: ${top.product.name} (${Math.round(top.score * 100)}%)` });
            }
        }
    }, [items, push]);

    if (isLoading && items.length === 0) return <LoadingView />;

    return (
        <FlatList
            contentContainerStyle={{ padding: 12 }}
            refreshControl={<RefreshControl refreshing={isRefetching} onRefresh={refetch} tintColor="#8B8DF7" />}
            data={items}
            keyExtractor={(it) => String(it.product.id)}
            numColumns={2}
            columnWrapperStyle={{ gap: 12 }}
            ListHeaderComponent={
                <View className="px-1 pt-2 pb-3">
                    <Text className="text-ink-muted">Hello{user?.name ? `, ${user.name}` : ''}</Text>
                    <Text className="text-ink text-2xl font-bold">For you</Text>
                </View>
            }
            renderItem={({ item }) => (
                <View style={{ flex: 1 }}>
                    <ProductCard product={item.product} score={item.score} reason={item.explanation?.summary} />
                </View>
            )}
        />
    );
}
