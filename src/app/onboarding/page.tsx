'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AppShell } from '@/components/AppShell';
import { DEFAULT_HOUSEHOLD } from '@/lib/logic/scaling';
import { saveHousehold, savePreferences } from '@/lib/storage';
import { PreferenceProfile } from '@/lib/types';

export default function OnboardingPage() {
  const [household, setHousehold] = useState(DEFAULT_HOUSEHOLD);
  const [preferences, setPreferences] = useState<PreferenceProfile>({
    diet: 'omnivore',
    allergies: [],
    intolerances: [],
    budget: 'balanced',
    time: '30'
  });
  const [allergyInput, setAllergyInput] = useState('');
  const [intoleranceInput, setIntoleranceInput] = useState('');

  const saveProfile = () => {
    saveHousehold(household);
    savePreferences(preferences);
  };

  return (
    <AppShell title="Welcome" subtitle="Set up your household" showNav={false}>
      <section className="section space-y-6">
        <div className="card p-5">
          <h2 className="text-lg font-semibold text-slate-900">Household profile</h2>
          <p className="text-sm text-slate-600">
            We scale recipes using adult = 1.0, kid = 0.7, infant = 0.4.
          </p>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <label className="text-sm font-semibold text-slate-700">
              Adults
              <input
                type="number"
                className="input mt-2"
                min={1}
                value={household.adults}
                onChange={(event) =>
                  setHousehold({ ...household, adults: Number(event.target.value) })
                }
              />
            </label>
            <label className="text-sm font-semibold text-slate-700">
              Kids
              <input
                type="number"
                className="input mt-2"
                min={0}
                value={household.kids}
                onChange={(event) =>
                  setHousehold({ ...household, kids: Number(event.target.value) })
                }
              />
            </label>
            <label className="text-sm font-semibold text-slate-700">
              Infants
              <input
                type="number"
                className="input mt-2"
                min={0}
                value={household.infants}
                onChange={(event) =>
                  setHousehold({ ...household, infants: Number(event.target.value) })
                }
              />
            </label>
          </div>
        </div>

        <div className="card p-5">
          <h2 className="text-lg font-semibold text-slate-900">Dietary preferences</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <label className="text-sm font-semibold text-slate-700">
              Diet
              <select
                className="input mt-2"
                value={preferences.diet}
                onChange={(event) =>
                  setPreferences({
                    ...preferences,
                    diet: event.target.value as PreferenceProfile['diet']
                  })
                }
              >
                <option value="omnivore">Omnivore</option>
                <option value="vegetarian">Vegetarian</option>
                <option value="pescatarian">Pescatarian</option>
              </select>
            </label>
            <label className="text-sm font-semibold text-slate-700">
              Time budget
              <select
                className="input mt-2"
                value={preferences.time}
                onChange={(event) =>
                  setPreferences({
                    ...preferences,
                    time: event.target.value as PreferenceProfile['time']
                  })
                }
              >
                <option value="15">Under 15 minutes</option>
                <option value="30">30 minutes</option>
                <option value="45">45 minutes</option>
                <option value="weekend">Weekend cook</option>
              </select>
            </label>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <label className="text-sm font-semibold text-slate-700">
              Allergies (comma separated)
              <input
                className="input mt-2"
                value={allergyInput}
                onChange={(event) => setAllergyInput(event.target.value)}
                onBlur={() =>
                  setPreferences({
                    ...preferences,
                    allergies: allergyInput
                      .split(',')
                      .map((value) => value.trim())
                      .filter(Boolean)
                  })
                }
              />
            </label>
            <label className="text-sm font-semibold text-slate-700">
              Intolerances (comma separated)
              <input
                className="input mt-2"
                value={intoleranceInput}
                onChange={(event) => setIntoleranceInput(event.target.value)}
                onBlur={() =>
                  setPreferences({
                    ...preferences,
                    intolerances: intoleranceInput
                      .split(',')
                      .map((value) => value.trim())
                      .filter(Boolean)
                  })
                }
              />
            </label>
          </div>
        </div>

        <div className="card p-5">
          <h2 className="text-lg font-semibold text-slate-900">Budget</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {['value', 'balanced', 'premium'].map((option) => (
              <button
                key={option}
                type="button"
                className={`rounded-full border px-4 py-2 text-xs font-semibold ${
                  preferences.budget === option
                    ? 'border-brand-400 bg-brand-50 text-brand-700'
                    : 'border-slate-200 text-slate-600'
                }`}
                onClick={() =>
                  setPreferences({
                    ...preferences,
                    budget: option as PreferenceProfile['budget']
                  })
                }
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <Link href="/home" className="btn-primary" onClick={() => saveProfile()}>
            Save and continue
          </Link>
          <Link href="/home" className="btn-secondary">
            Skip for now
          </Link>
        </div>
      </section>
    </AppShell>
  );
}
