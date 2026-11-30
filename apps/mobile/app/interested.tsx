import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { router } from 'expo-router';
import { interestedInRound } from '@frame-with-me/domain';
import { Button, EmptyState, Screen, tokens } from '@frame-with-me/ui';
import { useAppBack } from '../src/navigation/useAppBack';
import {
  getInterest,
  pickFromInterest,
  startInterestRoundTwo,
  subscribeHireFavorites,
} from '../src/hire/HireFavoritesStore';

export default function InterestedScreen() {
  const { t } = useTranslation();
  const onBack = useAppBack('/home');
  const [tick, setTick] = useState(0);

  useEffect(() => subscribeHireFavorites(() => setTick((n) => n + 1)), []);

  const state = getInterest();
  void tick;
  const open = interestedInRound(state);

  return (
    <Screen title={t('hire.interestedTitle')} showBack onBack={onBack} backLabel={t('common.back')}>
      <Text style={styles.round}>
        {t('hire.interestedTitle')} · {state.round}
      </Text>
      {state.status === 'picked' ? (
        <Text style={styles.note}>{t('hire.checkSent')}</Text>
      ) : null}
      {open.length === 0 && state.status === 'open' ? (
        <EmptyState title={t('lookbook.empty')} body={t('lookbook.emptyBody')} />
      ) : (
        <View style={styles.list}>
          {open.map((s) => (
            <View key={s.id} style={styles.row}>
              <Text style={styles.name}>{s.displayName ?? s.talentUserId}</Text>
              <Button
                label={t('talent.portfolio')}
                variant="ghost"
                onPress={() =>
                  router.push({ pathname: '/talent-public', params: { userId: s.talentUserId } })
                }
              />
              <Button
                label={t('hire.pickPerson')}
                onPress={() => {
                  pickFromInterest(s.talentUserId);
                  router.push('/deposit');
                }}
              />
            </View>
          ))}
        </View>
      )}
      {state.status === 'open' ? (
        <Button
          label={t('hire.tryRound2')}
          variant="secondary"
          onPress={() => startInterestRoundTwo()}
        />
      ) : null}
      {state.status === 'picked' ? (
        <Button label={t('deposit.title')} onPress={() => router.push('/deposit')} />
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  round: { color: tokens.color.mute, marginBottom: tokens.space.md },
  note: { color: tokens.color.ok, marginBottom: tokens.space.sm },
  list: { gap: tokens.space.md, marginBottom: tokens.space.lg },
  row: {
    gap: tokens.space.xs,
    padding: tokens.space.md,
    borderRadius: tokens.radius.md,
    borderWidth: 1,
    borderColor: tokens.color.line,
    backgroundColor: tokens.color.panel,
  },
  name: { color: tokens.color.bone, fontSize: 16, fontWeight: '600' },
});
