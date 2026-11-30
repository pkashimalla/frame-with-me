import React, { useEffect, useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import { useTranslation } from 'react-i18next';
import { router } from 'expo-router';
import { Button, Screen, tokens } from '@frame-with-me/ui';
import { CREW_NAMES } from '../src/data/hireFavoritesSeed';
import { getDirectChecks, subscribeHireFavorites } from '../src/hire/HireFavoritesStore';
import { useAppBack } from '../src/navigation/useAppBack';

export default function OfferStatusScreen() {
  const { t } = useTranslation();
  const onBack = useAppBack('/home');
  const [tick, setTick] = useState(0);
  useEffect(() => subscribeHireFavorites(() => setTick((n) => n + 1)), []);
  void tick;

  const latest = getDirectChecks()[0];
  const statusLine =
    latest?.status === 'accepted'
      ? t('hire.directAccepted')
      : latest?.status === 'passed'
        ? t('hire.directPassed')
        : latest?.status === 'pending'
          ? t('hire.checkSent')
          : t('offerStatus.waiting');

  return (
    <Screen title={t('offerStatus.title')} showBack onBack={onBack} backLabel={t('common.back')}>
      <Text style={styles.wait}>{statusLine}</Text>
      {latest ? (
        <Text style={styles.meta}>
          {CREW_NAMES[latest.talentUserId] ?? latest.talentUserId} · {latest.date}
        </Text>
      ) : null}
      {latest?.status === 'accepted' ? (
        <>
          <Button label={t('booking.openChat')} onPress={() => router.push('/chat')} />
          <Button label={t('deposit.title')} onPress={() => router.push('/deposit')} />
        </>
      ) : null}
      {latest?.status === 'passed' || !latest ? (
        <Button label={t('hire.openLookbook')} onPress={() => router.push('/lookbook')} />
      ) : null}
      <Button
        label={t('offerStatus.simulate')}
        variant="ghost"
        onPress={() => router.push('/deposit')}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  wait: { color: tokens.color.mute, fontSize: 16, lineHeight: 24 },
  meta: { color: tokens.color.bone, marginVertical: tokens.space.md },
});
