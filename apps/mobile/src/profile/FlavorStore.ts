import AsyncStorage from '@react-native-async-storage/async-storage';
import type { ProfileFlavor } from '@frame-with-me/domain';

const KEY = 'fwm.profileFlavor.v1';

export async function getProfileFlavor(): Promise<ProfileFlavor> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (raw === 'studio_brand' || raw === 'solo' || raw === 'unset') return raw;
  } catch {
    /* ignore */
  }
  return 'unset';
}

export async function setProfileFlavor(flavor: ProfileFlavor): Promise<void> {
  try {
    await AsyncStorage.setItem(KEY, flavor);
  } catch {
    /* ignore */
  }
}
