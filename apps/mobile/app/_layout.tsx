import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  useFonts,
  Sora_400Regular,
  Sora_600SemiBold,
} from '@expo-google-fonts/sora';
import { NotoSansTelugu_400Regular } from '@expo-google-fonts/noto-sans-telugu';
import { NotoSansDevanagari_400Regular } from '@expo-google-fonts/noto-sans-devanagari';
import { InstrumentSerif_400Regular } from '@expo-google-fonts/instrument-serif';
import { tokens } from '@frame-with-me/ui';
import '../src/i18n';

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Sora: Sora_400Regular,
    SoraSemiBold: Sora_600SemiBold,
    NotoSansTelugu: NotoSansTelugu_400Regular,
    NotoSansDevanagari: NotoSansDevanagari_400Regular,
    InstrumentSerif: InstrumentSerif_400Regular,
  });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (fontsLoaded) setReady(true);
  }, [fontsLoaded]);

  if (!ready) {
    return (
      <View style={{ flex: 1, backgroundColor: tokens.color.void, justifyContent: 'center' }}>
        <ActivityIndicator color={tokens.color.gel} />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { flex: 1, backgroundColor: tokens.color.void },
          animation: 'none',
        }}
      />
    </SafeAreaProvider>
  );
}
