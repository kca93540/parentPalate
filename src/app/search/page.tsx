import Link from 'next/link';
import { AppShell } from '@/components/AppShell';

export default function SearchPage() {
  return (
    <AppShell title="Search" subtitle="Find recipes fast">
      <section className="section space-y-4">
        <input className="input" placeholder="Search recipes, allergies, nutrition" />
        <div className="card p-4 text-sm text-slate-600">
          Explore the home feed for curated recipes or upload your own family favorites.
        </div>
        <div className="flex gap-3">
          <Link href="/home" className="btn-primary">
            Browse feed
          </Link>
          <Link href="/upload" className="btn-secondary">
            Upload recipe
          </Link>
        </div>
      </section>
    </AppShell>
  );
}
