import { Share } from 'react-native';
import * as Sharing from 'expo-sharing';
import type { StillShareResult } from './MediaPorts';

export async function shareStill(
  uri: string,
  message?: string,
): Promise<StillShareResult> {
  try {
    const available = await Sharing.isAvailableAsync();
    if (available) {
      await Sharing.shareAsync(uri, {
        mimeType: 'image/jpeg',
        dialogTitle: message,
      });
      return { ok: true };
    }
    await Share.share(
      message ? { url: uri, message } : { url: uri },
    );
    return { ok: true };
  } catch {
    return { ok: false, reason: 'error', message: 'share_failed' };
  }
}
