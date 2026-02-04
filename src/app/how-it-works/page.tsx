import { AppShell } from '@/components/AppShell';

export default function HowItWorksPage() {
  return (
    <AppShell title="How it works" subtitle="3 steps to cart">
      <section className="section space-y-6">
        <div className="card p-5">
          <h2 className="text-lg font-semibold text-slate-900">Watch the demo loop</h2>
          <p className="text-sm text-slate-600">
            Choose recipes, auto-generate a grocery cart, and handoff to delivery or
            pickup partners.
          </p>
          <div className="mt-4 aspect-video w-full overflow-hidden rounded-2xl bg-slate-100">
            <video
              controls
              poster="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80"
              className="h-full w-full object-cover"
            >
              <source src="/demo.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              title: 'Choose recipes',
              text: 'Filter by nutrition, time, or postpartum-friendly tags.'
            },
            {
              title: 'Auto-cart',
              text: 'Ingredients scale to your household size and dedupe.'
            },
            {
              title: 'Order delivery or pickup',
              text: 'Pick a partner and hand off with deep links.'
            }
          ].map((step) => (
            <div key={step.title} className="card p-4">
              <h3 className="text-sm font-semibold text-slate-900">{step.title}</h3>
              <p className="text-sm text-slate-600">{step.text}</p>
            </div>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
