import { ActivityIndicator, Pressable, Text, type PressableProps } from 'react-native';

import { colors } from '@/theme/tokens';

type Variant = 'primary' | 'secondary' | 'ghost';

type Props = Omit<PressableProps, 'children'> & {
  label: string;
  variant?: Variant;
  loading?: boolean;
};

const BASE = 'min-h-touch flex-row items-center justify-center rounded-button px-6';

const VARIANT_CONTAINER: Record<Variant, string> = {
  primary: 'bg-cta',
  secondary: 'bg-surface border border-border',
  ghost: 'bg-transparent',
};

const VARIANT_TEXT: Record<Variant, string> = {
  primary: 'text-white',
  secondary: 'text-text-primary',
  ghost: 'text-cta',
};

export function Button({ label, variant = 'primary', loading, disabled, ...rest }: Props) {
  const isDisabled = Boolean(disabled || loading);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: Boolean(loading) }}
      disabled={isDisabled}
      className={`${BASE} ${VARIANT_CONTAINER[variant]} ${isDisabled ? 'opacity-50' : 'active:opacity-90'}`}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'primary' ? '#FFFFFF' : colors.cta} />
      ) : (
        <Text className={`font-inter-semibold text-body ${VARIANT_TEXT[variant]}`}>{label}</Text>
      )}
    </Pressable>
  );
}
