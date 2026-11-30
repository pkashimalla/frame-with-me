import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Field } from './Field';
import { tokens } from '../tokens';

type Props = {
  startLabel: string;
  endLabel: string;
  start: string;
  end: string;
  onChangeStart: (v: string) => void;
  onChangeEnd: (v: string) => void;
};

export function TimeRangeFields({
  startLabel,
  endLabel,
  start,
  end,
  onChangeStart,
  onChangeEnd,
}: Props) {
  return (
    <View style={styles.row}>
      <View style={styles.flex}>
        <Field label={startLabel} value={start} onChangeText={onChangeStart} />
      </View>
      <View style={styles.flex}>
        <Field label={endLabel} value={end} onChangeText={onChangeEnd} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: tokens.space.sm },
  flex: { flex: 1 },
});
