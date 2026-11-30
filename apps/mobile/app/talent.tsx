import { useEffect } from 'react';
import { router } from 'expo-router';
import { View, ActivityIndicator } from 'react-native';
import { tokens } from '@frame-with-me/ui';

/** Compat: legacy talent home → unified crew home */
export default function TalentRedirect() {
  useEffect(() => {
    router.replace('/home');
  }, []);
  return (
    <View style={{ flex: 1, backgroundColor: tokens.color.void, justifyContent: 'center' }}>
      <ActivityIndicator color={tokens.color.gel} />
    </View>
  );
}
