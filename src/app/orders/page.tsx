'use client';

import { useMemo, useState } from 'react';
import { AppShell } from '@/components/AppShell';
import { loadCart } from '@/lib/storage';

export default function OrdersPage() {
  const cart = useMemo(() => loadCart(), []);
  const [status] = useState('Preparing (mocked)');

  return (
    <AppShell title="Orders" subtitle="Mocked order status">
      <section className="section space-y-6">
        <div className="card p-5 space-y-2">
          <h2 className="text-sm font-semibold text-slate-900">Latest order</h2>
          <p className="text-sm text-slate-600">Status: {status}</p>
          <p className="text-xs text-slate-500">
            Partner: {cart?.partner ?? 'instacart'} · Fulfillment:{' '}
            {cart?.fulfillmentType ?? 'delivery'}
          </p>
          <p className="text-xs text-slate-500">Items: {cart?.items.length ?? 0}</p>
        </div>
        <div className="card p-5 text-sm text-slate-600">
          Orders are mocked in demo mode. Use handoff to open partner sites.
        </div>
      </section>
    </AppShell>
  );
}
