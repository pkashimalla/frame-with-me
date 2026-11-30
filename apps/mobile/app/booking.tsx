import React, { useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import { useTranslation } from 'react-i18next';
import { router } from 'expo-router';
import { Button, Screen, tokens } from '@frame-with-me/ui';
import { DEMO_ACTIVE_JOB } from '../src/data/jobPartiesSeed';
import { useAppBack } from '../src/navigation/useAppBack';

export default function BookingScreen() {
  const { t } = useTranslation();
  const onBack = useAppBack('/home');
  const [paid, setPaid] = useState(false);
  const job = DEMO_ACTIVE_JOB;

  return (
    <Screen title={t('booking.title')} showBack onBack={onBack} backLabel={t('common.back')}>
      <Text style={styles.party}>
        {t('job.hirer')}: {job.hirerLabel}
      </Text>
      <Text style={styles.party}>
        {t('job.worker')}: {job.workerLabel}
      </Text>
      <Text style={styles.status}>
        {paid ? t('booking.depositPaid') : t('booking.depositPending')}
      </Text>
      {!paid ? (
        <Button label={t('deposit.pay')} onPress={() => router.push('/deposit')} />
      ) : (
        <>
          <Button label={t('booking.openChat')} onPress={() => router.push('/chat')} />
          <Button
            label={t('review.title')}
            variant="secondary"
            onPress={() => router.push('/review')}
          />
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  party: { color: tokens.color.mute, fontSize: 14, marginBottom: 4 },
  status: { color: tokens.color.bone, fontSize: 18, lineHeight: 26, marginTop: 8 },
});
