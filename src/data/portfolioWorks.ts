import type { Text } from '../types';
import { media } from './mediaManifest';

export type WorkTag = 'Design' | 'Front-end' | 'CGI';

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

/** Placeholder case studies: swap in your own projects. */
export const works: Work[] = [
  { id: 'w1', tag: 'Design', image: media.work.campaign, title: { en: 'Amber Hour campaign', ar: 'حملة ساعة العنبر' }, summary: { en: 'Art direction concept', ar: 'تصور إبداعي' }, details: { en: 'Sample entry. Describe the brief, your role, the process and the outcome.', ar: 'مثال. اكتب فكرة المشروع ودورك والخطوات والنتيجة.' } },
  { id: 'w2', tag: 'Front-end', image: media.work.web, title: { en: 'Naseem storefront', ar: 'متجر نسيم' }, summary: { en: 'React and TypeScript build', ar: 'بناء بـ React و TypeScript' }, details: { en: 'This website: themed design system, API-driven menu and bilingual layout.', ar: 'هذا الموقع: نظام تصميم بأكثر من هوية، وقائمة تعتمد على API، وواجهة بلغتين.' } },
  { id: 'w3', tag: 'CGI', image: media.work.cgi, title: { en: 'Noir product study', ar: 'دراسة منتج نوار' }, summary: { en: 'CGI-inspired visual', ar: 'صورة بأسلوب CGI' }, details: { en: 'Sample entry. Replace with your renders or a short reel.', ar: 'مثال. استبدله برندراتك أو بفيديو قصير.' } },
];
