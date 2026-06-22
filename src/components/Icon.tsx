import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { type ComponentProps } from 'react';
import { type ColorValue } from 'react-native';

import { colors } from '@/theme/tokens';

/** The Material icon glyphs used across the app. Keep this list curated. */
export type IconName = ComponentProps<typeof MaterialIcons>['name'];

type Props = {
  name: IconName;
  size?: number;
  /** Hex string or a navigator-provided ColorValue; defaults to secondary text colour. */
  color?: ColorValue;
};

/**
 * Thin wrapper over `@expo/vector-icons` MaterialIcons so screens reference a single
 * icon component and default to design-system colours. Works on iOS, Android, and web.
 */
export function Icon({ name, size = 24, color = colors.textSecondary }: Props) {
  return <MaterialIcons name={name} size={size} color={color} />;
}
