import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { SLIDES, img, calm } from '../data';
import { ART } from '../art';
import Title from './Title';
import Wa from './Wa';
const load = (src) => Object.assign(new Image(), { src });

export default function Hero() {
  const [cur, setCur] = useState(0);
  const stage = useRef(null), text = useRef(null), slide = useRef({ i: 0, start: performance.now() });

  useEffect(() => {
    slide.current = { i: cur, start: performance.now() };
    if (calm()) return;
    const tween = gsap.fromTo(text.current.querySelectorAll('.l'), { y: 60, rotation: 25, opacity: 0 }, { y: 0, rotation: 0, opacity: 1, stagger: 0.04, ease: 'back.out(2)' });
    const t = setTimeout(() => setCur((cur + 1) % SLIDES.length), 5500);
    return () => { clearTimeout(t); tween.kill(); };
  }, [cur]);

  useEffect(() => {
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch { return; }
    const box = stage.current;
    box.replaceChildren(renderer.domElement);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
    camera.position.z = 8;
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 600;
    const x = canvas.getContext('2d'), texture = new THREE.CanvasTexture(canvas);
    const geo = new THREE.PlaneGeometry(4.2, 4.2, 40, 40), pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) pos.setZ(i, 0.45 * Math.cos(pos.getX(i) * 0.75));
    const material = new THREE.MeshBasicMaterial({ map: texture, transparent: true, side: THREE.DoubleSide });
    const shirt = new THREE.Mesh(geo, material);
    scene.add(shirt);
    const blanks = SLIDES.map(([, f]) => load(img(f)));
    const prints = ART.map((a) => load('data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">${a}</svg>`)));
    let frame, mouse = 0, width = 0;
    const pointer = (e) => { mouse = e.clientX / innerWidth - 0.5; };
    addEventListener('pointermove', pointer);
    const loop = () => {
      frame = requestAnimationFrame(loop);
      const { i, start } = slide.current, t = performance.now();
      if (box.clientWidth !== width) { width = box.clientWidth; renderer.setSize(width, width); }
      const k = calm() ? 1 : Math.min(1, Math.max(0, (t - start - 700) / 2600));
      const top = 140, y = top + 285 * k;
      x.clearRect(0, 0, 600, 600);
      if (blanks[i].complete) x.drawImage(blanks[i], 0, 0);
      x.save(); x.beginPath(); x.rect(0, top, 600, 285 * k); x.clip();
      x.globalCompositeOperation = 'source-atop'; x.globalAlpha = 0.92;
      if (prints[i].complete) x.drawImage(prints[i], 20, -20, 560, 560);
      x.restore();
      if (k > 0 && k < 1) { x.fillStyle = '#c8ff1f'; x.shadowColor = '#c8ff1f'; x.shadowBlur = 24; x.fillRect(130, y, 340, 5); x.shadowBlur = 0; }
      texture.needsUpdate = true;
      if (!calm()) shirt.rotation.y = Math.sin(t / 1400) * 0.3 + mouse * 0.9;
      renderer.render(scene, camera);
    };
    loop();
    return () => { cancelAnimationFrame(frame); removeEventListener('pointermove', pointer); geo.dispose(); material.dispose(); texture.dispose(); renderer.dispose(); renderer.domElement.remove(); };
  }, []);

  const [title, blank] = SLIDES[cur];
  return (
    <section id="home">
      <div className="big" aria-hidden="true">INKWAVE</div>
      <div className="slide on">
        <div ref={text}>
          <Title key={title} as="h1" text={title} />
          <p>Custom printed tees, from a blank to your design.</p>
          <Wa msg={`I want a custom T-shirt: ${title}`}>Start my order</Wa>
        </div>
        <div className="stage" ref={stage}><img src={img(blank)} alt="Blank T-shirt" /></div>
      </div>
      <div className="dots">{SLIDES.map((s, i) => <button key={s[0]} className={i === cur ? 'on' : ''} aria-label={`Slide ${i + 1}`} onClick={() => setCur(i)} />)}</div>
    </section>
  );
}
