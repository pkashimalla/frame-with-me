import React from 'react';
import { StyleSheet, View } from 'react-native';
import { tokens } from '../tokens';
import { Button } from './Button';

type Props = {
  instagramLabel?: string;
  youtubeLabel?: string;
  onInstagram?: () => void;
  onYoutube?: () => void;
};

/** Optional Instagram / YouTube actions; omit a label to hide that control. */
export function SocialLinkRow({
  instagramLabel,
  youtubeLabel,
  onInstagram,
  onYoutube,
}: Props) {
  if (!instagramLabel && !youtubeLabel) return null;
  return (
    <View style={styles.row}>
      {instagramLabel && onInstagram ? (
        <View style={styles.flex}>
          <Button label={instagramLabel} variant="secondary" onPress={onInstagram} />
        </View>
      ) : null}
      {youtubeLabel && onYoutube ? (
        <View style={styles.flex}>
          <Button label={youtubeLabel} variant="secondary" onPress={onYoutube} />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: tokens.space.sm,
  },
  flex: { flexGrow: 1, minWidth: 140 },
});
