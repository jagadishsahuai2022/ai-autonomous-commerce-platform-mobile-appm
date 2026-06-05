import { useEffect } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, withTiming, runOnJS } from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { Sparkles, X } from 'lucide-react-native';
import { router } from 'expo-router';
import type { FloatingSuggestion as Suggestion } from '@/store/useAiActivityStore';

export interface FloatingSuggestionProps {
    suggestion: Suggestion;
    onDismiss: () => void;
}

/**
 * Animated bottom sheet showing a single AI suggestion.
 * Slides up on mount, swipe-down to dismiss, auto-dismiss handled by parent.
 */
export function FloatingSuggestion({ suggestion, onDismiss }: FloatingSuggestionProps) {
    const ty = useSharedValue(120);
    const opacity = useSharedValue(0);

    useEffect(() => {
        ty.value = withSpring(0, { damping: 18, stiffness: 180 });
        opacity.value = withTiming(1, { duration: 220 });
    }, [ty, opacity, suggestion.id]);

    const dismiss = () => {
        ty.value = withTiming(140, { duration: 180 });
        opacity.value = withTiming(0, { duration: 180 }, (finished) => {
            if (finished) runOnJS(onDismiss)();
        });
    };

    const pan = Gesture.Pan()
        .onUpdate((e) => {
            if (e.translationY > 0) ty.value = e.translationY;
        })
        .onEnd((e) => {
            if (e.translationY > 60 || e.velocityY > 800) {
                ty.value = withTiming(200, { duration: 160 });
                opacity.value = withTiming(0, { duration: 160 }, (finished) => {
                    if (finished) runOnJS(onDismiss)();
                });
            } else {
                ty.value = withSpring(0, { damping: 16, stiffness: 200 });
            }
        });

    const animated = useAnimatedStyle(() => ({
        transform: [{ translateY: ty.value }],
        opacity: opacity.value,
    }));

    return (
        <GestureDetector gesture={pan}>
            <Animated.View style={[{ position: 'absolute', left: 12, right: 12, bottom: 90 }, animated]}>
                <Pressable
                    onPress={() => {
                        if (suggestion.cta) router.push(suggestion.cta.href as never);
                        dismiss();
                    }}
                >
                    <View className="bg-bg-card rounded-2xl p-3 border border-primary/40 flex-row items-center">
                        <View className="w-8 h-8 rounded-full bg-primary/20 items-center justify-center mr-3">
                            <Sparkles size={16} color="#8B8DF7" />
                        </View>
                        <View className="flex-1">
                            <Text className="text-ink font-semibold" numberOfLines={1}>{suggestion.title}</Text>
                            <Text className="text-ink-muted text-xs" numberOfLines={2}>{suggestion.body}</Text>
                        </View>
                        <Pressable hitSlop={10} onPress={dismiss}>
                            <X size={16} color="#9AA0B4" />
                        </Pressable>
                    </View>
                </Pressable>
            </Animated.View>
        </GestureDetector>
    );
}
