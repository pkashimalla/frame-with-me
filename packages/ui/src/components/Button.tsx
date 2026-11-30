import React from 'react';
import { Pressable, StyleSheet, Text, type ViewStyle } from 'react-native';
import { tokens } from '../tokens';

type Variant = 'gel' | 'secondary' | 'ghost' | 'danger';

type Props = {
  label: string;
  onPress: () => void;
  variant?: Variant;
  disabled?: boolean;
  style?: ViewStyle;
  testID?: string;
};

export function Button({
  label,
  onPress,
  variant = 'gel',
  disabled,
  style,
  testID,
}: Props) {
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        variantStyles[variant],
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      <Text
        style={[
          styles.label,
          (variant === 'ghost' || variant === 'secondary') && styles.lightLabel,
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
    borderRadius: tokens.radius.md,
    paddingHorizontal: tokens.space.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: { color: tokens.color.void, fontWeight: '600', fontSize: 16 },
  lightLabel: { color: tokens.color.bone },
  pressed: { opacity: 0.85 },
  disabled: { opacity: 0.4 },
});

const variantStyles = StyleSheet.create({
  gel: { backgroundColor: tokens.color.gel },
  secondary: { backgroundColor: tokens.color.lift },
  ghost: { backgroundColor: 'transparent', borderWidth: 1, borderColor: tokens.color.line },
  danger: { backgroundColor: tokens.color.danger },
});
