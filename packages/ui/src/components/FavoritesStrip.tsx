import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { tokens } from '../tokens';

export type FavoritesStripItem = {
  id: string;
  label: string;
  hintLabel?: string;
};

type Props = {
  title: string;
  items: FavoritesStripItem[];
  emptyLabel?: string;
  onPressItem: (id: string) => void;
};

/** Phone-style favorites row for a selected date — availability hint via label. */
export function FavoritesStrip({ title, items, emptyLabel, onPressItem }: Props) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>{title}</Text>
      {items.length === 0 ? (
        <Text style={styles.empty}>{emptyLabel ?? ''}</Text>
      ) : (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
          {items.map((it) => (
            <Pressable
              key={it.id}
              onPress={() => onPressItem(it.id)}
              style={styles.chip}
              accessibilityRole="button"
            >
              <Text style={styles.chipLabel} numberOfLines={1}>
                {it.label}
              </Text>
              {it.hintLabel ? <Text style={styles.hint}>{it.hintLabel}</Text> : null}
            </Pressable>
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginVertical: tokens.space.md, gap: tokens.space.xs },
  title: { color: tokens.color.bone, fontSize: 14, fontWeight: '600' },
  empty: { color: tokens.color.mute, fontSize: 13 },
  row: { gap: tokens.space.sm, paddingVertical: 4 },
  chip: {
    minHeight: 48,
    minWidth: 88,
    paddingHorizontal: tokens.space.md,
    paddingVertical: tokens.space.sm,
    borderRadius: tokens.radius.md,
    borderWidth: 1,
    borderColor: tokens.color.line,
    backgroundColor: tokens.color.panel,
    justifyContent: 'center',
  },
  chipLabel: { color: tokens.color.bone, fontWeight: '600', fontSize: 13 },
  hint: { color: tokens.color.mute, fontSize: 11, marginTop: 2 },
});
