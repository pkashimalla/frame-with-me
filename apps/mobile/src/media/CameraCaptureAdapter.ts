import { CameraView, useCameraPermissions, type CameraCapturedPicture } from 'expo-camera';
import type { RefObject } from 'react';
import type { StillCaptureResult } from './MediaPorts';

export { CameraView, useCameraPermissions };

export async function takeStillFromCamera(
  ref: RefObject<CameraView | null>,
): Promise<StillCaptureResult> {
  try {
    const cam = ref.current;
    if (!cam) {
      return { ok: false, reason: 'error', message: 'camera_unavailable' };
    }
    const photo: CameraCapturedPicture | undefined = await cam.takePictureAsync({
      quality: 0.7,
      skipProcessing: false,
    });
    if (!photo?.uri) {
      return { ok: false, reason: 'cancelled' };
    }
    return { ok: true, uri: photo.uri };
  } catch {
    return { ok: false, reason: 'error', message: 'capture_failed' };
  }
}
