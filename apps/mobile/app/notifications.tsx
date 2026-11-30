import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useLocalSearchParams } from 'expo-router';
import { FlashList } from '@shopify/flash-list';
import { EmptyState, Screen, tokens } from '@frame-with-me/ui';
import { NOTIFICATIONS_SEED } from '../src/data/notificationsSeed';
import { useAppBack } from '../src/navigation/useAppBack';

const PAGE_SIZE = 20;

export default function NotificationsScreen() {
  const { t } = useTranslation();
  const params = useLocalSearchParams<{ from?: string }>();
  const onBack = useAppBack('/home');
  void params;
  const page = useMemo(() => NOTIFICATIONS_SEED.slice(0, PAGE_SIZE), []);

  return (
    <Screen title={t('shell.notifications')} showBack onBack={onBack} backLabel={t('common.back')} padded={false}>
      {page.length === 0 ? (
        <View style={styles.emptyPad}>
          <EmptyState title={t('shell.notificationsEmpty')} body={t('shell.notificationsEmptyBody')} />
        </View>
      ) : (
        <FlashList
          data={page}
          estimatedItemSize={88}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            <EmptyState title={t('shell.notificationsEmpty')} body={t('shell.notificationsEmptyBody')} />
          }
          renderItem={({ item }) => (
            <View style={[styles.row, item.unread && styles.rowUnread]}>
              {item.unread ? <View style={styles.dot} /> : <View style={styles.dotSpacer} />}
              <View style={styles.body}>
                <Text style={styles.title}>{t(item.titleKey)}</Text>
                <Text style={styles.sub}>{t(item.bodyKey)}</Text>
              </View>
            </View>
          )}
        />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  emptyPad: { padding: tokens.space.lg },
  list: { paddingVertical: tokens.space.sm, paddingHorizontal: tokens.space.md },
  row: {
    flexDirection: 'row',
    gap: tokens.space.sm,
    paddingVertical: tokens.space.md,
    paddingHorizontal: tokens.space.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: tokens.color.line,
    minHeight: 72,
  },
  rowUnread: {
    backgroundColor: tokens.color.gelDim,
    borderRadius: tokens.radius.md,
    borderBottomWidth: 0,
    marginBottom: tokens.space.xs,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: tokens.color.gel,
    marginTop: 6,
  },
  dotSpacer: { width: 8, marginTop: 6 },
  body: { flex: 1, gap: 4 },
  title: {
    color: tokens.color.bone,
    fontSize: 15,
    fontWeight: '600',
    fontFamily: tokens.font.sans,
  },
  sub: {
    color: tokens.color.mute,
    fontSize: 13,
    lineHeight: 18,
  },
});
