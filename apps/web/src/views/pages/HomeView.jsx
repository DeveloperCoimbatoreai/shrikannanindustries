import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Factory,
  ShieldCheck,
  Truck,
  Award,
  Sparkles,
  CheckCircle2,
  Hammer,
  Star,
  X,
} from 'lucide-react';
import { apiClient } from '@kannan/database';
import { useHomeViewModel } from '../../viewmodels/useHomeViewModel';
import { PageShell, Reveal, EASE_EDITORIAL } from '../components/MotionPrimitives';
import WardrobeConfigurator from '../components/WardrobeConfigurator';

const ICON_MAP = {
  compass: Compass,
  factory: Factory,
  shield: ShieldCheck,
  truck: Truck,
  award: Award,
  sparkles: Sparkles,
  check: CheckCircle2,
  hammer: Hammer,
};

function FeedbackMessage({ text, onOpenModal }) {
  const [isClamped, setIsClamped] = useState(false);
  const pRef = useRef(null);

  useEffect(() => {
    const el = pRef.current;
    if (!el) return;
    setIsClamped(el.scrollHeight > el.clientHeight + 2);
  }, [text]);

  return (
    <div className="mt-4 min-w-0">
      <p
        ref={pRef}
        className="line-clamp-2 break-words [overflow-wrap:anywhere] text-sm leading-relaxed text-[#2C2A27]"
      >
        “{text}”
      </p>
      {isClamped && (
        <button
          type="button"
          onClick={onOpenModal}
          className="mt-1.5 text-xs font-semibold text-[#14769B] hover:underline"
        >
          ...more
        </button>
      )}
    </div>
  );
}

