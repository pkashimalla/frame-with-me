import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { router } from 'expo-router';
import { Button, Screen, tokens } from '@frame-with-me/ui';
import { useAppBack } from '../src/navigation/useAppBack';

const SEED = ['Ravi K', 'Ananya', 'Suresh'];

export default function QueueScreen() {
  const { t } = useTranslation();
  const onBack = useAppBack('/home');
  const [order, setOrder] = useState(SEED);

  const moveUp = (index: number) => {
    if (index === 0) return;
    setOrder((list) => {
      const next = [...list];
      [next[index - 1], next[index]] = [next[index], next[index - 1]];
      return next;
    });
  };

  return (
    <Screen title={t('queue.title')} showBack onBack={onBack} backLabel={t('common.back')}>
      <Text style={styles.hint}>{t('queue.hint')}</Text>
      {order.map((name, i) => (
        <Pressable key={name} onPress={() => moveUp(i)} style={styles.row}>
          <Text style={styles.rank}>{i + 1}</Text>
          <Text style={styles.name}>{name}</Text>
          {i > 0 ? <Text style={styles.up}>↑</Text> : <View style={{ width: 20 }} />}
        </Pressable>
      ))}
      <Button label={t('queue.continue')} onPress={() => router.push('/offer-type')} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  hint: { color: tokens.color.mute, fontSize: 14, lineHeight: 20 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: tokens.space.md,
    backgroundColor: tokens.color.panel,
    borderRadius: tokens.radius.md,
    padding: tokens.space.md,
    borderWidth: 1,
    borderColor: tokens.color.line,
    minHeight: 52,
  },
  rank: { color: tokens.color.gel, fontWeight: '700', width: 24 },
  name: { flex: 1, color: tokens.color.bone, fontSize: 16 },
  up: { color: tokens.color.mute, fontSize: 18 },
});
