import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { router } from 'expo-router';
import {
  applyTalentResponse,
  assertNotSelfAccept,
  buildRankedQueue,
  checkConflict,
  fitsAvailabilityWindow,
  startQueue,
  wouldExceedSoftMax,
  type RankedQueueState,
} from '@frame-with-me/domain';
import { Button, EmptyState, ErrorBanner, tokens } from '@frame-with-me/ui';
import { DEMO_OFFER_TIGHT, SEED_BLOCKS, SEED_WINDOWS } from '../src/data/dayboardSeed';
import { CREW_NAMES, DEMO_ME_TALENT } from '../src/data/hireFavoritesSeed';
import {
  DEMO_ACTIVE_JOB,
  DEMO_OFFER_ACTOR_ID,
} from '../src/data/jobPartiesSeed';
import {
  getDirectChecks,
  markInterested,
  respondDirectCheck,
  subscribeHireFavorites,
} from '../src/hire/HireFavoritesStore';
import { ShellScreen } from '../src/shell/ShellScreen';

type OfferRow = {
  id: string;
  studio: string;
  role: string;
  rate: number;
  seconds: number;
  date: string;
  startMin: number;
  endMin: number;
};

/** Primary shell: Offers — fixed bottom tab bar via ShellScreen. */
export default function OfferInboxScreen() {
  const { t } = useTranslation();
  const [queue, setQueue] = useState<RankedQueueState>(() => {
    return startQueue('ranked', buildRankedQueue('job_seed', ['me'])) as RankedQueueState;
  });
  const [seconds, setSeconds] = useState(90);
  const [errorKey, setErrorKey] = useState<string | undefined>();
  const [softWarn, setSoftWarn] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => subscribeHireFavorites(() => setTick((n) => n + 1)), []);
  void tick;

  const pendingChecks = getDirectChecks().filter((c) => c.status === 'pending');
  const acceptedChecks = getDirectChecks().filter((c) => c.status === 'accepted');

  const offered = queue.offers.find((o) => o.status === 'offered');
  const rows: OfferRow[] = offered
    ? [
        {
          id: offered.id,
          studio: 'Skyframe Studio',
          role: 'second',
          rate: 5000,
          seconds,
          ...DEMO_OFFER_TIGHT,
        },
      ]
    : [];

  const tryAccept = (item: OfferRow) => {
    setErrorKey(undefined);
    setSoftWarn(false);
    try {
      assertNotSelfAccept(DEMO_ACTIVE_JOB.hirerUserId, DEMO_OFFER_ACTOR_ID);
    } catch {
      setErrorKey('job.selfAcceptBlocked');
      return;
    }
    const candidate = { date: item.date, startMin: item.startMin, endMin: item.endMin };
    const existing = SEED_BLOCKS.filter((b) => b.status === 'held' || b.status === 'confirmed').map(
      (b) => ({ date: b.date, startMin: b.startMin, endMin: b.endMin }),
    );
    const windows = SEED_WINDOWS.map((w) => ({
      date: w.date,
      startMin: w.startMin,
      endMin: w.endMin,
    }));

    if (!fitsAvailabilityWindow(candidate, windows)) {
      setErrorKey('conflict.outside_window');
      return;
    }
    const conflict = checkConflict({ candidate, existing });
    if (conflict.status !== 'ok') {
      setErrorKey(conflict.reasonKey);
      return;
    }
    const onDay = existing.filter((e) => e.date === candidate.date).length;
    if (wouldExceedSoftMax(onDay)) {
      setSoftWarn(true);
    }
    setQueue(applyTalentResponse('ranked', queue, item.id, 'accept') as RankedQueueState);
    router.push('/booking');
  };

  const hasAny =
    rows.length > 0 || pendingChecks.length > 0 || acceptedChecks.length > 0;

  return (
    <ShellScreen activeKey="offers" title={t('offer.inbox')}>
      {errorKey ? <ErrorBanner message={t(errorKey)} /> : null}
      {softWarn ? <ErrorBanner message={t('conflict.softMax')} /> : null}

      <Button
        label={t('hire.imInterested')}
        variant="secondary"
        onPress={() => markInterested(DEMO_ME_TALENT, CREW_NAMES.me)}
      />

      {pendingChecks.map((c) => (
        <View key={c.id} style={styles.card}>
          <Text style={styles.studio}>{t('hire.directPending')}</Text>
          <Text style={styles.meta}>
            {c.roleLabel} · {c.date}
          </Text>
          <Button
            label={t('hire.acceptCheck')}
            style={styles.accept}
            onPress={() => {
              respondDirectCheck(c.id, 'accept');
            }}
          />
          <Button
            label={t('hire.passCheck')}
            variant="secondary"
            onPress={() => respondDirectCheck(c.id, 'pass')}
          />
        </View>
      ))}

      {acceptedChecks.map((c) => (
        <View key={`ok-${c.id}`} style={styles.card}>
          <Text style={styles.studio}>{t('hire.directAccepted')}</Text>
          <Button label={t('booking.openChat')} onPress={() => router.push('/chat')} />
          <Button
            label={t('deposit.title')}
            variant="secondary"
            onPress={() => router.push('/deposit')}
          />
        </View>
      ))}

      {!hasAny ? (
        <EmptyState
          title={t('home.findWorkEmpty')}
          body={t('home.findWorkEmptyBody')}
          actionLabel={t('home.markFreeDays')}
          onAction={() => router.replace('/home')}
        />
      ) : (
        rows.map((item) => (
          <View key={item.id} style={styles.card}>
            <Text style={styles.studio}>{item.studio}</Text>
            <Text style={styles.meta}>
              {item.role} · ₹{item.rate}
            </Text>
            <Text style={styles.countdown}>
              {t('offer.countdown', { seconds: item.seconds })}
            </Text>
            <Button
              label={t('offer.accept')}
              style={styles.accept}
              onPress={() => tryAccept(item)}
            />
            <Button
              label={t('offer.pass')}
              variant="secondary"
              style={styles.pass}
              onPress={() =>
                setQueue(applyTalentResponse('ranked', queue, item.id, 'pass') as RankedQueueState)
              }
            />
          </View>
        ))
      )}
    </ShellScreen>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: tokens.color.panel,
    borderRadius: tokens.radius.md,
    padding: tokens.space.lg,
    borderWidth: 1,
    borderColor: tokens.color.line,
    gap: tokens.space.md,
  },
  studio: { color: tokens.color.bone, fontSize: 20, fontWeight: '600' },
  meta: { color: tokens.color.mute, fontSize: 14 },
  countdown: { color: tokens.color.amber, fontSize: 16, fontWeight: '600' },
  accept: { minHeight: 56 },
  pass: { minHeight: 52 },
});
