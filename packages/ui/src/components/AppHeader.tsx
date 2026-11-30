import React, { type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { tokens } from '../tokens';

type Props = {
  title: string;
  showBack?: boolean;
  onBack?: () => void;
  backLabel?: string;
  rightSlot?: ReactNode;
};

export function AppHeader({
  title,
  showBack = false,
  onBack,
  backLabel = '‹',
  rightSlot,
}: Props) {
  return (
    <View style={styles.row}>
      {showBack ? (
        <Pressable
          onPress={onBack}
          style={styles.back}
          accessibilityRole="button"
          accessibilityLabel={backLabel}
          hitSlop={8}
        >
          <Text style={styles.backText}>‹</Text>
        </Pressable>
      ) : (
        <View style={styles.backSpacer} />
      )}
      <Text style={styles.title} numberOfLines={1}>
        {title}
      </Text>
      <View style={styles.right}>{rightSlot}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: tokens.space.md,
    paddingVertical: tokens.space.sm,
    borderBottomWidth: 1,
    borderBottomColor: tokens.color.line,
    backgroundColor: tokens.color.ink,
    minHeight: 56,
  },
  back: {
    minWidth: 48,
    minHeight: 48,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  backSpacer: { width: 48 },
  backText: { color: tokens.color.gel, fontSize: 32, lineHeight: 36, fontWeight: '300' },
  title: {
    flex: 1,
    color: tokens.color.bone,
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
  right: { minWidth: 44, alignItems: 'flex-end' },
});
