import { useRef, useState, useEffect } from 'react';
import { useScroll, useTransform } from 'framer-motion';
import { MARQUEE_ITEMS } from '../models/brandModel';
import {
  HERO_SLIDES,
  HOME_COPY,
  SPACE_COLLECTIONS,
  FACTORY_PILLARS,
} from '../models/homeModel';

export function useHomeViewModel() {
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

  return {
    heroRef,
    heroY,
    heroContentOpacity,
    heroSlide,
    setHeroSlide,
    heroSlides: HERO_SLIDES,
    currentSlide: HERO_SLIDES[heroSlide],
    copy: HOME_COPY,
    marqueeItems: MARQUEE_ITEMS,
    collections: SPACE_COLLECTIONS,
    pillars: FACTORY_PILLARS,
  };
}
