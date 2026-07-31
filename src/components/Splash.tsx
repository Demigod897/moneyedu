import { ActivityIndicator, Text, View } from 'react-native';

import { Brand } from './Brand';

/**
 * Branded splash shown while the auth session is being restored. The background
 * matches the native splash colour (primary navy) so the hand-off is seamless.
 */
export function Splash() {
  return (
    <View className="flex-1 items-center justify-center bg-primary px-screen">
      <Brand tone="light" />
      <Text className="mt-4 text-center font-inter text-body text-white/80">
        Watch clips. Unlock donations. Fund a child.
      </Text>
      <ActivityIndicator className="mt-section" color="#FFFFFF" />
    </View>
  );
}
