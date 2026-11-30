import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { tokens } from '../tokens';

type Props = { message: string };

export function ErrorBanner({ message }: Props) {
  return (
    <View style={styles.banner} accessibilityRole="alert">
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    backgroundColor: 'rgba(224, 122, 95, 0.16)',
    borderColor: tokens.color.danger,
    borderWidth: 1,
    borderRadius: tokens.radius.sm,
    padding: tokens.space.md,
  },
  text: { color: tokens.color.danger, fontSize: 14, lineHeight: 20 },
});
