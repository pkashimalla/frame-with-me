import React, { useMemo, useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import { useTranslation } from 'react-i18next';
import {
  aggregateDayMarks,
  blocksForDate,
  buildMonthCells,
  formatClock,
  shiftMonth,
  type DayBlockDetail,
} from '@frame-with-me/domain';
import {
  Button,
  CalendarLegend,
  DayBlockList,
  MonthCalendar,
  TimeRangeFields,
  tokens,
} from '@frame-with-me/ui';
import { TALENT_DAY_BLOCKS } from '../src/data/homeCalendarSeed';
import { ShellScreen } from '../src/shell/ShellScreen';

function parseHm(hm: string): number | null {
  const m = /^(\d{1,2}):(\d{2})$/.exec(hm.trim());
  if (!m) return null;
  const h = Number(m[1]);
  const min = Number(m[2]);
  if (h < 0 || h > 23 || min < 0 || min > 59) return null;
  return h * 60 + min;
}

/** Primary shell: Calendar — fixed bottom tab bar via ShellScreen. */
export default function CalendarScreen() {
  const { t } = useTranslation();
  const [year, setYear] = useState(2026);
  const [month, setMonth] = useState(10);
  const [selected, setSelected] = useState('2026-10-30');
  const [blocks, setBlocks] = useState<DayBlockDetail[]>(TALENT_DAY_BLOCKS);
  const [start, setStart] = useState('09:00');
  const [end, setEnd] = useState('13:00');

  const marks = useMemo(() => aggregateDayMarks(blocks), [blocks]);
  const cells = useMemo(
    () =>
      buildMonthCells(year, month).map((c) => ({
        date: c.date,
        day: c.day,
        mark: c.date ? marks[c.date] : undefined,
      })),
    [year, month, marks],
  );
  const dayBlocks = useMemo(() => blocksForDate(blocks, selected), [blocks, selected]);
  const weekdays = t('common.weekdays').split(',');

  const addBlock = (kind: 'free' | 'busy') => {
    const startMin = parseHm(start);
    const endMin = parseHm(end);
    if (startMin == null || endMin == null || endMin <= startMin) return;
    setBlocks((b) => [
      ...b,
      {
        id: `local-${Date.now()}`,
        date: selected,
        startMin,
        endMin,
        label: kind === 'free' ? t('cal.free') : t('cal.busy'),
        kind,
      },
    ]);
  };

  return (
    <ShellScreen activeKey="calendar" title={t('talent.myCalendar')}>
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
          { color: '#5b8def', label: t('cal.free') },
          { color: tokens.color.mute, label: t('cal.busy') },
          { color: tokens.color.ok, label: t('cal.booked') },
          { color: tokens.color.gel, label: t('cal.mixed') },
        ]}
      />
      <Text style={styles.section}>{selected}</Text>
      <DayBlockList
        items={dayBlocks.map((b) => ({
          id: b.id,
          timeLabel: `${formatClock(b.startMin)}–${formatClock(b.endMin)}`,
          title: b.label,
        }))}
        emptyLabel={t('cal.dayEmpty')}
      />
      <TimeRangeFields
        startLabel={t('hire.start')}
        endLabel={t('hire.end')}
        start={start}
        end={end}
        onChangeStart={setStart}
        onChangeEnd={setEnd}
      />
      <Button label={t('cal.addFree')} variant="secondary" onPress={() => addBlock('free')} />
      <Button label={t('cal.addBusy')} variant="ghost" onPress={() => addBlock('busy')} />
    </ShellScreen>
  );
}

const styles = StyleSheet.create({
  section: {
    color: tokens.color.bone,
    fontWeight: '600',
    marginTop: tokens.space.md,
    marginBottom: tokens.space.xs,
  },
});
