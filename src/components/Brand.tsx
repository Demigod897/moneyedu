import { Text, View } from 'react-native';

import { Icon } from './Icon';

type Tone = 'light' | 'dark';

type Props = {
  /** 'dark' for light backgrounds (default), 'light' for the navy splash. */
  tone?: Tone;
  /** Show the "LearnDaan" wordmark beside the mark. */
  showWordmark?: boolean;
};

/**
 * LearnDaan brand lockup — a rounded play tile plus the wordmark. Shared by the
 * splash and sign-in screens so the brand stays consistent across the auth flow.
 */
export function Brand({ tone = 'dark', showWordmark = true }: Props) {
  const onLight = tone === 'dark';
  const tileClass = onLight ? 'bg-cta' : 'bg-white/15';
  const wordClass = onLight ? 'text-text-primary' : 'text-white';

  return (
    <View className="flex-row items-center">
      <View className={`h-14 w-14 items-center justify-center rounded-card ${tileClass}`}>
        <Icon name="play-circle-filled" size={32} color="#FFFFFF" />
      </View>
      {showWordmark ? (
        <Text className={`ml-3 font-inter-extrabold text-heading ${wordClass}`}>
          Learn<Text className={onLight ? 'text-primary' : 'text-white'}>Daan</Text>
        </Text>
      ) : null}
    </View>
  );
}
