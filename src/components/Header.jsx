import { useEffect, useState } from 'react';
import { BRAND, SERVICES } from '../data';
import Wa from './Wa';
export default function Header() {
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const scroll = () => setProgress(scrollY / (document.body.scrollHeight - innerHeight));
    const key = (e) => e.key === 'Escape' && setOpen(false);
    addEventListener('scroll', scroll, { passive: true });
    addEventListener('keydown', key);
    return () => { removeEventListener('scroll', scroll); removeEventListener('keydown', key); };
  }, []);
  const links = [['home', 'Home'], ['about', 'About Us'], ['gallery', 'Gallery'], ['clients', 'Clients'], ['contact', 'Contact Us']];
  const link = ([id, label]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>;
  return (
    <>
      <div className="bar">Custom printing for teams, events and brands. Enquire on WhatsApp.</div>
      <header>
        <a href="#home" className="logo">{BRAND}</a>
        <button id="menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
        <i id="prog" style={{ transform: `scaleX(${progress})` }} />
        <nav className={open ? 'open' : ''}>
          {links.slice(0, 2).map(link)}
          <div className="dd"><b>Our services</b>
            <div>{SERVICES.map((s) => <Wa key={s} className="" msg={`I want to enquire about ${s} printing`}>{s}</Wa>)}</div>
          </div>
          {links.slice(2).map(link)}
        </nav>
      </header>
    </>
  );
}
