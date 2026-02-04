import { CartItem } from '@/lib/types';

type NormalizationRule = {
  matches: RegExp;
  canonical: string;
};

const NAME_RULES: NormalizationRule[] = [
  { matches: /(yellow\s+)?onions?/i, canonical: 'yellow onion' },
  { matches: /red\s+onions?/i, canonical: 'red onion' },
  { matches: /tomatoes?/i, canonical: 'tomato' },
  { matches: /bell\s+pepper/i, canonical: 'bell pepper' },
  { matches: /salmon/i, canonical: 'salmon fillet' }
];

const UNIT_TO_OZ: Record<string, number> = {
  oz: 1,
  lb: 16,
  g: 0.0353
};

export function normalizeName(name: string) {
  const rule = NAME_RULES.find((entry) => entry.matches.test(name));
  return rule ? rule.canonical : name.toLowerCase();
}

export function convertToOunces(quantity: number, unit: string) {
  const factor = UNIT_TO_OZ[unit];
  if (!factor) {
    return null;
  }
  return Math.round(quantity * factor * 100) / 100;
}

export function dedupeCartItems(items: CartItem[]): CartItem[] {
  const grouped = new Map<string, CartItem>();

  items.forEach((item) => {
    const canonicalName = normalizeName(item.name);
    const unit = item.unit.toLowerCase();
    const key = `${canonicalName}:${unit}`;

    const existing = grouped.get(key);
    if (existing) {
      existing.quantity = Math.round((existing.quantity + item.quantity) * 100) / 100;
      existing.sourceRecipes = Array.from(
        new Set([...existing.sourceRecipes, ...item.sourceRecipes])
      );
    } else {
      grouped.set(key, {
        ...item,
        name: canonicalName
      });
    }
  });

  return Array.from(grouped.values());
}

export function normalizeCartUnits(items: CartItem[]): CartItem[] {
  return items.map((item) => {
    const unit = item.unit.toLowerCase();
    if (unit === 'oz' || unit === 'lb' || unit === 'g') {
      const ounces = convertToOunces(item.quantity, unit);
      if (ounces !== null) {
        return {
          ...item,
          quantity: ounces,
          unit: 'oz'
        };
      }
    }
    if (unit === 'whole' || unit === 'cups' || unit === 'cup' || unit === 'tbsp') {
      return item;
    }

    return {
      ...item,
      needsReview: true
    };
  });
}
