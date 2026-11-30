import React, { useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useLocalSearchParams, useNavigation } from 'expo-router';
import type { Locale } from '@frame-with-me/domain';
import { Button, Chip, Screen, tokens } from '@frame-with-me/ui';
import { confirmAndLogout } from '../src/auth/performLogout';
import i18n from '../src/i18n';
import { useAppBack } from '../src/navigation/useAppBack';

const LOCALES: Locale[] = ['en', 'te', 'hi'];

export default function SettingsLangScreen() {
  const { t } = useTranslation();
  const navigation = useNavigation();
  const params = useLocalSearchParams<{ from?: string }>();
  const onBack = useAppBack('/home');
  void params;
  const [locale, setLocale] = useState<Locale>((i18n.language as Locale) || 'en');
  const [loggingOut, setLoggingOut] = useState(false);

  return (
    <Screen title={t('lang.settingsTitle')} showBack onBack={onBack} backLabel={t('common.back')}>
      <Text style={styles.sub}>{t('lang.settingsSub')}</Text>
      {LOCALES.map((code) => (
        <Chip
          key={code}
          label={code.toUpperCase()}
          selected={locale === code}
          onPress={() => {
            setLocale(code);
            void i18n.changeLanguage(code);
          }}
        />
      ))}
      <Button label={t('common.back')} variant="secondary" onPress={onBack} />
      <Button
        label={t('auth.logout')}
        variant="danger"
        onPress={() =>
          confirmAndLogout(navigation, {
            title: t('auth.logoutConfirmTitle'),
            body: t('auth.logoutConfirmBody'),
            confirm: t('auth.logoutConfirmAction'),
            cancel: t('common.cancel'),
            error: t('common.error'),
          }, { onBusyChange: setLoggingOut })
        }
        disabled={loggingOut}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  sub: { color: tokens.color.mute, fontSize: 14, lineHeight: 20 },
});
