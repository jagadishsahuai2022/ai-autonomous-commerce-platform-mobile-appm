import { FlatList, Image, RefreshControl, Text, View } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { orderService } from '@/services/orders';
import { mock } from '@/lib/mock';
import { EmptyState } from '@/components/EmptyState';
import { LoadingView } from '@/components/LoadingView';

const STATUS_TONE: Record<string, string> = {
    pending: 'text-warning', confirmed: 'text-primary', shipped: 'text-accent', delivered: 'text-success', cancelled: 'text-danger',
};

export default function OrdersScreen() {
    const { data, isLoading, refetch, isRefetching } = useQuery({
        queryKey: ['orders'],
        queryFn: () => orderService.list().catch(() => mock.orders()),
        placeholderData: mock.orders(),
        refetchInterval: 30_000,
    });

    if (isLoading && !data) return <LoadingView />;
    if (!data || data.length === 0) return <EmptyState title="No orders yet" body="Place your first order to see it here." />;

    return (
        <FlatList
            data={data}
            keyExtractor={(o) => String(o.id)}
            contentContainerStyle={{ padding: 12 }}
            ItemSeparatorComponent={() => <View className="h-3" />}
            refreshControl={<RefreshControl refreshing={isRefetching} onRefresh={refetch} tintColor="#8B8DF7" />}
            renderItem={({ item }) => (
                <View className="bg-bg-card rounded-2xl p-3">
                    <View className="flex-row justify-between mb-2">
                        <Text className="text-ink-muted text-xs">Order #{item.id}</Text>
                        <Text className={`text-xs font-semibold uppercase ${STATUS_TONE[item.status] ?? 'text-ink-muted'}`}>{item.status}</Text>
                    </View>
                    {item.items.map((it) => (
                        <View key={it.id} className="flex-row items-center mb-2">
                            {it.imageUrl && <Image source={{ uri: it.imageUrl }} className="w-12 h-12 rounded-md" />}
                            <View className="flex-1 ml-3">
                                <Text className="text-ink" numberOfLines={1}>{it.productName}</Text>
                                <Text className="text-ink-muted text-xs">Qty {it.quantity} · ₹{it.unitPrice.toLocaleString()}</Text>
                            </View>
                        </View>
                    ))}
                    <View className="flex-row justify-between mt-2">
                        <Text className="text-ink-muted text-xs">{new Date(item.createdAt).toLocaleString()}</Text>
                        <Text className="text-ink font-bold">₹{item.total.toLocaleString()}</Text>
                    </View>
                </View>
            )}
        />
    );
}
