import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { validateReview } from '@frame-with-me/domain';
import { Button, Chip, ErrorBanner, Field, Screen, tokens } from '@frame-with-me/ui';
import { useAppBack } from '../src/navigation/useAppBack';

export default function ReviewScreen() {
  const { t } = useTranslation();
  const onBack = useAppBack('/home');
  const [rating, setRating] = useState(5);
  const [body, setBody] = useState('');
  const [error, setError] = useState<string | undefined>();
  const [done, setDone] = useState(false);

  const submit = () => {
    setError(undefined);
    try {
      validateReview({
        jobId: 'job_dev',
        fromUserId: 'studio_dev',
        toUserId: 't1',
        rating,
        body: body || undefined,
        jobStatus: 'completed',
        existingReviews: [],
      });
      setDone(true);
    } catch {
      setError(t('common.error'));
    }
  };

  return (
    <Screen title={t('review.title')} showBack onBack={onBack} backLabel={t('common.back')}>
      {error ? <ErrorBanner message={error} /> : null}
      {done ? (
        <Text style={styles.ok}>{t('booking.depositPaid')}</Text>
      ) : (
        <>
          <View style={styles.row}>
            {[1, 2, 3, 4, 5].map((n) => (
              <Chip key={n} label={String(n)} selected={rating === n} onPress={() => setRating(n)} />
            ))}
          </View>
          <Field label={t('chat.message')} value={body} onChangeText={setBody} />
          <Button label={t('review.submit')} onPress={submit} />
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: tokens.space.sm },
  ok: { color: tokens.color.ok, fontSize: 16 },
});
