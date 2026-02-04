import { PartnerAdapter } from './adapter';
import { instacartAdapter } from './instacart';
import { uberEatsAdapter } from './ubereats';
import { doorDashAdapter } from './doordash';
import { genericAdapter } from './generic';

export const partnerAdapters: PartnerAdapter[] = [
  instacartAdapter,
  uberEatsAdapter,
  doorDashAdapter,
  genericAdapter
];

export function getAdapter(key: string) {
  return partnerAdapters.find((adapter) => adapter.key === key) ?? genericAdapter;
}
