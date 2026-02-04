'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound, useParams } from 'next/navigation';
import { AppShell } from '@/components/AppShell';
import { recipes } from '@/lib/data/recipes';
import { buildCartItems, mergeCartItems } from '@/lib/logic/cart';
import { getHouseholdFactor } from '@/lib/logic/scaling';
import { loadCart, loadHousehold, saveCart } from '@/lib/storage';
import { Cart } from '@/lib/types';

export default function RecipeDetailPage() {
  const params = useParams();
  const recipeId = params?.id as string;
  const recipe = recipes.find((item) => item.id === recipeId);
  if (!recipe) {
    notFound();
  }

  const [household, setHousehold] = useState(() => loadHousehold());
  const servings = Math.round(getHouseholdFactor(household));
  const scaledIngredients = useMemo(
    () => buildCartItems([recipe], household),
    [recipe, household]
  );

  const addToCart = () => {
    const existing = loadCart();
    const mergedItems = mergeCartItems(existing?.items ?? [], scaledIngredients);
    const updated: Cart = {
      id: existing?.id ?? 'demo-cart',
      items: mergedItems,
      fulfillmentType: existing?.fulfillmentType ?? 'delivery',
      partner: existing?.partner ?? 'instacart'
    };
    saveCart(updated);
  };

  return (
    <AppShell
      title={recipe.title}
      subtitle={`${recipe.timeMinutes} minutes · ${servings} servings`}
    >
      <section className="section space-y-6">
        <div className="card overflow-hidden">
          <div className="relative h-56 w-full">
            <Image src={recipe.image} alt={recipe.title} fill className="object-cover" />
          </div>
          <div className="space-y-3 p-5">
            <div className="flex flex-wrap gap-2">
              {recipe.tags.map((tag) => (
                <span key={tag} className="badge">
                  {tag.replace('-', ' ')}
                </span>
              ))}
            </div>
            <p className="text-sm text-slate-600">{recipe.description}</p>
            <div className="grid gap-3 text-sm text-slate-600 md:grid-cols-3">
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-xs text-slate-400">Calories</p>
                <p className="font-semibold text-slate-900">{recipe.nutrition.calories}</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-xs text-slate-400">Protein</p>
                <p className="font-semibold text-slate-900">{recipe.nutrition.protein}</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-xs text-slate-400">Iron</p>
                <p className="font-semibold text-slate-900">{recipe.nutrition.iron}</p>
              </div>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-white p-4">
              <h3 className="text-sm font-semibold text-slate-900">Adjust household</h3>
              <div className="mt-3 grid gap-3 md:grid-cols-3">
                <label className="text-xs font-semibold text-slate-500">
                  Adults
                  <input
                    className="input mt-2"
                    type="number"
                    min={1}
                    value={household.adults}
                    onChange={(event) =>
                      setHousehold({ ...household, adults: Number(event.target.value) })
                    }
                  />
                </label>
                <label className="text-xs font-semibold text-slate-500">
                  Kids
                  <input
                    className="input mt-2"
                    type="number"
                    min={0}
                    value={household.kids}
                    onChange={(event) =>
                      setHousehold({ ...household, kids: Number(event.target.value) })
                    }
                  />
                </label>
                <label className="text-xs font-semibold text-slate-500">
                  Infants
                  <input
                    className="input mt-2"
                    type="number"
                    min={0}
                    value={household.infants}
                    onChange={(event) =>
                      setHousehold({ ...household, infants: Number(event.target.value) })
                    }
                  />
                </label>
              </div>
              <p className="mt-3 text-xs text-slate-500">
                Scale factor based on household size. Current servings: {servings}.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button className="btn-primary" onClick={addToCart}>
                Add ingredients to cart
              </button>
              <button className="btn-secondary">Save recipe</button>
            </div>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="card p-5">
            <h3 className="text-sm font-semibold text-slate-900">Ingredients</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              {scaledIngredients.map((ingredient) => (
                <li key={`${ingredient.name}-${ingredient.unit}`}>
                  • {ingredient.quantity} {ingredient.unit} {ingredient.name}
                </li>
              ))}
            </ul>
          </div>
          <div className="card p-5">
            <h3 className="text-sm font-semibold text-slate-900">Steps</h3>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-slate-600">
              {recipe.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
        </div>
        <Link href="/cart" className="btn-primary w-full">
          Go to cart
        </Link>
      </section>
    </AppShell>
  );
}
