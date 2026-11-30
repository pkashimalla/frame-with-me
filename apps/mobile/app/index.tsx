import React, { useState } from 'react';
import { router } from 'expo-router';
import type { ProfileFlavor } from '@frame-with-me/domain';
import { LanguagePickerScreen } from '../src/screens/LanguagePickerScreen';
import { AuthOtpScreen } from '../src/screens/AuthOtpScreen';
import { FlavorSelectScreen } from '../src/screens/FlavorSelectScreen';
import { setProfileFlavor } from '../src/profile/FlavorStore';

type Step = 'language' | 'auth' | 'flavor';

export default function Index() {
  const [step, setStep] = useState<Step>('language');

  if (step === 'language') {
    return <LanguagePickerScreen onContinue={() => setStep('auth')} />;
  }
  if (step === 'auth') {
    return (
      <AuthOtpScreen
        onVerified={() => setStep('flavor')}
        onBack={() => setStep('language')}
      />
    );
  }

  const finish = (flavor: ProfileFlavor) => {
    void setProfileFlavor(flavor).then(() => {
      router.replace('/home');
    });
  };

  return (
    <FlavorSelectScreen
      onBack={() => setStep('auth')}
      onSelect={finish}
    />
  );
}
