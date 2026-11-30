import React, { type ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { tokens } from '../tokens';
import { AppHeader } from './AppHeader';

type Props = {
  title?: string;
  children: ReactNode;
  scroll?: boolean;
  showBack?: boolean;
  onBack?: () => void;
  backLabel?: string;
  headerRight?: ReactNode;
  /** When false, skip body padding */
  padded?: boolean;
};

export function Screen({
  title,
  children,
  scroll = true,
  showBack = false,
  onBack,
  backLabel,
  headerRight,
  padded = true,
}: Props) {
  const insets = useSafeAreaInsets();

  const body = scroll ? (
    <ScrollView contentContainerStyle={[styles.content, !padded && styles.noPad]}>
      {children}
    </ScrollView>
  ) : (
    <View style={[styles.content, styles.flex, !padded && styles.noPad]}>{children}</View>
  );

  return (
    <View
      style={[
        styles.safe,
        {
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
          paddingLeft: insets.left,
          paddingRight: insets.right,
        },
      ]}
    >
      {title ? (
        <AppHeader
          title={title}
          showBack={showBack}
          onBack={onBack}
          backLabel={backLabel}
          rightSlot={headerRight}
        />
      ) : null}
      {body}
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: tokens.color.void },
  content: { padding: tokens.space.lg, gap: tokens.space.md, flexGrow: 1 },
  noPad: { padding: 0 },
  flex: { flex: 1 },
});
