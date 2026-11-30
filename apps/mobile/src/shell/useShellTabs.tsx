import React, { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { router, type Href } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { IconTabBar, MoreSheet, tokens } from '@frame-with-me/ui';
import { ShellIcon } from './ShellIcons';
import { HOME_MORE_ACTIONS, HOME_PRIMARY_TABS } from './tabConfig';

type Options = {
  activeKey: string;
};

/** Fixed bottom shell tabs + More sheet shared by primary shell screens. */
export function useShellTabs({ activeKey }: Options) {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const [moreOpen, setMoreOpen] = useState(false);

  const tabItems = useMemo(
    () =>
      HOME_PRIMARY_TABS.map((tab) => ({
        key: tab.key,
        label: t(tab.labelKey),
        icon: (
          <ShellIcon
            id={tab.icon}
            color={tab.key === activeKey ? tokens.color.gel : tokens.color.mute}
          />
        ),
      })),
    [t, activeKey],
  );

  const onTabChange = useCallback(
    (key: string) => {
      const tab = HOME_PRIMARY_TABS.find((x) => x.key === key);
      if (!tab) return;
      if (tab.isMore) {
        setMoreOpen(true);
        return;
      }
      if (key === 'home' || !tab.route) {
        router.replace('/home' as Href);
        return;
      }
      // Primary shell destinations replace so the fixed bar doesn’t stack screens.
      router.replace(tab.route as Href);
    },
    [],
  );

  const onMoreSelect = useCallback((key: string) => {
    setMoreOpen(false);
    const action = HOME_MORE_ACTIONS.find((a) => a.key === key);
    if (!action) return;
    if (action.params) {
      router.push({ pathname: action.route as '/settings-lang', params: action.params });
    } else {
      router.push(action.route as Href);
    }
  }, []);

  /** Bar is in normal flex flow (not absolute) — only need normal content breathing room. */
  const contentPadBottom = tokens.space.xl;

  const shellChrome = (
    <>
      <IconTabBar
        items={tabItems}
        activeKey={activeKey}
        onChange={onTabChange}
        bottomInset={insets.bottom}
      />
      <MoreSheet
        visible={moreOpen}
        title={t('shell.more')}
        cancelLabel={t('common.cancel')}
        actions={HOME_MORE_ACTIONS.map((a) => ({
          key: a.key,
          label: t(a.labelKey),
          icon: <ShellIcon id={a.icon} color={tokens.color.gel} />,
        }))}
        onSelect={onMoreSelect}
        onDismiss={() => setMoreOpen(false)}
      />
    </>
  );

  return { shellChrome, contentPadBottom, insets };
}
