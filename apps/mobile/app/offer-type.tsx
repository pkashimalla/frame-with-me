import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { router } from 'expo-router';
import { Button, Screen, tokens } from '@frame-with-me/ui';
import { useAppBack } from '../src/navigation/useAppBack';

type Mode = 'ranked' | 'instant';

export default function OfferTypeScreen() {
  const { t } = useTranslation();
  const onBack = useAppBack('/home');
  const [mode, setMode] = useState<Mode>('ranked');

  return (
    <Screen title={t('offerType.title')} showBack onBack={onBack} backLabel={t('common.back')}>
      <Pressable
        onPress={() => setMode('ranked')}
        style={[styles.card, mode === 'ranked' && styles.selected]}
      >
        <Text style={styles.title}>{t('offerType.ranked')}</Text>
        <Text style={styles.body}>{t('offerType.rankedBody')}</Text>
      </Pressable>
      <Pressable
        onPress={() => setMode('instant')}
        style={[styles.card, mode === 'instant' && styles.selected]}
      >
        <Text style={styles.title}>{t('offerType.instant')}</Text>
        <Text style={styles.body}>{t('offerType.instantBody')}</Text>
      </Pressable>
      <View style={{ height: 8 }} />
      <Button label={t('offerType.start')} onPress={() => router.push('/offer-status')} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: tokens.color.panel,
    borderRadius: tokens.radius.md,
    padding: tokens.space.lg,
    borderWidth: 1,
    borderColor: tokens.color.line,
    gap: 8,
  },
  selected: { borderColor: tokens.color.gel, backgroundColor: tokens.color.gelDim },
  title: { color: tokens.color.bone, fontSize: 18, fontWeight: '600' },
  body: { color: tokens.color.mute, fontSize: 14, lineHeight: 20 },
});
