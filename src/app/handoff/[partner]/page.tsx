'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { useParams, useSearchParams } from 'next/navigation';
import { AppShell } from '@/components/AppShell';
import { getAdapter } from '@/lib/partners';
import { loadCart } from '@/lib/storage';

export default function HandoffPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const partnerKey = params?.partner as string;
  const adapter = getAdapter(partnerKey);
  const cart = useMemo(() => loadCart(), []);

  const location = searchParams.get('location') ?? '94110';
  const fulfillment = (searchParams.get('fulfillment') ?? 'delivery') as
    | 'delivery'
    | 'pickup';

  if (!cart) {
    return (
      <AppShell title="Partner handoff">
        <section className="section">
          <div className="card p-4 text-sm text-slate-600">
            No cart found. Please return to the cart to generate an order.
          </div>
        </section>
      </AppShell>
    );
  }

  const deepLink = adapter.buildDeepLink(cart, fulfillment, location);
  const webUrl = adapter.buildWebHandoffUrl(cart, fulfillment, location);

  return (
    <AppShell title="Partner handoff" subtitle={adapter.getPartnerOptions().label}>
      <section className="section space-y-6">
        <div className="card p-5">
          <h2 className="text-sm font-semibold text-slate-900">Cart summary</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            {cart.items.map((item) => (
              <li key={`${item.name}-${item.unit}`}>
                • {item.quantity} {item.unit} {item.name}
              </li>
            ))}
          </ul>
        </div>

        <div className="card p-5 space-y-3">
          <h3 className="text-sm font-semibold text-slate-900">Continue with {adapter.key}</h3>
          <p className="text-sm text-slate-600">
            We do not claim official integrations. This flow hands off to partner search
            pages with your cart summary.
          </p>
          <div className="flex flex-col gap-3">
            <a href={deepLink} className="btn-primary" target="_blank" rel="noreferrer">
              Open partner app
            </a>
            <a href={webUrl} className="btn-secondary" target="_blank" rel="noreferrer">
              Open partner website
            </a>
          </div>
          {fulfillment === 'pickup' ? (
            <div className="rounded-xl bg-amber-50 p-3 text-xs text-amber-700">
              Pickup selected: confirm store pickup hours after opening the partner site.
            </div>
          ) : null}
        </div>

        <div className="card p-5">
          <h3 className="text-sm font-semibold text-slate-900">Need another partner?</h3>
          <p className="text-sm text-slate-600">
            Copy your cart list and open any grocery marketplace.
          </p>
          <textarea
            className="input mt-3 min-h-[120px]"
            readOnly
            value={cart.items
              .map((item) => `${item.quantity} ${item.unit} ${item.name}`)
              .join('\n')}
          />
        </div>

        <Link href="/orders" className="btn-primary w-full">
          Mark order as placed
        </Link>
      </section>
    </AppShell>
  );
}
