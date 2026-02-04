'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';

const navItems = [
  { href: '/home', label: 'Home' },
  { href: '/search', label: 'Search' },
  { href: '/cart', label: 'Cart' },
  { href: '/orders', label: 'Orders' },
  { href: '/profile', label: 'Profile' }
];

export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 border-t border-slate-100 bg-white">
      <div className="mx-auto grid max-w-3xl grid-cols-5 gap-2 px-4 py-3 text-xs font-semibold text-slate-500">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={clsx(
              'flex flex-col items-center gap-1 rounded-xl px-2 py-1 transition',
              pathname?.startsWith(item.href)
                ? 'bg-brand-50 text-brand-600'
                : 'hover:text-slate-700'
            )}
          >
            <span>{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
