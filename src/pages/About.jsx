import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PageShell, Reveal, EASE_EDITORIAL } from '../components/MotionPrimitives';

const STORY_SLIDES = [
  {
    eyebrow: 'Two Units, One Standard',
    title: 'Shri Kannan Industries & K Associates Interior',
    body: 'With over 25 years of hands-on manufacturing experience, we specialize in durable, factory-made wooden furniture and custom interiors for offices, institutions, and residences.',
    image: '/images/interior/2.jpg',
    alt: 'Custom shelving and joinery by K Associates Interior',
  },
  {
    eyebrow: 'Corporate Architecture',
    title: 'Executive Boardrooms & Modern Workstations',
    body: 'From reception counters to 14-seater conference tables, every commercial piece is engineered for ergonomic poise, concealed cabling, and daily durability.',
    image: '/images/office/6.jpg',
    alt: 'Executive conference boardroom table',
  },
  {
    eyebrow: 'Culinary Spaces',
    title: 'Warm Teak & Matte Modular Kitchens',
    body: 'Tailored cabinetry, soft-close hardware, and moisture-resistant core boards crafted in our South India facility to match your exact floor plan.',
    image: '/images/interior/5.jpg',
    alt: 'Modular kitchen interior finish',
  },
  {
    eyebrow: 'Bespoke Living',
    title: 'Floor-to-Ceiling Custom Wardrobes',
    body: 'Maximize every inch with dual-tone sliding and hinged wardrobes finished in customer-selected laminates, veneers, and refined architectural accents.',
    image: '/images/home/1.jpg',
    alt: 'Custom wooden wardrobe',
  },
  {
    eyebrow: 'Academic Institutions',
    title: 'Heavy-Duty School & College Systems',
    body: 'Trusted by campuses across South India for library reading carrels, laboratory benches, computer labs, and ergonomic student seating.',
    image: '/images/school/2.jpg',
    alt: 'Institutional library shelving and desks',
  },
  {
    eyebrow: 'Turnkey Interiors',
    title: 'Luxury Is When It Seems Flawless',
    body: 'Our in-house team manages design consultation, material selection, factory fabrication, quality inspection, and clean on-site installation.',
    image: '/images/interior/1.jpg',
    alt: 'Turnkey living room and partition interior',
  },
];

const TIMELINE = [
  {
    step: '01',
    title: 'Consultation & Selection',
    description:
      'Share your floor plan or reference ideas. Choose exact dimensions, wood veneers, matte laminates, core boards, and colour accents.',
  },
  {
    step: '02',
    title: 'Precision Factory Manufacturing',
    description:
      'Every component is precision-cut, laminated, edge-banded, and finished in-house at our South India manufacturing unit.',
  },
  {
    step: '03',
    title: 'Quality Check',
    description:
      'Rigorous inspection of joinery strength, edge-banding finish, hardware alignment, and surface durability before dispatch.',
  },
  {
    step: '04',
    title: 'Seamless Delivery & Installation',
    description:
      'On-time transport and clean, professional installation by our own team—so your space is ready to use effortlessly.',
  },
];

const VALUES = [
  {
    num: '01',
    title: 'Honesty in Materials',
    body: 'We never compromise on core boards, wood quality, or hardware brands. You always know exactly what goes into your furniture.',
    image: '/images/principles/01-materials.jpg',
  },
  {
    num: '02',
    title: 'Tailored Craftsmanship',
    body: 'No one-size-fits-all templates. Every desk, wardrobe, kitchen, and classroom bench is built around your room and daily workflow.',
    image: '/images/principles/02-craftsmanship.jpg',
  },
  {
    num: '03',
    title: 'Right Price for Right Quality',
    body: 'Direct factory production means you pay for enduring materials and skilled workmanship—never retail showroom markups.',
    image: '/images/principles/03-value.jpg',
  },
  {
    num: '04',
    title: 'Precision Engineering',
    body: 'Over 25 years of custom woodworking and interior expertise ensures tight joinery tolerances and rock-solid daily durability.',
    image: '/images/principles/04-precision.jpg',
  },
  {
    num: '05',
    title: 'On-Time Delivery & Installation',
    body: 'From our South India factory floor to your home or campus, our own trained team handles transport and clean installation.',
    image: '/images/principles/05-delivery.jpg',
  },
  {
    num: '06',
    title: 'Enduring Partnerships',
    body: 'We build lasting relationships with homeowners, architects, corporations, and educational institutions across South India.',
    image: '/images/principles/06-partnerships.jpg',
  },
];

