'use client';

import { Cart, HouseholdProfile, PreferenceProfile } from '@/lib/types';
import { DEFAULT_HOUSEHOLD } from '@/lib/logic/scaling';

const householdKey = 'pp_household';
const preferencesKey = 'pp_preferences';
const cartKey = 'pp_cart';

export function loadHousehold(): HouseholdProfile {
  if (typeof window === 'undefined') return DEFAULT_HOUSEHOLD;
  const stored = window.localStorage.getItem(householdKey);
  return stored ? (JSON.parse(stored) as HouseholdProfile) : DEFAULT_HOUSEHOLD;
}

export function saveHousehold(profile: HouseholdProfile) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(householdKey, JSON.stringify(profile));
}

export function loadPreferences(): PreferenceProfile | null {
  if (typeof window === 'undefined') return null;
  const stored = window.localStorage.getItem(preferencesKey);
  return stored ? (JSON.parse(stored) as PreferenceProfile) : null;
}

export function savePreferences(profile: PreferenceProfile) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(preferencesKey, JSON.stringify(profile));
}

export function loadCart(): Cart | null {
  if (typeof window === 'undefined') return null;
  const stored = window.localStorage.getItem(cartKey);
  return stored ? (JSON.parse(stored) as Cart) : null;
}

export function saveCart(cart: Cart) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(cartKey, JSON.stringify(cart));
}

export function clearCart() {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(cartKey);
}
