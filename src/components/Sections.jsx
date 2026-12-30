import { SERVICES, STEPS, REVIEWS, BRAND, img } from '../data';
import { ART } from '../art';
import Title from './Title';
import Wa from './Wa';

export function Services() {
  return (
    <>
      <div className="band" aria-hidden="true"><div>PRINT IT LOUD ✦ WEAR IT PROUD ✦ PRINT IT LOUD</div><div>HOODIES ✦ OVERSIZED ✦ POLOS ✦ LONG SLEEVES ✦ ROUND NECKS</div></div>
      <section className="p" id="services"><Title text="Pick your blank" />
        <div className="grid">{SERVICES.map((s, i) => (
          <Wa key={s} className="card svc" msg={`I want to enquire about ${s} printing`}>
            <img src={img(`s${i}.webp`)} alt={`${s} garment`} /><h3>{s}</h3><b>Enquire now</b>
          </Wa>))}
        </div>
      </section>
    </>
  );
}
export function About() {
  return (
    <section className="p" id="about">
      <div className="fix" style={{ backgroundImage: `url(${img('bg.jpg')})` }} />
      <div className="txt"><Title text="Your art, on cotton" />
        <p>Send us a logo, a doodle or just an idea. We help with the layout, you approve a mock-up, then we print.</p>
        <Wa msg="I want to share my design">Send your design</Wa>
      </div>
      <div className="rail">{['white', 'black', 'red', 'sky'].map((c, i) => (
        <div className="pt" key={c}><img src={img(`${c}.webp`)} alt={`${c} printed tee`} />
          <svg viewBox="0 0 400 400" dangerouslySetInnerHTML={{ __html: ART[i % 3] }} />
        </div>))}
      </div>
    </section>
  );
}
export function Steps() {
  return (
    <section className="p" id="how"><Title text="Three easy steps" />
      <ol className="steps">{STEPS.map(([t, d], i) => <li key={t}><i>{i + 1}</i><h3>{t}</h3><p>{d}</p></li>)}</ol>
      <Wa msg="I want to start an order">Start on WhatsApp</Wa>
    </section>
  );
}
export function Gallery() {
  return (
    <section className="p" id="gallery"><Title text="Gallery" />
      <div className="grid">{[0, 1, 2, 3, 4].map((n) => (
        <Wa key={n} className="card shot" msg={`I like gallery design ${n + 1}`}><img src={img(`s${n}.webp`)} alt={`Gallery garment ${n + 1}`} /><b>Enquire about this →</b></Wa>))}
      </div>
      <Wa msg="I want a design like the ones in your gallery">Order a design like these</Wa>
    </section>
  );
}
export function Social() {
  return (
    <>
      <section className="p" id="reviews"><Title text="What customers say" /><p>Sample quotes. Replace with real reviews before launch.</p>
        <div className="grid">{REVIEWS.map(([q, who], i) => <blockquote key={who} style={{ '--c': ['var(--pink)', 'var(--cyan)', 'var(--lime)'][i] }}>“{q}”<br /><b>{who}</b></blockquote>)}</div>
      </section>
      <section id="clients"><div className="marq"><div>{Array.from({ length: 12 }, (_, i) => <span key={i}>Your client logo</span>)}</div></div></section>
    </>
  );
}
export function Contact() {
  return (
    <>
      <section className="p" id="contact"><div className="two">
        <div><Title text="Ready to print?" /><p>Tell us the style, quantity, sizes and date you need.</p>
          <Wa msg="I want a quote" style={{ '--c': '#000', color: '#fff' }}>Get a quote on WhatsApp</Wa></div>
        <div className="float"><img src={img('s2.webp')} alt="Printed hoodie" style={{ width: '100%' }} /></div>
      </div></section>
      <footer><div className="grid" style={{ margin: 0 }}>
        <div><span className="logo">{BRAND}</span><p>Custom T-shirt printing.</p></div>
        <div><h3>Services</h3>{SERVICES.map((s) => <Wa key={s} className="" msg={`I want to enquire about ${s} printing`}>{s}</Wa>)}</div>
        <div><h3>Address</h3><p>Your shop number and street<br />Your city and PIN code</p><Wa msg="Please share your location">Get directions</Wa></div>
      </div></footer>
      <Wa className="fab" msg="I have a question">Chat on WhatsApp</Wa>
    </>
  );
}