export default function HomeView() {
  const {
    heroRef,
    heroY,
    heroContentOpacity,
    heroSlide,
    setHeroSlide,
    heroSlides,
    currentSlide,
    copy,
    whySection,
    marqueeItems,
    collections,
    pillars,
  } = useHomeViewModel();

  const [feedbacks, setFeedbacks] = useState([]);
  const [selectedFeedback, setSelectedFeedback] = useState(null);
  const feedbackTrackRef = useRef(null);
  const feedbackPausedRef = useRef(false);

  useEffect(() => {
    const track = feedbackTrackRef.current;
    if (!track || feedbacks.length <= 1) return undefined;
    let rafId;
    const step = () => {
      if (!feedbackPausedRef.current) {
        track.scrollLeft += 0.7;
        const half = track.scrollWidth / 2;
        if (half > 0 && track.scrollLeft >= half) {
          track.scrollLeft -= half;
        }
      }
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [feedbacks.length]);

  useEffect(() => {
    let active = true;
    apiClient
      .getFeedbacks()
      .then((rows) => {
        if (active && Array.isArray(rows)) setFeedbacks(rows);
      })
      .catch(() => {});

    const onAdded = (e) => {
      if (e?.detail) {
        setFeedbacks((prev) => [e.detail, ...prev]);
      }
    };
    window.addEventListener('kannan:feedback-added', onAdded);
    return () => {
      active = false;
      window.removeEventListener('kannan:feedback-added', onAdded);
    };
  }, []);

  const titleLines = (currentSlide.title || 'Creating\nStyle & Comfort.').split('\n');

  return (
    <PageShell>
      {/* Dynamic Hero Image Carousel */}
      <section
        ref={heroRef}
        className="relative flex min-h-[calc(100svh-72px)] w-full items-start overflow-hidden bg-[#1E1C19]"
      >
        <motion.div
          style={{ y: heroY }}
          className="absolute inset-0 h-full w-full overflow-hidden"
        >
          <AnimatePresence initial={false} mode="sync">
            <motion.img
              key={currentSlide.id || currentSlide.image_url}
              src={currentSlide.image_url}
              alt={currentSlide.alt_text || 'Shri Kannan Industries'}
              initial={{ opacity: 0, scale: 1.15 }}
              animate={{ opacity: 1, scale: 1.12 }}
              exit={{ opacity: 0, scale: 1.11 }}
              transition={{ duration: 1.2, ease: EASE_EDITORIAL }}
              decoding="async"
              fetchPriority="high"
              className="catalogue-img absolute inset-0 h-full w-full origin-top-left object-cover object-center will-change-transform"
            />
          </AnimatePresence>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E1C19]/82 via-[#1E1C19]/35 to-[#1E1C19]/25" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1E1C19]/75 via-[#1E1C19]/25 to-transparent" />
        </motion.div>

        {/* Per-Slide Dynamic Hero Copy */}
        <motion.div
          style={{ opacity: heroContentOpacity }}
          className="rj-container relative z-10 pt-14 pb-20 md:pt-24 md:pb-24"
        >
          <div className="max-w-2xl text-left">
            <motion.h1
              key={`title-${currentSlide.id}`}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: EASE_EDITORIAL }}
              className="font-serif text-5xl font-medium italic leading-[1.08] tracking-[-0.01em] text-[#F7F2E8] sm:text-6xl lg:text-[5rem]"
            >
              {titleLines.map((line, i) => (
                <span key={i} className={`block ${i > 0 ? 'text-[#E9DFC9]' : ''}`}>
                  {line}
                </span>
              ))}
            </motion.h1>

            {currentSlide.description && (
              <motion.p
                key={`desc-${currentSlide.id}`}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.1, ease: EASE_EDITORIAL }}
                className="mt-6 max-w-lg text-base leading-relaxed text-[#F7F2E8]/90 sm:text-lg"
              >
                {currentSlide.description}
              </motion.p>
            )}

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.2, ease: EASE_EDITORIAL }}
              className="mt-9 flex flex-wrap items-center justify-start gap-5 md:gap-6"
            >
              {currentSlide.cta_label && (
                <Link
                  to={currentSlide.cta_link || '/commercial'}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#14769B] px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#F7F2E8] shadow-[0_12px_32px_rgba(20,118,155,0.35)] transition-all duration-300 hover:bg-[#0E4F69] hover:shadow-xl active:scale-[0.98]"
                >
                  {currentSlide.cta_label}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}

              {heroSlides.length > 1 && (
                <div className="flex items-center gap-2">
                  {heroSlides.map((slide, idx) => (
                    <button
                      key={slide.id || idx}
                      type="button"
                      onClick={() => setHeroSlide(idx)}
                      aria-label={`View hero slide ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all duration-500 ${
                        idx === heroSlide
                          ? 'w-8 bg-[#F7F2E8]'
                          : 'w-2 bg-[#F7F2E8]/40 hover:bg-[#F7F2E8]/75'
                      }`}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll Down Animated Indicator */}
        <motion.div
          style={{ opacity: heroContentOpacity }}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.45, ease: EASE_EDITORIAL }}
          className="pointer-events-none absolute right-6 bottom-8 z-10 flex flex-col items-center gap-3 md:right-[4%] md:bottom-12"
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#F7F2E8]/85 [writing-mode:vertical-rl]">
            Scroll Down
          </span>
          <div className="relative h-12 w-[1px] overflow-hidden bg-[#F7F2E8]/30">
            <motion.span
              animate={{ y: ['-100%', '100%'] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-x-0 top-0 h-1/2 bg-[#F7F2E8]"
            />
          </div>
        </motion.div>
      </section>

      {/* Brand Ethos Marquee */}
      <section className="overflow-hidden border-y border-[#2C2A27]/10 bg-[#EFE8DA] py-4">
        <div className="animate-marquee items-center gap-10">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-10 whitespace-nowrap">
              <span className="font-serif text-lg tracking-wide text-[#0E4F69] md:text-xl">
                {item}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#D93829]" />
            </div>
          ))}
        </div>
      </section>

      {/* Category Showcase */}
      <section className="rj-container py-20 md:py-28">
        <Reveal className="mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D93829]">
            {copy.collectionsEyebrow}
          </p>
          <h2 className="mt-2 font-serif text-4xl font-medium text-[#14769B] md:text-5xl">
            {copy.collectionsTitle}
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {collections.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 0.08} className={`${item.span} group`}>
              <Link
                to={item.to}
                className={`relative block overflow-hidden rounded-2xl bg-[#EFE8DA] shadow-[0_14px_40px_rgba(44,42,39,0.06)] ${item.height}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="catalogue-img h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2C2A27]/80 via-[#2C2A27]/20 to-transparent transition-opacity duration-500" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 md:p-8">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#F7F2E8]/80">
                      {item.subtitle}
                    </p>
                    <h3 className="mt-1.5 font-serif text-2xl font-medium text-[#F7F2E8] md:text-3xl">
                      {item.title}
                    </h3>
                  </div>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#F7F2E8]/40 bg-[#F7F2E8]/15 text-[#F7F2E8] backdrop-blur-sm transition-all duration-300 group-hover:border-[#14769B] group-hover:bg-[#14769B]">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Dynamic Why Choose Us & Pillars */}
      <section className="relative border-y border-[#2C2A27]/10 bg-[#EFE8DA] py-24 md:py-32">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {whySection.background_image_url && (
            <img
              src={whySection.background_image_url}
              alt={whySection.background_alt_text || ''}
              aria-hidden="true"
              decoding="async"
              loading="lazy"
              className="h-full w-full -scale-x-100 object-cover object-center"
            />
          )}
          <div
            className="hidden md:block absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, #EFE8DA 0%, #EFE8DA 36%, rgba(239,232,218,0.84) 52%, rgba(239,232,218,0.16) 80%, rgba(239,232,218,0.04) 100%)',
            }}
          />
          <div
            className="md:hidden absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, #EFE8DA 0%, rgba(239,232,218,0.96) 55%, rgba(239,232,218,0.82) 100%)',
            }}
          />
        </div>

        <div className="rj-container relative z-10">
          <div className="max-w-xl">
            <Reveal className="mb-12">
              {whySection.eyebrow_text && (
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D93829]">
                  {whySection.eyebrow_text}
                </p>
              )}
              <h2 className="mt-3 font-serif text-4xl font-medium leading-tight text-[#14769B] md:text-5xl">
                {whySection.heading}
              </h2>
              {whySection.description && (
                <p className="mt-5 text-sm leading-relaxed text-[#5C564E] md:text-base">
                  {whySection.description}
                </p>
              )}
              {whySection.cta_label && (
                <div className="mt-7">
                  <Link
                    to={whySection.cta_link || '/about'}
                    className="editorial-link text-xs font-semibold uppercase tracking-[0.16em] text-[#0E4F69]"
                  >
                    {whySection.cta_label}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              )}
            </Reveal>

            <div className="space-y-6">
              {pillars.map((card, idx) => {
                const Icon = ICON_MAP[card.icon_name] || Compass;
                return (
                  <motion.div
                    key={card.id || card.title}
                    initial={{ opacity: 0, y: 36 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.65, delay: idx * 0.06, ease: EASE_EDITORIAL }}
                    style={{ top: `${104 + idx * 24}px` }}
                    className="sticky rounded-3xl border border-[#2C2A27]/12 bg-[#F7F2E8]/96 p-7 shadow-[0_24px_60px_rgba(44,42,39,0.09)] backdrop-blur-md md:p-9"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EFE8DA] text-[#14769B]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5C564E]">
                          {card.pillar_label || `PILLAR 0${idx + 1}`}
                        </span>
                      </div>
                      <span className="font-serif text-4xl font-semibold text-[#14769B]">
                        {card.stat_value}
                      </span>
                    </div>
                    <h3 className="mt-6 font-serif text-2xl font-medium text-[#2C2A27] md:text-3xl">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#5C564E] md:text-base">
                      {card.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3D Interactive Wardrobe Configurator — Directly Under Factory-Direct Precision */}
      {whySection.show_wardrobe_configurator !== false && <WardrobeConfigurator />}

      {/* Featured Quote */}
      <section className="rj-container py-24 text-center md:py-32">
        <Reveal>
          <span className="inline-block h-[1px] w-16 bg-[#D93829]" />
          <blockquote className="mx-auto mt-8 max-w-4xl font-serif text-4xl font-normal italic leading-snug text-[#0E4F69] sm:text-5xl md:text-[3.5rem]">
            {copy.quoteText}
          </blockquote>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.26em] text-[#5C564E]">
            {copy.quoteAuthor}
          </p>
          <div className="mt-10">
            <Link
              to="/contact"
              className="editorial-link text-sm font-semibold uppercase tracking-[0.16em] text-[#14769B]"
            >
              {copy.quoteCta}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </section>

      {/* Thank You for Your Feedback — Right Above Footer */}
      {feedbacks.length > 0 && (
        <section className="overflow-hidden border-t border-[#2C2A27]/10 bg-[#EFE8DA]/60 py-20 md:py-24">
          <div className="rj-container">
            <Reveal className="mb-12 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D93829]">
                Customer Voices
              </p>
              <h2 className="mt-2 font-serif text-4xl font-medium text-[#14769B] md:text-5xl">
                Thank You for Your Feedback
              </h2>
            </Reveal>
          </div>

          <div
            ref={feedbackTrackRef}
            onMouseEnter={() => {
              feedbackPausedRef.current = true;
            }}
            onMouseLeave={() => {
              feedbackPausedRef.current = false;
            }}
            onTouchStart={() => {
              feedbackPausedRef.current = true;
            }}
            onTouchEnd={() => {
              feedbackPausedRef.current = false;
            }}
            className="flex gap-5 overflow-x-auto px-5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:px-10"
          >
            {(feedbacks.length > 1 ? [...feedbacks, ...feedbacks] : feedbacks).map(
              (fb, idx) => (
                <div
                  key={`${fb.id ?? 'fb'}-${idx}`}
                  className="flex w-[285px] shrink-0 flex-col justify-between overflow-hidden rounded-2xl border border-[#2C2A27]/10 bg-[#F7F2E8] p-6 shadow-[0_12px_32px_rgba(44,42,39,0.05)] sm:w-[340px]"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className={`h-4 w-4 ${
                            s <= (fb.rating || 5)
                              ? 'fill-[#D93829] text-[#D93829]'
                              : 'text-[#2C2A27]/20'
                          }`}
                        />
                      ))}
                    </div>
                    <FeedbackMessage
                      text={fb.message}
                      onOpenModal={() => setSelectedFeedback(fb)}
                    />
                  </div>
                  <p className="mt-5 truncate border-t border-[#2C2A27]/10 pt-3.5 font-serif text-lg font-medium text-[#0E4F69]">
                    {fb.name}
                  </p>
                </div>
              ),
            )}
          </div>
        </section>
      )}

      {/* Full Feedback Modal — Matches Image Enquiry Card Style */}
      <AnimatePresence>
        {selectedFeedback && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedFeedback(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#2C2A27]/85 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#2C2A27]/12 bg-[#F7F2E8] p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedFeedback(null)}
                aria-label="Close feedback"
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#EFE8DA] text-[#2C2A27] transition-colors hover:bg-[#14769B] hover:text-[#F7F2E8]"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D93829]">
                Customer Feedback
              </p>

              <div className="mt-3 flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    className={`h-5 w-5 ${
                      s <= (selectedFeedback.rating || 5)
                        ? 'fill-[#D93829] text-[#D93829]'
                        : 'text-[#2C2A27]/20'
                    }`}
                  />
                ))}
              </div>

              <p className="mt-5 break-words [overflow-wrap:anywhere] whitespace-pre-line text-base leading-relaxed text-[#2C2A27]">
                “{selectedFeedback.message}”
              </p>

              <div className="mt-6 flex items-center justify-between border-t border-[#2C2A27]/10 pt-4">
                <p className="break-words [overflow-wrap:anywhere] font-serif text-xl font-medium text-[#0E4F69]">
                  {selectedFeedback.name}
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedFeedback(null)}
                  className="rounded-full bg-[#14769B] px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F2E8] hover:bg-[#0E4F69]"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageShell>
  );
}
