import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withRepeat, withSequence } from 'react-native-reanimated';
import { useUiStore } from '@/store/useUiStore';
import { useAiActivityStore } from '@/store/useAiActivityStore';
import { useRevenueLeakageDetector } from './useRevenueLeakageDetector';
import { FloatingSuggestion } from './FloatingSuggestion';

/**
 * GhostOverlay — Concept A: ambient AI surface.
 * Renders nothing by default. When a FloatingSuggestion is pushed, it slides up
 * from the bottom with a soft glow. Auto-dismisses after 6s; swipe/tap to dismiss.
 * Also runs a subtle bottom-edge gradient pulse when AI activity is hot.
 */
export function GhostOverlay() {
    const aiMode = useUiStore((s) => s.aiMode);
    const enabled = aiMode === 'ghost' || aiMode === 'both';

    const suggestion = useAiActivityStore((s) => s.suggestion);
    const setSuggestion = useAiActivityStore((s) => s.setSuggestion);
    const recentEvents = useAiActivityStore((s) => s.events.slice(0, 3));

    // background "thinking" detector
    useRevenueLeakageDetector(enabled);

    const glow = useSharedValue(0);
    useEffect(() => {
        if (!enabled) {
            glow.value = withTiming(0, { duration: 200 });
            return;
        }
        const hot = recentEvents.some((e) => Date.now() - e.ts < 5000);
        glow.value = hot
            ? withRepeat(withSequence(withTiming(1, { duration: 900 }), withTiming(0.3, { duration: 900 })), -1, true)
            : withTiming(0.15, { duration: 600 });
    }, [enabled, recentEvents, glow]);

    const glowStyle = useAnimatedStyle(() => ({ opacity: glow.value }));

    // auto-dismiss suggestion
    useEffect(() => {
        if (!suggestion) return;
        const remaining = suggestion.expiresAt - Date.now();
        if (remaining <= 0) {
            setSuggestion(null);
            return;
        }
        const t = setTimeout(() => setSuggestion(null), remaining);
        return () => clearTimeout(t);
    }, [suggestion, setSuggestion]);

    if (!enabled) return null;

    return (
        <View pointerEvents="box-none" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, top: 0 }}>
            {/* ambient bottom glow */}
            <Animated.View
                pointerEvents="none"
                style={[
                    {
                        position: 'absolute',
                        left: 0,
                        right: 0,
                        bottom: 0,
                        height: 80,
                        backgroundColor: '#6366F1',
                    },
                    glowStyle,
                ]}
            />
            {suggestion && (
                <FloatingSuggestion
                    key={suggestion.id}
                    suggestion={suggestion}
                    onDismiss={() => setSuggestion(null)}
                />
            )}
        </View>
    );
}
