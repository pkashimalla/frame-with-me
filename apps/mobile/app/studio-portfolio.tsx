import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { useTranslation } from 'react-i18next';
import { isFavorite, pageWorkItems } from '@frame-with-me/domain';
import { Button, Screen, tokens } from '@frame-with-me/ui';
import { DEMO_ME_TALENT, DEMO_STUDIO_ID } from '../src/data/hireFavoritesSeed';
import { STUDIO_PORTFOLIO } from '../src/data/portfolioSeed';
import {
  getFavorites,
  subscribeHireFavorites,
  toggleFavorite,
} from '../src/hire/HireFavoritesStore';
import { useAppBack } from '../src/navigation/useAppBack';

export default function StudioPortfolioScreen() {
  const { t } = useTranslation();
  const onBack = useAppBack('/studio-profile');
  const [page, setPage] = useState(0);
  const [favTick, setFavTick] = useState(0);
  useEffect(() => subscribeHireFavorites(() => setFavTick((n) => n + 1)), []);
  void favTick;
  const favorited = isFavorite(getFavorites(), DEMO_ME_TALENT, DEMO_STUDIO_ID);

  const loaded = useMemo(() => {
    const chunks = [];
    for (let p = 0; p <= page; p++) {
      chunks.push(...pageWorkItems(STUDIO_PORTFOLIO.workItems, p).items);
    }
    return chunks;
  }, [page]);

  const hasMore = pageWorkItems(STUDIO_PORTFOLIO.workItems, page).hasMore;

  const onEnd = useCallback(() => {
    if (hasMore) setPage((p) => p + 1);
  }, [hasMore]);

  return (
    <Screen
      title={t('studio.portfolio')}
      showBack
      onBack={onBack}
      backLabel={t('common.back')}
      scroll={false}
    >
      <View style={styles.meta}>
        <Text style={styles.name}>{STUDIO_PORTFOLIO.name}</Text>
        <Text style={styles.city}>{STUDIO_PORTFOLIO.city}</Text>
        <Text style={styles.about}>{STUDIO_PORTFOLIO.about}</Text>
        <Button
          label={favorited ? t('fav.remove') : t('fav.add')}
          variant="secondary"
          onPress={() =>
            toggleFavorite({
              ownerUserId: DEMO_ME_TALENT,
              ownerRole: 'talent',
              targetUserId: DEMO_STUDIO_ID,
            })
          }
        />
        <Text style={styles.soon}>{t('portfolio.nativeMediaSoon')}</Text>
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
  meta: { gap: tokens.space.xs, marginBottom: tokens.space.md },
  name: { color: tokens.color.bone, fontSize: 20, fontWeight: '600' },
  city: { color: tokens.color.mute, fontSize: 14 },
  about: { color: tokens.color.bone, fontSize: 14, marginTop: 4 },
  soon: { color: tokens.color.mute, fontSize: 12, marginTop: 8 },
  thumb: {
    flex: 1,
    height: 150,
    margin: tokens.space.xs,
    borderRadius: tokens.radius.sm,
    backgroundColor: tokens.color.lift,
  },
});
