import type { Aura, Gender, Perfume } from '../types';
import { media } from './mediaManifest';
import apiImages from './apiImages.json';

/**
 * Priced products. PRICES ARE SAMPLES. Third-party notes are summaries: verify before selling.
 * Format: notes are [top, heart, base]; prices are [30ml, 50ml, 100ml].
 */
const photos: Record<string, string> = apiImages;
export const HOUSE = 'Naseem';

const list = (s: string) => s.split(', ');
const make = (id: string, brand: string, name: string, gender: Gender, aura: Aura, notes: [string, string, string], prices: number[], image: string, tint?: string): Perfume => ({
  id, brand, name, gender, aura, image, tint,
  notes: { top: list(notes[0]), heart: list(notes[1]), base: list(notes[2]) },
  sizes: prices.map((price, i) => ({ ml: [30, 50, 100][i], price })),
});

/** Your house line. Rename freely: the bottle photo follows the second argument. */
const house = (name: string, photo: keyof typeof media.house, gender: Gender, aura: Aura, tint: string, notes: [string, string, string], prices: number[]) =>
  make(`naseem-${name.toLowerCase()}`, HOUSE, name, gender, aura, notes, prices, media.house[photo], tint);

const p = (id: string, brand: string, name: string, gender: Gender, aura: Aura, notes: [string, string, string], prices: number[]) =>
  make(id, brand, name, gender, aura, notes, prices, photos[id] || media.plain[aura]);

export const seedPerfumes: Perfume[] = [
  house('Noir', 'noir', 'unisex', 'noir', '#c49a5a', ['Black pepper, Bergamot', 'Oud, Incense', 'Leather, Amber'], [120, 180, 290]),
  house('Rose', 'rose', 'women', 'rose', '#e59aa4', ['Bergamot', 'Rose, Saffron', 'Oud, Musk'], [120, 180, 290]),
  house('Amber', 'amber', 'unisex', 'amber', '#d98a1f', ['Cinnamon', 'Amber, Labdanum', 'Sandalwood, Vanilla'], [110, 170, 270]),
  house('Cedar', 'emerald', 'men', 'noir', '#2f9a6b', ['Grapefruit, Cardamom', 'Cedar, Geranium', 'Vetiver, Oud'], [110, 165, 260]),
  house('Musk', 'pearl', 'women', 'musk', '#d9d0bc', ['Pear, Neroli', 'White flowers', 'Musk, Sandalwood'], [95, 145, 230]),
  house('Marine', 'teal', 'men', 'musk', '#1f93a8', ['Sea salt, Lemon', 'Sage, Lavender', 'Ambergris, Driftwood'], [105, 160, 250]),
  house('Saffron', 'crimson', 'unisex', 'amber', '#b3262f', ['Saffron, Plum', 'Rose, Oud', 'Patchouli, Vanilla'], [125, 190, 300]),
  house('Azure', 'azure', 'men', 'musk', '#2f5fd0', ['Bergamot, Mint', 'Geranium, Nutmeg', 'Cedar, Ambroxan'], [105, 160, 250]),
  house('Iris', 'violet', 'women', 'rose', '#9a4ac0', ['Violet, Pink pepper', 'Iris, Heliotrope', 'Suede, Tonka'], [115, 175, 280]),
  p('dior-sauvage', 'Dior', 'Sauvage', 'men', 'noir', ['Bergamot, Pepper', 'Lavender, Geranium', 'Ambroxan, Cedar'], [75, 105, 150]),
  p('creed-aventus', 'Creed', 'Aventus', 'men', 'musk', ['Pineapple, Blackcurrant', 'Birch, Patchouli', 'Musk, Oakmoss'], [210, 295, 445]),
  p('tf-oud-wood', 'Tom Ford', 'Oud Wood', 'unisex', 'noir', ['Rosewood, Cardamom', 'Oud, Sandalwood', 'Tonka, Amber'], [200, 285, 420]),
  p('mfk-br540', 'Maison Francis Kurkdjian', 'Baccarat Rouge 540', 'unisex', 'amber', ['Saffron, Jasmine', 'Amberwood, Ambergris', 'Fir resin, Cedar'], [180, 260, 405]),
  p('lelabo-santal33', 'Le Labo', 'Santal 33', 'unisex', 'musk', ['Cardamom, Violet', 'Iris, Ambrox', 'Sandalwood, Leather'], [115, 210, 310]),
  p('chanel-coco-mlle', 'Chanel', 'Coco Mademoiselle', 'women', 'rose', ['Orange, Bergamot', 'Rose, Jasmine', 'Patchouli, Vetiver'], [85, 130, 180]),
  p('ysl-libre', 'Yves Saint Laurent', 'Libre', 'women', 'amber', ['Lavender, Mandarin', 'Orange blossom, Jasmine', 'Vanilla, Musk'], [80, 120, 165]),
  p('pdm-delina', 'Parfums de Marly', 'Delina', 'women', 'rose', ['Lychee, Rhubarb', 'Turkish rose, Peony', 'Cashmeran, Musk'], [170, 240, 355]),
];
