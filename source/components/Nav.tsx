'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { RESUME } from '@/content/me';

export function Nav({ mark }: { mark: React.ReactNode }) {
  const here = usePathname();
  const to = (href: string, label: string) => (
    <li>
      <Link href={href} aria-current={here === href ? 'page' : here.startsWith(href) ? 'true' : undefined}>
        {label}
      </Link>
    </li>
  );
  return (
    <header className="top">
      <nav aria-label="Main">
        <Link className="mark" href="/" aria-current={here === '/' ? 'page' : undefined}>
          {mark}
          <span>Joel Paul</span>
        </Link>
        <ul>
          {to('/work/', 'Work')}
          {to('/projects/', 'Projects')}
          <li>
            <a href={RESUME}>Résumé</a>
          </li>
          {to('/contact/', 'Contact')}
        </ul>
      </nav>
    </header>
  );
}
