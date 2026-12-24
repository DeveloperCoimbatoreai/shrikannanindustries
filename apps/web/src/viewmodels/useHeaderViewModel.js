import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { BRAND_MODEL, NAV_LINKS } from '../models/brandModel';

export function useHeaderViewModel() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const toggleMenu = () => setMenuOpen((prev) => !prev);

  return {
    brand: BRAND_MODEL,
    navLinks: NAV_LINKS,
    scrolled,
    menuOpen,
    toggleMenu,
  };
}
