import React, { type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { tokens } from '../tokens';

export type IconTabItem = {
  key: string;
  label: string;
  icon: ReactNode;
};

type Props = {
  items: IconTabItem[];
  activeKey: string;
  onChange: (key: string) => void;
  /** Safe-area bottom inset so the bar clears home indicator / nav */
  bottomInset?: number;
};

/** Content clearance above the fixed bar (icon + label + dot + padding; inset added by screens). */
export const ICON_TAB_BAR_CONTENT_HEIGHT = 56;

export function IconTabBar({ items, activeKey, onChange, bottomInset = 0 }: Props) {
  return (
    <View
      style={[
        styles.bar,
        { paddingBottom: Math.max(bottomInset, tokens.space.sm) },
      ]}
    >
      {items.map((item) => {
        const active = item.key === activeKey;
        return (
          <Pressable
            key={item.key}
            onPress={() => onChange(item.key)}
            style={styles.item}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            accessibilityLabel={item.label}
          >
            <View style={[styles.iconWrap, active && styles.iconWrapActive]}>
              {item.icon}
            </View>
            <Text style={[styles.label, active && styles.activeLabel]} numberOfLines={1}>
              {item.label}
            </Text>
            {active ? <View style={styles.activeDot} /> : <View style={styles.activeDotSpacer} />}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  /** Flex sibling (not absolute) — stays pinned under ScrollView when parent has flex:1. */
  bar: {
    flexDirection: 'row',
    flexShrink: 0,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: tokens.color.line,
    backgroundColor: tokens.color.ink,
    paddingTop: tokens.space.xs,
    zIndex: 50,
    elevation: 8,
  },
  item: {
    flex: 1,
    minHeight: tokens.hit.min,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 2,
    gap: 2,
  },
  iconWrap: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
  },
  iconWrapActive: {
    backgroundColor: tokens.color.gelDim,
  },
  label: {
    color: tokens.color.mute,
    fontSize: 10,
    fontFamily: tokens.font.sans,
    fontWeight: '500',
  },
  activeLabel: {
    color: tokens.color.gel,
    fontWeight: '600',
  },
  activeDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: tokens.color.gel,
    marginTop: 1,
  },
  activeDotSpacer: {
    width: 4,
    height: 4,
    marginTop: 1,
  },
});
