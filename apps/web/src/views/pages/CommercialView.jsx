import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Maximize2,
  ArrowUpDown,
  MoreHorizontal,
  Check,
} from 'lucide-react';
import { useCommercialViewModel } from '../../viewmodels/useCommercialViewModel';
import { PageShell, Reveal, EASE_EDITORIAL } from '../components/MotionPrimitives';

const getPlacementStyle = (placement) => {
  switch (placement) {
    case 'contain':
      return { objectFit: 'contain', objectPosition: 'center center' };
    case 'top':
      return { objectFit: 'cover', objectPosition: 'center top' };
    case 'bottom':
      return { objectFit: 'cover', objectPosition: 'center bottom' };
    case 'center':
    case 'cover':
    default:
      return { objectFit: 'cover', objectPosition: 'center center' };
  }
};

export default function CommercialView() {
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const {
    categories,
    activeTab,
    selectTab,
    sortOrder,
    setSortOrder,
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
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-crimson)]">
            Shri Kannan Industries Catalogue
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-5xl font-medium leading-[1.08] text-[var(--brand-primary)] md:text-6xl">
            Office &amp; Institutional Furniture
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-muted)]">
            Factory-made office workstations, reception desks, conference tables, school
            and college benches, library shelves, and comfortable chairs—all made to your
            size, colour, and choice of materials.
          </p>
        </Reveal>

        {/* Mobile App-Style Compact Bar with Ellipsis Pop-up */}
        <div className="mt-7 flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 sm:hidden">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
              {sortOrder === 'newest' ? 'Newest First' : 'Oldest First'}
            </p>
            <p className="truncate font-serif text-lg font-medium text-[var(--brand-primary)]">
              {activeTab}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setMobileFilterOpen(true)}
            aria-label="Open categories and sort options"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--brand-primary)] shadow-sm active:scale-95"
          >
            <MoreHorizontal className="h-5 w-5" />
          </button>
        </div>

        {/* Mobile Bottom-Sheet Filter & Sort Pop-up */}
        <AnimatePresence>
          {mobileFilterOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFilterOpen(false)}
              className="fixed inset-0 z-[90] flex items-end bg-black/55 backdrop-blur-xs sm:hidden"
            >
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
                onClick={(e) => e.stopPropagation()}
                className="w-full rounded-t-3xl border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] px-5 pt-4 pb-8 shadow-2xl"
              >
                <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-[var(--border-subtle)]" />
                <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)]">
                  <p className="font-serif text-xl font-medium text-[var(--text-primary)]">
                    Filter &amp; Sort
                  </p>
                  <button
                    type="button"
                    onClick={() => setMobileFilterOpen(false)}
                    className="rounded-full p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-surface)]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Sort Options */}
                <div className="mt-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
                    Sort By
                  </p>
                  <div className="mt-2 grid grid-cols-2 gap-2.5">
                    {[
                      { value: 'newest', label: 'Newest First' },
                      { value: 'oldest', label: 'Oldest First' },
                    ].map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setSortOrder(opt.value)}
                        className={`rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition-colors ${
                          sortOrder === opt.value
                            ? 'border-[var(--brand-primary)] bg-[var(--brand-primary)] text-[#F7F2E8]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Categories */}
                <div className="mt-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
                    Categories
                  </p>
                  <div className="mt-2 max-h-[40vh] space-y-1.5 overflow-y-auto">
                    {categories.map((cat) => {
                      const isActive = activeTab === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => {
                            selectTab(cat);
                            setMobileFilterOpen(false);
                          }}
                          className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                            isActive
                              ? 'bg-[var(--brand-primary)]/12 text-[var(--brand-primary)]'
                              : 'bg-[var(--bg-surface)]/70 text-[var(--text-primary)]'
                          }`}
                        >
                          <span>{cat}</span>
                          {isActive && <Check className="h-4 w-4 text-[var(--brand-primary)]" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Desktop Editorial Underline Filter Tabs + Sort Control */}
        <div className="mt-10 hidden border-b border-[var(--border-subtle)] sm:flex sm:items-end sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-7 gap-y-2.5">
            {categories.map((cat) => {
              const isActive = activeTab === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => selectTab(cat)}
                  className={`relative pb-3 text-xs font-semibold uppercase tracking-[0.18em] transition-colors duration-300 focus:outline-none focus-visible:text-[var(--brand-primary)] ${
                    isActive
                      ? 'text-[var(--brand-primary)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span className="relative z-10">{cat}</span>
                  {isActive && (
                    <motion.span
                      layoutId="commercial-underline"
                      transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                      className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[var(--brand-primary)]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2 pb-1 sm:pb-2.5">
            <ArrowUpDown className="h-3.5 w-3.5 text-[var(--text-muted)]" />
            <label htmlFor="catalogue-sort" className="sr-only">
              Sort products
            </label>
            <select
              id="catalogue-sort"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] outline-none transition-colors focus:border-[var(--brand-primary)] focus:ring-2 focus:ring-[var(--brand-primary)]/25"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
            </select>
          </div>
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
                className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 sm:p-3 transition-shadow duration-300 hover:shadow-[0_18px_45px_rgba(0,0,0,0.12)]"
              >
                <button
                  type="button"
                  onClick={() => openViewer(item)}
                  className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[var(--bg-primary)] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]"
                  aria-label={`View ${item.title} full screen`}
                >
                  <img
                    src={item.image}
                    alt={item.title || 'Product'}
                    loading="lazy"
                    decoding="async"
                    style={getPlacementStyle(item.imagePlacement)}
                    className="catalogue-img h-full w-full"
                  />
                  <span className="absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-lg bg-black/65 text-[#F7F2E8] opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                </button>

                <div className="flex flex-1 flex-col px-1.5 pt-3.5 pb-1.5 sm:px-2 sm:pt-4 sm:pb-2">
                  {((item.showCategoryText && item.category) ||
                    (item.showHeaderText && item.tag)) && (
                    <div className="mb-1 flex flex-wrap items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] sm:text-[11px]">
                      {item.showCategoryText && item.category && (
                        <span className="text-[var(--brand-primary)]">{item.category}</span>
                      )}
                      {item.showHeaderText && item.tag && (
                        <span className="ml-auto text-[var(--text-muted)]">{item.tag}</span>
                      )}
                    </div>
                  )}
                  {item.title && (
                    <h2 className="font-serif text-lg font-medium text-[var(--text-primary)] sm:text-2xl">
                      {item.title}
                    </h2>
                  )}
                  {item.description && (
                    <p className="mt-1.5 flex-1 text-xs leading-relaxed text-[var(--text-muted)] sm:mt-2 sm:text-sm">
                      {item.description}
                    </p>
                  )}
                  <div className="mt-4 border-t border-[var(--border-subtle)] pt-3 sm:mt-5 sm:pt-4">
                    <Link
                      to={`/contact?category=${encodeURIComponent(
                        item.category || '',
                      )}&design=${encodeURIComponent(item.title || '')}`}
                      className="inline-flex w-full items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--brand-primary)] transition-colors duration-300 hover:border-[var(--brand-primary)] hover:bg-[var(--brand-primary)] hover:text-[#F7F2E8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] sm:px-4 sm:py-2.5 sm:text-xs sm:tracking-[0.12em]"
                    >
                      Enquire
                      <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Zoomable Product Lightbox */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeViewer}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92vh] w-full max-w-4xl overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3 shadow-2xl"
            >
              <button
                type="button"
                onClick={closeViewer}
                aria-label="Close product viewer"
                className="absolute top-5 right-5 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)]/94 text-[var(--text-primary)] shadow hover:bg-[var(--brand-primary)] hover:text-[#F7F2E8]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="absolute top-5 left-5 z-20 flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)]/94 px-2.5 py-1.5 shadow backdrop-blur-sm">
                <button
                  type="button"
                  onClick={handleZoomOut}
                  disabled={zoom <= 1}
                  aria-label="Zoom out"
                  className="flex h-7 w-7 items-center justify-center rounded-full text-[var(--text-primary)] transition-colors hover:bg-[var(--brand-primary)] hover:text-[#F7F2E8] disabled:opacity-35"
                >
                  <ZoomOut className="h-3.5 w-3.5" />
                </button>
                <span className="min-w-[38px] text-center text-[11px] font-semibold tabular-nums text-[var(--brand-primary)]">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={handleZoomIn}
                  disabled={zoom >= 3}
                  aria-label="Zoom in"
                  className="flex h-7 w-7 items-center justify-center rounded-full text-[var(--text-primary)] transition-colors hover:bg-[var(--brand-primary)] hover:text-[#F7F2E8] disabled:opacity-35"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                </button>
                {zoom > 1 && (
                  <button
                    type="button"
                    onClick={handleReset}
                    aria-label="Reset zoom"
                    className="flex h-7 w-7 items-center justify-center rounded-full text-[var(--text-primary)] transition-colors hover:bg-[var(--brand-primary)] hover:text-[#F7F2E8]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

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
                className={`relative flex max-h-[72vh] min-h-[300px] w-full items-center justify-center overflow-hidden rounded-xl bg-[var(--bg-surface)] select-none touch-none ${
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

              <div className="flex flex-wrap items-center justify-between gap-3 px-3 pt-3.5 pb-1">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--brand-primary)]">
                    {selectedProduct.category}
                  </p>
                  <p className="font-serif text-xl text-[var(--text-primary)] sm:text-2xl">
                    {selectedProduct.title}
                  </p>
                </div>
                <Link
                  to={`/contact?category=${encodeURIComponent(
                    selectedProduct.category,
                  )}&design=${encodeURIComponent(selectedProduct.title)}`}
                  className="rounded-full bg-[var(--brand-primary)] px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#F7F2E8] transition-colors hover:bg-[var(--brand-deep)]"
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
