'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { AppShell } from '@/components/AppShell';
import { PartnerCard } from '@/components/PartnerCard';
import { partnerAdapters } from '@/lib/partners';
import { loadCart, saveCart } from '@/lib/storage';

export default function CheckoutPage() {
  const storedCart = useMemo(() => loadCart(), []);
  const [fulfillment, setFulfillment] = useState(
    storedCart?.fulfillmentType ?? 'delivery'
  );
  const [partner, setPartner] = useState(storedCart?.partner ?? 'instacart');
  const [location, setLocation] = useState('94110');
  const [timeWindow, setTimeWindow] = useState('Today · 5:00-6:00 PM');

  const handleCheckout = () => {
    if (!storedCart) return;
    saveCart({ ...storedCart, fulfillmentType: fulfillment, partner });
  };

  return (
    <AppShell title="Checkout" subtitle="Delivery or pickup">
      <section className="section space-y-6">
        <div className="card p-5 space-y-4">
          <h2 className="text-sm font-semibold text-slate-900">Delivery details</h2>
          <label className="text-xs font-semibold text-slate-500">
            Zip or city
            <input
              className="input mt-2"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
            />
          </label>
          <label className="text-xs font-semibold text-slate-500">
            Pickup scheduling
            <select
              className="input mt-2"
              value={timeWindow}
              onChange={(event) => setTimeWindow(event.target.value)}
            >
              <option>Today · 5:00-6:00 PM</option>
              <option>Today · 6:00-7:00 PM</option>
              <option>Tomorrow · 8:00-9:00 AM</option>
              <option>Weekend · Flexible</option>
            </select>
          </label>
          <div className="flex gap-2">
            {['delivery', 'pickup'].map((option) => (
              <button
                key={option}
                type="button"
                className={`rounded-full border px-4 py-2 text-xs font-semibold ${
                  fulfillment === option
                    ? 'border-brand-400 bg-brand-50 text-brand-700'
                    : 'border-slate-200 text-slate-600'
                }`}
                onClick={() => setFulfillment(option)}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-slate-900">Choose a partner</h2>
          {partnerAdapters.map((adapter) => {
            const option = adapter.getPartnerOptions();
            return (
              <PartnerCard
                key={adapter.key}
                option={option}
                selected={partner === adapter.key}
                onSelect={() => setPartner(adapter.key)}
              />
            );
          })}
        </div>

        <div className="card p-5 space-y-3">
          <h3 className="text-sm font-semibold text-slate-900">Order preview</h3>
          <div className="text-xs text-slate-500">
            {storedCart?.items.length ?? 0} items · {fulfillment} · {timeWindow}
          </div>
          <div className="text-xs text-slate-500">Demo mode: we never charge a real card.</div>
        </div>

        <Link
          href={`/handoff/${partner}?location=${encodeURIComponent(location)}&window=${encodeURIComponent(
            timeWindow
          )}&fulfillment=${fulfillment}`}
          className="btn-primary w-full"
          onClick={handleCheckout}
        >
          Checkout and handoff
        </Link>
      </section>
    </AppShell>
  );
}
