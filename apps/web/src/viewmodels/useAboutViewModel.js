import { useState, useEffect } from 'react';
import { apiClient, resolveImageUrl } from '@kannan/database';
import {
  ABOUT_COPY,
  STORY_SLIDES,
  PROCESS_STEPS,
  CORE_VALUES,
} from '../models/aboutModel';

const DEFAULT_HIGHLIGHTS = [
  '100% factory-made custom sizes',
  'Your choice of colours, laminates & raw materials',
  'Direct factory pricing & installation across South India',
];

export function useAboutViewModel() {
  const [activeStoryIndex, setActiveStoryIndex] = useState(0);
  const [activePrincipleIndex, setActivePrincipleIndex] = useState(0);

  const [copy, setCopy] = useState({
    ...ABOUT_COPY,
    heroBgImage: '/images/about-experience-bg.jpg',
    processBgImage: '/images/factory-advantage-bg.jpg',
    ctaLink: '/contact',
  });
  const [storyHighlights, setStoryHighlights] = useState(DEFAULT_HIGHLIGHTS);
  const [storySlides, setStorySlides] = useState(STORY_SLIDES);
  const [processSteps, setProcessSteps] = useState(PROCESS_STEPS);
  const [coreValues, setCoreValues] = useState(CORE_VALUES);

  useEffect(() => {
    let active = true;
    apiClient
      .getAbout()
      .then((data) => {
        if (!active || !data) return;
        setCopy({
          eyebrow: data.hero_eyebrow || ABOUT_COPY.eyebrow,
          title: data.hero_title || ABOUT_COPY.title,
          intro: data.hero_intro || ABOUT_COPY.intro,
          heroBgImage: resolveImageUrl(data.hero_bg_image_url) || '/images/about-experience-bg.jpg',
          processEyebrow: data.process_eyebrow || ABOUT_COPY.processEyebrow,
          processTitle: data.process_title || ABOUT_COPY.processTitle,
          processBody: data.process_body || ABOUT_COPY.processBody,
          processBgImage:
            resolveImageUrl(data.process_bg_image_url) || '/images/factory-advantage-bg.jpg',
          principlesEyebrow: data.principles_eyebrow || ABOUT_COPY.principlesEyebrow,
          principlesTitle: data.principles_title || ABOUT_COPY.principlesTitle,
          ctaLabel: data.cta_label || ABOUT_COPY.ctaLabel,
          ctaLink: data.cta_link || '/contact',
        });

        if (Array.isArray(data.story_highlights) && data.story_highlights.length) {
          setStoryHighlights(data.story_highlights.filter((h) => h?.trim()));
        }

        if (Array.isArray(data.story_slides)) {
          const activeSlides = data.story_slides
            .filter((s) => s.is_active !== false)
            .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
            .map((s) => ({
              id: s.id,
              eyebrow: s.eyebrow || '',
              title: s.title || '',
              body: s.body || '',
              image: resolveImageUrl(s.image_url) || '/images/interior/2.jpg',
              alt: s.alt_text || s.title || '',
            }));
          if (activeSlides.length) setStorySlides(activeSlides);
        }

        if (Array.isArray(data.process_steps)) {
          const activeSteps = data.process_steps
            .filter((s) => s.is_active !== false)
            .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
            .map((s, idx) => ({
              step: String(idx + 1).padStart(2, '0'),
              id: s.id,
              title: s.title || '',
              description: s.description || '',
            }));
          if (activeSteps.length) setProcessSteps(activeSteps);
        }

        if (Array.isArray(data.core_values)) {
          const activeVals = data.core_values
            .filter((v) => v.is_active !== false)
            .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
            .map((v, idx) => ({
              num: String(idx + 1).padStart(2, '0'),
              id: v.id,
              title: v.title || '',
              body: v.body || '',
              image: resolveImageUrl(v.image_url) || '/images/principles/01-materials.jpg',
            }));
          if (activeVals.length) setCoreValues(activeVals);
        }
      })
      .catch(() => {
        // Silently fall back to static model
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (storySlides.length <= 1) return undefined;
    const interval = setInterval(() => {
      setActiveStoryIndex((prev) => (prev + 1) % storySlides.length);
    }, 5200);
    return () => clearInterval(interval);
  }, [storySlides.length]);

  const safeStoryIdx = activeStoryIndex % Math.max(storySlides.length, 1);
  const safePrincipleIdx = activePrincipleIndex % Math.max(coreValues.length, 1);

  return {
    copy,
    storyHighlights,
    storySlides,
    currentStory: storySlides[safeStoryIdx] || STORY_SLIDES[0],
    activeStoryIndex: safeStoryIdx,
    setActiveStoryIndex,
    processSteps,
    coreValues,
    activePrincipleIndex: safePrincipleIdx,
    setActivePrincipleIndex,
    activePrinciple: coreValues[safePrincipleIdx] || CORE_VALUES[0],
  };
}
