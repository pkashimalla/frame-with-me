import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { tokens } from '../tokens';

type Props = {
  displayName: string;
  thumbUrl: string;
  roles: string[];
  dayRateInr: number;
  ratingAvg?: number;
  verified?: boolean;
  /** Discreet craft band — never phone/PII */
  craftBandLabel?: string;
  craftStreakLabel?: string;
  workedWithLabel?: string;
  onPress: () => void;
};

/** Portfolio-first card — never accepts phone/PII. */
export function LookCard({
  displayName,
  thumbUrl,
  roles,
  dayRateInr,
  ratingAvg,
  verified,
  craftBandLabel,
  craftStreakLabel,
  workedWithLabel,
  onPress,
}: Props) {
  const craftBits = [craftBandLabel, craftStreakLabel, workedWithLabel].filter(Boolean);

  return (
    <Pressable onPress={onPress} style={styles.card} accessibilityRole="button">
      <Image source={{ uri: thumbUrl }} style={styles.thumb} resizeMode="cover" />
      <View style={styles.meta}>
        <Text style={styles.name} numberOfLines={1}>
          {displayName}
          {verified ? ' ✓' : ''}
        </Text>
        <Text style={styles.roles} numberOfLines={1}>
          {roles.join(' · ')}
        </Text>
        <Text style={styles.rate}>
          ₹{dayRateInr}
          {ratingAvg != null ? ` · ${ratingAvg.toFixed(1)}★` : ''}
        </Text>
        {craftBits.length ? (
          <Text style={styles.craft} numberOfLines={1}>
            {craftBits.join(' · ')}
          </Text>
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: tokens.color.panel,
    borderRadius: tokens.radius.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: tokens.color.line,
    marginBottom: tokens.space.md,
  },
  thumb: { width: '100%', height: 180, backgroundColor: tokens.color.lift },
  meta: { padding: tokens.space.md, gap: 4 },
  name: { color: tokens.color.bone, fontSize: 16, fontWeight: '600' },
  roles: { color: tokens.color.mute, fontSize: 13 },
  rate: { color: tokens.color.gel, fontSize: 14, fontWeight: '500', marginTop: 4 },
  craft: { color: tokens.color.mute, fontSize: 12, marginTop: 2 },
});
