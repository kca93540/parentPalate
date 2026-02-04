'use client';

import { useState } from 'react';
import { AppShell } from '@/components/AppShell';
import { CartItem } from '@/lib/types';

const lineParser = /([0-9/.]+)?\s?([a-zA-Z]+)?\s?(.*)/;

function parseIngredientLine(line: string): CartItem | null {
  const match = line.trim().match(lineParser);
  if (!match) return null;
  const quantity = match[1] ? Number(match[1]) : 1;
  const unit = match[2] ? match[2] : 'whole';
  const name = match[3] ? match[3].trim() : line.trim();
  return {
    name,
    quantity: Number.isNaN(quantity) ? 1 : quantity,
    unit,
    sourceRecipes: ['My recipe']
  };
}

export default function UploadPage() {
  const [title, setTitle] = useState('');
  const [steps, setSteps] = useState('');
  const [rawIngredients, setRawIngredients] = useState('');
  const [parsed, setParsed] = useState<CartItem[]>([]);

  const handleParse = () => {
    const parsedItems = rawIngredients
      .split('\n')
      .map((line) => parseIngredientLine(line))
      .filter((item): item is CartItem => Boolean(item && item.name));
    setParsed(parsedItems);
  };

  return (
    <AppShell title="Upload recipe" subtitle="Save your family favorites">
      <section className="section space-y-6">
        <div className="card p-5 space-y-4">
          <label className="text-sm font-semibold text-slate-700">
            Recipe title
            <input
              className="input mt-2"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Grandma's veggie soup"
            />
          </label>
          <label className="text-sm font-semibold text-slate-700">
            Steps
            <textarea
              className="input mt-2 min-h-[120px]"
              value={steps}
              onChange={(event) => setSteps(event.target.value)}
              placeholder="1. Chop veggies..."
            />
          </label>
          <label className="text-sm font-semibold text-slate-700">
            Ingredients (one per line)
            <textarea
              className="input mt-2 min-h-[160px]"
              value={rawIngredients}
              onChange={(event) => setRawIngredients(event.target.value)}
              placeholder="2 cups spinach\n1 tbsp olive oil"
            />
          </label>
          <button className="btn-secondary" onClick={handleParse}>
            Parse ingredients
          </button>
        </div>

        <div className="card p-5">
          <h3 className="text-sm font-semibold text-slate-900">Parsed ingredients</h3>
          {parsed.length === 0 ? (
            <p className="mt-3 text-sm text-slate-500">
              Parsed ingredients will appear here so you can correct them.
            </p>
          ) : (
            <div className="mt-3 space-y-3">
              {parsed.map((item, index) => (
                <div key={`${item.name}-${index}`} className="grid gap-3 md:grid-cols-3">
                  <input
                    className="input"
                    value={item.name}
                    onChange={(event) => {
                      const updated = [...parsed];
                      updated[index] = { ...item, name: event.target.value };
                      setParsed(updated);
                    }}
                  />
                  <input
                    className="input"
                    value={item.quantity}
                    onChange={(event) => {
                      const updated = [...parsed];
                      updated[index] = { ...item, quantity: Number(event.target.value) };
                      setParsed(updated);
                    }}
                  />
                  <input
                    className="input"
                    value={item.unit}
                    onChange={(event) => {
                      const updated = [...parsed];
                      updated[index] = { ...item, unit: event.target.value };
                      setParsed(updated);
                    }}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <button className="btn-primary">Save to My Recipes</button>
      </section>
    </AppShell>
  );
}
