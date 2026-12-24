import { useState, useEffect } from 'react';
import {
  ABOUT_COPY,
  STORY_SLIDES,
  PROCESS_STEPS,
  CORE_VALUES,
} from '../models/aboutModel';

export function useAboutViewModel() {
  const [activeStoryIndex, setActiveStoryIndex] = useState(0);
  const [activePrincipleIndex, setActivePrincipleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStoryIndex((prev) => (prev + 1) % STORY_SLIDES.length);
    }, 5200);
    return () => clearInterval(interval);
  }, []);

  return {
    copy: ABOUT_COPY,
    storySlides: STORY_SLIDES,
    currentStory: STORY_SLIDES[activeStoryIndex],
    activeStoryIndex,
    setActiveStoryIndex,
    processSteps: PROCESS_STEPS,
    coreValues: CORE_VALUES,
    activePrincipleIndex,
    setActivePrincipleIndex,
    activePrinciple: CORE_VALUES[activePrincipleIndex],
  };
}
