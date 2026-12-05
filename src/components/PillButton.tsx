import React from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { colors, fonts } from '../theme';

type Variant = 'primary' | 'cream' | 'outlineCream' | 'olive' | 'yellow' | 'green';

interface PillButtonProps {
  label: string;
  onPress?: () => void;
  variant?: Variant;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
  small?: boolean;
  accessibilityLabel?: string;
}

const background: Record<Variant, string> = {
  primary: colors.red,
  cream: colors.cream,
  outlineCream: 'transparent',
  olive: colors.olive,
  yellow: colors.yellow,
  green: colors.green,
};

const foreground: Record<Variant, string> = {
  primary: colors.cream,
  cream: colors.red,
  outlineCream: colors.cream,
  olive: colors.cream,
  yellow: '#2F2A00',
  green: colors.white,
};

export function PillButton({
  label,
  onPress,
  variant = 'primary',
  style,
  disabled,
  small,
  accessibilityLabel,
}: PillButtonProps) {
  const border = variant === 'outlineCream' ? styles.outline : null;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        small && styles.small,
        { backgroundColor: background[variant] },
        border,
        pressed && !disabled && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      <Text
        style={[
          styles.label,
          small && styles.smallLabel,
          { color: foreground[variant] },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 48,
    paddingHorizontal: 26,
    paddingVertical: 13,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  small: {
    minHeight: 38,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  outline: {
    borderWidth: 1.5,
    borderColor: 'rgba(250, 246, 241, 0.78)',
  },
  pressed: {
    opacity: 0.86,
    transform: [{ translateY: 1 }],
  },
  disabled: {
    opacity: 0.45,
  },
  label: {
    fontFamily: fonts.condensedBold,
    fontSize: 14,
    letterSpacing: 1.4,
    textTransform: 'uppercase',
  },
  smallLabel: {
    fontSize: 12.5,
    letterSpacing: 1.1,
  },
});
