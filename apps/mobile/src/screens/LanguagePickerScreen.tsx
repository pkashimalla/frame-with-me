import React, { useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import { useTranslation } from 'react-i18next';
import { Button, Chip, Screen, tokens } from '@frame-with-me/ui';
import type { Locale } from '@frame-with-me/domain';
import i18n from '../i18n';

const LOCALES: { code: Locale; label: string }[] = [
  { code: 'en', label: 'English' },
  { code: 'te', label: 'తెలుగు' },
  { code: 'hi', label: 'हिन्दी' },
];

type Props = { onContinue: () => void };

export function LanguagePickerScreen({ onContinue }: Props) {
  const { t } = useTranslation();
  const [locale, setLocale] = useState<Locale>((i18n.language as Locale) || 'en');

  return (
    <Screen title={t('lang.title')}>
      <Text style={styles.brand}>Frame With Me</Text>
      <Text style={styles.sub}>{t('lang.settingsSub')}</Text>
      {LOCALES.map(({ code, label }) => (
        <Chip
          key={code}
          label={label}
          selected={locale === code}
          onPress={() => {
            setLocale(code);
            void i18n.changeLanguage(code);
          }}
        />
      ))}
      <Button label={t('lang.continue')} onPress={onContinue} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  brand: {
    color: tokens.color.gel,
    fontFamily: tokens.font.serif,
    fontSize: 32,
    marginBottom: tokens.space.sm,
  },
  sub: { color: tokens.color.mute, fontSize: 14, lineHeight: 20, marginBottom: tokens.space.md },
});
