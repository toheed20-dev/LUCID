'use client';

import { useEffect } from 'react';
import { useLucidStore } from '@/lib/store/lucid-store';

/** Mirrors stored preferences onto <html> data attributes that globals.css reads. */
export function ThemeSync() {
  const { state } = useLucidStore();
  const { theme, accent, density, reduceMotion, showSourceDetails } = state.preferences;

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.dataset.accent = accent;
    root.dataset.density = density;
    root.dataset.motion = reduceMotion ? 'reduced' : 'full';
    root.dataset.details = showSourceDetails ? 'on' : 'off';
  }, [theme, accent, density, reduceMotion, showSourceDetails]);

  return null;
}
