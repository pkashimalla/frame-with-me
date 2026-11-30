import React, { useMemo } from 'react';
import { StyleSheet, Text } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { formatClock } from '@frame-with-me/domain';
import { DayBlockRow, EmptyState, Screen, tokens } from '@frame-with-me/ui';
import { useAppBack } from '../src/navigation/useAppBack';

type Fn = { label: string; date: string; startMin: number; endMin: number };

export default function JobDayboardScreen() {
  const { t } = useTranslation();
  const onBack = useAppBack('/home');
  const params = useLocalSearchParams<{ functions?: string; jobName?: string }>();

  const functions = useMemo(() => {
    try {
      return params.functions ? (JSON.parse(String(params.functions)) as Fn[]) : [];
    } catch {
      return [] as Fn[];
    }
  }, [params.functions]);

  const jobName = params.jobName ? String(params.jobName) : t('shootDays.title');

  return (
    <Screen title={t('shootDays.title')} showBack onBack={onBack} backLabel={t('common.back')}>
      <Text style={styles.job}>{jobName}</Text>
      {functions.length === 0 ? (
        <EmptyState title={t('cal.dayEmpty')} />
      ) : (
        functions.map((fn, i) => (
          <DayBlockRow
            key={`${fn.label}-${i}`}
            timeLabel={`${formatClock(fn.startMin)}–${formatClock(fn.endMin)}`}
            title={fn.label}
            subtitle={fn.date}
          />
        ))
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  job: { color: tokens.color.bone, fontSize: 18, fontWeight: '600' },
});
