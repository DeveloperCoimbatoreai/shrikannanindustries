import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useAboutViewModel } from '../../viewmodels/useAboutViewModel';
import { PageShell, Reveal, EASE_EDITORIAL } from '../components/MotionPrimitives';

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

export default function AboutView() {
  const {
    copy,
    storySlides,
    currentStory,
    activeStoryIndex,
    setActiveStoryIndex,
    processSteps,
    coreValues,
    activePrincipleIndex,
    setActivePrincipleIndex,
    activePrinciple,
  } = useAboutViewModel();

  return (
    <PageShell>
      {/* Page Hero — Sticky Stacking Layer */}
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
              {copy.eyebrow}
            </p>
            <h1 className="mt-3 max-w-3xl font-serif text-5xl font-medium leading-[1.08] text-[#14769B] md:text-6xl">
              {copy.title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#5C564E] md:text-lg">
              {copy.intro}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Auto-Switching Story Showcase — Overlaps Hero on Scroll */}
      <section className="relative z-20 rounded-t-3xl border-y border-[#2C2A27]/10 bg-[#EFE8DA] py-20 shadow-[0_-24px_60px_rgba(44,42,39,0.12)] md:py-24">
        <div className="rj-container">
          <div className="grid items-center gap-12 md:grid-cols-12">
            <div className="md:col-span-6">
              <div className="overflow-hidden rounded-2xl bg-[#F7F2E8] p-2.5 shadow-[0_24px_60px_rgba(44,42,39,0.09)]">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#EFE8DA]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentStory.image}
                      src={currentStory.image}
                      alt={currentStory.alt}
                      initial={{ opacity: 0, scale: 1.07 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
                      className="catalogue-img h-full w-full object-cover"
                    />
                  </AnimatePresence>
                </div>
              </div>
            </div>

            <div className="md:col-span-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`text-${activeStoryIndex}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#14769B]">
                    {currentStory.eyebrow}
                  </p>
                  <h2 className="mt-2 min-h-[2.6em] font-serif text-3xl font-medium leading-tight text-[#0E4F69] sm:text-4xl">
                    <TypewriterText text={currentStory.title} speed={30} />
                  </h2>
                  <p className="mt-4 min-h-[4.8em] text-sm leading-relaxed text-[#5C564E] md:text-base">
                    <TypewriterText text={currentStory.body} speed={14} />
                  </p>
                </motion.div>
              </AnimatePresence>

              <ul className="mt-6 space-y-2.5 text-sm text-[#2C2A27]">
                {[
                  '100% factory-made custom sizes',
                  'Your choice of colours, laminates & raw materials',
                  'Direct factory pricing & installation across South India',
                ].map((pt) => (
                  <li key={pt} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#14769B]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex items-center gap-2">
                {storySlides.map((slide, idx) => (
                  <button
                    key={slide.title}
                    type="button"
                    onClick={() => setActiveStoryIndex(idx)}
                    aria-label={`View slide ${idx + 1}: ${slide.title}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === activeStoryIndex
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

      {/* How We Work — Stacking Cards under Left Intro + Seamless Right Photo */}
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
            <Reveal className="mb-12">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D93829]">
                {copy.processEyebrow}
              </p>
              <h2 className="mt-2 font-serif text-4xl font-medium leading-tight text-[#14769B] md:text-5xl">
                {copy.processTitle}
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-[#2C2A27]/85 md:text-base">
                {copy.processBody}
              </p>
            </Reveal>

            <div className="space-y-6">
              {processSteps.map((item, idx) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.65, delay: idx * 0.05, ease: EASE_EDITORIAL }}
                  style={{ top: `${104 + idx * 24}px` }}
                  className="sticky rounded-3xl border border-[#2C2A27]/12 bg-[#F7F2E8]/96 p-7 shadow-[0_24px_60px_rgba(44,42,39,0.1)] backdrop-blur-md md:p-9"
                >
                  <h3 className="font-serif text-2xl font-medium text-[#0E4F69] md:text-3xl">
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
              {copy.principlesEyebrow}
            </p>
            <h2 className="mt-2 font-serif text-4xl font-medium text-[#14769B] md:text-5xl">
              {copy.principlesTitle}
            </h2>
          </Reveal>

          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <div className="overflow-hidden rounded-2xl bg-[#F7F2E8] p-2.5 shadow-[0_24px_60px_rgba(44,42,39,0.09)]">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#EFE8DA] lg:aspect-[4/4.6]">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={activePrinciple.image}
                        src={activePrinciple.image}
                        alt={activePrinciple.title}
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

            <div className="divide-y divide-[#2C2A27]/12 border-y border-[#2C2A27]/12 lg:col-span-7">
              {coreValues.map((val, idx) => {
                const isActive = idx === activePrincipleIndex;
                return (
                  <motion.div
                    key={val.title}
                    onViewportEnter={() => setActivePrincipleIndex(idx)}
                    viewport={{ amount: 0.55 }}
                    onClick={() => setActivePrincipleIndex(idx)}
                    className={`cursor-pointer py-10 transition-opacity duration-300 md:py-14 ${
                      isActive ? 'opacity-100' : 'opacity-50 hover:opacity-80'
                    }`}
                  >
                    <div>
                      <h3 className="font-serif text-2xl font-medium text-[#0E4F69] md:text-3xl">
                        {val.title}
                      </h3>
                      <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#5C564E] md:text-base">
                        {val.body}
                      </p>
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
              {copy.ctaLabel}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
