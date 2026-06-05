import { useState } from 'react';
import { Alert, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { useMutation } from '@tanstack/react-query';
import { orderService } from '@/services/orders';
import { useAiActivityStore } from '@/store/useAiActivityStore';

export default function CheckoutScreen() {
    const [address, setAddress] = useState('');
    const [method, setMethod] = useState<'card' | 'upi' | 'cod'>('upi');
    const push = useAiActivityStore((s) => s.push);

    const place = useMutation({
        mutationFn: () => orderService.checkout({ paymentMethod: method }),
        onSuccess: (order) => {
            push({ level: 'success', message: `Order #${order.id} placed` });
            Alert.alert('Order placed', `Order #${order.id}`, [{ text: 'OK', onPress: () => router.replace('/(tabs)/orders') }]);
        },
        onError: () => Alert.alert('Checkout failed', 'Please try again.'),
    });

    return (
        <ScrollView className="flex-1 bg-bg" contentContainerStyle={{ padding: 16 }}>
            <Text className="text-ink-muted uppercase text-xs mb-2">Delivery address</Text>
            <TextInput
                value={address}
                onChangeText={setAddress}
                placeholder="Enter shipping address"
                placeholderTextColor="#5C6378"
                multiline
                className="bg-bg-card text-ink rounded-xl px-4 py-3 mb-5 min-h-[80px]"
            />

            <Text className="text-ink-muted uppercase text-xs mb-2">Payment method</Text>
            <View className="bg-bg-card rounded-2xl overflow-hidden mb-5">
                {(['upi', 'card', 'cod'] as const).map((m, i) => (
                    <Pressable
                        key={m}
                        onPress={() => setMethod(m)}
                        className={`px-4 py-3 ${i > 0 ? 'border-t border-bg-soft' : ''} ${method === m ? 'bg-primary/10' : ''}`}
                    >
                        <Text className={method === m ? 'text-primary-soft font-semibold' : 'text-ink'}>
                            {m === 'upi' ? 'UPI / Google Pay' : m === 'card' ? 'Credit / Debit card' : 'Cash on delivery'}
                        </Text>
                    </Pressable>
                ))}
            </View>

            <Pressable
                onPress={() => place.mutate()}
                disabled={place.isPending || !address}
                className={`rounded-xl py-3 items-center ${address ? 'bg-primary' : 'bg-bg-card'}`}
            >
                <Text className="text-white font-semibold">{place.isPending ? 'Placing…' : 'Place order'}</Text>
            </Pressable>
        </ScrollView>
    );
}
