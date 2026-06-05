import { Tabs } from 'expo-router';
import { Home, Search, ShoppingCart, Package, User } from 'lucide-react-native';

export default function TabsLayout() {
    return (
        <Tabs
            screenOptions={{
                headerStyle: { backgroundColor: '#0B0B12' },
                headerTintColor: '#F5F6FB',
                tabBarStyle: { backgroundColor: '#15151F', borderTopColor: '#262739' },
                tabBarActiveTintColor: '#8B8DF7',
                tabBarInactiveTintColor: '#5C6378',
            }}
        >
            <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: ({ color, size }) => <Home color={color} size={size} /> }} />
            <Tabs.Screen name="search" options={{ title: 'Search', tabBarIcon: ({ color, size }) => <Search color={color} size={size} /> }} />
            <Tabs.Screen name="cart" options={{ title: 'Cart', tabBarIcon: ({ color, size }) => <ShoppingCart color={color} size={size} /> }} />
            <Tabs.Screen name="orders" options={{ title: 'Orders', tabBarIcon: ({ color, size }) => <Package color={color} size={size} /> }} />
            <Tabs.Screen name="profile" options={{ title: 'You', tabBarIcon: ({ color, size }) => <User color={color} size={size} /> }} />
        </Tabs>
    );
}
