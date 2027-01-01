export type Lang = 'en' | 'ar';
export type Text = Record<Lang, string>;
export type Gender = 'men' | 'women' | 'unisex';
export type Aura = 'noir' | 'rose' | 'amber' | 'musk';
export type Palette = 'neutral' | 'men' | 'women';

export interface Notes {
  top: string[];
  heart: string[];
  base: string[];
}

export interface Size {
  ml: number;
  price: number;
}

export interface Perfume {
  id: string;
  brand: string;
  name: string;
  gender: Gender;
  aura: Aura;
  notes: Notes;
  sizes: Size[];
  image: string;
  /** Overrides the aura colour (house bottles). */
  tint?: string;
}
