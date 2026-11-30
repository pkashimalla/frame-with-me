import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { tokens } from '../tokens';

type Props = {
  timeLabel: string;
  title: string;
  subtitle?: string;
  tone?: 'booked' | 'free';
};

export function DayBlockRow({ timeLabel, title, subtitle, tone = 'booked' }: Props) {
  return (
    <View style={[styles.row, tone === 'free' ? styles.free : styles.booked]}>
      <Text style={styles.time}>{timeLabel}</Text>
      <View style={styles.meta}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        {subtitle ? (
          <Text style={styles.sub} numberOfLines={1}>
            {subtitle}
          </Text>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: tokens.space.md,
    padding: tokens.space.md,
    borderRadius: tokens.radius.md,
    borderWidth: 1,
    alignItems: 'center',
    minHeight: 56,
  },
  booked: { backgroundColor: tokens.color.panel, borderColor: tokens.color.line },
  free: { backgroundColor: tokens.color.gelDim, borderColor: tokens.color.gel },
  time: { color: tokens.color.gel, fontWeight: '700', width: 88, fontSize: 13 },
  meta: { flex: 1, gap: 2 },
  title: { color: tokens.color.bone, fontSize: 15, fontWeight: '600' },
  sub: { color: tokens.color.mute, fontSize: 13 },
});
