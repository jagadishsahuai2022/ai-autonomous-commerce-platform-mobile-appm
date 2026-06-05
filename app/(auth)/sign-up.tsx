import { useState } from 'react';
import { View, Text, TextInput, Pressable, ActivityIndicator, Alert } from 'react-native';
import { Link, router } from 'expo-router';
import { authService } from '@/services/auth';
import { useAuthStore } from '@/store/useAuthStore';

export default function SignUpScreen() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const setSession = useAuthStore((s) => s.setSession);

    const submit = async () => {
        if (!email || !password) return Alert.alert('Missing fields', 'Email and password required.');
        setLoading(true);
        try {
            const res = await authService.signUp({ name, email, password });
            await setSession(res);
            router.replace('/(tabs)');
        } catch (e: unknown) {
            Alert.alert('Sign-up failed', e instanceof Error ? e.message : 'Unknown error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <View className="flex-1 bg-bg px-6 justify-center">
            <Text className="text-ink text-3xl font-bold mb-1">Create account</Text>
            <Text className="text-ink-muted mb-8">Join DelegateCart</Text>
            <TextInput placeholder="Full name" placeholderTextColor="#5C6378" value={name} onChangeText={setName}
                className="bg-bg-card text-ink rounded-xl px-4 py-3 mb-3" />
            <TextInput placeholder="Email" placeholderTextColor="#5C6378" autoCapitalize="none" keyboardType="email-address"
                value={email} onChangeText={setEmail} className="bg-bg-card text-ink rounded-xl px-4 py-3 mb-3" />
            <TextInput placeholder="Password" placeholderTextColor="#5C6378" secureTextEntry
                value={password} onChangeText={setPassword} className="bg-bg-card text-ink rounded-xl px-4 py-3 mb-5" />
            <Pressable onPress={submit} disabled={loading} className="bg-primary rounded-xl py-3 items-center">
                {loading ? <ActivityIndicator color="#fff" /> : <Text className="text-white font-semibold">Create account</Text>}
            </Pressable>
            <Link href="/(auth)/sign-in" className="text-accent text-center mt-5">Already have an account? Sign in</Link>
        </View>
    );
}
