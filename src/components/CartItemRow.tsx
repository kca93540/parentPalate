import { CartItem } from '@/lib/types';

export function CartItemRow({ item }: { item: CartItem }) {
  return (
    <div className="flex items-start justify-between gap-4 rounded-xl border border-slate-100 bg-white p-4">
      <div>
        <h4 className="text-sm font-semibold text-slate-900">{item.name}</h4>
        <p className="text-xs text-slate-500">
          {item.quantity} {item.unit} · {item.sourceRecipes.join(', ')}
        </p>
        {item.needsReview ? (
          <span className="mt-2 inline-flex rounded-full bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-700">
            Needs review
          </span>
        ) : null}
      </div>
      <span className="text-xs text-slate-500">Auto</span>
    </div>
  );
}
