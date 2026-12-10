"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sun, Moon, Heart, User, LogOut } from 'lucide-react';
import { useTheme } from '@/app/providers';
import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import NotificationsDropdown from './NotificationsDropdown';
import Logo from './Logo';

const LINKS = [
  { href: '/places', label: 'Places' },
  { href: '/events', label: 'Events' },
  { href: '/blog', label: 'Blog' },
];

const iconBtn =
  'inline-flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)] active:scale-[0.97]';
const iconBtnStyle = { color: 'var(--text-muted)', transition: 'background-color 160ms var(--ease-out), color 160ms var(--ease-out), transform 160ms var(--ease-out)' };

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const { user, role, isLoading, logout } = useAuth();

  useEffect(() => setMounted(true), []);
  const pathname = usePathname();

  const isDark = theme === 'dark';
  const isAdmin = (user && role === 'admin') || pathname === '/admin-login' || pathname.startsWith('/admin/');
  const links = user && role !== 'admin' ? [{ href: '/dashboard', label: 'Dashboard' }, ...LINKS] : LINKS;
  const accent = isAdmin ? 'var(--color-accent)' : 'var(--accent-brand)';

  return (
    <header className="relative z-50 w-full">
      <nav className="mx-auto grid h-16 w-full max-w-[1920px] grid-cols-[1fr_auto] items-center gap-2 px-3 sm:gap-3 sm:px-6 md:h-[5.5rem] md:grid-cols-[auto_1fr_auto] md:items-end md:gap-4 md:pb-3 lg:grid-cols-[1fr_auto_1fr] lg:gap-6 lg:px-12" aria-label="Main">
        <Logo rose={isAdmin} />

        {/* Desktop & Tablet Links */}
        <div className="hidden items-center gap-0.5 lg:gap-1 rounded-full p-1 md:flex md:justify-self-center" style={{ backgroundColor: 'color-mix(in srgb, var(--bg-card) 62%, transparent)' }}>
          {links.map(({ href, label }) => {
            const active = pathname === href || pathname.startsWith(`${href}/`);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? 'page' : undefined}
                className="relative whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium lg:px-5 lg:text-[15px] hover:text-[var(--text-primary)]"
                style={{ color: active ? '#ffffff' : 'var(--text-muted)', backgroundColor: active ? accent === 'var(--accent-brand)' ? 'var(--color-brand-600)' : 'var(--color-accent)' : 'transparent', transition: 'color 160ms var(--ease-out), background-color 160ms var(--ease-out)' }}
              >
                {label}
              </Link>
            );
          })}
          {isAdmin && (
            <Link
              href="/admin/dashboard"
              className="ml-1 whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium lg:px-4"
              style={{ backgroundColor: 'color-mix(in srgb, var(--color-accent) 14%, transparent)', color: 'var(--color-accent)' }}
            >
              Admin panel
            </Link>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-0.5 sm:gap-1">
          {mounted && (
            <button onClick={() => setTheme(isDark ? 'light' : 'dark')} aria-label="Toggle theme" className={iconBtn} style={iconBtnStyle}>
              {isDark ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
            </button>
          )}

          {!isLoading && !user && (
            <>
              <Link href="/login" className="hidden whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium hover:text-[var(--text-primary)] sm:inline-block lg:px-4 lg:text-[15px]" style={{ color: 'var(--text-muted)', transition: 'color 160ms var(--ease-out)' }}>
                Sign in
              </Link>
              <Link
                href="/register"
                className="ml-0.5 whitespace-nowrap rounded-full bg-brand-600 px-3.5 py-2 text-xs font-semibold text-white sm:ml-1 sm:px-5 sm:text-[15px] hover:bg-brand-500 active:scale-[0.97]"
                style={{ transition: 'background-color 160ms var(--ease-out), transform 160ms var(--ease-out)' }}
              >
                Get started
              </Link>
            </>
          )}

          {!isLoading && user && (
            <>
              {role !== 'admin' && (
                <>
                  <NotificationsDropdown />
                  <Link href="/wishlist" aria-label="Wishlist" className={iconBtn} style={iconBtnStyle}>
                    <Heart className="h-[18px] w-[18px]" />
                  </Link>
                </>
              )}
              <Link href="/profile" aria-label="Profile" className={iconBtn} style={iconBtnStyle}>
                <User className="h-[18px] w-[18px]" />
              </Link>
              <button onClick={logout} aria-label="Log out" title="Log out" className={iconBtn} style={iconBtnStyle}>
                <LogOut className="h-[18px] w-[18px]" />
              </button>
            </>
          )}
        </div>
      </nav>

      {/* Mobile links */}
      <div className="flex items-center justify-between gap-2 px-3 pb-2 md:hidden">
        <div className="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto hide-scrollbar">
          {links.map(({ href, label }) => {
            const active = pathname === href || pathname.startsWith(`${href}/`);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? 'page' : undefined}
                className="shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium"
                style={{
                  color: active ? '#ffffff' : 'var(--text-muted)',
                  backgroundColor: active ? (isAdmin ? 'var(--color-accent)' : 'var(--color-brand-600)') : 'transparent',
                }}
              >
                {label}
              </Link>
            );
          })}
          {isAdmin && (
            <Link
              href="/admin/dashboard"
              className="shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium"
              style={{ backgroundColor: 'color-mix(in srgb, var(--color-accent) 14%, transparent)', color: 'var(--color-accent)' }}
            >
              Admin panel
            </Link>
          )}
        </div>
        {!isLoading && !user && (
          <Link
            href="/login"
            className="shrink-0 whitespace-nowrap rounded-full border px-3 py-1 text-xs font-medium sm:hidden"
            style={{ borderColor: 'var(--border)', color: 'var(--text-primary)' }}
          >
            Sign in
          </Link>
        )}
      </div>
    </header>
  );
}
