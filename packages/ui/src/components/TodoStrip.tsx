import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button } from './Button';
import { tokens } from '../tokens';

export type TodoItem = {
  id: string;
  label: string;
  onPress: () => void;
};

type Props = {
  title: string;
  items: TodoItem[];
};

/** Compact “things to do” list — ShootWith.Me-inspired, plain CTAs only. */
export function TodoStrip({ title, items }: Props) {
  if (items.length === 0) return null;
  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>{title}</Text>
      {items.map((it) => (
        <Button key={it.id} label={it.label} variant="ghost" onPress={it.onPress} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: tokens.space.xs, marginVertical: tokens.space.md },
  title: { color: tokens.color.bone, fontSize: 14, fontWeight: '600' },
});
