import type { Aura, Gender, Perfume } from '../types';
import { media } from './mediaManifest';
import apiImages from './apiImages.json';

/** Filled by `npm run images`: perfume id -> photo URL from Fragella. */
const photos: Record<string, string> = apiImages;

/**
 * Local seed catalog (used when no API is configured).
 * PRICES ARE SAMPLES. Third-party notes are summaries: verify them before selling.
 * Format: prices are [30ml, 50ml, 100ml]; notes are [top, heart, base].
 */
const p = (
  id: string, brand: string, name: string, gender: Gender, aura: Aura,
  notes: [string, string, string], prices: [number, number, number],
): Perfume => {
  const list = (s: string) => s.split(', ');
  return {
    id, brand, name, gender, aura,
    notes: { top: list(notes[0]), heart: list(notes[1]), base: list(notes[2]) },
    sizes: [30, 50, 100].map((ml, i) => ({ ml, price: prices[i] })),
    image: photos[id] ? photos[id] : brand !== 'Naseem' ? media.plain[aura] : id === 'naseem-cedar' ? media.cedar : media.bottles[aura],
  };
};

export const HOUSE = 'Naseem';

export const seedPerfumes: Perfume[] = [
  p('naseem-noir', HOUSE, 'Noir', 'unisex', 'noir', ['Black pepper, Bergamot', 'Oud, Incense', 'Leather, Amber'], [120, 180, 290]),
  p('naseem-rose', HOUSE, 'Rose', 'women', 'rose', ['Bergamot', 'Rose, Saffron', 'Oud, Musk'], [120, 180, 290]),
  p('naseem-amber', HOUSE, 'Amber', 'unisex', 'amber', ['Cinnamon', 'Amber, Labdanum', 'Sandalwood, Vanilla'], [110, 170, 270]),
  p('naseem-cedar', HOUSE, 'Cedar', 'men', 'amber', ['Grapefruit, Cardamom', 'Cedar, Geranium', 'Vetiver, Oud'], [110, 165, 260]),
  p('naseem-musk', HOUSE, 'Musk', 'women', 'musk', ['Pear, Neroli', 'White flowers', 'Musk, Sandalwood'], [95, 145, 230]),
  p('dior-sauvage', 'Dior', 'Sauvage', 'men', 'noir', ['Bergamot, Pepper', 'Lavender, Geranium', 'Ambroxan, Cedar'], [75, 105, 150]),
  p('creed-aventus', 'Creed', 'Aventus', 'men', 'musk', ['Pineapple, Blackcurrant', 'Birch, Patchouli', 'Musk, Oakmoss'], [210, 295, 445]),
  p('tf-oud-wood', 'Tom Ford', 'Oud Wood', 'unisex', 'noir', ['Rosewood, Cardamom', 'Oud, Sandalwood', 'Tonka, Amber'], [200, 285, 420]),
  p('mfk-br540', 'Maison Francis Kurkdjian', 'Baccarat Rouge 540', 'unisex', 'amber', ['Saffron, Jasmine', 'Amberwood, Ambergris', 'Fir resin, Cedar'], [180, 260, 405]),
  p('lelabo-santal33', 'Le Labo', 'Santal 33', 'unisex', 'musk', ['Cardamom, Violet', 'Iris, Ambrox', 'Sandalwood, Leather'], [115, 210, 310]),
  p('chanel-coco-mlle', 'Chanel', 'Coco Mademoiselle', 'women', 'rose', ['Orange, Bergamot', 'Rose, Jasmine', 'Patchouli, Vetiver'], [85, 130, 180]),
  p('ysl-libre', 'Yves Saint Laurent', 'Libre', 'women', 'amber', ['Lavender, Mandarin', 'Orange blossom, Jasmine', 'Vanilla, Musk'], [80, 120, 165]),
  p('pdm-delina', 'Parfums de Marly', 'Delina', 'women', 'rose', ['Lychee, Rhubarb', 'Turkish rose, Peony', 'Cashmeran, Musk'], [170, 240, 355]),
];
