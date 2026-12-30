/**
 * The single place where image paths live.
 * To use your own art: copy it into public/images/naseem/ and change the path here.
 */
const base = './images/naseem/';

export const media = {
  hero: base + 'bottle-spray.webp',
  heroSmoke: base + 'hero-smoke.webp',
  smoke: base + 'smoke.webp',
  banner: base + 'banner.webp',
  bottles: {
    noir: base + 'bottle-noir.webp',
    rose: base + 'bottle-rose.webp',
    amber: base + 'bottle-amber.webp',
    musk: base + 'bottle-musk.webp',
  },
  cedar: base + 'bottle-cedar.webp',
  /** Unbranded bottles for other brands: replace with photos you are licensed to use. */
  plain: {
    noir: base + 'plain-noir.webp',
    rose: base + 'plain-rose.webp',
    amber: base + 'plain-amber.webp',
    musk: base + 'plain-musk.webp',
  },
  gifts: {
    midnight: base + 'gift-midnight.webp',
    noir: base + 'gift-noir.webp',
    atelier: base + 'gift-atelier.webp',
    discovery: base + 'gift-discovery.webp',
  },
  work: {
    campaign: base + 'work-campaign.webp',
    web: base + 'work-web.webp',
    cgi: base + 'work-cgi.webp',
  },
};
