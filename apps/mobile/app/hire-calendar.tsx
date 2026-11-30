import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import {
  aggregateDayMarks,
  blocksForDate,
  buildMonthCells,
  formatClock,
  shiftMonth,
} from '@frame-with-me/domain';
import {
  Button,
  CalendarLegend,
  DayBlockList,
  MonthCalendar,
  Screen,
  TimeRangeFields,
  tokens,
} from '@frame-with-me/ui';
import { STUDIO_OWN_BLOCKS } from '../src/data/homeCalendarSeed';
import { useAppBack } from '../src/navigation/useAppBack';

type Staged = { label: string; date: string; startMin: number; endMin: number };

function parseHm(hm: string): number | null {
  const m = /^(\d{1,2}):(\d{2})$/.exec(hm.trim());
  if (!m) return null;
  const h = Number(m[1]);
  const min = Number(m[2]);
  if (h < 0 || h > 23 || min < 0 || min > 59) return null;
  return h * 60 + min;
}

function monthTitle(year: number, month: number) {
  return `${year}-${String(month).padStart(2, '0')}`;
}

export default function HireCalendarScreen() {
  const { t } = useTranslation();
  const onBack = useAppBack('/home');
  const params = useLocalSearchParams<{ preselectDate?: string; draft?: string }>();

  const initialDate =
    typeof params.preselectDate === 'string' ? params.preselectDate : '2026-10-28';
  const [year, setYear] = useState(() => Number(initialDate.slice(0, 4)) || 2026);
  const [month, setMonth] = useState(() => Number(initialDate.slice(5, 7)) || 10);
  const [selected, setSelected] = useState(initialDate);
  const [start, setStart] = useState('09:00');
  const [end, setEnd] = useState('13:00');
  const [label, setLabel] = useState('Main');
  const [staged, setStaged] = useState<Staged[]>(() => {
    try {
      return params.draft ? (JSON.parse(String(params.draft)) as Staged[]) : [];
    } catch {
      return [];
    }
  });

  const marks = useMemo(() => aggregateDayMarks(STUDIO_OWN_BLOCKS), []);
  const cells = useMemo(() => {
    return buildMonthCells(year, month).map((c) => ({
      date: c.date,
      day: c.day,
      mark: c.date ? marks[c.date] : undefined,
    }));
  }, [year, month, marks]);

  const dayBlocks = useMemo(
    () => blocksForDate(STUDIO_OWN_BLOCKS, selected),
    [selected],
  );

  const weekdays = t('common.weekdays').split(',');

  const addSlot = () => {
    const startMin = parseHm(start);
    const endMin = parseHm(end);
    if (startMin == null || endMin == null || endMin <= startMin) return;
    setStaged((s) => [
      ...s,
      { label: label.trim() || 'Shoot', date: selected, startMin, endMin },
    ]);
  };

  const continueHire = () => {
    const functions = staged.length
      ? staged
      : (() => {
          const startMin = parseHm(start);
          const endMin = parseHm(end);
          if (startMin == null || endMin == null || endMin <= startMin) return [];
          return [{ label: label.trim() || 'Shoot', date: selected, startMin, endMin }];
        })();
    if (functions.length === 0) return;
    router.push({
      pathname: '/hire',
      params: { functions: JSON.stringify(functions) },
    });
  };

  return (
    <Screen title={t('hire.pickDates')} showBack onBack={onBack} backLabel={t('common.back')}>
      <MonthCalendar
        title={monthTitle(year, month)}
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
          { color: '#5b8def', label: t('cal.free') },
          { color: tokens.color.mute, label: t('cal.busy') },
          { color: tokens.color.ok, label: t('cal.booked') },
          { color: tokens.color.gel, label: t('cal.mixed') },
        ]}
      />
      <Text style={styles.section}>{selected}</Text>
      {dayBlocks.length > 0 ? (
        <DayBlockList
          items={dayBlocks.map((b) => ({
            id: b.id,
            timeLabel: `${formatClock(b.startMin)}–${formatClock(b.endMin)}`,
            title: b.label,
          }))}
        />
      ) : null}
      <TimeRangeFields
        startLabel={t('hire.start')}
        endLabel={t('hire.end')}
        start={start}
        end={end}
        onChangeStart={setStart}
        onChangeEnd={setEnd}
      />
      <Button label={t('hire.addFunction')} variant="secondary" onPress={addSlot} />
      {staged.length > 0 ? (
        <View style={styles.staged}>
          <Text style={styles.section}>{t('hire.staged')}</Text>
          <DayBlockList
            items={staged.map((s, i) => ({
              id: `s${i}`,
              timeLabel: `${s.date} · ${formatClock(s.startMin)}–${formatClock(s.endMin)}`,
              title: s.label,
            }))}
          />
        </View>
      ) : null}
      <Button label={t('hire.continue')} onPress={continueHire} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: {
    color: tokens.color.bone,
    fontWeight: '600',
    marginTop: tokens.space.md,
    marginBottom: tokens.space.xs,
  },
  staged: { marginTop: tokens.space.sm },
});
