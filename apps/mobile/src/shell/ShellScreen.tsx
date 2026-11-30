import React, { type ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ScrollView } from 'react-native';
import { tokens } from '@frame-with-me/ui';
import { useShellTabs } from './useShellTabs';

type Props = {
  activeKey: string;
  title: string;
  children: ReactNode;
  scroll?: boolean;
};

/**
 * Primary shell page: fills viewport, scrolls body, keeps fixed bottom tab bar
 * as a flex sibling (visible on Home / Calendar / Offers — not Home-only).
 */
export function ShellScreen({ activeKey, title, children, scroll = true }: Props) {
  const { shellChrome, contentPadBottom, insets } = useShellTabs({ activeKey });

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <Text style={styles.title}>{title}</Text>
      {scroll ? (
        <ScrollView
          style={styles.body}
          contentContainerStyle={[styles.content, { paddingBottom: contentPadBottom }]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.body, styles.content, { paddingBottom: contentPadBottom }]}>
          {children}
        </View>
      )}
      {shellChrome}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: tokens.color.void,
  },
  body: {
    flex: 1,
    minHeight: 0,
  },
  content: {
    padding: tokens.space.lg,
    gap: tokens.space.md,
  },
  title: {
    color: tokens.color.bone,
    fontSize: 20,
    fontWeight: '600',
    paddingHorizontal: tokens.space.lg,
    paddingBottom: tokens.space.sm,
    flexShrink: 0,
  },
});
