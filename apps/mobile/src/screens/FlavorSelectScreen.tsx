import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { useTranslation } from 'react-i18next';
import type { ProfileFlavor } from '@frame-with-me/domain';
import { Button, Screen, tokens } from '@frame-with-me/ui';

type Props = {
  onSelect: (flavor: ProfileFlavor) => void;
  onBack?: () => void;
};

export function FlavorSelectScreen({ onSelect, onBack }: Props) {
  const { t } = useTranslation();

  return (
    <Screen
      title={t('flavor.title')}
      showBack={Boolean(onBack)}
      onBack={onBack}
      backLabel={t('common.back')}
    >
      <Text style={styles.sub}>{t('flavor.sub')}</Text>
      <Button label={t('flavor.studioBrand')} onPress={() => onSelect('studio_brand')} />
      <Button
        label={t('flavor.solo')}
        variant="secondary"
        onPress={() => onSelect('solo')}
      />
      <Button label={t('flavor.skip')} variant="ghost" onPress={() => onSelect('unset')} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  sub: { color: tokens.color.mute, fontSize: 14, lineHeight: 20, marginBottom: 8 },
});
