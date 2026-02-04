export function FilterPill({ label }: { label: string }) {
  return (
    <span className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600">
      {label}
    </span>
  );
}
