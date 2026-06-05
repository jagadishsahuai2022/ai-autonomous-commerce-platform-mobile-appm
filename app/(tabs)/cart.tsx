import { Alert, FlatList, Image, Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Trash2 } from 'lucide-react-native';
import { cartService } from '@/services/cart';
import { mock } from '@/lib/mock';
import { EmptyState } from '@/components/EmptyState';
import type { Cart } from '@/types/api';

export default function CartScreen() {
    const qc = useQueryClient();
    const { data } = useQuery<Cart>({
        queryKey: ['cart'],
        queryFn: () => cartService.get().catch(() => mock.cart()),
        placeholderData: mock.cart(),
    });

    const remove = useMutation({
        mutationFn: (id: number) => cartService.remove(id),
        onSuccess: (cart) => qc.setQueryData(['cart'], cart),
        onError: () => Alert.alert('Could not remove item'),
    });

    if (!data || data.items.length === 0) {
        return <EmptyState title="Your cart is empty" body="Add something nice from the Home tab." />;
    }

    return (
        <View className="flex-1 bg-bg">
            <FlatList
                data={data.items}
                keyExtractor={(it) => String(it.id)}
                contentContainerStyle={{ padding: 12 }}
                ItemSeparatorComponent={() => <View className="h-3" />}
                renderItem={({ item }) => (
                    <View className="bg-bg-card rounded-2xl p-3 flex-row items-center">
                        {item.product.imageUrl && <Image source={{ uri: item.product.imageUrl }} className="w-16 h-16 rounded-lg" />}
                        <View className="flex-1 ml-3">
                            <Text className="text-ink font-semibold" numberOfLines={1}>{item.product.name}</Text>
                            <Text className="text-ink-muted text-xs">Qty {item.quantity}</Text>
                            <Text className="text-ink font-bold mt-1">₹{(item.product.price * item.quantity).toLocaleString()}</Text>
                        </View>
                        <Pressable onPress={() => remove.mutate(item.id)} hitSlop={10}>
                            <Trash2 size={20} color="#EF4444" />
                        </Pressable>
                    </View>
                )}
            />
            <View className="px-4 py-4 border-t border-bg-soft bg-bg-soft">
                <View className="flex-row justify-between mb-2">
                    <Text className="text-ink-muted">Subtotal</Text>
                    <Text className="text-ink font-semibold">₹{data.subtotal.toLocaleString()}</Text>
                </View>
                <View className="flex-row justify-between mb-3">
                    <Text className="text-ink">Total</Text>
                    <Text className="text-ink text-lg font-bold">₹{data.total.toLocaleString()}</Text>
                </View>
                <Pressable
                    onPress={() => router.push('/checkout')}
                    className="bg-primary rounded-xl py-3 items-center"
                >
                    <Text className="text-white font-semibold">Proceed to checkout</Text>
                </Pressable>
            </View>
        </View>
    );
}
