import { Cart } from '@/lib/types';
import { PartnerAdapter } from './adapter';

function buildQuery(cart: Cart) {
  return encodeURIComponent(cart.items.map((item) => item.name).join(', '));
}

export const instacartAdapter: PartnerAdapter = {
  key: 'instacart',
  getPartnerOptions: () => ({
    key: 'instacart',
    label: 'Instacart',
    description: 'Fast grocery delivery with handoff cart summary.',
    logo: '/partners/instacart.svg'
  }),
  buildDeepLink: (cart, fulfillment, location) => {
    const query = buildQuery(cart);
    return `https://www.instacart.com/store/partners?query=${query}&fulfillment=${fulfillment}&location=${encodeURIComponent(
      location
    )}`;
  },
  buildWebHandoffUrl: (cart, fulfillment, location) => {
    const query = buildQuery(cart);
    return `https://www.instacart.com/store/partners?query=${query}&fulfillment=${fulfillment}&location=${encodeURIComponent(
      location
    )}`;
  },
  submitOrder: async () => {
    return { status: 'mocked', orderId: `IC-${Date.now()}` };
  }
};
