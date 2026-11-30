import React from 'react';
import { useTranslation } from 'react-i18next';
import { parsePrimaryMode, type PrimaryMode } from '@frame-with-me/domain';
import { Button, Screen } from '@frame-with-me/ui';

type Props = { onSelect: (mode: PrimaryMode) => void; onBack?: () => void };

export function RoleSelectScreen({ onSelect, onBack }: Props) {
  const { t } = useTranslation();
  const pick = (raw: string) => onSelect(parsePrimaryMode(raw));

  return (
    <Screen
      title={t('role.title')}
      showBack={Boolean(onBack)}
      onBack={onBack}
      backLabel={t('common.back')}
    >
      <Button label={t('role.studio')} onPress={() => pick('studio')} />
      <Button label={t('role.talent')} variant="secondary" onPress={() => pick('talent')} />
      <Button label={t('role.both')} variant="ghost" onPress={() => pick('both')} />
    </Screen>
  );
}
