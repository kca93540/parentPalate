import { describe, expect, it } from 'vitest';
import { getHouseholdFactor, scaleQuantity } from '@/lib/logic/scaling';
import { dedupeCartItems, normalizeCartUnits } from '@/lib/logic/normalize';
import { CartItem } from '@/lib/types';

describe('scaling', () => {
  it('scales by household factor', () => {
    const factor = getHouseholdFactor({ adults: 2, kids: 1, infants: 1, kidWeight: 0.7 });
    expect(factor).toBeCloseTo(3.1, 2);
    const scaled = scaleQuantity(2, 2, factor);
    expect(scaled).toBeCloseTo(3.1, 2);
  });
});

describe('dedupe', () => {
  it('dedupes same items and normalizes units', () => {
    const items: CartItem[] = [
      { name: 'Tomatoes', quantity: 1, unit: 'lb', sourceRecipes: ['A'] },
      { name: 'tomato', quantity: 8, unit: 'oz', sourceRecipes: ['B'] }
    ];
    const normalized = normalizeCartUnits(items);
    const deduped = dedupeCartItems(normalized);
    expect(deduped).toHaveLength(1);
    expect(deduped[0].quantity).toBeCloseTo(24, 1);
  });
});
