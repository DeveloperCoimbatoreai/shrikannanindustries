import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, ZoomIn, ZoomOut, RotateCcw, Maximize2 } from 'lucide-react';
import { useCommercialViewModel } from '../../viewmodels/useCommercialViewModel';
import { PageShell, Reveal, EASE_EDITORIAL } from '../components/MotionPrimitives';

export default function CommercialView() {
  const {
    categories,
    activeTab,
    selectTab,
    filteredItems,
    selectedProduct,
    openViewer,
    closeViewer,
    zoom,
    pan,
    isDragging,
    handleZoomIn,
    handleZoomOut,
    handleReset,
    onPointerDown,
    onPointerMove,
    onPointerUp,
  } = useCommercialViewModel();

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
            Factory-made office workstations, reception desks, conference tables, school
            and college benches, library shelves, and comfortable chairs—all made to your
            size, colour, and choice of materials.
          </p>
        </Reveal>

        {/* Filter Tabs */}
        <div className="mt-10 flex flex-wrap gap-2.5 border-b border-[#2C2A27]/10 pb-6">
          {categories.map((cat) => {
            const isActive = activeTab === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => selectTab(cat)}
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
            {filteredItems.map((item) => (
              <motion.article
                layout
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.42, ease: EASE_EDITORIAL }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#2C2A27]/10 bg-[#EFE8DA]/75 p-2 sm:p-3 transition-shadow duration-300 hover:shadow-[0_18px_45px_rgba(44,42,39,0.08)]"
              >
                <button
                  type="button"
                  onClick={() => openViewer(item)}
                  className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F7F2E8] text-left focus:outline-none"
                  aria-label={`View ${item.title} full screen`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="catalogue-img h-full w-full object-cover"
                  />
                  <span className="absolute top-2.5 left-2.5 rounded-full bg-[#F7F2E8]/92 px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#0E4F69] backdrop-blur-sm sm:top-3 sm:left-3 sm:px-3 sm:py-1 sm:text-[10px]">
                    {item.tag}
                  </span>
                  <span className="absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#2C2A27]/70 text-[#F7F2E8] opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                </button>

                <div className="flex flex-1 flex-col px-1.5 pt-4 pb-1.5 sm:px-2 sm:pt-5 sm:pb-2">
                  <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#14769B] sm:text-[11px]">
                    {item.category}
                  </p>
                  <h2 className="mt-1 font-serif text-lg font-medium text-[#2C2A27] sm:text-2xl">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-[#5C564E] sm:mt-2 sm:text-sm">
                    {item.description}
                  </p>
                  <div className="mt-4 border-t border-[#2C2A27]/8 pt-3 sm:mt-5 sm:pt-4">
                    <Link
                      to={`/contact?category=${encodeURIComponent(
                        item.category,
                      )}&design=${encodeURIComponent(item.title)}`}
                      className="inline-flex w-full items-center justify-between rounded-full bg-[#F7F2E8] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#0E4F69] transition-colors duration-300 hover:bg-[#14769B] hover:text-[#F7F2E8] sm:px-4 sm:py-2.5 sm:text-xs sm:tracking-[0.12em]"
                    >
                      Customize
                      <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Zoomable Product Lightbox — Styled Consistently with Home Interiors */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeViewer}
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
                onClick={closeViewer}
                aria-label="Close product viewer"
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
                {zoom > 1 && (
                  <button
                    type="button"
                    onClick={handleReset}
                    aria-label="Reset zoom"
                    className="flex h-7 w-7 items-center justify-center rounded-full text-[#2C2A27] transition-colors hover:bg-[#14769B] hover:text-[#F7F2E8]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                )}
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
                  src={selectedProduct.image}
                  alt={selectedProduct.title}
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

              {/* Clean Cream Footer Bar (matches Home Interiors modal) */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-3 pt-3.5 pb-1">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#14769B]">
                    {selectedProduct.category}
                  </p>
                  <p className="font-serif text-xl text-[#2C2A27] sm:text-2xl">
                    {selectedProduct.title}
                  </p>
                </div>
                <Link
                  to={`/contact?category=${encodeURIComponent(
                    selectedProduct.category,
                  )}&design=${encodeURIComponent(selectedProduct.title)}`}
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
