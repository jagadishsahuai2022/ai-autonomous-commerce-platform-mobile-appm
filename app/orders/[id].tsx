import { useEffect } from 'react';
import { Image, RefreshControl, ScrollView, Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { orderService } from '@/services/orders';
import { mock } from '@/lib/mock';
import { LoadingView } from '@/components/LoadingView';
import { useAiActivityStore } from '@/store/useAiActivityStore';

const STATUS_TONE: Record<string, string> = {
    pending: 'text-warning', confirmed: 'text-primary', shipped: 'text-accent', delivered: 'text-success', cancelled: 'text-danger',
};

const TERMINAL = new Set(['delivered', 'cancelled']);

export default function OrderDetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const orderId = Number(id);
    const push = useAiActivityStore((s) => s.push);

    const { data, isLoading, refetch, isRefetching } = useQuery({
        queryKey: ['order', orderId],
        queryFn: () =>
            orderService
                .byId(orderId)
                .catch(() => mock.orders().find((o) => o.id === orderId) ?? mock.orders()[0]!),
        enabled: Number.isFinite(orderId),
        // Polling: refresh every 15s until the order reaches a terminal state.
        refetchInterval: (q) => (q.state.data && TERMINAL.has(q.state.data.status) ? false : 15_000),
    });

    useEffect(() => {
        if (data) push({ level: 'info', message: `Order #${data.id} status: ${data.status}` });
    }, [data?.id, data?.status, push, data]);

    if (isLoading || !data) return <LoadingView />;

    return (
        <ScrollView
            className="flex-1 bg-bg"
            contentContainerStyle={{ padding: 16 }}
            refreshControl={<RefreshControl refreshing={isRefetching} onRefresh={refetch} tintColor="#8B8DF7" />}
        >
            <View className="bg-bg-card rounded-2xl p-4 mb-4">
                <View className="flex-row justify-between mb-1">
                    <Text className="text-ink text-lg font-bold">Order #{data.id}</Text>
                    <Text className={`uppercase font-semibold text-xs ${STATUS_TONE[data.status] ?? 'text-ink-muted'}`}>{data.status}</Text>
                </View>
                <Text className="text-ink-muted text-xs">{new Date(data.createdAt).toLocaleString()}</Text>
                {data.trackingUrl && <Text className="text-accent text-xs mt-2">Tracking: {data.trackingUrl}</Text>}
            </View>

            <Text className="text-ink-muted uppercase text-xs mb-2 px-1">Items</Text>
            <View className="bg-bg-card rounded-2xl overflow-hidden mb-4">
                {data.items.map((it, i) => (
                    <View key={it.id} className={`flex-row items-center px-3 py-3 ${i > 0 ? 'border-t border-bg-soft' : ''}`}>
                        {it.imageUrl && <Image source={{ uri: it.imageUrl }} className="w-14 h-14 rounded-lg" />}
                        <View className="flex-1 ml-3">
                            <Text className="text-ink" numberOfLines={1}>{it.productName}</Text>
                            <Text className="text-ink-muted text-xs">Qty {it.quantity} · ₹{it.unitPrice.toLocaleString()}</Text>
                        </View>
                        <Text className="text-ink font-semibold">₹{(it.unitPrice * it.quantity).toLocaleString()}</Text>
                    </View>
                ))}
            </View>

            <View className="bg-bg-card rounded-2xl p-4">
                <View className="flex-row justify-between">
                    <Text className="text-ink-muted">Total</Text>
                    <Text className="text-ink text-lg font-bold">₹{data.total.toLocaleString()}</Text>
                </View>
            </View>
        </ScrollView>
    );
}
