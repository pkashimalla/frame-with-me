import React, { type ReactNode } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { tokens } from '../tokens';

type Props = {
  brandLabel?: string;
  avatarUri?: string | null;
  avatarInitials?: string;
  profileA11yLabel: string;
  messagesA11yLabel: string;
  notificationsA11yLabel: string;
  messagesBadge?: string | null;
  notificationsBadge?: string | null;
  messagesIcon: ReactNode;
  notificationsIcon: ReactNode;
  onPressProfile: () => void;
  onPressMessages: () => void;
  onPressNotifications: () => void;
};

export function ShellHeader({
  brandLabel,
  avatarUri,
  avatarInitials = '?',
  profileA11yLabel,
  messagesA11yLabel,
  notificationsA11yLabel,
  messagesBadge,
  notificationsBadge,
  messagesIcon,
  notificationsIcon,
  onPressProfile,
  onPressMessages,
  onPressNotifications,
}: Props) {
  return (
    <View style={styles.row}>
      <Pressable
        onPress={onPressProfile}
        style={styles.avatarHit}
        accessibilityRole="button"
        accessibilityLabel={profileA11yLabel}
      >
        {avatarUri ? (
          <Image source={{ uri: avatarUri }} style={styles.avatar} />
        ) : (
          <View style={styles.avatarFallback}>
            <Text style={styles.initials}>{avatarInitials.slice(0, 2).toUpperCase()}</Text>
          </View>
        )}
      </Pressable>

      <View style={styles.center}>
        {brandLabel ? (
          <Text style={styles.brand} numberOfLines={1}>
            {brandLabel}
          </Text>
        ) : null}
      </View>

      <View style={styles.right}>
        <Pressable
          onPress={onPressMessages}
          style={styles.iconHit}
          accessibilityRole="button"
          accessibilityLabel={messagesA11yLabel}
        >
          {messagesIcon}
          {messagesBadge ? (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{messagesBadge}</Text>
            </View>
          ) : null}
        </Pressable>
        <Pressable
          onPress={onPressNotifications}
          style={styles.iconHit}
          accessibilityRole="button"
          accessibilityLabel={notificationsA11yLabel}
        >
          {notificationsIcon}
          {notificationsBadge ? (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{notificationsBadge}</Text>
            </View>
          ) : null}
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: tokens.space.md,
    paddingVertical: tokens.space.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: tokens.color.line,
    backgroundColor: tokens.color.ink,
    minHeight: 56,
  },
  avatarHit: {
    minWidth: tokens.hit.min,
    minHeight: tokens.hit.min,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: tokens.color.gel,
  },
  avatarFallback: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: tokens.color.lift,
    borderWidth: 1.5,
    borderColor: tokens.color.gel,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    color: tokens.color.gel,
    fontSize: 13,
    fontWeight: '700',
    fontFamily: tokens.font.sans,
  },
  center: { flex: 1, paddingHorizontal: tokens.space.sm },
  brand: {
    color: tokens.color.bone,
    fontSize: 17,
    fontFamily: tokens.font.serif,
    textAlign: 'center',
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  iconHit: {
    minWidth: tokens.hit.min,
    minHeight: tokens.hit.min,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    top: 6,
    right: 4,
    minWidth: 16,
    height: 16,
    paddingHorizontal: 3,
    borderRadius: 8,
    backgroundColor: tokens.color.danger,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: tokens.color.bone,
    fontSize: 9,
    fontWeight: '700',
  },
});
