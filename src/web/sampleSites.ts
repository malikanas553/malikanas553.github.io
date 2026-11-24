import type { Kind } from './logic';

/** Sample homepage content for a fictional business of each kind (no stats, prices or claims). */
export interface Sample {
  label: string;
  bg: string;
  ink: string;
  acc: string;
  soft: string;
  /** CSS gradient standing in for the hero photo */
  pic: string;
  h: string;
  sub: string;
  cta: string;
  links: [string, string, string];
  cards: [string, string, string];
}

export const SAMPLE: Record<Kind, Sample> = {
  cafe: {
    label: 'Café',
    bg: '#fbf5ec', ink: '#3a2617', acc: '#b85c2c', soft: '#f1e0cc', pic: 'linear-gradient(135deg,#c98b5a,#7a4a2a)',
    h: 'Fresh coffee, slow mornings.', sub: 'Small-batch roasts and pastries baked every morning.', cta: 'See the menu',
    links: ['Menu', 'Hours', 'Find us'], cards: ['Menu', 'Opening hours', 'Find us'],
  },
  clinic: {
    label: 'Clinic',
    bg: '#f1f7f6', ink: '#123c3a', acc: '#1f8a80', soft: '#d8ece9', pic: 'linear-gradient(135deg,#7cc7bd,#1f8a80)',
    h: 'Care you can count on.', sub: 'Friendly doctors, easy booking, and clear answers.', cta: 'Book a visit',
    links: ['Services', 'Team', 'Book'], cards: ['Our services', 'Meet the team', 'Book online'],
  },
  course: {
    label: 'Online course',
    bg: '#f3f1fb', ink: '#241f4d', acc: '#5446d6', soft: '#e3e0f7', pic: 'linear-gradient(135deg,#9d93f0,#5446d6)',
    h: 'Learn new skills at your own pace.', sub: 'Short, practical lessons from people who do the job every day.', cta: 'Start learning',
    links: ['Courses', 'Teachers', 'Join'], cards: ['Courses', 'Certificates', 'Community'],
  },
  shop: {
    label: 'Shop',
    bg: '#fbf3f1', ink: '#3d1b17', acc: '#c43d33', soft: '#f4dbd6', pic: 'linear-gradient(135deg,#f0a090,#c43d33)',
    h: 'Handpicked things you’ll love.', sub: 'Small makers, fair prices, and careful packing.', cta: 'Shop now',
    links: ['New in', 'Best sellers', 'Help'], cards: ['New in', 'Best sellers', 'Delivery'],
  },
};

export const KINDS = Object.keys(SAMPLE) as Kind[];
