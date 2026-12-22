import { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Compass, Factory, ShieldCheck } from 'lucide-react';
import { PageShell, Reveal, EASE_EDITORIAL } from '../components/MotionPrimitives';
import { MARQUEE_ITEMS } from '../data/catalogue';

const PILLARS = [
  {
    title: 'Office Furniture',
    subtitle: 'Executive, Reception & Modular Workstations',
    image: '/images/office/6.jpg',
    to: '/commercial?tab=Office%20Furniture',
    span: 'md:col-span-7',
    height: 'h-[360px] md:h-[440px]',
  },
  {
    title: 'Home Furniture & Interiors',
    subtitle: 'Kitchens, Wardrobes, Cots & Turnkey Works',
    image: '/images/interior/1.jpg',
    to: '/home-interiors',
    span: 'md:col-span-5',
    height: 'h-[360px] md:h-[440px]',
  },
  {
    title: 'School & College Furniture',
    subtitle: 'Lab Benches, Desks & Library Systems',
    image: '/images/school/2.jpg',
    to: '/commercial?tab=School%20%26%20College',
    span: 'md:col-span-5',
    height: 'h-[320px] md:h-[380px]',
  },
  {
    title: 'Ergonomic Chairs',
    subtitle: 'Executive, Mesh, Visitor & Student Seating',
    image: '/images/school/5.jpg',
    to: '/commercial?tab=Chairs',
    span: 'md:col-span-7',
    height: 'h-[320px] md:h-[380px]',
  },
];

const STACKING_CARDS = [
  {
    num: '01',
    icon: Compass,
    stat: '100%',
    title: 'Custom Selection',
    description:
      'Every dimension, laminate shade, Malabar teak veneer, and powder-coated steel finish is tailored specifically to your room and taste.',
  },
  {
    num: '02',
    icon: Factory,
    stat: '25+',
    title: 'Years Factory Precision',
    description:
      'Engineered directly inside our Ganapathy, Coimbatore facility—eliminating middlemen and guaranteeing architectural-grade joinery.',
  },
  {
    num: '03',
    icon: ShieldCheck,
    stat: 'Direct',
    title: 'Right Price, Right Quality',
    description:
      'Honest raw materials and transparent factory-direct pricing backed by decades of residential, corporate, and institutional trust.',
  },
];

const HERO_SLIDES = [
  {
    src: '/images/hero-luxury.jpg',
    alt: 'Luxury bespoke wood and steel living lounge by Shri Kannan Industries',
  },
  {
    src: '/images/principles/05-delivery.jpg',
    alt: 'Modern executive office interior with custom teak and steel desk',
  },
  {
    src: '/images/principles/03-value.jpg',
    alt: 'Minimalist handcrafted solid teak dining and lounge interior',
  },
  {
    src: '/images/teak-finish-preview.jpg',
    alt: 'Bespoke Malabar teak handleless cabinetry and honed marble interior',
  },
];

