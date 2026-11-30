import React, { type ReactNode } from 'react';
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { tokens } from '../tokens';

export type MoreSheetAction = {
  key: string;
  label: string;
  icon?: ReactNode;
};

type Props = {
  visible: boolean;
  title: string;
  actions: MoreSheetAction[];
  onSelect: (key: string) => void;
  onDismiss: () => void;
  cancelLabel: string;
};

export function MoreSheet({
  visible,
  title,
  actions,
  onSelect,
  onDismiss,
  cancelLabel,
}: Props) {
  const insets = useSafeAreaInsets();
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onDismiss}>
      <Pressable style={styles.backdrop} onPress={onDismiss} accessibilityRole="button">
        <Pressable
          style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, tokens.space.xl) }]}
          onPress={(e) => e.stopPropagation()}
        >
          <View style={styles.handle} />
          <Text style={styles.title}>{title}</Text>
          {actions.map((action) => (
            <Pressable
              key={action.key}
              style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
              onPress={() => onSelect(action.key)}
              accessibilityRole="button"
              accessibilityLabel={action.label}
            >
              {action.icon ? <View style={styles.icon}>{action.icon}</View> : null}
              <Text style={styles.rowLabel}>{action.label}</Text>
            </Pressable>
          ))}
          <Pressable
            style={({ pressed }) => [styles.cancel, pressed && styles.rowPressed]}
            onPress={onDismiss}
            accessibilityRole="button"
            accessibilityLabel={cancelLabel}
          >
            <Text style={styles.cancelLabel}>{cancelLabel}</Text>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: tokens.color.panel,
    borderTopLeftRadius: tokens.radius.xl,
    borderTopRightRadius: tokens.radius.xl,
    paddingHorizontal: tokens.space.lg,
    paddingTop: tokens.space.sm,
    borderTopWidth: 1,
    borderColor: tokens.color.line,
    gap: tokens.space.xs,
  },
  handle: {
    alignSelf: 'center',
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: tokens.color.line,
    marginBottom: tokens.space.sm,
  },
  title: {
    color: tokens.color.mute,
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
    marginBottom: tokens.space.sm,
  },
  row: {
    minHeight: tokens.hit.min,
    flexDirection: 'row',
    alignItems: 'center',
    gap: tokens.space.md,
    paddingHorizontal: tokens.space.sm,
    borderRadius: tokens.radius.md,
    backgroundColor: tokens.color.lift,
    marginBottom: tokens.space.xs,
  },
  rowPressed: { opacity: 0.85 },
  icon: { width: 28, alignItems: 'center' },
  rowLabel: {
    color: tokens.color.bone,
    fontSize: 16,
    fontWeight: '500',
    fontFamily: tokens.font.sans,
  },
  cancel: {
    minHeight: tokens.hit.min,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: tokens.space.sm,
    borderRadius: tokens.radius.md,
    borderWidth: 1,
    borderColor: tokens.color.line,
  },
  cancelLabel: {
    color: tokens.color.mute,
    fontSize: 15,
    fontWeight: '600',
  },
});