function TypewriterText({ text, speed = 26, className = '' }) {
  const [displayed, setDisplayed] = useState('');

  useEffect(() => {
    setDisplayed('');
    let i = 0;
    const timer = setInterval(() => {
      i += 1;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) clearInterval(timer);
    }, speed);
    return () => clearInterval(timer);
  }, [text, speed]);

  return (
    <span className={className}>
      {displayed}
      {displayed.length < text.length && (
        <span className="ml-0.5 inline-block h-[0.9em] w-[2px] animate-pulse bg-[#14769B] align-middle" />
      )}
    </span>
  );
}

export default function About() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activePrinciple, setActivePrinciple] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % STORY_SLIDES.length);
    }, 5200);
    return () => clearInterval(interval);
  }, []);

  const current = STORY_SLIDES[activeIndex];

  return (
    <PageShell>
      {/* Page Hero — Seamless Full-Width Image + Smooth Cream Gradient on Left */}
      <section className="sticky top-0 z-10 overflow-hidden bg-[#F7F2E8] py-20 md:py-28">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src="/images/about-experience-bg.jpg"
            alt=""
            aria-hidden="true"
            decoding="async"
            className="h-full w-full scale-[1.14] origin-top-left object-cover object-center"
          />
          <div
            className="hidden md:block absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, #F7F2E8 0%, #F7F2E8 36%, rgba(247,242,232,0.82) 52%, rgba(247,242,232,0.15) 80%, rgba(247,242,232,0.04) 100%)',
            }}
          />
          <div
            className="md:hidden absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, #F7F2E8 0%, rgba(247,242,232,0.96) 55%, rgba(247,242,232,0.82) 100%)',
            }}
          />
        </div>
        <div className="rj-container relative z-10">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D93829]">
              Our Experience • Est. 25+ Years Ago
            </p>
            <h1 className="mt-3 max-w-3xl font-serif text-5xl font-medium leading-[1.08] text-[#14769B] md:text-6xl">
              Crafted in South India, Built for Generations.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#5C564E] md:text-lg">
              What began as a dedicated wooden furniture manufacturing unit at Shri
              Kannan Industries has grown into a full-spectrum furniture and turnkey
              interior studio—serving homes, corporate offices, schools, and colleges
              across South India.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Auto-Switching Story Showcase — Overlaps Hero on Scroll */}
      <section className="relative z-20 rounded-t-3xl border-y border-[#2C2A27]/10 bg-[#EFE8DA] py-20 shadow-[0_-24px_60px_rgba(44,42,39,0.12)] md:py-24">
        <div className="rj-container">
          <div className="grid items-center gap-12 md:grid-cols-12">
            {/* Animated Image Frame */}
            <div className="md:col-span-6">
              <div className="overflow-hidden rounded-2xl bg-[#F7F2E8] p-2.5 shadow-[0_24px_60px_rgba(44,42,39,0.09)]">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#EFE8DA]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={current.image}
                      src={current.image}
                      alt={current.alt}
                      initial={{ opacity: 0, scale: 1.07 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
                      className="catalogue-img h-full w-full object-cover"
                    />
                  </AnimatePresence>
                  <div className="absolute bottom-3 left-3 rounded-full bg-[#F7F2E8]/92 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0E4F69] backdrop-blur-sm">
                    0{activeIndex + 1} / 0{STORY_SLIDES.length}
                  </div>
                </div>
              </div>
            </div>

            {/* Animated Copy with Writing Effect */}
            <div className="md:col-span-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`text-${activeIndex}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#14769B]">
                    {current.eyebrow}
                  </p>
                  <h2 className="mt-2 min-h-[2.6em] font-serif text-3xl font-medium leading-tight text-[#0E4F69] sm:text-4xl">
                    <TypewriterText text={current.title} speed={30} />
                  </h2>
                  <p className="mt-4 min-h-[4.8em] text-sm leading-relaxed text-[#5C564E] md:text-base">
                    <TypewriterText text={current.body} speed={14} />
                  </p>
                </motion.div>
              </AnimatePresence>

              <ul className="mt-6 space-y-2.5 text-sm text-[#2C2A27]">
                {[
                  '100% factory-made custom dimensions',
                  'Customer-selected colours, laminates & raw materials',
                  'Direct factory pricing & installation across South India',
                ].map((pt) => (
                  <li key={pt} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#14769B]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              {/* Slide Progress Controls */}
              <div className="mt-8 flex items-center gap-2">
                {STORY_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.title}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View slide ${idx + 1}: ${slide.title}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === activeIndex
                        ? 'w-9 bg-[#14769B]'
                        : 'w-2.5 bg-[#2C2A27]/20 hover:bg-[#14769B]/50'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Factory Advantage — Seamless Full-Width Image + Smooth Cream Gradient on Left */}
      <section className="relative z-20 border-b border-[#2C2A27]/10 bg-[#F7F2E8] py-24 md:py-32">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src="/images/factory-advantage-bg.jpg"
            alt=""
            aria-hidden="true"
            decoding="async"
            loading="lazy"
            className="h-full w-full scale-[1.14] origin-top-left object-cover object-center"
          />
          <div
            className="hidden md:block absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, #F7F2E8 0%, #F7F2E8 36%, rgba(247,242,232,0.82) 52%, rgba(247,242,232,0.15) 80%, rgba(247,242,232,0.04) 100%)',
            }}
          />
          <div
            className="md:hidden absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, #F7F2E8 0%, rgba(247,242,232,0.96) 55%, rgba(247,242,232,0.82) 100%)',
            }}
          />
        </div>

        <div className="rj-container relative z-10">
          <div className="max-w-xl">
            {/* Editorial Intro — Top Left */}
            <Reveal className="mb-12">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D93829]">
                The Factory Advantage
              </p>
              <h2 className="mt-2 font-serif text-4xl font-medium leading-tight text-[#14769B] md:text-5xl">
                From Idea to Installation
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-[#2C2A27]/85 md:text-base">
                Every custom piece moves through four disciplined stages inside our
                manufacturing unit—ensuring precision fit, honest materials, and
                effortless handover.
              </p>
            </Reveal>

            {/* Stacking / Overlapping Step Cards — Directly Under Intro on Left */}
            <div className="space-y-6">
              {TIMELINE.map((item, idx) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.65, delay: idx * 0.05, ease: EASE_EDITORIAL }}
                  style={{ top: `${104 + idx * 24}px` }}
                  className="sticky rounded-3xl border border-[#2C2A27]/12 bg-[#F7F2E8]/96 p-7 shadow-[0_24px_60px_rgba(44,42,39,0.1)] backdrop-blur-md md:p-9"
                >
                  <span className="font-serif text-4xl font-semibold text-[#14769B]/40">
                    {item.step}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl font-medium text-[#0E4F69] md:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5C564E] md:text-base">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Values — Sticky Split-Screen with Scroll-Synced Visual Swap */}
      <section className="relative z-20 border-t border-[#2C2A27]/10 bg-[#EFE8DA] py-20 md:py-28">
        <div className="rj-container">
          <Reveal className="mb-14 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D93829]">
              Our Principles
            </p>
            <h2 className="mt-2 font-serif text-4xl font-medium text-[#14769B] md:text-5xl">
              Core Values
            </h2>
          </Reveal>

          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Sticky Visual Frame (Clean — no Principle 06/06 overlay) */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <div className="overflow-hidden rounded-2xl bg-[#F7F2E8] p-2.5 shadow-[0_24px_60px_rgba(44,42,39,0.09)]">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#EFE8DA] lg:aspect-[4/4.6]">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={VALUES[activePrinciple].image}
                        src={VALUES[activePrinciple].image}
                        alt={VALUES[activePrinciple].title}
                        initial={{ opacity: 0, scale: 1.07 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
                        className="catalogue-img h-full w-full object-cover"
                      />
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>

            {/* Scroll-Synced Principles List */}
            <div className="divide-y divide-[#2C2A27]/12 border-y border-[#2C2A27]/12 lg:col-span-7">
              {VALUES.map((val, idx) => {
                const isActive = idx === activePrinciple;
                return (
                  <motion.div
                    key={val.title}
                    onViewportEnter={() => setActivePrinciple(idx)}
                    viewport={{ amount: 0.55 }}
                    onClick={() => setActivePrinciple(idx)}
                    className={`cursor-pointer py-10 transition-opacity duration-300 md:py-14 ${
                      isActive ? 'opacity-100' : 'opacity-50 hover:opacity-80'
                    }`}
                  >
                    <div className="flex items-start gap-6">
                      <span
                        className={`font-serif text-3xl font-semibold transition-colors md:text-4xl ${
                          isActive ? 'text-[#14769B]' : 'text-[#2C2A27]/30'
                        }`}
                      >
                        {val.num}
                      </span>
                      <div>
                        <h3 className="font-serif text-2xl font-medium text-[#0E4F69] md:text-3xl">
                          {val.title}
                        </h3>
                        <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#5C564E] md:text-base">
                          {val.body}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <Reveal className="mt-16 text-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#14769B] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#F7F2E8] transition-colors hover:bg-[#0E4F69]"
            >
              Visit Our Factory
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
