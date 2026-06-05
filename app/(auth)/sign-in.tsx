import { useState } from 'react';
import { View, Text, TextInput, Pressable, ActivityIndicator, Alert } from 'react-native';
import { Link, router } from 'expo-router';
import { useAuthStore } from '@/store/useAuthStore';
import { authService } from '@/services/auth';

export default function SignInScreen() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const setSession = useAuthStore((s) => s.setSession);

    const submit = async () => {
        if (!email || !password) return Alert.alert('Missing fields', 'Email and password required.');
        setLoading(true);
        try {
            const res = await authService.signInEmail({ email, password });
            await setSession(res);
            router.replace('/(tabs)');
        } catch (e: unknown) {
            Alert.alert('Sign-in failed', e instanceof Error ? e.message : 'Unknown error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <View className="flex-1 bg-bg px-6 justify-center">
            <Text className="text-ink text-3xl font-bold mb-1">Welcome back</Text>
            <Text className="text-ink-muted mb-8">Sign in to DelegateCart</Text>
            <TextInput
                placeholder="Email"
                placeholderTextColor="#5C6378"
                autoCapitalize="none"
                keyboardType="email-address"
                value={email}
                onChangeText={setEmail}
                className="bg-bg-card text-ink rounded-xl px-4 py-3 mb-3"
            />
            <TextInput
                placeholder="Password"
                placeholderTextColor="#5C6378"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
                className="bg-bg-card text-ink rounded-xl px-4 py-3 mb-5"
            />
            <Pressable
                onPress={submit}
                disabled={loading}
                className="bg-primary rounded-xl py-3 items-center"
            >
                {loading ? <ActivityIndicator color="#fff" /> : <Text className="text-white font-semibold">Sign in</Text>}
            </Pressable>
            <View className="flex-row justify-between mt-5">
                <Link href="/(auth)/phone-otp" className="text-accent">Use phone OTP</Link>
                <Link href="/(auth)/sign-up" className="text-accent">Create account</Link>
            </View>
        </View>
    );
}
