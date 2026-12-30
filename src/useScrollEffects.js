import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { calm } from './data';
gsap.registerPlugin(ScrollTrigger);
export default function useScrollEffects() {
  useLayoutEffect(() => {
    if (calm()) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('h2').forEach((h) => gsap.from(h.querySelectorAll('.l'), { y: 60, rotation: 25, opacity: 0, stagger: 0.04, ease: 'back.out(2)', scrollTrigger: { trigger: h, start: 'top 90%' } }));
      gsap.utils.toArray('.card').forEach((c) => gsap.from(c, { rotationY: -70, transformPerspective: 700, scrollTrigger: { trigger: c, start: 'top 95%', end: 'top 55%', scrub: true } }));
      gsap.utils.toArray('.band div').forEach((d, i) => gsap.fromTo(d, { x: i ? -600 : 0 }, { x: i ? 0 : -600, ease: 'none', scrollTrigger: { trigger: '.band', scrub: 1 } }));
      gsap.utils.toArray('blockquote, .two p').forEach((e) => gsap.from(e, { y: 60, opacity: 0, scrollTrigger: { trigger: e, start: 'top 92%' } }));
      gsap.fromTo('.float', { rotationY: -35, y: 80 }, { rotationY: 35, y: -50, transformPerspective: 800, scrollTrigger: { trigger: '.float', scrub: true } });
      gsap.fromTo('.pt', { x: () => -innerWidth * 1.2, rotationY: -70 }, { x: 0, rotationY: 0, transformPerspective: 900, stagger: { each: 0.2, from: 'end' }, scrollTrigger: { trigger: '.rail', start: 'top 95%', end: 'top 35%', scrub: 1, invalidateOnRefresh: true } });
    });
    return () => ctx.revert();
  }, []);
}
