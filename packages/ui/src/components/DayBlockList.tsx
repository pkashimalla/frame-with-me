import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { tokens } from '../tokens';

export type DayBlockRowItem = {
  id: string;
  timeLabel: string;
  title: string;
  kind?: string;
};

type Props = {
  items: DayBlockRowItem[];
  emptyLabel?: string;
};

export function DayBlockList({ items, emptyLabel }: Props) {
  if (items.length === 0) {
    if (!emptyLabel) return null;
    return <Text style={styles.empty}>{emptyLabel}</Text>;
  }
  return (
    <View style={styles.list}>
      {items.map((it) => (
        <View key={it.id} style={styles.row}>
          <Text style={styles.time}>{it.timeLabel}</Text>
          <Text style={styles.title}>{it.title}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: tokens.space.sm },
  row: {
    backgroundColor: tokens.color.panel,
    borderRadius: tokens.radius.sm,
    padding: tokens.space.md,
    borderWidth: 1,
    borderColor: tokens.color.line,
  },
  time: { color: tokens.color.gel, fontSize: 13, fontWeight: '600' },
  title: { color: tokens.color.bone, fontSize: 15, marginTop: 2 },
  empty: { color: tokens.color.mute, fontSize: 14 },
});
