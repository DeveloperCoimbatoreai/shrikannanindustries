import { Link, NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useHeaderViewModel } from '../../viewmodels/useHeaderViewModel';
import { EASE_EDITORIAL } from './MotionPrimitives';

export default function Header() {
  const { brand, navLinks, scrolled, menuOpen, toggleMenu } = useHeaderViewModel();

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[var(--bg-primary)]/94 backdrop-blur-md border-b border-[var(--border-subtle)] shadow-[0_6px_30px_rgba(0,0,0,0.08)]'
          : 'bg-[var(--bg-primary)]/90 backdrop-blur-sm border-b border-[var(--border-subtle)]'
      }`}
    >
      <div className="rj-container flex items-center justify-between py-2.5 sm:py-3">
        {/* Brand Logo Lockup */}
        <Link to="/" className="group flex items-center gap-3 shrink-0">
          <img
            src="/images/logo.png"
            alt={brand.name}
            className="h-11 w-11 sm:h-12 sm:w-12 object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
          />
          <div className="flex flex-col justify-center text-right">
            <span className="font-serif text-2xl sm:text-[26px] font-semibold leading-none tracking-tight text-[#14769B]">
              Shri Kannan
            </span>
            <span className="mt-1 text-[11px] sm:text-xs font-semibold uppercase leading-none tracking-[0.22em] text-[#14769B]">
              Industries
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `relative py-1 text-[13px] font-medium tracking-wide transition-colors ${
                  isActive
                    ? 'text-[var(--brand-primary)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--brand-primary)]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#14769B]"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-[#14769B] px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#F7F2E8] transition-all duration-300 hover:bg-[#0E4F69] hover:shadow-md active:scale-[0.98]"
          >
            Get Quote
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={toggleMenu}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#2C2A27]/15 text-[#2C2A27] transition-colors hover:border-[#14769B] hover:text-[#14769B] md:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
            className="overflow-hidden border-t border-[#2C2A27]/10 bg-[#F7F2E8] md:hidden"
          >
            <nav className="flex flex-col space-y-1 px-6 py-5">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2.5 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[#EFE8DA] text-[#14769B]'
                        : 'text-[#2C2A27] hover:bg-[#EFE8DA]/60'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <Link
                to="/contact"
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-[#14769B] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F2E8]"
              >
                Get Quote
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
