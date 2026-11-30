import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { tokens } from '../tokens';

type Props = {
  title: string;
  timeLabel: string;
  roleLabel: string;
  statusLabel: string;
  accepted: boolean;
  noteLabel?: string;
};

export function StudioProgramRow({
  title,
  timeLabel,
  roleLabel,
  statusLabel,
  accepted,
  noteLabel,
}: Props) {
  return (
    <View style={styles.row}>
      <View style={styles.main}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.meta}>{timeLabel}</Text>
        <Text style={styles.meta}>{roleLabel}</Text>
        {noteLabel ? <Text style={styles.note}>{noteLabel}</Text> : null}
      </View>
      <View style={[styles.badge, accepted ? styles.badgeOk : styles.badgeWait]}>
        <Text style={[styles.badgeText, accepted && styles.badgeTextOk]}>{statusLabel}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: tokens.space.sm,
    backgroundColor: tokens.color.panel,
    borderRadius: tokens.radius.sm,
    padding: tokens.space.md,
    borderWidth: 1,
    borderColor: tokens.color.line,
  },
  main: { flex: 1, gap: 2 },
  title: { color: tokens.color.bone, fontSize: 15, fontWeight: '600' },
  meta: { color: tokens.color.mute, fontSize: 13 },
  note: { color: tokens.color.amber, fontSize: 12, marginTop: 2 },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: tokens.radius.sm,
    minHeight: tokens.hit.min / 1.5,
    justifyContent: 'center',
  },
  badgeOk: { backgroundColor: 'rgba(125, 206, 160, 0.2)' },
  badgeWait: { backgroundColor: tokens.color.lift },
  badgeText: { color: tokens.color.mute, fontSize: 12, fontWeight: '600' },
  badgeTextOk: { color: tokens.color.ok },
});
