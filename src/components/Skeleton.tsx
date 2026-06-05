import { useEffect } from 'react';
import { View, type ViewStyle } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming, withSequence } from 'react-native-reanimated';

export interface SkeletonProps {
    width?: number | `${number}%`;
    height?: number;
    radius?: number;
    style?: ViewStyle;
    className?: string;
}

export function Skeleton({ width = '100%', height = 16, radius = 8, style, className }: SkeletonProps) {
    const o = useSharedValue(0.4);
    useEffect(() => {
        o.value = withRepeat(withSequence(withTiming(0.85, { duration: 700 }), withTiming(0.4, { duration: 700 })), -1, true);
    }, [o]);
    const animated = useAnimatedStyle(() => ({ opacity: o.value }));
    return (
        <Animated.View
            className={className}
            style={[{ width, height, borderRadius: radius, backgroundColor: '#262739' }, style, animated]}
        />
    );
}

export function ProductCardSkeleton() {
    return (
        <View className="bg-bg-card rounded-2xl overflow-hidden mb-3">
            <Skeleton height={160} radius={0} />
            <View style={{ padding: 12 }}>
                <Skeleton width="80%" height={14} />
                <View style={{ height: 8 }} />
                <Skeleton width="40%" height={12} />
            </View>
        </View>
    );
}
