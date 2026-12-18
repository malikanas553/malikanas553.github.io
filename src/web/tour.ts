// Device lab content: the two live sites and the three guided-tour stops for each.
export type View = 'laptop' | 'phone' | 'both';
export interface Stop { title: string; text: string; target: string; view?: View; mark: { x: number; y: number } }
export interface Site { id: 'etech' | 'urit'; n: string; name: string; url: string; img: string; stops: Stop[] }

export const SITES: Site[] = [
  {
    id: 'etech', n: '01', name: 'eTech', url: 'https://malikanas553.github.io/etech/', img: '/media/etech.png',
    stops: [
      { title: 'Course search', text: 'Visitors find a course in seconds, not menus.', target: '.search', mark: { x: 30, y: 30 } },
      { title: 'Popular courses', text: 'Price, level and instructor up front. No surprises.', target: '#courses', mark: { x: 62, y: 50 } },
      { title: 'Free-trial sign-up', text: 'One clear next step on every screen.', target: '#contact', mark: { x: 45, y: 72 } },
    ],
  },
  {
    id: 'urit', n: '02', name: 'URIT', url: 'https://malikanas553.github.io/urit/', img: '/media/urit.png',
    stops: [
      { title: 'Hero sign-up', text: 'The enquiry form is above the fold, where it converts.', target: 'form', mark: { x: 28, y: 40 } },
      { title: 'Closing-status tracker', text: 'Clients see progress without chasing emails.', target: '#scale', mark: { x: 64, y: 55 } },
      { title: 'Phone view', text: 'Same site, same clarity, on any screen.', target: 'top', view: 'phone', mark: { x: 50, y: 30 } },
    ],
  },
];

/** Which frames to mount: laptop unless phone-only; phone only when Phone/Both is chosen. */
export function framesFor(view: View, mobile: boolean): { laptop: boolean; phone: boolean } {
  if (mobile) return { laptop: false, phone: true };
  return { laptop: view !== 'phone', phone: view !== 'laptop' };
}
