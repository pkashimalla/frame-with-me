import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Alert, Image, Share, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useTranslation } from 'react-i18next';
import {
  assertShareTextHasNoMoney,
  type ProgramShareMoment,
} from '@frame-with-me/domain';
import { Button, Screen, tokens } from '@frame-with-me/ui';
import { useAppBack } from '../src/navigation/useAppBack';
import {
  CameraView,
  takeStillFromCamera,
  useCameraPermissions,
} from '../src/media/CameraCaptureAdapter';
import { pickStill } from '../src/media/GalleryPickAdapter';
import { shareStill } from '../src/media/OsShareAdapter';

type Step = 'capture' | 'preview';

function parseMoment(raw: string | string[] | undefined): ProgramShareMoment {
  const v = Array.isArray(raw) ? raw[0] : raw;
  if (v === 'going' || v === 'program_complete' || v === 'on_set') return v;
  return 'on_set';
}

export default function IzzatShareScreen() {
  const { t } = useTranslation();
  const onBack = useAppBack('/home');
  const params = useLocalSearchParams<{
    moment?: string;
    programId?: string;
    date?: string;
    placeCity?: string;
    functionLabel?: string;
    title?: string;
  }>();

  const moment = parseMoment(params.moment);
  const placeCity = params.placeCity ? String(params.placeCity) : '';
  const functionLabel = params.functionLabel ? String(params.functionLabel) : '';

  const caption = useMemo(() => {
    let text = '';
    if (moment === 'going') {
      text = placeCity
        ? t('share.captionGoing', { city: placeCity })
        : t('share.captionGoingNoCity');
    } else if (moment === 'on_set') {
      text = functionLabel
        ? t('share.captionOnSet', { function: functionLabel })
        : t('share.captionOnSetPlain');
    } else {
      text = t('share.captionComplete');
    }
    try {
      assertShareTextHasNoMoney(text);
    } catch {
      text = t('share.captionComplete');
    }
    return text;
  }, [moment, placeCity, functionLabel, t]);

  const cameraRef = useRef<CameraView | null>(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [step, setStep] = useState<Step>(
    moment === 'on_set' ? 'capture' : 'capture',
  );
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [cameraDenied, setCameraDenied] = useState(false);

  useEffect(() => {
    return () => {
      setImageUri(null);
      cameraRef.current = null;
    };
  }, []);

  const ensureCamera = async () => {
    if (permission?.granted) return true;
    const res = await requestPermission();
    if (!res.granted) {
      setCameraDenied(true);
      return false;
    }
    setCameraDenied(false);
    return true;
  };

  const onCapture = async () => {
    const ok = await ensureCamera();
    if (!ok) return;
    const result = await takeStillFromCamera(cameraRef);
    if (result.ok) {
      setImageUri(result.uri);
      setStep('preview');
    } else if (result.reason === 'denied') {
      setCameraDenied(true);
    }
  };

  const onGallery = async () => {
    const result = await pickStill();
    if (result.ok) {
      setImageUri(result.uri);
      setStep('preview');
      setCameraDenied(false);
    }
  };

  const onShare = async () => {
    try {
      assertShareTextHasNoMoney(caption);
    } catch {
      Alert.alert(t('share.title'));
      return;
    }
    if (imageUri) {
      await shareStill(imageUri, caption);
      return;
    }
    // Caption-only path (Going / Complete without photo) via system share text
    await Share.share({ message: caption });
  };

  const title =
    moment === 'going'
      ? t('share.going')
      : moment === 'program_complete'
        ? t('share.complete')
        : t('share.clickShare');

  if (step === 'preview') {
    return (
      <Screen title={t('share.preview')} showBack onBack={onBack} backLabel={t('common.back')}>
        {imageUri ? (
          <Image source={{ uri: imageUri }} style={styles.preview} resizeMode="cover" />
        ) : (
          <View style={styles.captionCard}>
            <Text style={styles.captionOnly}>{caption}</Text>
          </View>
        )}
        <Text style={styles.caption}>{caption}</Text>
        <Button label={t('share.shareAction')} onPress={() => void onShare()} />
        <Button
          label={t('share.retake')}
          variant="secondary"
          onPress={() => {
            setImageUri(null);
            setStep('capture');
          }}
        />
        {!imageUri ? (
          <Button label={t('share.takePhoto')} variant="ghost" onPress={() => setStep('capture')} />
        ) : null}
      </Screen>
    );
  }

  return (
    <Screen title={title} showBack onBack={onBack} backLabel={t('common.back')}>
      <Text style={styles.hint}>{caption}</Text>
      {cameraDenied ? (
        <Text style={styles.warn}>{t('share.cameraDenied')}</Text>
      ) : null}
      {permission?.granted && !cameraDenied ? (
        <CameraView ref={cameraRef} style={styles.camera} facing="back" />
      ) : (
        <View style={styles.cameraPlaceholder}>
          <Text style={styles.mute}>{t('share.takePhoto')}</Text>
        </View>
      )}
      <View style={styles.actions}>
        <Button label={t('share.takePhoto')} onPress={() => void onCapture()} />
        <Button label={t('share.gallery')} variant="secondary" onPress={() => void onGallery()} />
        {moment !== 'on_set' ? (
          <Button
            label={t('share.skipPhoto')}
            variant="ghost"
            onPress={() => {
              setImageUri(null);
              setStep('preview');
            }}
          />
        ) : null}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hint: { color: tokens.color.mute, fontSize: 14, lineHeight: 20 },
  warn: { color: tokens.color.amber, fontSize: 14, lineHeight: 20 },
  camera: {
    width: '100%',
    aspectRatio: 3 / 4,
    borderRadius: tokens.radius.md,
    overflow: 'hidden',
    backgroundColor: tokens.color.void,
  },
  cameraPlaceholder: {
    width: '100%',
    aspectRatio: 3 / 4,
    borderRadius: tokens.radius.md,
    backgroundColor: tokens.color.panel,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mute: { color: tokens.color.mute },
  actions: { gap: tokens.space.sm },
  preview: {
    width: '100%',
    aspectRatio: 3 / 4,
    borderRadius: tokens.radius.md,
    backgroundColor: tokens.color.void,
  },
  caption: { color: tokens.color.bone, fontSize: 16, fontWeight: '600' },
  captionCard: {
    width: '100%',
    minHeight: 180,
    borderRadius: tokens.radius.md,
    backgroundColor: tokens.color.panel,
    alignItems: 'center',
    justifyContent: 'center',
    padding: tokens.space.lg,
  },
  captionOnly: {
    color: tokens.color.bone,
    fontSize: 22,
    fontWeight: '600',
    textAlign: 'center',
  },
});
