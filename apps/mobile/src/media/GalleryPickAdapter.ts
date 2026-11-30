import * as ImagePicker from 'expo-image-picker';
import type { StillCaptureResult } from './MediaPorts';

export async function pickStill(): Promise<StillCaptureResult> {
  try {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) {
      return { ok: false, reason: 'denied' };
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
      allowsMultipleSelection: false,
    });
    if (result.canceled || !result.assets?.[0]?.uri) {
      return { ok: false, reason: 'cancelled' };
    }
    return { ok: true, uri: result.assets[0].uri };
  } catch {
    return { ok: false, reason: 'error', message: 'pick_failed' };
  }
}
