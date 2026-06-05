import React from 'react';
import { Pressable, Text, View } from 'react-native';

interface State { hasError: boolean; error?: Error }
interface Props { children: React.ReactNode; fallback?: (error: Error, reset: () => void) => React.ReactNode }

export class ErrorBoundary extends React.Component<Props, State> {
    state: State = { hasError: false };

    static getDerivedStateFromError(error: Error): State {
        return { hasError: true, error };
    }

    componentDidCatch(error: Error, info: React.ErrorInfo): void {
        // TODO: Sentry.captureException(error, { extra: { componentStack: info.componentStack } });
        if (__DEV__) console.error('[ErrorBoundary]', error, info.componentStack);
    }

    private reset = () => this.setState({ hasError: false, error: undefined });

    render() {
        if (this.state.hasError && this.state.error) {
            if (this.props.fallback) return this.props.fallback(this.state.error, this.reset);
            return (
                <View className="flex-1 items-center justify-center bg-bg p-6">
                    <Text className="text-danger text-lg font-bold mb-2">Something went wrong</Text>
                    <Text className="text-ink-muted text-center mb-6">{this.state.error.message}</Text>
                    <Pressable onPress={this.reset} className="bg-primary rounded-xl px-6 py-3">
                        <Text className="text-white font-semibold">Try again</Text>
                    </Pressable>
                </View>
            );
        }
        return this.props.children;
    }
}
