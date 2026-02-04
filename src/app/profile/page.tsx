'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { AppShell } from '@/components/AppShell';
import { loadHousehold, loadPreferences } from '@/lib/storage';

export default function ProfilePage() {
  const household = useMemo(() => loadHousehold(), []);
  const preferences = useMemo(() => loadPreferences(), []);

  return (
    <AppShell title="Profile" subtitle="Your household settings">
      <section className="section space-y-6">
        <div className="card p-5 space-y-3">
          <h2 className="text-sm font-semibold text-slate-900">Household profile</h2>
          <div className="grid gap-2 text-sm text-slate-600 md:grid-cols-3">
            <div>Adults: {household.adults}</div>
            <div>Kids: {household.kids}</div>
            <div>Infants: {household.infants}</div>
          </div>
        </div>
        <div className="card p-5 space-y-3">
          <h2 className="text-sm font-semibold text-slate-900">Preferences</h2>
          {preferences ? (
            <div className="space-y-2 text-sm text-slate-600">
              <div>Diet: {preferences.diet}</div>
              <div>Time budget: {preferences.time}</div>
              <div>Budget: {preferences.budget}</div>
              <div>Allergies: {preferences.allergies.join(', ') || 'None'}</div>
              <div>Intolerances: {preferences.intolerances.join(', ') || 'None'}</div>
            </div>
          ) : (
            <p className="text-sm text-slate-500">Complete onboarding to save preferences.</p>
          )}
        </div>
        <div className="card p-5">
          <h2 className="text-sm font-semibold text-slate-900">Demo mode</h2>
          <p className="text-sm text-slate-600">
            Demo mode is active when DEMO_MODE=true. Orders are always mocked.
          </p>
        </div>
        <Link href="/onboarding" className="btn-primary">
          Update profile
        </Link>
      </section>
    </AppShell>
  );
}
