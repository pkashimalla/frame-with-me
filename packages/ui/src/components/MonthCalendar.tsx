import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { tokens } from '../tokens';

export type MonthMarkTone = 'free' | 'busy' | 'booked' | 'empty' | 'mixed' | 'shoot' | 'accepted';

type Props = {
  title: string;
  weekdayLabels: string[];
  cells: { date: string | null; day?: number; mark?: MonthMarkTone }[];
  selectedDate?: string | null;
  onSelectDate?: (date: string) => void;
  onPrevMonth?: () => void;
  onNextMonth?: () => void;
  prevLabel: string;
  nextLabel: string;
};

const MARK_COLOR: Record<MonthMarkTone, string> = {
  free: '#5b8def',
  busy: tokens.color.mute,
  booked: tokens.color.ok,
  accepted: tokens.color.ok,
  shoot: tokens.color.amber,
  mixed: tokens.color.gel,
  empty: 'transparent',
};

export function MonthCalendar({
  title,
  weekdayLabels,
  cells,
  selectedDate,
  onSelectDate,
  onPrevMonth,
  onNextMonth,
  prevLabel,
  nextLabel,
}: Props) {
  return (
    <View style={styles.wrap}>
      <View style={styles.nav}>
        <Pressable
          onPress={onPrevMonth}
          style={styles.navBtn}
          accessibilityRole="button"
          accessibilityLabel={prevLabel}
        >
          <Text style={styles.navText}>{prevLabel}</Text>
        </Pressable>
        <Text style={styles.title}>{title}</Text>
        <Pressable
          onPress={onNextMonth}
          style={styles.navBtn}
          accessibilityRole="button"
          accessibilityLabel={nextLabel}
        >
          <Text style={styles.navText}>{nextLabel}</Text>
        </Pressable>
      </View>
      <View style={styles.weekRow}>
        {weekdayLabels.map((w) => (
          <Text key={w} style={styles.weekday}>
            {w}
          </Text>
        ))}
      </View>
      <View style={styles.grid}>
        {cells.map((cell, i) => {
          const selected = cell.date && cell.date === selectedDate;
          const mark = cell.mark ?? 'empty';
          return (
            <Pressable
              key={`${cell.date ?? 'pad'}-${i}`}
              disabled={!cell.date}
              onPress={() => cell.date && onSelectDate?.(cell.date)}
              style={[styles.cell, selected && styles.cellSelected]}
              accessibilityRole="button"
            >
              {cell.day != null ? (
                <>
                  <Text style={[styles.dayNum, !cell.date && styles.muted]}>{cell.day}</Text>
                  {mark !== 'empty' ? (
                    <View style={[styles.dot, { backgroundColor: MARK_COLOR[mark] }]} />
                  ) : (
                    <View style={styles.dotSpacer} />
                  )}
                </>
              ) : null}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: tokens.space.sm },
  nav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  navBtn: {
    minWidth: tokens.hit.min,
    minHeight: tokens.hit.min,
    justifyContent: 'center',
    paddingHorizontal: tokens.space.sm,
  },
  navText: { color: tokens.color.gel, fontSize: 14, fontWeight: '600' },
  title: { color: tokens.color.bone, fontSize: 16, fontWeight: '600' },
  weekRow: { flexDirection: 'row' },
  weekday: {
    flex: 1,
    textAlign: 'center',
    color: tokens.color.mute,
    fontSize: 11,
  },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  cell: {
    width: '14.28%',
    minHeight: tokens.hit.min,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
  },
  cellSelected: {
    backgroundColor: tokens.color.gelDim,
    borderRadius: tokens.radius.sm,
  },
  dayNum: { color: tokens.color.bone, fontSize: 14 },
  muted: { color: tokens.color.mute },
  dot: { width: 6, height: 6, borderRadius: 3, marginTop: 2 },
  dotSpacer: { height: 8 },
});
