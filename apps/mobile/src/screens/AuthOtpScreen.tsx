import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, ErrorBanner, Field, Screen } from '@frame-with-me/ui';
import { getContainer } from '../di/container';

type Props = { onVerified: (userId: string) => void; onBack?: () => void };

export function AuthOtpScreen({ onVerified, onBack }: Props) {
  const { t } = useTranslation();
  const [phone, setPhone] = useState('+91');
  const [otp, setOtp] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | undefined>();

  const send = async () => {
    setError(undefined);
    try {
      await getContainer().auth.sendOtp(phone);
      setSent(true);
    } catch {
      setError(t('common.error'));
    }
  };

  const verify = async () => {
    setError(undefined);
    try {
      const { userId } = await getContainer().auth.verifyOtp(phone, otp);
      onVerified(userId);
    } catch {
      setError(t('common.error'));
    }
  };

  return (
    <Screen
      title={t('auth.phone')}
      showBack={Boolean(onBack)}
      onBack={onBack}
      backLabel={t('common.back')}
    >
      {error ? <ErrorBanner message={error} /> : null}
      <Field
        label={t('auth.phone')}
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
        testID="auth-phone"
      />
      {!sent ? (
        <Button label={t('auth.sendOtp')} onPress={() => void send()} />
      ) : (
        <>
          <Field
            label={t('auth.otp')}
            value={otp}
            onChangeText={setOtp}
            keyboardType="number-pad"
            testID="auth-otp"
          />
          <Button label={t('auth.verify')} onPress={() => void verify()} />
        </>
      )}
    </Screen>
  );
}
