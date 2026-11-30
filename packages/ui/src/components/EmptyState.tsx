import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { tokens } from '../tokens';
import { Button } from './Button';

type Props = {
  title: string;
  body?: string;
  actionLabel?: string;
  onAction?: () => void;
};

export function EmptyState({ title, body, actionLabel, onAction }: Props) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>{title}</Text>
      {body ? <Text style={styles.body}>{body}</Text> : null}
      {actionLabel && onAction ? (
        <Button label={actionLabel} onPress={onAction} variant="secondary" />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: tokens.space.md, paddingVertical: tokens.space.xl, alignItems: 'stretch' },
  title: { color: tokens.color.bone, fontSize: 18, fontWeight: '600', textAlign: 'center' },
  body: { color: tokens.color.mute, fontSize: 14, textAlign: 'center', lineHeight: 20 },
});
