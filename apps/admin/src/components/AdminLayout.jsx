import { NavLink, Outlet } from 'react-router-dom';
import { LayoutGrid, Phone, LogOut, ExternalLink } from 'lucide-react';
import { ThemeToggle } from '@kannan/ui';
import { useAuth } from '../context/AuthContext';

const ADMIN_NAV = [
  { to: '/commercial', label: 'Commercial Catalogue', icon: LayoutGrid },
  { to: '/contact', label: 'Contact Properties', icon: Phone },
];

export default function AdminLayout() {
  const { user, logout } = useAuth();

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
      {/* Sticky Header matching Web App aesthetic */}
      <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/92 backdrop-blur-md">
        <div className="rj-container flex items-center justify-between py-3">
          <div className="flex items-center gap-3">
            <img
              src="/images/logo.png"
              alt="Shri Kannan Industries"
              className="h-10 w-10 object-contain"
            />
            <div>
              <span className="block font-serif text-xl font-semibold leading-none text-[var(--brand-primary)]">
                Shri Kannan
              </span>
              <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
                Admin Panel
              </span>
            </div>
          </div>

          <nav className="hidden items-center gap-6 md:flex">
            {ADMIN_NAV.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `inline-flex items-center gap-2 border-b-2 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                      isActive
                        ? 'border-[var(--brand-primary)] text-[var(--brand-primary)]'
                        : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`
                  }
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="http://localhost:4173"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-primary)] hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)]"
            >
              View Site
              <ExternalLink className="h-3 w-3" />
            </a>
            <ThemeToggle />
            <button
              type="button"
              onClick={logout}
              title={`Logout (${user?.email})`}
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-crimson)]/12 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-crimson)] transition-colors hover:bg-[var(--accent-crimson)] hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>

        {/* Mobile Nav Bar */}
        <div className="flex border-t border-[var(--border-subtle)] px-4 md:hidden">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex flex-1 items-center justify-center gap-2 border-b-2 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] ${
                    isActive
                      ? 'border-[var(--brand-primary)] text-[var(--brand-primary)]'
                      : 'border-transparent text-[var(--text-muted)]'
                  }`
                }
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </NavLink>
            );
          })}
        </div>
      </header>

      <main className="rj-container flex-1 py-10">
        <Outlet />
      </main>
    </div>
  );
}
