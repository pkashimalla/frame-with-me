import React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { tokens } from '../tokens';

type Props = {
  label: string;
  value: string;
  onChangeText: (v: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'phone-pad' | 'number-pad';
  error?: string;
  testID?: string;
};

export function Field({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry,
  keyboardType,
  error,
  testID,
}: Props) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        testID={testID}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={tokens.color.mute}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        style={styles.input}
        autoCapitalize="none"
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: tokens.space.xs, marginBottom: tokens.space.md },
  label: { color: tokens.color.mute, fontSize: 12 },
  input: {
    minHeight: 48,
    borderRadius: tokens.radius.sm,
    borderWidth: 1,
    borderColor: tokens.color.line,
    backgroundColor: tokens.color.lift,
    color: tokens.color.bone,
    paddingHorizontal: tokens.space.md,
    fontSize: 16,
  },
  error: { color: tokens.color.danger, fontSize: 12 },
});