export default function Home() {
  const heroRef = useRef(null);
  const [heroSlide, setHeroSlide] = useState(0);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const heroContentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5200);
    return () => clearInterval(timer);
  }, []);

  return (
    <PageShell>
      {/* Full-Viewport Responsive Hero Image Slider Section */}
      <section
        ref={heroRef}
        className="relative flex min-h-[100svh] w-full items-start overflow-hidden bg-[#1E1C19]"
      >
        {/* Full-bleed Sliding Ultra-4K Image Layer */}
        <motion.div
          style={{ y: heroY }}
          className="absolute inset-0 h-full w-full overflow-hidden"
        >
          <AnimatePresence initial={false} mode="sync">
            <motion.img
              key={HERO_SLIDES[heroSlide].src}
              src={HERO_SLIDES[heroSlide].src}
              alt={HERO_SLIDES[heroSlide].alt}
              initial={{ opacity: 0, scale: 1.045 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.995 }}
              transition={{ duration: 1.2, ease: EASE_EDITORIAL }}
              decoding="async"
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
            />
          </AnimatePresence>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E1C19]/82 via-[#1E1C19]/30 to-[#1E1C19]/15" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1E1C19]/70 via-[#1E1C19]/20 to-transparent" />
        </motion.div>

        {/* Hero Editorial Copy */}
        <motion.div
          style={{ opacity: heroContentOpacity }}
          className="rj-container relative z-10 pt-14 pb-20 md:pt-24 md:pb-24"
        >
          <div className="max-w-2xl text-left">
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: EASE_EDITORIAL }}
              className="font-serif text-5xl font-medium leading-[1.03] tracking-tight text-[#F7F2E8] sm:text-6xl lg:text-[5rem]"
            >
              Creating Style
              <span className="block italic text-[#E9DFC9]">&amp; Comfort.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.14, ease: EASE_EDITORIAL }}
              className="mt-6 max-w-lg text-base leading-relaxed text-[#F7F2E8]/85 sm:text-lg"
            >
              25+ Years of Factory-Made Custom Furniture &amp; Interiors in Coimbatore.
              Crafted in steel and wood—tailored in design, colour, and raw materials to
              fit your space flawlessly.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.26, ease: EASE_EDITORIAL }}
              className="mt-9 flex flex-wrap items-center justify-start gap-5 md:gap-6"
            >
              <Link
                to="/commercial"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#14769B] px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#F7F2E8] shadow-[0_12px_32px_rgba(20,118,155,0.35)] transition-all duration-300 hover:bg-[#0E4F69] hover:shadow-xl active:scale-[0.98]"
              >
                Explore Catalogue
                <ArrowRight className="h-4 w-4" />
              </Link>

              {/* Minimal Slide Indicator Dots */}
              <div className="flex items-center gap-2">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.src}
                    type="button"
                    onClick={() => setHeroSlide(idx)}
                    aria-label={`View hero slide ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      idx === heroSlide
                        ? 'w-9 bg-[#F7F2E8]'
                        : 'w-2.5 bg-[#F7F2E8]/40 hover:bg-[#F7F2E8]/75'
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll Down Animated Indicator (Bottom Right) */}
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
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-10 whitespace-nowrap">
              <span className="font-serif text-lg tracking-wide text-[#0E4F69] md:text-xl">
                {item}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#D93829]" />
            </div>
          ))}
        </div>
      </section>

      {/* Category Showcase (Asymmetric Grid) */}
      <section className="rj-container py-20 md:py-28">
        <Reveal className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D93829]">
              Our Collections
            </p>
            <h2 className="mt-2 font-serif text-4xl font-medium text-[#14769B] md:text-5xl">
              Four Pillars of Craft
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#5C564E]">
            From corporate boardrooms and academic institutions to complete residential
            interiors, every piece is engineered in our Ganapathy factory.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          {PILLARS.map((pillar, idx) => (
            <Reveal
              key={pillar.title}
              delay={idx * 0.08}
              className={`${pillar.span} group`}
            >
              <Link
                to={pillar.to}
                className={`relative block overflow-hidden rounded-2xl bg-[#EFE8DA] shadow-[0_14px_40px_rgba(44,42,39,0.06)] ${pillar.height}`}
              >
                <img
                  src={pillar.image}
                  alt={pillar.title}
                  loading="lazy"
                  className="catalogue-img h-full w-full object-cover group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2C2A27]/80 via-[#2C2A27]/20 to-transparent transition-opacity duration-500" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 md:p-8">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#F7F2E8]/80">
                      {pillar.subtitle}
                    </p>
                    <h3 className="mt-1.5 font-serif text-2xl font-medium text-[#F7F2E8] md:text-3xl">
                      {pillar.title}
                    </h3>
                  </div>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#F7F2E8]/40 bg-[#F7F2E8]/15 text-[#F7F2E8] backdrop-blur-sm transition-all duration-300 group-hover:bg-[#14769B] group-hover:border-[#14769B]">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Factory-Direct Precision — 4K Mid-Low Opacity BG + Stacking Cards */}
      <section className="relative border-y border-[#2C2A27]/10 bg-[#EFE8DA] py-24 md:py-32">
        {/* Background 4K Texture at 85% Opacity */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src="/images/factory-precision-bg.jpg"
            alt=""
            aria-hidden="true"
            decoding="async"
            loading="lazy"
            className="h-full w-full object-cover opacity-[0.85]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#EFE8DA]/50 via-[#EFE8DA]/25 to-[#EFE8DA]/55" />
        </div>

        <div className="rj-container relative z-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Sticky Editorial Intro */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D93829]">
                  Why Shri Kannan Industries
                </p>
                <h2 className="mt-3 font-serif text-4xl font-medium leading-tight text-[#14769B] md:text-5xl">
                  Factory-Direct Precision
                </h2>
                <p className="mt-5 max-w-md text-sm leading-relaxed text-[#5C564E] md:text-base">
                  Create beyond off-the-shelf furniture. Every piece is crafted inside
                  our Coimbatore factory to match your exact architecture, material
                  selection, and finish palette.
                </p>
                <div className="mt-8">
                  <Link
                    to="/about"
                    className="editorial-link text-xs font-semibold uppercase tracking-[0.16em] text-[#0E4F69]"
                  >
                    Discover Our Factory Process
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Stacking / Overlapping Cards */}
            <div className="space-y-8 lg:col-span-7">
              {STACKING_CARDS.map((card, idx) => {
                const Icon = card.icon;
                return (
                  <motion.div
                    key={card.title}
                    initial={{ opacity: 0, y: 36 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.65, delay: idx * 0.06, ease: EASE_EDITORIAL }}
                    style={{ top: `${108 + idx * 28}px` }}
                    className="sticky rounded-3xl border border-[#2C2A27]/12 bg-[#F7F2E8]/96 p-8 shadow-[0_24px_60px_rgba(44,42,39,0.09)] backdrop-blur-md md:p-10"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EFE8DA] text-[#14769B]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5C564E]">
                          Pillar {card.num}
                        </span>
                      </div>
                      <span className="font-serif text-4xl font-semibold text-[#14769B]">
                        {card.stat}
                      </span>
                    </div>
                    <h3 className="mt-7 font-serif text-3xl font-medium text-[#2C2A27]">
                      {card.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#5C564E] md:text-base">
                      {card.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Editorial Quote */}
      <section className="rj-container py-24 text-center md:py-32">
        <Reveal>
          <span className="inline-block h-[1px] w-16 bg-[#D93829]" />
          <blockquote className="mx-auto mt-8 max-w-4xl font-serif text-4xl font-normal italic leading-snug text-[#0E4F69] sm:text-5xl md:text-[3.5rem]">
            “Luxury is when it seems flawless.”
          </blockquote>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.26em] text-[#5C564E]">
            K Associates Interior — A Unit of Shri Kannan Industries
          </p>
          <div className="mt-10">
            <Link
              to="/contact"
              className="editorial-link text-sm font-semibold uppercase tracking-[0.16em] text-[#14769B]"
            >
              Start Your Custom Project
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </PageShell>
  );
}
