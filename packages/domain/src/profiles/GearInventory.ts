export type GearInventory = {
  bodies: string[];
  lenses: string[];
  lights: string[];
  hasDrone: boolean;
  other: string[];
};

export const GEAR_MAX_ITEMS = 20;
export const GEAR_MAX_ITEM_LEN = 64;

export function emptyGear(): GearInventory {
  return { bodies: [], lenses: [], lights: [], hasDrone: false, other: [] };
}

function normalizeList(items: string[] | undefined): string[] {
  const out: string[] = [];
  for (const raw of items ?? []) {
    const s = raw.trim();
    if (!s) continue;
    if (s.length > GEAR_MAX_ITEM_LEN) throw new Error('gear_item_too_long');
    out.push(s);
    if (out.length > GEAR_MAX_ITEMS) throw new Error('gear_too_many');
  }
  return out;
}

export function validateGearInventory(draft: Partial<GearInventory>): GearInventory {
  return {
    bodies: normalizeList(draft.bodies),
    lenses: normalizeList(draft.lenses),
    lights: normalizeList(draft.lights),
    hasDrone: Boolean(draft.hasDrone),
    other: normalizeList(draft.other),
  };
}

export function isGearEmpty(g: GearInventory): boolean {
  return (
    !g.hasDrone &&
    g.bodies.length === 0 &&
    g.lenses.length === 0 &&
    g.lights.length === 0 &&
    g.other.length === 0
  );
}

/** Flat labels for chips (category prefix optional via caller). */
export function gearChipLabels(g: GearInventory, droneLabel = 'Drone'): string[] {
  const labels = [...g.bodies, ...g.lenses, ...g.lights, ...g.other];
  if (g.hasDrone) labels.push(droneLabel);
  return labels;
}
