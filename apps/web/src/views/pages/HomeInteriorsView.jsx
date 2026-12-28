import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import { useHomeInteriorsViewModel } from '../../viewmodels/useHomeInteriorsViewModel';
import { PageShell, Reveal, EASE_EDITORIAL } from '../components/MotionPrimitives';

function getPlacementClass(placement) {
  switch (placement) {
    case 'contain':
      return 'object-contain';
    case 'top':
      return 'object-cover object-top';
    case 'center':
      return 'object-cover object-center';
    case 'bottom':
      return 'object-cover object-bottom';
    case 'cover':
    default:
      return 'object-cover';
  }
}

export default function HomeInteriorsView() {
  const {
    categories,
    activeCategory,
    setActiveCategory,
    gallery,
    lightboxItem,
    openLightbox,
    closeLightbox,
    zoom,
    pan,
    isDragging,
    handleZoomIn,
    handleZoomOut,
    handleReset,
    onPointerDown,
    onPointerMove,
    onPointerUp,
  } = useHomeInteriorsViewModel();

  return (
    <PageShell>
      <section className="rj-container pt-14 pb-20 md:pt-20 md:pb-28">
        <Reveal className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D93829]">
            Completed Spaces
          </p>
          <h1 className="mt-2 font-serif text-4xl font-medium text-[#14769B] md:text-5xl">
            Interior &amp; Home Gallery
          </h1>
        </Reveal>

        {/* Category Filter Tabs */}
        <div className="mb-10 flex flex-wrap items-center gap-2 border-b border-[#2C2A27]/12 pb-4">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-lg px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                  isActive
                    ? 'bg-[#14769B] text-[#F7F2E8]'
                    : 'text-[#5C564E] hover:bg-[#EFE8DA] hover:text-[#2C2A27]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {gallery.length === 0 ? (
          <div className="rounded-2xl border border-[#2C2A27]/10 bg-[#EFE8DA] p-12 text-center">
            <p className="font-serif text-2xl text-[#0E4F69]">
              New {activeCategory} designs coming soon
            </p>
            <p className="mt-2 text-sm text-[#5C564E]">
              We custom-build {activeCategory.toLowerCase()} to your exact room dimensions and finish selection.
            </p>
            <Link
              to={`/contact?category=Home%20Interiors&design=${encodeURIComponent(activeCategory)}`}
              className="mt-5 inline-flex rounded-lg bg-[#14769B] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F2E8] hover:bg-[#0E4F69]"
            >
              Enquire for {activeCategory}
            </Link>
          </div>
        ) : (
        <div className="grid grid-cols-2 gap-3.5 sm:gap-6 md:grid-cols-3">
          {gallery.map((item, idx) => (
            <Reveal key={item.id} delay={(idx % 3) * 0.06} className={item.span}>
              <button
                type="button"
                onClick={() => openLightbox(item)}
                className="group relative block h-full min-h-[175px] w-full overflow-hidden rounded-xl bg-[#EFE8DA] text-left shadow-[0_10px_30px_rgba(44,42,39,0.04)] sm:min-h-[260px] sm:rounded-2xl"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className={`catalogue-img h-full w-full ${getPlacementClass(item.imagePlacement)}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2C2A27]/80 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                  {(item.showCategoryText || item.showHeaderText) && (
                    <div className="flex items-center justify-between gap-2">
                      {item.showCategoryText && item.category ? (
                        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F7F2E8]/80">
                          {item.category}
                        </p>
                      ) : (
                        <span />
                      )}
                      {item.showHeaderText && item.headerText && (
                        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F7F2E8]/80">
                          {item.headerText}
                        </p>
                      )}
                    </div>
                  )}
                  {item.title && (
                    <p className="mt-1 font-serif text-lg text-[#F7F2E8] sm:text-xl">
                      {item.title}
                    </p>
                  )}
                  {item.description && (
                    <p className="mt-1 line-clamp-2 text-xs text-[#F7F2E8]/80">
                      {item.description}
                    </p>
                  )}
                </div>
              </button>
            </Reveal>
          ))}
        </div>
        )}
      </section>

      {/* Zoomable Lightbox Modal — Matches Commercial Modal Style */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#2C2A27]/90 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92vh] w-full max-w-4xl overflow-hidden rounded-2xl bg-[#F7F2E8] p-3 shadow-2xl"
            >
              {/* Floating Close Button */}
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="absolute top-5 right-5 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#F7F2E8]/94 text-[#2C2A27] shadow hover:bg-[#14769B] hover:text-[#F7F2E8]"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Floating Zoom Controls */}
              <div className="absolute top-5 left-5 z-20 flex items-center gap-1.5 rounded-full bg-[#F7F2E8]/94 px-2.5 py-1.5 shadow backdrop-blur-sm">
                <button
                  type="button"
                  onClick={handleZoomOut}
                  disabled={zoom <= 1}
                  aria-label="Zoom out"
                  className="flex h-7 w-7 items-center justify-center rounded-full text-[#2C2A27] transition-colors hover:bg-[#14769B] hover:text-[#F7F2E8] disabled:opacity-35"
                >
                  <ZoomOut className="h-3.5 w-3.5" />
                </button>
                <span className="min-w-[38px] text-center text-[11px] font-semibold tabular-nums text-[#0E4F69]">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={handleZoomIn}
                  disabled={zoom >= 3}
                  aria-label="Zoom in"
                  className="flex h-7 w-7 items-center justify-center rounded-full text-[#2C2A27] transition-colors hover:bg-[#14769B] hover:text-[#F7F2E8] disabled:opacity-35"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  disabled={zoom === 1}
                  aria-label="Reset zoom"
                  className="flex h-7 w-7 items-center justify-center rounded-full text-[#2C2A27] transition-colors hover:bg-[#14769B] hover:text-[#F7F2E8] disabled:opacity-35"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Zoom & Drag Image Frame */}
              <div
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerLeave={onPointerUp}
                onWheel={(e) => {
                  if (e.deltaY < 0) handleZoomIn();
                  else handleZoomOut();
                }}
                onDoubleClick={() => (zoom > 1 ? handleReset() : handleZoomIn())}
                className={`relative flex max-h-[72vh] min-h-[300px] w-full items-center justify-center overflow-hidden rounded-xl bg-[#EFE8DA] select-none touch-none ${
                  zoom > 1 ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-zoom-in'
                }`}
              >
                <img
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  draggable={false}
                  style={{
                    transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                    transition: isDragging
                      ? 'none'
                      : 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                  className="max-h-[72vh] w-full object-contain"
                />
              </div>

              {/* Clean Cream Footer Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-3 pt-3.5 pb-1">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#14769B]">
                    {lightboxItem.category}
                  </p>
                  <p className="font-serif text-xl text-[#2C2A27] sm:text-2xl">
                    {lightboxItem.title}
                  </p>
                </div>
                <Link
                  to={`/contact?category=Home%20Interiors&design=${encodeURIComponent(
                    lightboxItem.title,
                  )}`}
                  className="rounded-full bg-[#14769B] px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#F7F2E8] transition-colors hover:bg-[#0E4F69]"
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
