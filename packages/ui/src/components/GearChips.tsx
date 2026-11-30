import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { tokens } from '../tokens';
import { Chip } from './Chip';

type Props = {
  labels: string[];
  emptyLabel?: string;
};

/** Read-only gear badges; labels come from the screen (i18n). */
export function GearChips({ labels, emptyLabel }: Props) {
  if (labels.length === 0) {
    if (!emptyLabel) return null;
    return <Text style={styles.empty}>{emptyLabel}</Text>;
  }
  return (
    <View style={styles.row}>
      {labels.map((label) => (
        <Chip key={label} label={label} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: tokens.space.xs,
  },
  empty: {
    color: tokens.color.mute,
    fontSize: 14,
  },
});
