import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const motion = {
  preference: '(prefers-reduced-motion: no-preference)',
  control: 0.24,
  text: 0.74,
  image: 1.05,
  stagger: 0.08,
  offset: 20,
  scale: 1.08,
  ease: 'power3.out',
} as const;

export { gsap, ScrollTrigger };
