import { Alert } from 'react-native';
import { CommonActions } from '@react-navigation/native';
import { getContainer } from '../di/container';

type LogoutCopy = {
  title: string;
  body: string;
  confirm: string;
  cancel: string;
  error: string;
};

type NavLike = {
  dispatch: (action: ReturnType<typeof CommonActions.reset>) => void;
};

/**
 * Confirm → AuthPort.signOut → reset navigation stack to login entry.
 * Shared by profile + language settings (007 pattern).
 */
export function confirmAndLogout(
  navigation: NavLike,
  copy: LogoutCopy,
  opts?: { onBusyChange?: (busy: boolean) => void },
): void {
  Alert.alert(copy.title, copy.body, [
    { text: copy.cancel, style: 'cancel' },
    {
      text: copy.confirm,
      style: 'destructive',
      onPress: () => {
        void (async () => {
          opts?.onBusyChange?.(true);
          try {
            await getContainer().auth.signOut();
            navigation.dispatch(
              CommonActions.reset({
                index: 0,
                routes: [{ name: 'index' }],
              }),
            );
          } catch {
            opts?.onBusyChange?.(false);
            Alert.alert(copy.error);
          }
        })();
      },
    },
  ]);
}
