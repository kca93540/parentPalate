export default function Loading() {
  return (
    <div className="section space-y-4">
      <div className="card h-32 animate-pulse bg-slate-100" />
      <div className="grid gap-4 md:grid-cols-2">
        {[0, 1, 2].map((index) => (
          <div key={index} className="card h-56 animate-pulse bg-slate-100" />
        ))}
      </div>
    </div>
  );
}
