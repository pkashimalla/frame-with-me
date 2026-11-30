import React, { useEffect, useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { useTranslation } from 'react-i18next';
import { router } from 'expo-router';
import { buildCraftProfile, type LookbookCard } from '@frame-with-me/domain';
import { Button, EmptyState, LookCard, Screen, tokens } from '@frame-with-me/ui';
import {
  CREW_NAMES,
  DEMO_ME_TALENT,
  DEMO_STUDIO_ID,
  STUDIO_NAMES,
} from '../src/data/hireFavoritesSeed';
import { getFavoritesFor, subscribeHireFavorites } from '../src/hire/HireFavoritesStore';
import { useAppBack } from '../src/navigation/useAppBack';

const CARD: Record<string, LookbookCard> = {
  t1: {
    userId: 't1',
    displayName: 'Ravi K',
    city: 'Hyderabad',
    roles: ['second'],
    dayRateInr: 5000,
    ratingAvg: 4.8,
    thumbUrl: 'https://placehold.co/400x400/1c1c21/efece4',
    verified: true,
  },
  t2: {
    userId: 't2',
    displayName: 'Ananya',
    city: 'Hyderabad',
    roles: ['cine'],
    dayRateInr: 12000,
    ratingAvg: 4.9,
    thumbUrl: 'https://placehold.co/400x400/1c1c21/efece4',
    verified: false,
  },
  t3: {
    userId: 't3',
    displayName: 'Suresh',
    city: 'Secunderabad',
    roles: ['drone'],
    dayRateInr: 8000,
    ratingAvg: 4.6,
    thumbUrl: 'https://placehold.co/400x400/1c1c21/efece4',
    verified: true,
  },
};

const craft = buildCraftProfile({
  completedJobs: 12,
  onTimeAcceptRate: 0.95,
  ratingAvg: 4.8,
  noShowCount: 0,
  streakWeeks: 4,
  portfolioFreshDays: 10,
  workedWith: true,
});

export default function RosterScreen() {
  const { t } = useTranslation();
  const onBack = useAppBack('/home');
  const [tick, setTick] = useState(0);
  useEffect(() => subscribeHireFavorites(() => setTick((n) => n + 1)), []);
  void tick;

  const studioFavs = getFavoritesFor(DEMO_STUDIO_ID).items;
  const talentFavs = getFavoritesFor(DEMO_ME_TALENT).items;

  const crewItems = useMemo(
    () =>
      studioFavs
        .map((f) => CARD[f.targetUserId])
        .filter(Boolean) as LookbookCard[],
    [studioFavs],
  );

  return (
    <Screen title={t('roster.title')} showBack onBack={onBack} backLabel={t('common.back')} scroll>
      <Text style={styles.section}>{t('role.studio')}</Text>
      {crewItems.length === 0 ? (
        <EmptyState title={t('roster.empty')} body={t('roster.emptyBody')} />
      ) : (
        <FlashList
          data={crewItems}
          estimatedItemSize={280}
          keyExtractor={(item) => item.userId}
          renderItem={({ item }) => (
            <LookCard
              displayName={item.displayName}
              thumbUrl={item.thumbUrl}
              roles={item.roles}
              dayRateInr={item.dayRateInr}
              ratingAvg={item.ratingAvg}
              verified={item.verified}
              craftBandLabel={t(`craft.band.${craft.slateBand}`)}
              craftStreakLabel={t('craft.streak', { weeks: craft.streakWeeks })}
              workedWithLabel={t('craft.workedWith')}
              onPress={() =>
                router.push({ pathname: '/talent-public', params: { userId: item.userId } })
              }
            />
          )}
        />
      )}
      <Text style={styles.section}>{t('role.talent')}</Text>
      {talentFavs.length === 0 ? (
        <Text style={styles.mute}>{t('roster.empty')}</Text>
      ) : (
        talentFavs.map((f) => (
          <View key={f.id} style={styles.studioRow}>
            <Text style={styles.studioName}>
              {STUDIO_NAMES[f.targetUserId] ?? f.targetUserId}
            </Text>
            <Text style={styles.mute}>{CREW_NAMES[f.ownerUserId] ?? f.ownerUserId}</Text>
            <Button
              label={t('studio.portfolio')}
              variant="ghost"
              onPress={() => router.push('/studio-portfolio')}
            />
          </View>
        ))
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: {
    color: tokens.color.bone,
    fontWeight: '600',
    marginTop: tokens.space.md,
    marginBottom: tokens.space.sm,
  },
  mute: { color: tokens.color.mute, marginBottom: tokens.space.sm },
  studioRow: {
    gap: 4,
    padding: tokens.space.md,
    borderWidth: 1,
    borderColor: tokens.color.line,
    borderRadius: tokens.radius.md,
    marginBottom: tokens.space.sm,
  },
  studioName: { color: tokens.color.bone, fontSize: 16, fontWeight: '600' },
});
