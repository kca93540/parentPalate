import { Cart } from '@/lib/types';
import { PartnerAdapter } from './adapter';

function buildQuery(cart: Cart) {
  return encodeURIComponent(cart.items.map((item) => item.name).join(', '));
}

export const doorDashAdapter: PartnerAdapter = {
  key: 'doordash',
  getPartnerOptions: () => ({
    key: 'doordash',
    label: 'DoorDash',
    description: 'Marketplace grocery search with cart summary.',
    logo: '/partners/doordash.svg'
  }),
  buildDeepLink: (cart, fulfillment, location) => {
    const query = buildQuery(cart);
    return `https://www.doordash.com/search/store/?query=${query}&fulfillment=${fulfillment}&location=${encodeURIComponent(
      location
    )}`;
  },
  buildWebHandoffUrl: (cart, fulfillment, location) => {
    const query = buildQuery(cart);
    return `https://www.doordash.com/search/store/?query=${query}&fulfillment=${fulfillment}&location=${encodeURIComponent(
      location
    )}`;
  },
  submitOrder: async () => {
    return { status: 'mocked', orderId: `DD-${Date.now()}` };
  }
};
