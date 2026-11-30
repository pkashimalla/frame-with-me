import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { sanitizeChatBody } from '@frame-with-me/domain';
import { Button, EmptyState, ErrorBanner, Field, Screen, tokens } from '@frame-with-me/ui';
import { useAppBack } from '../src/navigation/useAppBack';

export default function JobChatScreen() {
  const { t } = useTranslation();
  const onBack = useAppBack('/home');
  const [body, setBody] = useState('');
  const [messages, setMessages] = useState<string[]>([]);
  const [error, setError] = useState<string | undefined>();

  useEffect(() => {
    const aborted = { current: false };
    return () => {
      aborted.current = true;
    };
  }, []);

  const send = () => {
    setError(undefined);
    try {
      const clean = sanitizeChatBody(body);
      setMessages((m) => [...m, clean]);
      setBody('');
    } catch {
      setError(t('common.error'));
    }
  };

  return (
    <Screen title={t('chat.title')} showBack onBack={onBack} backLabel={t('common.back')}>
      {error ? <ErrorBanner message={error} /> : null}
      {messages.length === 0 ? (
        <EmptyState title={t('chat.empty')} />
      ) : (
        <View style={styles.list}>
          {messages.map((m, i) => (
            <Text key={`${i}-${m.slice(0, 8)}`} style={styles.msg}>
              {m}
            </Text>
          ))}
        </View>
      )}
      <Field label={t('chat.message')} value={body} onChangeText={setBody} />
      <Button label={t('chat.send')} onPress={send} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: { gap: tokens.space.sm },
  msg: {
    color: tokens.color.bone,
    backgroundColor: tokens.color.panel,
    padding: tokens.space.md,
    borderRadius: tokens.radius.sm,
  },
});
