import React, { useEffect, useMemo, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { router, type Href } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import {
  aggregateStudioDayMarks,
  buildMonthCells,
  dateAvailabilityHint,
  formatClock,
  isShareableProgramDay,
  programsForDate,
  shiftMonth,
  toProgramDayContext,
  type ProgramShareMoment,
} from '@frame-with-me/domain';
import { IZZAT_DEMO_DATE } from '../src/data/izzatShareSeed';
import {
  Button,
  CalendarLegend,
  FavoritesStrip,
  MonthCalendar,
  ShellHeader,
  StudioProgramRow,
  TodoStrip,
  clampBadgeCount,
  tokens,
} from '@frame-with-me/ui';
import { STUDIO_PROGRAMS } from '../src/data/homeCalendarSeed';
import {
  CREW_NAMES,
  DEMO_STUDIO_ID,
  TALENT_DAY_MARKS,
} from '../src/data/hireFavoritesSeed';
import { NOTIFICATIONS_UNREAD_COUNT } from '../src/data/notificationsSeed';
import {
  getFavoritesFor,
  sendDirectCheck,
  subscribeHireFavorites,
} from '../src/hire/HireFavoritesStore';
import { useShellTabs } from '../src/shell/useShellTabs';

export default function CrewHome() {
  const { t } = useTranslation();
  const { shellChrome, contentPadBottom, insets } = useShellTabs({ activeKey: 'home' });
  const [year, setYear] = useState(2026);
  const [month, setMonth] = useState(10);
  const [selected, setSelected] = useState(IZZAT_DEMO_DATE);
  const [favTick, setFavTick] = useState(0);
  useEffect(() => subscribeHireFavorites(() => setFavTick((n) => n + 1)), []);
  void favTick;

  const marks = useMemo(() => aggregateStudioDayMarks(STUDIO_PROGRAMS), []);
  const favItems = getFavoritesFor(DEMO_STUDIO_ID).items.slice(0, 8).map((f) => {
    const hint = dateAvailabilityHint(TALENT_DAY_MARKS[f.targetUserId] ?? {}, selected);
    return {
      id: f.targetUserId,
      label: CREW_NAMES[f.targetUserId] ?? f.targetUserId,
      hintLabel: t(`fav.hint.${hint}`),
    };
  });

  const cells = useMemo(
    () =>
      buildMonthCells(year, month).map((c) => ({
        date: c.date,
        day: c.day,
        mark: c.date ? marks[c.date] : undefined,
      })),
    [year, month, marks],
  );
  const programs = useMemo(() => programsForDate(STUDIO_PROGRAMS, selected), [selected]);
  const weekdays = t('common.weekdays').split(',');

  const statusLabel = (s: 'accepted' | 'waiting' | 'open') => {
    if (s === 'accepted') return t('status.accepted');
    if (s === 'waiting') return t('status.waiting');
    return t('status.open');
  };

  const canShare = isShareableProgramDay(STUDIO_PROGRAMS, selected);
  const primaryProgram = programs[0];

  const openShare = (moment: ProgramShareMoment) => {
    const program = primaryProgram ?? STUDIO_PROGRAMS.find((p) => p.date === selected);
    if (!program) return;
    const ctx = toProgramDayContext(program);
    router.push({
      pathname: '/izzat-share',
      params: {
        moment,
        programId: ctx.programId,
        date: ctx.date,
        placeCity: ctx.placeCity ?? '',
        functionLabel: ctx.functionLabel ?? '',
        title: ctx.title ?? '',
      },
    } as unknown as Href);
  };

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <ShellHeader
        brandLabel="Frame With Me"
        avatarInitials="FW"
        profileA11yLabel={t('shell.profileA11y')}
        messagesA11yLabel={t('shell.messages')}
        notificationsA11yLabel={t('shell.notifications')}
        notificationsBadge={clampBadgeCount(NOTIFICATIONS_UNREAD_COUNT)}
        messagesIcon={<Ionicons name="chatbubble-outline" size={22} color={tokens.color.bone} />}
        notificationsIcon={<Ionicons name="notifications-outline" size={22} color={tokens.color.bone} />}
        onPressProfile={() => router.push('/studio-profile')}
        onPressMessages={() => router.push('/chat')}
        onPressNotifications={() =>
          router.push({ pathname: '/notifications', params: { from: 'home' } } as Href)
        }
      />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.content, { paddingBottom: contentPadBottom }]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.network}>{t('role.networkTitle')}</Text>
        <View style={styles.verbs}>
          <Button label={t('home.hireHelp')} onPress={() => router.push('/hire-calendar')} />
          <Button
            label={t('home.findWork')}
            variant="secondary"
            onPress={() => router.replace('/offers')}
          />
        </View>
        <TodoStrip
          title={t('todo.title')}
          items={[
            {
              id: 'lookbook',
              label: t('lookbook.title'),
              onPress: () => router.push('/lookbook'),
            },
            {
              id: 'offers',
              label: t('todo.offers'),
              onPress: () => router.replace('/offers'),
            },
            {
              id: 'profile',
              label: t('todo.profile'),
              onPress: () => router.push('/studio-profile'),
            },
          ]}
        />
        <MonthCalendar
          title={`${year}-${String(month).padStart(2, '0')}`}
          weekdayLabels={weekdays}
          cells={cells}
          selectedDate={selected}
          onSelectDate={setSelected}
          prevLabel={t('cal.prev')}
          nextLabel={t('cal.next')}
          onPrevMonth={() => {
            const n = shiftMonth(year, month, -1);
            setYear(n.year);
            setMonth(n.month);
          }}
          onNextMonth={() => {
            const n = shiftMonth(year, month, 1);
            setYear(n.year);
            setMonth(n.month);
          }}
        />
        <CalendarLegend
          items={[
            { color: tokens.color.amber, label: t('cal.shootDay') },
            { color: tokens.color.ok, label: t('status.accepted') },
          ]}
        />
        <FavoritesStrip
          title={t('fav.stripTitle')}
          items={favItems}
          emptyLabel={t('fav.stripEmpty')}
          onPressItem={(id) => {
            const hint = dateAvailabilityHint(TALENT_DAY_MARKS[id] ?? {}, selected);
            Alert.alert(CREW_NAMES[id] ?? id, t(`fav.hint.${hint}`), [
              { text: t('common.cancel'), style: 'cancel' },
              {
                text: t('hire.sendCheck'),
                onPress: () => {
                  sendDirectCheck({
                    talentUserId: id,
                    date: selected,
                    roleLabel: 'second',
                  });
                  router.push('/offer-status');
                },
              },
            ]);
          }}
        />
        <Text style={styles.section}>
          {t('share.momentsTitle')} · {selected}
        </Text>
        {canShare ? (
          <View style={styles.shareMoments}>
            <Button label={t('share.going')} onPress={() => openShare('going')} />
            <Button label={t('share.clickShare')} onPress={() => openShare('on_set')} />
            <Button
              label={t('share.complete')}
              variant="secondary"
              onPress={() => openShare('program_complete')}
            />
          </View>
        ) : (
          <Text style={styles.empty}>{t('share.emptyDay')}</Text>
        )}
        <Text style={styles.section}>
          {t('studio.programs')} · {selected}
        </Text>
        {programs.length === 0 ? (
          <>
            <Text style={styles.empty}>{t('studio.noPrograms')}</Text>
            <Button
              label={t('studio.hireThisDay')}
              variant="secondary"
              onPress={() =>
                router.push({
                  pathname: '/hire-calendar',
                  params: { preselectDate: selected },
                })
              }
            />
          </>
        ) : (
          <View style={{ gap: tokens.space.sm }}>
            {programs.map((p) => (
              <StudioProgramRow
                key={p.id}
                title={`${p.title}${p.functionLabel ? ` — ${p.functionLabel}` : ''}`}
                timeLabel={`${formatClock(p.startMin)}–${formatClock(p.endMin)}`}
                roleLabel={p.roleNeeded}
                statusLabel={statusLabel(p.acceptStatus)}
                accepted={p.acceptStatus === 'accepted'}
                noteLabel={p.depositPending ? t('status.payPending') : undefined}
              />
            ))}
          </View>
        )}
      </ScrollView>

      {shellChrome}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: tokens.color.void },
  scroll: { flex: 1, minHeight: 0 },
  content: {
    padding: tokens.space.lg,
    gap: tokens.space.md,
  },
  network: {
    color: tokens.color.mute,
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  verbs: { gap: tokens.space.sm },
  shareMoments: { gap: tokens.space.sm },
  section: {
    color: tokens.color.bone,
    fontWeight: '600',
    marginTop: tokens.space.md,
    marginBottom: tokens.space.sm,
  },
  empty: { color: tokens.color.mute, marginBottom: tokens.space.sm },
});
