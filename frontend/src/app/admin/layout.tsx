"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter, usePathname } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  MapPin,
  Calendar,
  Users,
  FileText,
  MessageSquare
} from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, role, isLoading, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isLoading && role !== 'admin') {
      router.push('/admin-login');
    }
  }, [role, isLoading, router]);

  if (isLoading || role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin text-brand-500 rounded-full h-12 w-12 border-b-2 border-brand-500"></div>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    router.push('/admin-login');
  };

  const navItems = [
    { name: 'Dashboard', href: '/admin/dashboard', icon: <LayoutDashboard className="h-[18px] w-[18px]" /> },
    { name: 'Users', href: '/admin/users', icon: <Users className="h-[18px] w-[18px]" /> },
    { name: 'Places', href: '/admin/places', icon: <MapPin className="h-[18px] w-[18px]" /> },
    { name: 'Events', href: '/admin/events', icon: <Calendar className="h-[18px] w-[18px]" /> },
    { name: 'Blog Posts', href: '/admin/blog', icon: <FileText className="h-[18px] w-[18px]" /> },
    { name: 'Reviews', href: '/admin/reviews', icon: <MessageSquare className="h-[18px] w-[18px]" /> },
  ];

  return (
    <div className="admin-theme flex min-h-[calc(100vh-88px)] flex-col md:flex-row">
      {/* Mobile Horizontal Admin Navigation */}
      <div className="border-b px-3 py-2.5 md:hidden" style={{ borderColor: 'var(--border)' }}>
        <nav className="flex items-center gap-1.5 overflow-x-auto hide-scrollbar" aria-label="Admin mobile">
          {navItems.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.name}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl px-3 py-2 text-xs sm:text-sm font-medium"
                style={{
                  color: active ? 'var(--text-primary)' : 'var(--text-muted)',
                  backgroundColor: active ? 'var(--bg-elevated)' : 'transparent',
                  transition: 'background-color 160ms var(--ease-out), color 160ms var(--ease-out)',
                }}
              >
                <span className="shrink-0" style={{ color: active ? 'var(--accent-brand)' : undefined }}>{item.icon}</span>
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Tablet & Desktop Sidebar */}
      <aside className="hidden md:flex sticky top-0 h-[calc(100vh-5.5rem)] w-16 shrink-0 flex-col border-r lg:w-56" style={{ borderColor: 'var(--border)' }}>
        <p className="hidden px-6 pb-2 pt-6 text-sm font-semibold lg:block" style={{ color: 'var(--text-muted)' }}>Admin</p>
        <nav className="flex-1 space-y-1 overflow-y-auto p-3" aria-label="Admin">
          {navItems.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.name}
                href={item.href}
                title={item.name}
                aria-current={active ? 'page' : undefined}
                className="flex items-center justify-center lg:justify-start gap-3 rounded-xl px-3 py-2.5 text-[15px] font-medium hover:bg-[var(--bg-elevated)]"
                style={{
                  color: active ? 'var(--text-primary)' : 'var(--text-muted)',
                  backgroundColor: active ? 'var(--bg-elevated)' : undefined,
                  transition: 'background-color 160ms var(--ease-out), color 160ms var(--ease-out)',
                }}
              >
                <span className="shrink-0" style={{ color: active ? 'var(--accent-brand)' : undefined }}>{item.icon}</span>
                <span className="hidden truncate lg:block">{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      <main className="min-w-0 flex-1 focus:outline-none">
        <div className="mx-auto max-w-[1600px] p-4 sm:p-6 lg:p-8">{children}</div>
      </main>
    </div>
  );
}

