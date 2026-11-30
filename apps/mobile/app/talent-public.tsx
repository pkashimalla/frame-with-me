import React, { useCallback, useMemo, useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { router, useLocalSearchParams } from 'expo-router';
import { useTranslation } from 'react-i18next';
import {
  gearChipLabels,
  isGearEmpty,
  pageWorkItems,
  type GearInventory,
} from '@frame-with-me/domain';
import { isFavorite } from '@frame-with-me/domain';
import { Button, ErrorBanner, GearChips, Screen, SocialLinkRow, tokens } from '@frame-with-me/ui';
import { DEMO_STUDIO_ID } from '../src/data/hireFavoritesSeed';
import { TALENT_PORTFOLIOS } from '../src/data/portfolioSeed';
import {
  getFavorites,
  sendDirectCheck,
  subscribeHireFavorites,
  toggleFavorite,
} from '../src/hire/HireFavoritesStore';
import { useAppBack } from '../src/navigation/useAppBack';
import { getPortfolio } from '../src/portfolio/PortfolioStore';
import { openSocial } from '../src/portfolio/openSocial';

export default function TalentPublicScreen() {
  const { t } = useTranslation();
  const onBack = useAppBack('/lookbook');
  const { userId: rawId } = useLocalSearchParams<{ userId?: string }>();
  const userId = typeof rawId === 'string' ? rawId : Array.isArray(rawId) ? rawId[0] : 't1';
  const seed = TALENT_PORTFOLIOS[userId] ?? TALENT_PORTFOLIOS.t1;
  const [favTick, setFavTick] = useState(0);
  React.useEffect(() => subscribeHireFavorites(() => setFavTick((n) => n + 1)), []);
  void favTick;
  const favorited = isFavorite(getFavorites(), DEMO_STUDIO_ID, userId);

  const [page, setPage] = useState(0);
  const [gear, setGear] = useState<GearInventory>(seed.defaultGear);
  const [instagramUrl, setIg] = useState<string | undefined>(seed.defaultInstagram);
  const [youtubeUrl, setYt] = useState<string | undefined>(seed.defaultYoutube);
  const [openError, setOpenError] = useState(false);

  React.useEffect(() => {
    let cancelled = false;
    (async () => {
      const stored = await getPortfolio(seed.userId);
      if (cancelled) return;
      const hasStoredGear = !isGearEmpty(stored.gear);
      setGear(hasStoredGear ? stored.gear : seed.defaultGear);
      setIg(stored.instagramUrl ?? seed.defaultInstagram);
      setYt(stored.youtubeUrl ?? seed.defaultYoutube);
    })();
    return () => {
      cancelled = true;
    };
  }, [seed]);

  const loaded = useMemo(() => {
    const chunks = [];
    for (let p = 0; p <= page; p++) {
      chunks.push(...pageWorkItems(seed.workItems, p).items);
    }
    return chunks;
  }, [page, seed.workItems]);

  const hasMore = pageWorkItems(seed.workItems, page).hasMore;
  const onEnd = useCallback(() => {
    if (hasMore) setPage((p) => p + 1);
  }, [hasMore]);

  const labels = gearChipLabels(gear, t('gear.drone'));

  return (
    <Screen
      title={t('portfolio.publicTitle')}
      showBack
      onBack={onBack}
      backLabel={t('common.back')}
      scroll={false}
    >
      <View style={styles.meta}>
        <Text style={styles.name}>{seed.displayName}</Text>
        <Text style={styles.city}>{seed.city}</Text>
        {seed.bio ? <Text style={styles.bio}>{seed.bio}</Text> : null}
        <Text style={styles.section}>{t('gear.title')}</Text>
        <GearChips
          labels={labels}
          emptyLabel={isGearEmpty(gear) ? t('gear.empty') : undefined}
        />
        <SocialLinkRow
          instagramLabel={instagramUrl ? t('social.instagramOpen') : undefined}
          youtubeLabel={youtubeUrl ? t('social.youtubeOpen') : undefined}
          onInstagram={
            instagramUrl
              ? async () => {
                  setOpenError(false);
                  const r = await openSocial('instagram', instagramUrl);
                  if (r === 'failed') setOpenError(true);
                }
              : undefined
          }
          onYoutube={
            youtubeUrl
              ? async () => {
                  setOpenError(false);
                  const r = await openSocial('youtube', youtubeUrl);
                  if (r === 'failed') setOpenError(true);
                }
              : undefined
          }
        />
        {openError ? <ErrorBanner message={t('portfolio.socialOpenFailed')} /> : null}
        <Button
          label={favorited ? t('fav.remove') : t('fav.add')}
          variant="secondary"
          onPress={() =>
            toggleFavorite({
              ownerUserId: DEMO_STUDIO_ID,
              ownerRole: 'studio',
              targetUserId: userId,
            })
          }
        />
        <Button
          label={t('hire.sendCheck')}
          onPress={() => {
            sendDirectCheck({
              talentUserId: userId,
              date: '2026-11-15',
              roleLabel: 'second',
            });
            router.push('/offer-status');
          }}
        />
        <Text style={styles.section}>{t('portfolio.work')}</Text>
      </View>
      <FlashList
        data={loaded}
        numColumns={2}
        estimatedItemSize={160}
        keyExtractor={(item) => item.id}
        onEndReached={onEnd}
        onEndReachedThreshold={0.4}
        renderItem={({ item }) => (
          <Image source={{ uri: item.thumbUrl }} style={styles.thumb} resizeMode="cover" />
        )}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  meta: { gap: tokens.space.xs, marginBottom: tokens.space.sm },
  name: { color: tokens.color.bone, fontSize: 20, fontWeight: '600' },
  city: { color: tokens.color.mute, fontSize: 14 },
  bio: { color: tokens.color.bone, fontSize: 14 },
  section: { color: tokens.color.bone, fontSize: 14, fontWeight: '600', marginTop: 8 },
  thumb: {
    flex: 1,
    height: 150,
    margin: tokens.space.xs,
    borderRadius: tokens.radius.sm,
    backgroundColor: tokens.color.lift,
  },
});
