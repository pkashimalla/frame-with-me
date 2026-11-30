import React, { useCallback, useMemo, useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { useTranslation } from 'react-i18next';
import { gearChipLabels, pageWorkItems } from '@frame-with-me/domain';
import { GearChips, Screen, tokens } from '@frame-with-me/ui';
import { DEMO_TALENT_USER_ID, TALENT_PORTFOLIOS } from '../src/data/portfolioSeed';
import { useAppBack } from '../src/navigation/useAppBack';
import { getPortfolio } from '../src/portfolio/PortfolioStore';

export default function PortfolioScreen() {
  const { t } = useTranslation();
  const onBack = useAppBack('/home');
  const seed = TALENT_PORTFOLIOS[DEMO_TALENT_USER_ID];
  const [page, setPage] = useState(0);
  const [gearLabels, setGearLabels] = useState<string[]>(() =>
    gearChipLabels(seed.defaultGear, t('gear.drone')),
  );

  React.useEffect(() => {
    let cancelled = false;
    (async () => {
      const stored = await getPortfolio(DEMO_TALENT_USER_ID);
      const gear =
        stored.gear.bodies.length ||
        stored.gear.lenses.length ||
        stored.gear.lights.length ||
        stored.gear.other.length ||
        stored.gear.hasDrone
          ? stored.gear
          : seed.defaultGear;
      if (!cancelled) setGearLabels(gearChipLabels(gear, t('gear.drone')));
    })();
    return () => {
      cancelled = true;
    };
  }, [seed.defaultGear, t]);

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

  return (
    <Screen
      title={t('talent.portfolio')}
      showBack
      onBack={onBack}
      backLabel={t('common.back')}
      scroll={false}
    >
      <View style={styles.meta}>
        <Text style={styles.name}>{seed.displayName}</Text>
        <Text style={styles.city}>{seed.city}</Text>
        <Text style={styles.section}>{t('gear.title')}</Text>
        <GearChips labels={gearLabels} emptyLabel={t('gear.empty')} />
        <Text style={styles.soon}>{t('portfolio.nativeMediaSoon')}</Text>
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
  section: { color: tokens.color.bone, fontSize: 14, fontWeight: '600', marginTop: 8 },
  soon: { color: tokens.color.mute, fontSize: 12, marginTop: 4 },
  thumb: {
    flex: 1,
    height: 150,
    margin: tokens.space.xs,
    borderRadius: tokens.radius.sm,
    backgroundColor: tokens.color.lift,
  },
});
