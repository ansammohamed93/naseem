import type { SyntheticEvent } from 'react';
import { media } from '../../data/mediaManifest';
import type { Aura } from '../../types';

/** Remote API images can 403/404: swap in the local bottle once. */
export const imageFallback = (aura: Aura) => (e: SyntheticEvent<HTMLImageElement>) => {
  e.currentTarget.onerror = null;
  if (!e.currentTarget.dataset.fallback) {
    e.currentTarget.dataset.fallback = '1';
    e.currentTarget.src = media.plain[aura];
  }
};
