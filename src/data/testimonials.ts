import type { Text } from '../types';

/**
 * PLACEHOLDERS, shown on the site with a "Sample review" badge.
 * Replace with real customer words, then set verified: true only for confirmed buyers.
 */
export const testimonials: { quote: Text; author: string; verified: boolean }[] = [
  { quote: { en: 'An exquisite fragrance like no other. Truly timeless.', ar: 'عطر فاخر لا يشبه غيره، خالد بحق.' }, author: 'Customer A', verified: false },
  { quote: { en: 'The depth of the notes is unparalleled. Simply stunning.', ar: 'عمق النفحات لا يضاهى، مذهل.' }, author: 'Customer B', verified: false },
  { quote: { en: 'A masterpiece of scent, with beautiful packaging.', ar: 'تحفة عطرية وتغليف جميل.' }, author: 'Customer C', verified: false },
];
