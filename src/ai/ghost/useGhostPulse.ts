import { useEffect } from 'react';
import { useSharedValue, withRepeat, withSequence, withTiming } from 'react-native-reanimated';
import { useAiActivityStore } from '@/store/useAiActivityStore';
import { useUiStore } from '@/store/useUiStore';

/**
 * Returns a SharedValue (0..1) for CTA components (Add-to-Cart, Checkout) to pulse
 * when a Ghost suggestion is queued or recent AI activity suggests an insight.
 *
 * Usage:
 *   const pulse = useGhostPulse();
 *   const style = useAnimatedStyle(() => ({ opacity: 1 - pulse.value * 0.15 }));
 */
export function useGhostPulse() {
    const value = useSharedValue(0);
    const aiMode = useUiStore((s) => s.aiMode);
    const enabled = aiMode === 'ghost' || aiMode === 'both';
    const suggestion = useAiActivityStore((s) => s.suggestion);
    const recentMatch = useAiActivityStore((s) =>
        s.events.find((e) => (e.level === 'match' || e.level === 'success') && Date.now() - e.ts < 8000),
    );

    useEffect(() => {
        if (!enabled) {
            value.value = withTiming(0, { duration: 200 });
            return;
        }
        const shouldPulse = !!suggestion || !!recentMatch;
        value.value = shouldPulse
            ? withRepeat(
                withSequence(withTiming(1, { duration: 700 }), withTiming(0, { duration: 700 })),
                -1,
                true,
            )
            : withTiming(0, { duration: 200 });
    }, [enabled, suggestion, recentMatch, value]);

    return value;
}
