import { useState } from 'react';
import { View, Text, TextInput, Pressable, ActivityIndicator, Alert } from 'react-native';
import { router } from 'expo-router';
import { authService } from '@/services/auth';
import { useAuthStore } from '@/store/useAuthStore';

export default function PhoneOtpScreen() {
    const [phone, setPhone] = useState('+91');
    const [code, setCode] = useState('');
    const [stage, setStage] = useState<'phone' | 'code'>('phone');
    const [loading, setLoading] = useState(false);
    const setSession = useAuthStore((s) => s.setSession);

    const sendCode = async () => {
        setLoading(true);
        try {
            await authService.phoneSend(phone);
            setStage('code');
        } catch (e: unknown) {
            Alert.alert('Could not send', e instanceof Error ? e.message : 'Unknown');
        } finally {
            setLoading(false);
        }
    };

    const verify = async () => {
        setLoading(true);
        try {
            const res = await authService.phoneVerify(phone, code);
            await setSession(res);
            router.replace('/(tabs)');
        } catch (e: unknown) {
            Alert.alert('Verification failed', e instanceof Error ? e.message : 'Unknown');
        } finally {
            setLoading(false);
        }
    };

    return (
        <View className="flex-1 bg-bg px-6 justify-center">
            <Text className="text-ink text-3xl font-bold mb-1">Phone sign-in</Text>
            <Text className="text-ink-muted mb-8">
                {stage === 'phone' ? "We'll send a 6-digit code" : `Enter the code sent to ${phone}`}
            </Text>
            {stage === 'phone' ? (
                <>
                    <TextInput value={phone} onChangeText={setPhone} keyboardType="phone-pad"
                        placeholderTextColor="#5C6378" className="bg-bg-card text-ink rounded-xl px-4 py-3 mb-5" />
                    <Pressable onPress={sendCode} disabled={loading || phone.length < 8}
                        className="bg-primary rounded-xl py-3 items-center">
                        {loading ? <ActivityIndicator color="#fff" /> : <Text className="text-white font-semibold">Send code</Text>}
                    </Pressable>
                </>
            ) : (
                <>
                    <TextInput value={code} onChangeText={setCode} keyboardType="number-pad" maxLength={6}
                        placeholder="123456" placeholderTextColor="#5C6378"
                        className="bg-bg-card text-ink rounded-xl px-4 py-3 mb-5 text-center text-2xl tracking-[8px]" />
                    <Pressable onPress={verify} disabled={loading || code.length !== 6}
                        className="bg-primary rounded-xl py-3 items-center">
                        {loading ? <ActivityIndicator color="#fff" /> : <Text className="text-white font-semibold">Verify</Text>}
                    </Pressable>
                    <Pressable onPress={() => setStage('phone')} className="mt-4 items-center">
                        <Text className="text-accent">Change number</Text>
                    </Pressable>
                </>
            )}
        </View>
    );
}
