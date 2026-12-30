import gsap from 'gsap';
import { WHATSAPP, calm } from '../data';
// Every call to action goes to WhatsApp
export default function Wa({ msg, className = 'btn', children, ...rest }) {
  const isBtn = className.startsWith('btn');
  const move = (e) => {
    const b = e.currentTarget, r = b.getBoundingClientRect();
    gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.4 });
  };
  const ripple = (e) => {
    const b = e.currentTarget, r = b.getBoundingClientRect(), s = document.createElement('span');
    s.className = 'rip'; s.style.left = `${e.clientX - r.left}px`; s.style.top = `${e.clientY - r.top}px`;
    b.appendChild(s); setTimeout(() => s.remove(), 600);
  };
  return (
    <a className={className} target="_blank" rel="noopener noreferrer"
      href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hi Inkwave, ${msg}`)}`}
      onPointerDown={isBtn ? ripple : undefined}
      onPointerMove={isBtn && !calm() ? move : undefined}
      onPointerLeave={isBtn ? (e) => gsap.to(e.currentTarget, { x: 0, y: 0 }) : undefined}
      {...rest}>{children}</a>
  );
}
