import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { tokens } from '../tokens';

type Props = {
  label: string;
  selected?: boolean;
  onPress?: () => void;
};

export function Chip({ label, selected, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.chip, selected && styles.selected]}
      accessibilityRole="button"
    >
      <Text style={[styles.text, selected && styles.selectedText]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: tokens.color.line,
    backgroundColor: tokens.color.panel,
  },
  selected: { backgroundColor: tokens.color.gelDim, borderColor: tokens.color.gel },
  text: { color: tokens.color.bone, fontSize: 13 },
  selectedText: { color: tokens.color.gel },
});
