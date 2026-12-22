import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { EASE_EDITORIAL } from './MotionPrimitives';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/commercial', label: 'Commercial' },
  { to: '/home-interiors', label: 'Home Interiors' },
  { to: '/contact', label: 'Contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      setPastHero(window.scrollY > window.innerHeight * 0.72);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const hiddenInHero = isHome && !pastHero;

  return (
    <header
      className={`${
        isHome ? 'fixed inset-x-0 top-0' : 'sticky top-0'
      } z-50 transition-all duration-500 ease-out ${
        hiddenInHero
          ? '-translate-y-full opacity-0 pointer-events-none'
          : 'translate-y-0 opacity-100'
      } ${
        scrolled
          ? 'bg-[#F7F2E8]/92 backdrop-blur-md border-b border-[#2C2A27]/10 shadow-[0_6px_30px_rgba(44,42,39,0.04)]'
          : 'bg-[#F7F2E8]/85 backdrop-blur-sm border-b border-[#2C2A27]/6'
      }`}
    >
      <div className="rj-container flex items-center justify-between py-3.5">
        {/* Brand Logo */}
        <Link to="/" className="group flex items-center gap-3 shrink-0">
          <img
            src="/images/logo.png"
            alt="Shri Kannan Industries Logo"
            className="h-10 w-10 object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
          />
          <div className="leading-tight">
            <span className="block font-serif text-lg font-semibold tracking-tight text-[#14769B]">
              Shri Kannan
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-[#14769B]">
              Industries
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `relative py-1 text-[13px] font-medium tracking-wide transition-colors ${
                  isActive
                    ? 'text-[#14769B]'
                    : 'text-[#2C2A27]/80 hover:text-[#14769B]'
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

        {/* CTA + Mobile toggle */}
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
            onClick={() => setMenuOpen((v) => !v)}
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
            <nav className="flex flex-col px-6 py-5 space-y-1">
              {NAV_LINKS.map((link) => (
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
