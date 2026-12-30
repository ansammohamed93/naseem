import type { Aura, Gender, Text } from '../types';

export interface QuizOption {
  label: Text;
  aura?: Aura;
  gender?: Gender;
}
export interface QuizQuestion {
  title: Text;
  options: QuizOption[];
}

export const quiz: QuizQuestion[] = [
  {
    title: { en: 'WHAT IS YOUR PREFERRED VIBE?', ar: 'ما الأجواء التي تفضلها؟' },
    options: [
      { label: { en: 'DARK & MYSTERIOUS', ar: 'غامض وعميق' }, aura: 'noir' },
      { label: { en: 'FRESH & FLORAL', ar: 'منعش وزهري' }, aura: 'rose' },
      { label: { en: 'WARM & WOODY', ar: 'دافئ وخشبي' }, aura: 'amber' },
    ],
  },
  {
    title: { en: 'WHO IS IT FOR?', ar: 'لمن العطر؟' },
    options: [
      { label: { en: 'HIM', ar: 'له' }, gender: 'men' },
      { label: { en: 'HER', ar: 'لها' }, gender: 'women' },
      { label: { en: 'ANYONE', ar: 'للجميع' }, gender: 'unisex' },
    ],
  },
  {
    title: { en: 'WHEN WILL YOU WEAR IT?', ar: 'متى ستستخدمه؟' },
    options: [
      { label: { en: 'EVENINGS', ar: 'المساء' }, aura: 'noir' },
      { label: { en: 'EVERY DAY', ar: 'كل يوم' }, aura: 'musk' },
      { label: { en: 'OCCASIONS', ar: 'المناسبات' }, aura: 'amber' },
    ],
  },
];
