import type { Text } from '../types';
import { media } from './mediaManifest';

export const giftSets: { id: string; name: Text; contents: Text; price: number; image: string }[] = [
  { id: 'set-midnight', name: { en: 'The Midnight Duo', ar: 'ثنائي منتصف الليل' }, contents: { en: 'Noir 50 ml + Rose 30 ml', ar: 'نوار ٥٠ مل + روز ٣٠ مل' }, price: 270, image: media.gifts.midnight },
  { id: 'set-noir', name: { en: 'The Noir Collection', ar: 'مجموعة نوار' }, contents: { en: 'Amber 50 ml + Noir 30 ml', ar: 'عنبر ٥٠ مل + نوار ٣٠ مل' }, price: 260, image: media.gifts.noir },
  { id: 'set-atelier', name: { en: 'The Atelier Trilogy', ar: 'ثلاثية المعمل' }, contents: { en: 'Noir, Rose, Amber · 30 ml each', ar: 'نوار وروز وعنبر · ٣٠ مل' }, price: 310, image: media.gifts.atelier },
  { id: 'set-discovery', name: { en: 'Discovery Set', ar: 'طقم الاكتشاف' }, contents: { en: '5 house scents · 5 ml each', ar: '٥ عطور من الدار · ٥ مل' }, price: 65, image: media.gifts.discovery },
];
