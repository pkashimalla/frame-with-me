import {
  emptyGear,
  gearChipLabels,
  isGearEmpty,
  validateGearInventory,
} from '../GearInventory';

describe('GearInventory', () => {
  it('normalizes and trims lists', () => {
    const g = validateGearInventory({
      bodies: ['  A7IV  ', '', 'R5'],
      lenses: ['24-70'],
      lights: [],
      hasDrone: true,
      other: ['  '],
    });
    expect(g.bodies).toEqual(['A7IV', 'R5']);
    expect(g.lenses).toEqual(['24-70']);
    expect(g.other).toEqual([]);
    expect(g.hasDrone).toBe(true);
    expect(isGearEmpty(g)).toBe(false);
  });

  it('rejects oversized items', () => {
    expect(() =>
      validateGearInventory({ bodies: ['x'.repeat(65)] }),
    ).toThrow('gear_item_too_long');
  });

  it('rejects too many items', () => {
    const many = Array.from({ length: 21 }, (_, i) => `b${i}`);
    expect(() => validateGearInventory({ bodies: many })).toThrow('gear_too_many');
  });

  it('empty gear helper', () => {
    expect(isGearEmpty(emptyGear())).toBe(true);
    expect(gearChipLabels(emptyGear())).toEqual([]);
  });
});
