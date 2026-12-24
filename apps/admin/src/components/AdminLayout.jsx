import { NavLink, Outlet } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutGrid, Phone, LogOut, ExternalLink, Home } from 'lucide-react';
import { ThemeToggle, EASE_EDITORIAL } from '@kannan/ui';
import { useAuth } from '../context/AuthContext';

const ADMIN_NAV = [
  { to: '/commercial', label: 'Commercial Catalogue', icon: LayoutGrid },
  { to: '/home-interiors', label: 'Home Interiors', icon: Home },
  { to: '/contact', label: 'Contact Properties', icon: Phone },
];

function AnimatedNavBar({ className = '' }) {
  return (
    <nav className={`flex items-center gap-2 ${className}`} aria-label="Admin navigation">
      {ADMIN_NAV.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            title={item.label}
            className={({ isActive }) =>
              `relative inline-flex items-center justify-center rounded-lg px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                isActive
                  ? 'bg-[var(--brand-primary)]/12 text-[var(--brand-primary)]'
                  : 'text-[var(--text-muted)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]'
              }`
            }
          >
            {({ isActive }) => (
              <span className="inline-flex items-center">
                <Icon className="h-4 w-4 shrink-0" />
                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.span
                      key="label"
                      initial={{ width: 0, opacity: 0, marginLeft: 0 }}
                      animate={{ width: 'auto', opacity: 1, marginLeft: 8 }}
                      exit={{ width: 0, opacity: 0, marginLeft: 0 }}
                      transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                      className="overflow-hidden whitespace-nowrap"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </span>
            )}
          </NavLink>
        );
      })}
    </nav>
  );
}

export default function AdminLayout() {
  const { user, logout } = useAuth();

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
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

          <AnimatedNavBar className="hidden md:flex" />

          <div className="flex items-center gap-2.5">
            <a
              href="http://localhost:4173"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-primary)] hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)]"
            >
              View Site
              <ExternalLink className="h-3 w-3" />
            </a>
            <ThemeToggle className="!rounded-lg" />
            <button
              type="button"
              onClick={logout}
              title={`Logout (${user?.email})`}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-crimson)]/12 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-crimson)] transition-colors hover:bg-[var(--accent-crimson)] hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>

        {/* Mobile Animated Icon-to-Title Nav Bar */}
        <div className="flex justify-center border-t border-[var(--border-subtle)] px-4 py-2 md:hidden">
          <AnimatedNavBar />
        </div>
      </header>

      <main className="rj-container flex-1 py-10">
        <Outlet />
      </main>
    </div>
  );
}
