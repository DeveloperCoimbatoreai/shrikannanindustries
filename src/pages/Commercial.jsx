import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PageShell, Reveal, EASE_EDITORIAL } from '../components/MotionPrimitives';
import { COMMERCIAL_CATEGORIES, COMMERCIAL_ITEMS } from '../data/catalogue';

export default function Commercial() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('tab');
  const [activeTab, setActiveTab] = useState(
    COMMERCIAL_CATEGORIES.includes(initialTab) ? initialTab : 'All',
  );

  useEffect(() => {
    const paramTab = searchParams.get('tab');
    if (paramTab && COMMERCIAL_CATEGORIES.includes(paramTab)) {
      setActiveTab(paramTab);
    }
  }, [searchParams]);

  const handleTab = (cat) => {
    setActiveTab(cat);
    if (cat === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ tab: cat });
    }
  };

  const filtered =
    activeTab === 'All'
      ? COMMERCIAL_ITEMS
      : COMMERCIAL_ITEMS.filter((item) => item.category === activeTab);

  return (
    <PageShell>
      {/* Header */}
      <section className="rj-container pt-16 pb-10 md:pt-24">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D93829]">
            Shri Kannan Industries Catalogue
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-5xl font-medium leading-[1.08] text-[#14769B] md:text-6xl">
            Office &amp; Institutional Furniture
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#5C564E]">
            Factory-made corporate workstations, reception tables, conference rooms,
            school &amp; college lab benches, library systems, and ergonomic chairs—built
            to your exact measurements, colour palette, and raw material choice.
          </p>
        </Reveal>

        {/* Filter Tabs */}
        <div className="mt-10 flex flex-wrap gap-2.5 border-b border-[#2C2A27]/10 pb-6">
          {COMMERCIAL_CATEGORIES.map((cat) => {
            const isActive = activeTab === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleTab(cat)}
                className={`relative rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                  isActive
                    ? 'text-[#F7F2E8]'
                    : 'border border-[#2C2A27]/15 bg-[#EFE8DA]/60 text-[#2C2A27] hover:border-[#14769B] hover:text-[#14769B]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="commercial-pill"
                    transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                    className="absolute inset-0 rounded-full bg-[#14769B]"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Product Grid */}
      <section className="rj-container pb-24">
        <motion.div
          layout
          className="grid grid-cols-2 gap-3.5 sm:gap-6 lg:grid-cols-3 lg:gap-7"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.article
                layout
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.42, ease: EASE_EDITORIAL }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#2C2A27]/10 bg-[#EFE8DA]/75 p-2 sm:p-3 transition-shadow duration-300 hover:shadow-[0_18px_45px_rgba(44,42,39,0.08)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#F7F2E8]">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="catalogue-img h-full w-full object-cover group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-[#F7F2E8]/92 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0E4F69] backdrop-blur-sm">
                    {item.tag}
                  </span>
                </div>

                <div className="flex flex-1 flex-col px-2 pt-5 pb-2">
                  <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#14769B]">
                    {item.category}
                  </p>
                  <h2 className="mt-1 font-serif text-2xl font-medium text-[#2C2A27]">
                    {item.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#5C564E]">
                    {item.description}
                  </p>
                  <div className="mt-5 pt-4 border-t border-[#2C2A27]/8">
                    <Link
                      to={`/contact?category=${encodeURIComponent(
                        item.category,
                      )}&design=${encodeURIComponent(item.title)}`}
                      className="inline-flex w-full items-center justify-between rounded-full bg-[#F7F2E8] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#0E4F69] transition-colors duration-300 hover:bg-[#14769B] hover:text-[#F7F2E8]"
                    >
                      Customize This Design
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>
    </PageShell>
  );
}
