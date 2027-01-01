/** The single place where image and video paths live. */
const base = './images/naseem/';
const house = (k: string) => `${base}house-${k}.webp`;

export const media = {
  heroVideo: './video/naseem-spray.mp4',
  heroPoster: './video/naseem-spray.jpg',
  smoke: base + 'smoke.webp',
  banner: base + 'banner.webp',
  house: {
    noir: house('noir'),
    rose: house('rose'),
    amber: house('amber'),
    emerald: house('emerald'),
    pearl: house('pearl'),
    teal: house('teal'),
    crimson: house('crimson'),
    azure: house('azure'),
    violet: house('violet'),
  },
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
