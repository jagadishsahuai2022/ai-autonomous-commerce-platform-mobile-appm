import { useState } from 'react';
import { FlatList, TextInput, View } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { productService } from '@/services/products';
import { ProductCard } from '@/components/ProductCard';
import { EmptyState } from '@/components/EmptyState';
import { mock } from '@/lib/mock';

export default function SearchScreen() {
    const [q, setQ] = useState('');
    const { data } = useQuery({
        queryKey: ['search', q],
        queryFn: () => productService.list({ q }).then((r) => r.items).catch(() => mock.products),
        placeholderData: mock.products,
    });

    return (
        <View className="flex-1 bg-bg">
            <View className="px-4 pt-3 pb-2">
                <TextInput
                    value={q}
                    onChangeText={setQ}
                    placeholder="Search products"
                    placeholderTextColor="#5C6378"
                    className="bg-bg-card text-ink rounded-xl px-4 py-3"
                    autoCorrect={false}
                />
            </View>
            <FlatList
                data={data ?? []}
                keyExtractor={(p) => String(p.id)}
                numColumns={2}
                contentContainerStyle={{ padding: 12 }}
                columnWrapperStyle={{ gap: 12 }}
                ListEmptyComponent={<EmptyState title="No results" body="Try a different keyword." />}
                renderItem={({ item }) => (
                    <View style={{ flex: 1 }}>
                        <ProductCard product={item} />
                    </View>
                )}
            />
        </View>
    );
}
