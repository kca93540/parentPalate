export type HouseholdProfile = {
  adults: number;
  kids: number;
  infants: number;
  kidWeight: number;
};

export type PreferenceProfile = {
  diet: 'omnivore' | 'vegetarian' | 'pescatarian';
  allergies: string[];
  intolerances: string[];
  budget: 'value' | 'balanced' | 'premium';
  time: '15' | '30' | '45' | 'weekend';
};

export type CartItem = {
  name: string;
  quantity: number;
  unit: string;
  sourceRecipes: string[];
  needsReview?: boolean;
};

export type Cart = {
  id: string;
  items: CartItem[];
  fulfillmentType: 'delivery' | 'pickup';
  partner: PartnerKey;
};

export type PartnerKey = 'instacart' | 'ubereats' | 'doordash' | 'generic';
