import React, { useMemo, useState } from 'react';
import { Text } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { formatClock, validateCallSheet } from '@frame-with-me/domain';
import { Button, DayBlockList, ErrorBanner, Field, Screen, tokens } from '@frame-with-me/ui';
import { useAppBack } from '../src/navigation/useAppBack';

type Fn = { label: string; date: string; startMin: number; endMin: number };

export default function HireScreen() {
  const { t } = useTranslation();
  const params = useLocalSearchParams<{ functions?: string }>();
  const functions = useMemo(() => {
    try {
      return params.functions ? (JSON.parse(String(params.functions)) as Fn[]) : [];
    } catch {
      return [] as Fn[];
    }
  }, [params.functions]);

  const onBack = () => {
    router.replace({
      pathname: '/hire-calendar',
      params: { draft: JSON.stringify(functions) },
    });
  };

  const [name, setName] = useState('Saturday wedding');
  const [role, setRole] = useState('second');
  const [rate, setRate] = useState('5000');
  const [error, setError] = useState<string | undefined>();

  const save = (goLookbook: boolean) => {
    setError(undefined);
    if (functions.length === 0) {
      setError(t('common.error'));
      return;
    }
    try {
      validateCallSheet({
        studioUserId: 'studio_dev',
        name,
        eventTypes: ['wedding'],
        venueArea: 'Hyderabad',
        roleNeeded: role,
        rateOfferedInr: Number(rate),
        offerMode: 'ranked',
        acceptWindowSec: 3600,
        functionDates: functions,
      });
      router.push({
        pathname: goLookbook ? '/lookbook' : '/job-dayboard',
        params: { functions: JSON.stringify(functions), jobName: name },
      });
    } catch {
      setError(t('common.error'));
    }
  };

  return (
    <Screen title={t('hire.title')} showBack onBack={onBack} backLabel={t('common.back')}>
      {error ? <ErrorBanner message={error} /> : null}
      <Text style={{ color: tokens.color.mute, marginBottom: 8 }}>{t('hire.staged')}</Text>
      <DayBlockList
        items={functions.map((f, i) => ({
          id: `f${i}`,
          timeLabel: `${f.date} · ${formatClock(f.startMin)}–${formatClock(f.endMin)}`,
          title: f.label,
        }))}
        emptyLabel={t('common.error')}
      />
      <Field label={t('hire.jobName')} value={name} onChangeText={setName} />
      <Field label={t('hire.role')} value={role} onChangeText={setRole} />
      <Field label={t('hire.rate')} value={rate} onChangeText={setRate} keyboardType="number-pad" />
      <Button label={t('hire.openShootDays')} variant="ghost" onPress={() => save(false)} />
      <Button label={t('hire.openLookbook')} onPress={() => save(true)} />
      <Button
        label={t('hire.openInterest')}
        variant="secondary"
        onPress={() => router.push('/interested')}
      />
    </Screen>
  );
}
