import React, { useEffect, useState } from 'react';
import { Text } from 'react-native';
import { useTranslation } from 'react-i18next';
import { router, useNavigation } from 'expo-router';
import { normalizeSocialLink, validateGearInventory } from '@frame-with-me/domain';
import { Button, ErrorBanner, Field, Screen, tokens } from '@frame-with-me/ui';
import { confirmAndLogout } from '../src/auth/performLogout';
import { DEMO_TALENT_USER_ID, TALENT_PORTFOLIOS } from '../src/data/portfolioSeed';
import { useAppBack } from '../src/navigation/useAppBack';
import { getPortfolio, savePortfolio } from '../src/portfolio/PortfolioStore';

function joinList(items: string[]): string {
  return items.join(', ');
}

function splitList(raw: string): string[] {
  return raw.split(',').map((s) => s.trim()).filter(Boolean);
}

export default function TalentProfileScreen() {
  const { t } = useTranslation();
  const navigation = useNavigation();
  const onBack = useAppBack('/home');
  const seed = TALENT_PORTFOLIOS[DEMO_TALENT_USER_ID];
  const [loggingOut, setLoggingOut] = useState(false);

  const [name, setName] = useState(seed.displayName);
  const [city, setCity] = useState(seed.city);
  const [bodies, setBodies] = useState(joinList(seed.defaultGear.bodies));
  const [lenses, setLenses] = useState(joinList(seed.defaultGear.lenses));
  const [lights, setLights] = useState(joinList(seed.defaultGear.lights));
  const [other, setOther] = useState(joinList(seed.defaultGear.other));
  const [hasDrone, setHasDrone] = useState(seed.defaultGear.hasDrone);
  const [instagram, setInstagram] = useState(seed.defaultInstagram ?? '');
  const [youtube, setYoutube] = useState(seed.defaultYoutube ?? '');
  const [error, setError] = useState<string | null>(null);
  const [savedMsg, setSavedMsg] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const stored = await getPortfolio(DEMO_TALENT_USER_ID);
      if (cancelled) return;
      const g =
        stored.gear.bodies.length ||
        stored.gear.lenses.length ||
        stored.gear.lights.length ||
        stored.gear.other.length ||
        stored.gear.hasDrone
          ? stored.gear
          : seed.defaultGear;
      setBodies(joinList(g.bodies));
      setLenses(joinList(g.lenses));
      setLights(joinList(g.lights));
      setOther(joinList(g.other));
      setHasDrone(g.hasDrone);
      setInstagram(stored.instagramUrl ?? seed.defaultInstagram ?? '');
      setYoutube(stored.youtubeUrl ?? seed.defaultYoutube ?? '');
    })();
    return () => {
      cancelled = true;
    };
  }, [seed]);

  const onSave = async () => {
    setError(null);
    setSavedMsg(false);
    try {
      const gear = validateGearInventory({
        bodies: splitList(bodies),
        lenses: splitList(lenses),
        lights: splitList(lights),
        other: splitList(other),
        hasDrone,
      });
      const instagramUrl = normalizeSocialLink('instagram', instagram);
      const youtubeUrl = normalizeSocialLink('youtube', youtube);
      await savePortfolio(DEMO_TALENT_USER_ID, { gear, instagramUrl, youtubeUrl });
      setSavedMsg(true);
    } catch (e) {
      const code = e instanceof Error ? e.message : '';
      if (code === 'invalid_social_url') setError(t('social.invalid'));
      else if (code === 'gear_item_too_long' || code === 'gear_too_many') setError(t('common.error'));
      else setError(t('common.error'));
    }
  };

  return (
    <Screen title={t('talent.profile')} showBack onBack={onBack} backLabel={t('common.back')}>
      <Field label={t('profile.name')} value={name} onChangeText={setName} />
      <Field label={t('profile.city')} value={city} onChangeText={setCity} />

      <Text style={{ color: tokens.color.bone, fontWeight: '600', marginTop: 8 }}>
        {t('gear.title')}
      </Text>
      <Field label={t('gear.bodies')} value={bodies} onChangeText={setBodies} />
      <Field label={t('gear.lenses')} value={lenses} onChangeText={setLenses} />
      <Field label={t('gear.lights')} value={lights} onChangeText={setLights} />
      <Field label={t('gear.other')} value={other} onChangeText={setOther} />
      <Text style={{ color: tokens.color.mute, fontSize: 12 }}>{t('gear.hint')}</Text>
      <Button
        label={hasDrone ? t('gear.droneYes') : t('gear.droneNo')}
        variant="secondary"
        onPress={() => setHasDrone((v) => !v)}
      />

      <Text style={{ color: tokens.color.bone, fontWeight: '600', marginTop: 8 }}>
        {t('social.title')}
      </Text>
      <Field label={t('social.instagram')} value={instagram} onChangeText={setInstagram} />
      <Field label={t('social.youtube')} value={youtube} onChangeText={setYoutube} />

      {error ? <ErrorBanner message={error} /> : null}
      {savedMsg ? (
        <Text style={{ color: tokens.color.gel, marginTop: 4 }}>{t('portfolio.saved')}</Text>
      ) : null}

      <Button label={t('profile.save')} onPress={() => void onSave()} />
      <Button
        label={t('talent.portfolio')}
        variant="secondary"
        onPress={() => router.push('/portfolio')}
      />
      <Text style={{ color: tokens.color.mute, fontSize: 12, marginTop: 8 }}>
        {t('portfolio.nativeMediaSoon')}
      </Text>
      <Button
        label={t('auth.logout')}
        variant="danger"
        disabled={loggingOut}
        onPress={() =>
          confirmAndLogout(navigation, {
            title: t('auth.logoutConfirmTitle'),
            body: t('auth.logoutConfirmBody'),
            confirm: t('auth.logoutConfirmAction'),
            cancel: t('common.cancel'),
            error: t('common.error'),
          }, { onBusyChange: setLoggingOut })
        }
      />
    </Screen>
  );
}
