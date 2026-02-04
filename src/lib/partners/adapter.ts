import { Cart, PartnerKey } from '@/lib/types';

export type PartnerOption = {
  key: PartnerKey;
  label: string;
  description: string;
  logo: string;
};

export type PartnerAdapter = {
  key: PartnerKey;
  getPartnerOptions: () => PartnerOption;
  buildDeepLink: (cart: Cart, fulfillment: Cart['fulfillmentType'], location: string) => string;
  buildWebHandoffUrl: (
    cart: Cart,
    fulfillment: Cart['fulfillmentType'],
    location: string
  ) => string;
  submitOrder: (cart: Cart) => Promise<{ status: 'mocked' | 'submitted'; orderId: string }>;
};
