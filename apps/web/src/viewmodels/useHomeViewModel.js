import { useRef, useState, useEffect } from 'react';
import { useScroll, useTransform } from 'framer-motion';
import {
  apiClient,
  resolveImageUrl,
  SEED_HERO_SLIDES,
  SEED_WHY_CHOOSE_US,
  SEED_PILLARS,
} from '@kannan/database';
import { MARQUEE_ITEMS } from '../models/brandModel';
import { HOME_COPY, SPACE_COLLECTIONS } from '../models/homeModel';

export function useHomeViewModel() {
  const heroRef = useRef(null);
  const [heroSlides, setHeroSlides] = useState(SEED_HERO_SLIDES);
  const [heroSlide, setHeroSlide] = useState(0);
  const [whySection, setWhySection] = useState(SEED_WHY_CHOOSE_US);
  const [pillars, setPillars] = useState(SEED_PILLARS);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const heroContentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  useEffect(() => {
    let active = true;
    Promise.all([apiClient.getHeroSlides(), apiClient.getWhyChooseUs()])
      .then(([slides, whyData]) => {
        if (!active) return;
        if (Array.isArray(slides)) {
          const activeSlides = slides
            .filter((s) => s.is_active !== false)
            .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
            .map((s) => ({ ...s, image_url: resolveImageUrl(s.image_url) }));
          if (activeSlides.length > 0) {
            setHeroSlides(activeSlides);
            setHeroSlide(0);
          }
        }
        if (whyData?.section) {
          setWhySection({
            ...whyData.section,
            background_image_url: resolveImageUrl(whyData.section.background_image_url),
          });
        }
        if (Array.isArray(whyData?.pillars)) {
          const activePillars = whyData.pillars
            .filter((p) => p.is_active !== false)
            .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
          setPillars(activePillars);
        }
      })
      .catch(() => {
        // Fallback silently to seeded defaults
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (heroSlides.length <= 1) return undefined;
    const timer = setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const safeIndex = heroSlide % Math.max(1, heroSlides.length);

  return {
    heroRef,
    heroY,
    heroContentOpacity,
    heroSlide: safeIndex,
    setHeroSlide,
    heroSlides,
    currentSlide: heroSlides[safeIndex] || SEED_HERO_SLIDES[0],
    copy: HOME_COPY,
    whySection,
    marqueeItems: MARQUEE_ITEMS,
    collections: SPACE_COLLECTIONS,
    pillars,
  };
}
