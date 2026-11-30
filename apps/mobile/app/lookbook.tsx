import React, { useEffect, useMemo, useState } from 'react';
import { View } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { useTranslation } from 'react-i18next';
import { router } from 'expo-router';
import {
  buildCraftProfile,
  fitsAvailabilityWindow,
  pageLookbook,
  type LookbookCard,
} from '@frame-with-me/domain';
import {
  Button,
  EmptyState,
  ErrorBanner,
  LookCard,
  Screen,
  Skeleton,
} from '@frame-with-me/ui';
import { useAppBack } from '../src/navigation/useAppBack';

const SEED: LookbookCard[] = [
  {
    userId: 't1',
    displayName: 'Ravi K',
    city: 'Hyderabad',
    roles: ['second'],
    dayRateInr: 5000,
    ratingAvg: 4.8,
    thumbUrl: 'https://placehold.co/400x400/1c1c21/efece4',
    verified: true,
  },
  {
    userId: 't2',
    displayName: 'Ananya',
    city: 'Hyderabad',
    roles: ['cine'],
    dayRateInr: 12000,
    ratingAvg: 4.9,
    thumbUrl: 'https://placehold.co/400x400/1c1c21/efece4',
    verified: false,
  },
  {
    userId: 't3',
    displayName: 'Suresh',
    city: 'Secunderabad',
    roles: ['drone'],
    dayRateInr: 8000,
    ratingAvg: 4.6,
    thumbUrl: 'https://placehold.co/400x400/1c1c21/efece4',
    verified: true,
  },
];

/** Evening reception function — morning-only talent filtered out. */
const FUNCTION_INTERVAL = { date: '2026-11-15', startMin: 1020, endMin: 1320 };

const WINDOWS: Record<string, { date: string; startMin: number; endMin: number }[]> = {
  t1: [{ date: '2026-11-15', startMin: 360, endMin: 1320 }],
  t2: [{ date: '2026-11-15', startMin: 360, endMin: 720 }], // morning only
  t3: [{ date: '2026-11-15', startMin: 360, endMin: 1320 }],
};

const CRAFT = {
  t1: buildCraftProfile({
    completedJobs: 12,
    onTimeAcceptRate: 0.95,
    ratingAvg: 4.8,
    noShowCount: 0,
    streakWeeks: 4,
    portfolioFreshDays: 10,
    workedWith: true,
  }),
  t2: buildCraftProfile({
    completedJobs: 8,
    onTimeAcceptRate: 0.7,
    ratingAvg: 4.9,
    noShowCount: 1,
    streakWeeks: 1,
    portfolioFreshDays: 40,
  }),
  t3: buildCraftProfile({
    completedJobs: 20,
    onTimeAcceptRate: 1,
    ratingAvg: 4.6,
    noShowCount: 0,
    streakWeeks: 6,
    portfolioFreshDays: 5,
  }),
};

export default function LookbookScreen() {
  const { t } = useTranslation();
  const onBack = useAppBack('/home');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const filtered = useMemo(
    () =>
      SEED.filter((card) =>
        fitsAvailabilityWindow(FUNCTION_INTERVAL, WINDOWS[card.userId] ?? []),
      ),
    [],
  );
  const page = useMemo(() => pageLookbook(filtered, { limit: 20 }), [filtered]);

  useEffect(() => {
    const id = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(id);
  }, []);

  return (
    <Screen title={t('lookbook.title')} showBack onBack={onBack} backLabel={t('common.back')} scroll={false}>
      {error ? <ErrorBanner message={t('common.error')} /> : null}
      {loading ? (
        <View style={{ gap: 12 }}>
          <Skeleton height={200} />
          <Skeleton height={200} />
        </View>
      ) : page.items.length === 0 ? (
        <EmptyState
          title={t('lookbook.empty')}
          body={t('lookbook.emptyBody')}
          actionLabel={t('lookbook.openRoster')}
          onAction={() => router.push('/roster')}
        />
      ) : (
        <FlashList
          data={page.items}
          estimatedItemSize={280}
          keyExtractor={(item) => item.userId}
          renderItem={({ item }) => {
            const craft = CRAFT[item.userId as keyof typeof CRAFT];
            return (
              <LookCard
                displayName={item.displayName}
                thumbUrl={item.thumbUrl}
                roles={item.roles}
                dayRateInr={item.dayRateInr}
                ratingAvg={item.ratingAvg}
                verified={item.verified}
                craftBandLabel={craft ? t(`craft.band.${craft.slateBand}`) : undefined}
                craftStreakLabel={
                  craft && craft.streakWeeks > 0
                    ? t('craft.streak', { weeks: craft.streakWeeks })
                    : undefined
                }
                workedWithLabel={craft?.workedWith ? t('craft.workedWith') : undefined}
                onPress={() =>
                  router.push({ pathname: '/talent-public', params: { userId: item.userId } })
                }
              />
            );
          }}
          ListFooterComponent={
            <View style={{ gap: 12, paddingBottom: 24 }}>
              <Button label={t('queue.continue')} onPress={() => router.push('/queue')} />
              <Button
                label={t('lookbook.openRoster')}
                variant="ghost"
                onPress={() => router.push('/roster')}
              />
              <Button
                label={t('common.retry')}
                variant="ghost"
                onPress={() => {
                  setError(false);
                  setLoading(true);
                  setTimeout(() => setLoading(false), 300);
                }}
              />
            </View>
          }
        />
      )}
    </Screen>
  );
}
