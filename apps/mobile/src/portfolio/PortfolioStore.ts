import AsyncStorage from '@react-native-async-storage/async-storage';
import { validateGearInventory, type GearInventory } from '@frame-with-me/domain';

const KEY = (userId: string) => `fwm.portfolio.v1.${userId}`;

export type StoredPortfolio = {
  gear: GearInventory;
  instagramUrl?: string;
  youtubeUrl?: string;
};

function blankGear(): GearInventory {
  return validateGearInventory({});
}

export async function getPortfolio(userId: string): Promise<StoredPortfolio> {
  try {
    const raw = await AsyncStorage.getItem(KEY(userId));
    if (!raw) return { gear: blankGear() };
    const parsed = JSON.parse(raw) as Partial<StoredPortfolio>;
    return {
      gear: validateGearInventory(parsed.gear ?? {}),
      instagramUrl: parsed.instagramUrl,
      youtubeUrl: parsed.youtubeUrl,
    };
  } catch {
    return { gear: blankGear() };
  }
}

export async function savePortfolio(
  userId: string,
  data: StoredPortfolio,
): Promise<StoredPortfolio> {
  const next: StoredPortfolio = {
    gear: validateGearInventory(data.gear),
    instagramUrl: data.instagramUrl,
    youtubeUrl: data.youtubeUrl,
  };
  await AsyncStorage.setItem(KEY(userId), JSON.stringify(next));
  return next;
}
