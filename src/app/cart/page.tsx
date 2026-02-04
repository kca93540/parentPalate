'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { AppShell } from '@/components/AppShell';
import { CartItemRow } from '@/components/CartItemRow';
import { buildCartItems } from '@/lib/logic/cart';
import { DEFAULT_HOUSEHOLD } from '@/lib/logic/scaling';
import { recipes } from '@/lib/data/recipes';
import { loadCart, loadHousehold, saveCart } from '@/lib/storage';
import { Cart } from '@/lib/types';

export default function CartPage() {
  const storedCart = useMemo(() => loadCart(), []);
  const household = useMemo(() => loadHousehold(), []);
  const baseCartItems = useMemo(() => {
    if (storedCart?.items?.length) return storedCart.items;
    return buildCartItems(recipes.slice(0, 2), household ?? DEFAULT_HOUSEHOLD);
  }, [storedCart, household]);

  const [fulfillment, setFulfillment] = useState<Cart['fulfillmentType']>(
    storedCart?.fulfillmentType ?? 'delivery'
  );
  const [partner, setPartner] = useState<Cart['partner']>(storedCart?.partner ?? 'instacart');

  const cart: Cart = {
    id: storedCart?.id ?? 'demo-cart',
    items: baseCartItems,
    fulfillmentType: fulfillment,
    partner
  };

  const handleContinue = () => {
    saveCart(cart);
  };

  return (
    <AppShell title="Your cart" subtitle="Ingredients auto-scaled">
      <section className="section space-y-6">
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">Cart summary</h3>
              <p className="text-xs text-slate-500">
                {cart.items.length} items · Auto-deduped
              </p>
            </div>
            <Link href="/upload" className="text-xs font-semibold text-brand-600">
              Add recipe
            </Link>
          </div>
          <div className="mt-4 space-y-3">
            {cart.items.map((item) => (
              <CartItemRow key={`${item.name}-${item.unit}`} item={item} />
            ))}
          </div>
        </div>

        <div className="card p-4 space-y-4">
          <div>
            <p className="text-sm font-semibold text-slate-900">Fulfillment type</p>
            <div className="mt-2 flex gap-2">
              {(['delivery', 'pickup'] as Cart['fulfillmentType'][]).map((option) => (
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
          <div>
            <p className="text-sm font-semibold text-slate-900">Preferred partner</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {(['instacart', 'ubereats', 'doordash', 'generic'] as Cart['partner'][]).map(
                (option) => (
                  <button
                    key={option}
                    type="button"
                    className={`rounded-full border px-4 py-2 text-xs font-semibold ${
                      partner === option
                        ? 'border-brand-400 bg-brand-50 text-brand-700'
                        : 'border-slate-200 text-slate-600'
                    }`}
                    onClick={() => setPartner(option)}
                  >
                    {option}
                  </button>
                )
              )}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 p-3 text-xs text-slate-500">
            Substitutions: spinach → kale, quinoa → brown rice, feta → goat cheese.
          </div>
        </div>

        <Link href="/checkout" className="btn-primary w-full" onClick={handleContinue}>
          Continue to checkout
        </Link>
      </section>
    </AppShell>
  );
}
