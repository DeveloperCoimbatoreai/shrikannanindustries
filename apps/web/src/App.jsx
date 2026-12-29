import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Header from './views/components/Header';
import Footer from './views/components/Footer';
import FeedbackWidget from './views/components/FeedbackWidget';
import HomeView from './views/pages/HomeView';
import AboutView from './views/pages/AboutView';
import CommercialView from './views/pages/CommercialView';
import HomeInteriorsView from './views/pages/HomeInteriorsView';
import ContactView from './views/pages/ContactView';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export default function App() {
  const location = useLocation();

  useEffect(() => {
    document.documentElement.classList.remove('dark');
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F2E8] text-[#2C2A27]">
      <ScrollToTop />
      <Header />
      <div className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomeView />} />
            <Route path="/about" element={<AboutView />} />
            <Route path="/commercial" element={<CommercialView />} />
            <Route path="/home-interiors" element={<HomeInteriorsView />} />
            <Route path="/contact" element={<ContactView />} />
          </Routes>
        </AnimatePresence>
      </div>
      <Footer />
      <FeedbackWidget />
    </div>
  );
}
