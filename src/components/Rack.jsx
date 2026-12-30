import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { img } from '../data';
import Title from './Title';
export default function Rack() {
  const section = useRef(null), stick = useRef(null);
  useEffect(() => {
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch { return; }
    const box = stick.current;
    box.appendChild(renderer.domElement);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    const metal = new THREE.MeshBasicMaterial({ color: 0xcccccc });
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 60), metal);
    rod.rotation.z = Math.PI / 2; rod.position.y = 2; scene.add(rod);
    const draw = () => {
      const r = section.current.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (r.height - box.clientHeight)));
      tees.forEach((m, i) => {
        const d = i - p * (tees.length - 1), a = Math.min(1, Math.abs(d));
        m.position.x = d * 1.1 + Math.sign(d) * a * 1.5; m.position.z = (1 - a) * 1.6;
        m.rotation.y = a * 1.1; m.renderOrder = 10 - Math.abs(d);
      });
      renderer.render(scene, camera);
    };
    const tees = [0, 1, 2, 3, 4].map((n) => {
      const map = new THREE.TextureLoader().load(img(`s${n}.webp`), () => draw());
      const m = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 3.6), new THREE.MeshBasicMaterial({ map, transparent: true, side: THREE.DoubleSide, depthWrite: false }));
      const hook = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.025, 8, 24, 4.7), metal);
      hook.position.y = 1.9; m.add(hook); scene.add(m);
      return m;
    });
    const size = () => {
      const w = box.clientWidth, h = box.clientHeight;
      renderer.setSize(w, h); camera.aspect = w / h; camera.position.z = w < h ? 13 : 9; camera.updateProjectionMatrix(); draw();
    };
    addEventListener('resize', size); addEventListener('scroll', draw, { passive: true }); size();
    return () => { removeEventListener('resize', size); removeEventListener('scroll', draw); renderer.dispose(); renderer.domElement.remove(); };
  }, []);
  return <section id="rack" ref={section}><div className="stick" ref={stick}><Title text="Off the rack" /></div></section>;
}
