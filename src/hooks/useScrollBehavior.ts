"use client";

import { useState, useEffect } from 'react';

interface ScrollBehaviorOptions {
  threshold?: number;
  hideOnScroll?: boolean;
}

export function useScrollBehavior(options: ScrollBehaviorOptions = {}) {
  const { threshold = 100, hideOnScroll = false } = options;
  const [scrollY, setScrollY] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isScrollingDown, setIsScrollingDown] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      setScrollY(currentScrollY);
      setIsScrolled(currentScrollY > threshold);
      
      if (hideOnScroll) {
        setIsScrollingDown(currentScrollY > lastScrollY && currentScrollY > threshold);
        setLastScrollY(currentScrollY);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [threshold, hideOnScroll, lastScrollY]);

  return {
    scrollY,
    isScrolled,
    isScrollingDown,
    isHeroVisible: scrollY < threshold * 2, // Hero visible until 2x threshold
    heroOpacity: Math.max(0, 1 - scrollY / (threshold * 2)), // Fade out gradually
    heroScale: Math.max(0.8, 1 - scrollY / (threshold * 4)), // Scale down gradually
  };
}
