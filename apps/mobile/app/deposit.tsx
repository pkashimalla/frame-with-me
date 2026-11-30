import React, { useState } from 'react';
import { Alert, StyleSheet, Text } from 'react-native';
import { useTranslation } from 'react-i18next';
import { router } from 'expo-router';
import { assertDepositPayer, depositAmountInr } from '@frame-with-me/domain';
import { Button, Screen, tokens } from '@frame-with-me/ui';
import {
  DEMO_ACTIVE_JOB,
  DEMO_DEPOSIT_ACTOR_ID,
} from '../src/data/jobPartiesSeed';
import { getContainer } from '../src/di/container';
import { useAppBack } from '../src/navigation/useAppBack';

export default function DepositScreen() {
  const { t } = useTranslation();
  const onBack = useAppBack('/home');
  const amount = depositAmountInr(15000);
  const [status, setStatus] = useState<'idle' | 'ready'>('idle');
  const job = DEMO_ACTIVE_JOB;

  const pay = async () => {
    try {
      assertDepositPayer(job.hirerUserId, DEMO_DEPOSIT_ACTOR_ID);
    } catch {
      Alert.alert(t('job.depositHirerOnly'));
      return;
    }
    await getContainer().payments.createDeposit({
      bookingId: 'booking_dev',
      jobId: job.jobId,
      amountInr: amount,
    });
    setStatus('ready');
  };

  return (
    <Screen title={t('deposit.title')} showBack onBack={onBack} backLabel={t('common.back')}>
      <Text style={styles.party}>
        {t('job.hirer')}: {job.hirerLabel}
      </Text>
      <Text style={styles.party}>
        {t('job.worker')}: {job.workerLabel}
      </Text>
      <Text style={styles.amount}>{t('deposit.amount', { amount })}</Text>
      <Text style={styles.hint}>{t('deposit.hint')}</Text>
      <Button label={t('deposit.pay')} onPress={() => void pay()} />
      {status === 'ready' ? (
        <>
          <Text style={styles.ok}>{t('deposit.ready')}</Text>
          <Button
            label={t('booking.openChat')}
            variant="secondary"
            onPress={() => router.push('/chat')}
          />
          <Button
            label={t('review.title')}
            variant="ghost"
            onPress={() => router.push('/review')}
          />
        </>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  party: { color: tokens.color.mute, fontSize: 14 },
  amount: { color: tokens.color.bone, fontSize: 28, fontWeight: '600' },
  hint: { color: tokens.color.mute, fontSize: 14, lineHeight: 20 },
  ok: { color: tokens.color.ok, fontSize: 14 },
});
