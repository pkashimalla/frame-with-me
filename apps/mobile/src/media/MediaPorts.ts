export type StillCaptureResult =
  | { ok: true; uri: string }
  | { ok: false; reason: 'denied' | 'cancelled' | 'error'; message?: string };

export type StillShareResult =
  | { ok: true }
  | { ok: false; reason: 'unavailable' | 'cancelled' | 'error'; message?: string };

export type CameraCapturePort = {
  captureStill: () => Promise<StillCaptureResult>;
};

export type GalleryPickPort = {
  pickStill: () => Promise<StillCaptureResult>;
};

export type OsSharePort = {
  shareStill: (uri: string, message?: string) => Promise<StillShareResult>;
};
