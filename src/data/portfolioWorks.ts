import type { Text } from '../types';
import { media } from './mediaManifest';

export type WorkTag = 'Design' | 'Web' | 'Visuals';

export interface Work {
  id: string;
  title: Text;
  tag: WorkTag;
  summary: Text;
  details: Text;
  image: string;
  /** Optional video in public/, plays in the case-study drawer. */
  reel?: string;
  link?: string;
}

export const works: Work[] = [
  { id: 'w1', tag: 'Design', image: media.work.campaign, title: { en: 'Amber Hour', ar: 'ساعة العنبر' }, summary: { en: 'Campaign concept', ar: 'فكرة حملة' }, details: { en: 'Three house bottles in one warm, low light.', ar: 'ثلاث زجاجات من الدار في إضاءة دافئة واحدة.' } },
  { id: 'w2', tag: 'Web', image: media.work.web, title: { en: 'Naseem online store', ar: 'متجر نسيم' }, summary: { en: 'Arabic and English', ar: 'بالعربي والإنجليزي' }, details: { en: 'A home for the house scents, with a perfume library and a place to layer two scents.', ar: 'بيت لعطور الدار، فيه مكتبة عطور ومكان تمزج فيه عطرين.' } },
  { id: 'w3', tag: 'Visuals', image: media.work.cgi, title: { en: 'Noir', ar: 'نوار' }, summary: { en: 'Product visual', ar: 'صورة المنتج' }, details: { en: 'The black bottle, its mist and gold smoke.', ar: 'الزجاجة السوداء مع الرذاذ والدخان الذهبي.' } },
];
