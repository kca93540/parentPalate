import { Cart } from '@/lib/types';
import { PartnerAdapter } from './adapter';

function buildQuery(cart: Cart) {
  return encodeURIComponent(cart.items.map((item) => item.name).join(', '));
}

export const uberEatsAdapter: PartnerAdapter = {
  key: 'ubereats',
  getPartnerOptions: () => ({
    key: 'ubereats',
    label: 'Uber Eats',
    description: 'Grocery delivery handoff with prefilled search.',
    logo: '/partners/ubereats.svg'
  }),
  buildDeepLink: (cart, fulfillment, location) => {
    const query = buildQuery(cart);
    return `https://www.ubereats.com/search?query=${query}&fulfillment=${fulfillment}&location=${encodeURIComponent(
      location
    )}`;
  },
  buildWebHandoffUrl: (cart, fulfillment, location) => {
    const query = buildQuery(cart);
    return `https://www.ubereats.com/search?query=${query}&fulfillment=${fulfillment}&location=${encodeURIComponent(
      location
    )}`;
  },
  submitOrder: async () => {
    return { status: 'mocked', orderId: `UE-${Date.now()}` };
  }
};
