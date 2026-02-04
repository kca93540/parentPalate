import { Cart } from '@/lib/types';
import { PartnerAdapter } from './adapter';

export const genericAdapter: PartnerAdapter = {
  key: 'generic',
  getPartnerOptions: () => ({
    key: 'generic',
    label: 'Other partner',
    description: 'Copy the cart and open any grocery site.',
    logo: '/partners/generic.svg'
  }),
  buildDeepLink: (_cart, fulfillment, location) => {
    return `https://www.google.com/search?q=${encodeURIComponent(
      `grocery ${fulfillment} near ${location}`
    )}`;
  },
  buildWebHandoffUrl: (_cart, fulfillment, location) => {
    return `https://www.google.com/search?q=${encodeURIComponent(
      `grocery ${fulfillment} near ${location}`
    )}`;
  },
  submitOrder: async () => {
    return { status: 'mocked', orderId: `GEN-${Date.now()}` };
  }
};
