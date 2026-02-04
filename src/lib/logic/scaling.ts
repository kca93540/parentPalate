import { HouseholdProfile } from '@/lib/types';

export const DEFAULT_HOUSEHOLD: HouseholdProfile = {
  adults: 2,
  kids: 1,
  infants: 0,
  kidWeight: 0.7
};

export function getHouseholdFactor(profile: HouseholdProfile) {
  const adultFactor = profile.adults * 1;
  const kidFactor = profile.kids * profile.kidWeight;
  const infantFactor = profile.infants * 0.4;
  return Math.max(adultFactor + kidFactor + infantFactor, 1);
}

export function scaleQuantity(
  quantity: number,
  baseServings: number,
  householdFactor: number
) {
  const factor = householdFactor / Math.max(baseServings, 1);
  return Math.round(quantity * factor * 100) / 100;
}
