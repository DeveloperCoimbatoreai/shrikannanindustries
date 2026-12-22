import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { PageShell, Reveal, EASE_EDITORIAL } from '../components/MotionPrimitives';
import { HOME_INTERIOR_GALLERY } from '../data/catalogue';

export default function HomeInteriors() {
  const [lightboxItem, setLightboxItem] = useState(null);

  return (
    <PageShell>
      {/* Gallery Masonry Grid */}
      <section className="rj-container pt-14 pb-20 md:pt-20 md:pb-28">
        <Reveal className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D93829]">
              Completed Spaces
            </p>
            <h2 className="mt-2 font-serif text-4xl font-medium text-[#14769B] md:text-5xl">
              Interior &amp; Home Gallery
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#5C564E]">
            Click any photograph to view it full-screen. All projects are factory-built
            and installed by our in-house Coimbatore team.
          </p>
        </Reveal>

        <div className="grid grid-cols-2 gap-3.5 sm:gap-6 md:grid-cols-3">
          {HOME_INTERIOR_GALLERY.map((item, idx) => (
            <Reveal key={item.id} delay={(idx % 3) * 0.06} className={item.span}>
              <button
                type="button"
                onClick={() => setLightboxItem(item)}
                className="group relative block h-full min-h-[175px] w-full overflow-hidden rounded-xl bg-[#EFE8DA] text-left shadow-[0_10px_30px_rgba(44,42,39,0.04)] sm:min-h-[260px] sm:rounded-2xl"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="catalogue-img h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2C2A27]/80 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F7F2E8]/80">
                    {item.category}
                  </p>
                  <p className="mt-1 font-serif text-xl text-[#F7F2E8]">{item.title}</p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#2C2A27]/90 p-6 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] max-w-4xl overflow-hidden rounded-2xl bg-[#F7F2E8] p-3"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close lightbox"
                className="absolute top-5 right-5 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#F7F2E8]/92 text-[#2C2A27] shadow hover:bg-[#14769B] hover:text-[#F7F2E8]"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                decoding="async"
                className="catalogue-img max-h-[76vh] w-full rounded-xl object-contain"
              />
              <div className="flex items-center justify-between px-3 pt-3 pb-1">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#14769B]">
                    {lightboxItem.category}
                  </p>
                  <p className="font-serif text-xl text-[#2C2A27]">{lightboxItem.title}</p>
                </div>
                <Link
                  to={`/contact?category=Home%20Interiors&design=${encodeURIComponent(
                    lightboxItem.title,
                  )}`}
                  className="rounded-full bg-[#14769B] px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#F7F2E8] hover:bg-[#0E4F69]"
                >
                  Enquire
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageShell>
  );
}
