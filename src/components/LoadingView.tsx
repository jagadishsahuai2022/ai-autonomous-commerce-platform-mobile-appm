import { ActivityIndicator, View } from 'react-native';

export function LoadingView() {
    return (
        <View className="flex-1 items-center justify-center">
            <ActivityIndicator color="#8B8DF7" size="large" />
        </View>
    );
}
