import React, { useEffect, useState } from 'react';
import { Text } from 'react-native';
import { useTranslation } from 'react-i18next';
import { router, useNavigation } from 'expo-router';
import type { ProfileFlavor } from '@frame-with-me/domain';
import { Button, Chip, Field, Screen, tokens } from '@frame-with-me/ui';
import { confirmAndLogout } from '../src/auth/performLogout';
import { STUDIO_PORTFOLIO } from '../src/data/portfolioSeed';
import { useAppBack } from '../src/navigation/useAppBack';
import { getProfileFlavor, setProfileFlavor } from '../src/profile/FlavorStore';

export default function StudioProfileScreen() {
  const { t } = useTranslation();
  const navigation = useNavigation();
  const onBack = useAppBack('/home');
  const [name, setName] = useState(STUDIO_PORTFOLIO.name);
  const [city, setCity] = useState(STUDIO_PORTFOLIO.city);
  const [about, setAbout] = useState(STUDIO_PORTFOLIO.about);
  const [flavor, setFlavor] = useState<ProfileFlavor>('unset');
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    void getProfileFlavor().then(setFlavor);
  }, []);

  const pickFlavor = (f: ProfileFlavor) => {
    setFlavor(f);
    void setProfileFlavor(f);
  };

  return (
    <Screen title={t('studio.profile')} showBack onBack={onBack} backLabel={t('common.back')}>
      <Field label={t('profile.name')} value={name} onChangeText={setName} />
      <Field label={t('profile.city')} value={city} onChangeText={setCity} />
      <Field label={t('profile.about')} value={about} onChangeText={setAbout} />
      <Text style={{ color: tokens.color.bone, fontWeight: '600', marginTop: 8 }}>
        {t('flavor.title')}
      </Text>
      <Text style={{ color: tokens.color.mute, fontSize: 13 }}>{t('flavor.sub')}</Text>
      <Chip
        label={t('flavor.studioBrand')}
        selected={flavor === 'studio_brand'}
        onPress={() => pickFlavor('studio_brand')}
      />
      <Chip
        label={t('flavor.solo')}
        selected={flavor === 'solo'}
        onPress={() => pickFlavor('solo')}
      />
      <Chip
        label={t('flavor.skip')}
        selected={flavor === 'unset'}
        onPress={() => pickFlavor('unset')}
      />
      <Button label={t('profile.save')} onPress={() => onBack()} />
      <Button
        label={t('studio.portfolioOpen')}
        variant="secondary"
        onPress={() => router.push('/studio-portfolio')}
      />
      <Button
        label={t('auth.logout')}
        variant="danger"
        disabled={loggingOut}
        onPress={() =>
          confirmAndLogout(
            navigation,
            {
              title: t('auth.logoutConfirmTitle'),
              body: t('auth.logoutConfirmBody'),
              confirm: t('auth.logoutConfirmAction'),
              cancel: t('common.cancel'),
              error: t('common.error'),
            },
            { onBusyChange: setLoggingOut },
          )
        }
      />
    </Screen>
  );
}
