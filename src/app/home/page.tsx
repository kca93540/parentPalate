'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { AppShell } from '@/components/AppShell';
import { FilterPill } from '@/components/FilterPill';
import { RecipeCard } from '@/components/RecipeCard';
import { recipes } from '@/lib/data/recipes';
import { loadHousehold } from '@/lib/storage';
import { getHouseholdFactor } from '@/lib/logic/scaling';

const quickFilters = [
  '15-min meals',
  'One-pot',
  'No-cook',
  'High iron',
  'Postpartum friendly'
];

export default function HomePage() {
  const household = useMemo(() => loadHousehold(), []);
  const servings = Math.round(getHouseholdFactor(household));

  return (
    <AppShell
      title="Parent Palate"
      subtitle="Designed for new + expecting parents"
      action={
        <Link href="/onboarding" className="text-sm font-semibold text-brand-600">
          Update profile
        </Link>
      }
    >
      <section className="section space-y-4">
        <div className="card p-4">
          <h2 className="text-lg font-semibold text-slate-900">
            Auto-generate a grocery cart within seconds
          </h2>
          <p className="text-sm text-slate-600">
            Pick recipes, we scale ingredients to your household, then handoff to delivery
            or pickup partners.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Link href="/home" className="btn-primary">
              Plan tonight
            </Link>
            <Link href="/how-it-works" className="btn-secondary">
              How it works
            </Link>
          </div>
        </div>
        <div className="space-y-3">
          <input
            className="input"
            placeholder="Search recipes, ingredients, or nutrition goals"
          />
          <div className="flex flex-wrap gap-2">
            {quickFilters.map((filter) => (
              <FilterPill key={filter} label={filter} />
            ))}
          </div>
        </div>
      </section>
      <section className="section grid gap-4 md:grid-cols-2">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} servings={servings} />
        ))}
      </section>
      <section className="section">
        <div className="card p-4">
          <h3 className="text-sm font-semibold text-slate-900">Parent Palate promise</h3>
          <ul className="mt-2 space-y-2 text-sm text-slate-600">
            <li>• Designed for new + expecting parents</li>
            <li>• Reduce decision fatigue with smart meal suggestions</li>
            <li>• Respect allergies and dietary preferences</li>
          </ul>
        </div>
      </section>
    </AppShell>
  );
}
