'use client';

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type Dispatch,
  type ReactNode,
} from 'react';
import type { Preferences } from '@/lib/types';
import { createInitialState, lucidReducer, type LucidAction, type LucidState } from './reducer';

interface LucidStoreContextValue {
  state: LucidState;
  dispatch: Dispatch<LucidAction>;
}

const LucidStoreContext = createContext<LucidStoreContextValue | null>(null);

/** Mirrors appearance and accessibility preferences onto <html> so CSS tokens can respond to them. */
function applyPreferencesToDocument(preferences: Preferences) {
  const root = document.documentElement;
  root.dataset.theme = preferences.theme;
  root.dataset.accent = preferences.accent;
  root.dataset.density = preferences.density;
  root.dataset.motion = preferences.reduceMotion ? 'reduced' : 'full';
  root.dataset.details = preferences.showSourceDetails ? 'on' : 'off';
}

export function LucidStoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(lucidReducer, undefined, createInitialState);

  useEffect(() => {
    applyPreferencesToDocument(state.preferences);
  }, [state.preferences]);

  const value = useMemo(() => ({ state, dispatch }), [state]);

  return <LucidStoreContext.Provider value={value}>{children}</LucidStoreContext.Provider>;
}

export function useLucidStore(): LucidStoreContextValue {
  const context = useContext(LucidStoreContext);
  if (!context) {
    throw new Error('useLucidStore must be used inside LucidStoreProvider');
  }
  return context;
}
