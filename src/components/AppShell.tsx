import { BottomNav } from './BottomNav';
import { TopBar } from './TopBar';

export function AppShell({
  children,
  showNav = true,
  title,
  subtitle,
  action
}: {
  children: React.ReactNode;
  showNav?: boolean;
  title?: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50">
      <TopBar title={title} subtitle={subtitle} action={action} />
      <main className="pb-28">{children}</main>
      {showNav ? <BottomNav /> : null}
    </div>
  );
}
