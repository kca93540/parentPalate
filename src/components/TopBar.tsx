import Link from 'next/link';

export function TopBar({
  title,
  subtitle,
  action
}: {
  title?: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-100 bg-white/90 backdrop-blur">
      <div className="section flex items-center justify-between gap-4">
        <div>
          <Link href="/home" className="text-lg font-semibold text-slate-900">
            {title ?? 'Parent Palate'}
          </Link>
          {subtitle ? <p className="text-sm text-slate-500">{subtitle}</p> : null}
        </div>
        {action ? <div>{action}</div> : null}
      </div>
    </header>
  );
}
