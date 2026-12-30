'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, CalendarDays, Clock3, MapPin, Instagram, Heart, MessageCircle } from 'lucide-react';

const photos = {
  hero: '/images/homenew-optimized.jpg',
  portrait: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1200&q=85',
  couple: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1400&q=85',
  detail: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=85',
  flowers: 'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=1000&q=85',
  table: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=85',
};

function Eyebrow({ children }: { children: React.ReactNode }) { return <p className="eyebrow">{children}</p>; }
function SectionTitle({ overline, children }: { overline: string; children: React.ReactNode }) { return <div className="section-title"><Eyebrow>{overline}</Eyebrow><h2>{children}</h2></div>; }

function RSVPForm({ side }: { side: 'Karthi' | 'Varuna' }) {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [guests, setGuests] = useState('1');
  const [attendance, setAttendance] = useState('yes');
  function submit(e: React.FormEvent<HTMLFormElement>) { e.preventDefault(); setSubmitted(true); }
  return <div className="rsvp-card">
    <div className="rsvp-card-top"><span className="rsvp-number">0{side === 'Karthi' ? '1' : '2'}</span><span className="rsvp-side">{side.toUpperCase()}’S SIDE</span></div>
    <h3>{side}’s<br /><em>guests</em></h3>
    <p className="rsvp-intro">Let us know if you’ll be joining us. We can’t wait to celebrate with you.</p>
    {submitted ? <div className="success-message"><Heart size={23} strokeWidth={1.3} /><h4>Thank you, {name || 'friend'}!</h4><p>Your response has been noted. We look forward to celebrating together.</p><button className="text-button" onClick={() => setSubmitted(false)}>Edit response <ArrowUpRight size={15} /></button></div> : <form onSubmit={submit} className="rsvp-form">
      <label>Your name<input required value={name} onChange={e => setName(e.target.value)} placeholder="Full name" /></label>
      <label>Email address<input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" /></label>
      <fieldset><legend>Will you be attending?</legend><div className="choice-row"><label className={attendance === 'yes' ? 'choice active' : 'choice'}><input type="radio" name={`attendance-${side}`} value="yes" checked={attendance === 'yes'} onChange={e => setAttendance(e.target.value)} /> Joyfully accepts</label><label className={attendance === 'no' ? 'choice active' : 'choice'}><input type="radio" name={`attendance-${side}`} value="no" checked={attendance === 'no'} onChange={e => setAttendance(e.target.value)} /> Regretfully declines</label></div></fieldset>
      <label>Number of guests<select value={guests} onChange={e => setGuests(e.target.value)}><option value="1">1 guest</option><option value="2">2 guests</option><option value="3">3 guests</option><option value="4">4 guests</option><option value="5">5 guests</option></select></label>
      <button className="submit-button" type="submit">Send RSVP <ArrowUpRight size={16} /></button>
      <p className="form-note">This is a visual demo. Connect an RSVP service to save responses.</p>
    </form>}
  </div>;
}

export default function Home() {
  const [days, setDays] = useState({ d: '000', h: '00', m: '00', s: '00' });
  const heroRef = useRef<HTMLElementTagNameMap['section']>(null);
  const introRef = useRef<HTMLElementTagNameMap['section']>(null);
  const detailsRef = useRef<HTMLElementTagNameMap['section']>(null);
  const { scrollYProgress: heroProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useSpring(useTransform(heroProgress, [0, 1], [0, 110]), { stiffness: 70, damping: 26, mass: 0.55 });
  const heroScale = useSpring(useTransform(heroProgress, [0, 1], [1.04, 1.18]), { stiffness: 70, damping: 26, mass: 0.55 });
  const { scrollYProgress: introProgress } = useScroll({ target: introRef, offset: ['start end', 'end start'] });
  const introCardY = useTransform(introProgress, [0, 1], [28, -28]);
  const { scrollYProgress: detailsProgress } = useScroll({ target: detailsRef, offset: ['start end', 'end start'] });
  const eventCardY = useTransform(detailsProgress, [0, 1], [18, -18]);
  const { scrollYProgress } = useScroll();
  const storyY = useTransform(scrollYProgress, [0.18, 0.58], ['8%', '-8%']);

  useEffect(() => {
    // Replace this placeholder date with the confirmed reception date.
    const target = new Date('2027-02-13T11:00:00+05:30').getTime();
    const update = () => { const diff = Math.max(0, target - Date.now()); setDays({ d: String(Math.floor(diff / 86400000)).padStart(3, '0'), h: String(Math.floor(diff / 3600000) % 24).padStart(2, '0'), m: String(Math.floor(diff / 60000) % 60).padStart(2, '0'), s: String(Math.floor(diff / 1000) % 60).padStart(2, '0') }); };
    update(); const timer = window.setInterval(update, 1000); return () => window.clearInterval(timer);
  }, []);

  return <main>
    {/* K&V top brand */}
    <header className="site-header"><a className="brand brand-logo" href="#top" aria-label="Karthi and Varuna — home"><img src="/images/logo-header.png" alt="Karthi and Varuna wedding logo" width="220" height="220" fetchPriority="high" /></a><a className="header-cta" href="#rsvp">RSVP <ArrowUpRight size={14} /></a></header>
    {/* <AnimatePresence>{menuOpen && <motion.div className="mobile-menu" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}><a onClick={closeMenu} href="#details">Details</a><a onClick={closeMenu} href="#rsvp">RSVP</a></motion.div>}</AnimatePresence> */}

    <section ref={heroRef} className="hero" id="top"><motion.img className="hero-image" src={photos.hero} alt="Karthi and Varuna wedding celebration" loading="eager" fetchPriority="high" decoding="async" style={{ y: heroY, scale: heroScale }} /><div className="hero-shade" /><div className="hero-content"><Eyebrow>WE ARE GETTING MARRIED</Eyebrow><h1>Karthi <span>&</span> Varuna</h1></div><div className="hero-date"><span>13 FEBRUARY 2027</span><i /> <span>CHENNAI, INDIA</span></div><a className="scroll-cue" href="#intro"><span>SCROLL TO DISCOVER</span><ArrowDown size={15} /></a></section>

    <motion.section ref={introRef} className="intro section-pad" id="intro" initial={{ opacity: 1, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: .75, ease: [0.22, 1, 0.36, 1] }}><div className="intro-mark"><img src="/images/logo-header.png" alt="Karthi and Varuna wedding logo" width="220" height="220" loading="lazy" /></div><Eyebrow>SAVE THE DATE</Eyebrow><h2>Together with our families,<br /><em>we’d be delighted to have you with us.</em></h2><p className="intro-copy">With grateful hearts, we invite you to join us as we celebrate this beautiful milestone in our lives. As we begin our journey together, your presence, love and blessings would make the occasion all the more meaningful and memorable.</p><div className="save-date-composition"><motion.div className="save-date-card" style={{ y: introCardY }}><p className="parents-line">Mr. K.R. Hariharan (Advocate) &amp; Mrs. H. Chandrika</p><p className="parents-line">Mr. N. Sankaranarayanan &amp; Mrs. S. Hemamalini</p><p>request the pleasure of your company<br />at the Reception of their son</p><strong>Karthi V.S.</strong><span>and</span><b>Varuna G.R.</b><p className="parents-line bride-parents-line">Daughter of Mr. G.V. Ramachandran &amp; Mrs. K. Vijaya Sujatha</p><i>Saturday, the thirteenth of February</i><span>two thousand twenty-seven</span><i>at eleven o’clock in the morning</i><b className="venue-script">Annalakshmi</b><small>6, Mayor Ramanathan Salai (Spur Tank Road), Chetpet</small></motion.div></div></motion.section>

    {/* Countdown */}
    {/* <section className="countdown"><div className="countdown-photo" style={{ backgroundImage: `url(${photos.couple})` }} /><div className="countdown-overlay" /><div className="countdown-content"><Eyebrow>THE COUNTDOWN IS ON</Eyebrow><h2>Until we say <em>“I do”</em></h2><div className="countdown-grid">{[['d', 'DAYS'], ['h', 'HOURS'], ['m', 'MINUTES'], ['s', 'SECONDS']].map(([key, label]) => <div className="count-unit" key={key}><strong>{days[key as keyof typeof days]}</strong><span>{label}</span></div>)}</div><p>14 · 02 · 2027 &nbsp; / &nbsp; 06:30 PM</p></div></section> */}

    {/* Our story */}
    {/* <section className="story section-pad" id="story"><div className="story-copy"><Eyebrow>01 — A LITTLE ABOUT US</Eyebrow><h2>It was always<br />going to be <em>you.</em></h2><p>From the little conversations to the big dreams, our journey has been made special by the people and moments along the way. Now, we get to celebrate the next chapter with all of you.</p><p>We would be honoured to have you by our side as we make memories that will stay with us forever.</p><div className="signature">With love, <span>Karthi & Varuna</span></div></div><motion.div className="story-image-wrap" style={{ y: storyY }}><img src={photos.portrait} alt="A couple celebrating their love" /><span className="image-caption">THE BEGINNING OF FOREVER</span></motion.div><div className="story-small-image"><img src={photos.detail} alt="Wedding flowers and details" /></div><span className="vertical-label">OUR STORY, STILL UNFOLDING</span></section> */}



    <motion.section ref={detailsRef} className="details section-pad" id="details" initial={{ opacity: 1, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: .75, ease: [0.22, 1, 0.36, 1] }}><div className="details-heading"><Eyebrow>SAVE THE DATE</Eyebrow><h2>The day, the<br /><em>place, the feeling.</em></h2></div><div className="details-grid"><motion.div className="event-card" style={{ y: eventCardY }}><div className="event-card-top"><span>YOU’RE INVITED</span><span>13 / 02 / 27</span></div><h3>Wedding<br /><em>Reception</em></h3><div className="event-info"><div><CalendarDays /><p><b>Saturday, 13 February 2027</b><span>Save the date</span></p></div><div><Clock3 /><p><b>11:00 AM onwards</b><span>Reception ceremony</span></p></div><div><MapPin /><p><b className="venue-script">Annalakshmi</b><span>6, Mayor Ramanathan Salai (Spur Tank Road), Chetpet</span></p></div></div><a className="map-link" href="https://maps.google.com/?q=Annalakshmi+6+Mayor+Ramanathan+Salai+Spur+Tank+Road+Chetpet" target="_blank" rel="noreferrer">GET DIRECTIONS <ArrowUpRight size={15} /></a></motion.div></div></motion.section>

    {/* The weekend / celebrations */}
    {/* <section className="schedule section-pad" id="weekend"><div className="schedule-head"><Eyebrow>03 — THE CELEBRATION</Eyebrow><h2>The <em>evening.</em></h2><p>One evening, all our favourite people, and memories we will keep forever.</p></div><div className="schedule-list"><div className="schedule-item"><span className="schedule-time">06:00 PM</span><div><h3>Welcome & mingle</h3><p>Arrive, say hello, and settle into the celebration.</p></div><span className="schedule-no">01</span></div><div className="schedule-item"><span className="schedule-time">06:30 PM</span><div><h3>The grand entrance</h3><p>Let’s welcome the newlyweds into the evening.</p></div><span className="schedule-no">02</span></div><div className="schedule-item"><span className="schedule-time">07:00 PM</span><div><h3>Cheers & celebrations</h3><p>Raise a toast, share a laugh, make a memory.</p></div><span className="schedule-no">03</span></div><div className="schedule-item"><span className="schedule-time">08:00 PM</span><div><h3>Dinner is served</h3><p>Good food, great company, and a lovely evening.</p></div><span className="schedule-no">04</span></div></div></section> */}

    {/* Travel */}
    {/* <section className="travel section-pad" id="travel"><div className="travel-heading"><Eyebrow>04 — TRAVEL & STAY</Eyebrow><h2>Getting <em>here.</em></h2><p>A few helpful notes to make your journey a little easier.</p></div><div className="travel-grid"><article><span>01 / BY ROAD</span><h3>Arriving by car</h3><p>The venue is easily accessible by road. Parking will be available for guests at the venue.</p><b>Chennai · Tamil Nadu</b></article><article><span>02 / BY TRAIN</span><h3>Coming by train</h3><p>Chennai Central and Egmore are the nearest major railway stations. Taxis are available outside both stations.</p><b>Plan your onward journey</b></article><article><span>03 / STAY</span><h3>Make a weekend of it</h3><p>There are several hotels and stays close to the venue. We recommend booking in advance.</p><b>Accommodation details to follow</b></article></div></section> */}

    {/* A few favourite frames */}
    {/* <section className="gallery"><div className="gallery-heading"><Eyebrow>A FEW FAVOURITE FRAMES</Eyebrow><h2>Little moments,<br /><em>big memories.</em></h2></div><div className="gallery-grid"><div className="gallery-item gallery-one"><img src={photos.flowers} alt="A quiet botanical detail" /><span>01 / THE DETAILS</span></div><div className="gallery-item gallery-two"><img src={photos.detail} alt="Wedding day details" /><span>02 / THE FEELING</span></div><div className="gallery-item gallery-three"><img src={photos.couple} alt="A couple together" /><span>03 / THE PROMISE</span></div></div><p className="gallery-note">A FEW FRAMES FROM OUR FAVOURITE KIND OF FOREVER</p></section> */}

    {/* A little note */}
    {/* <section className="gifts section-pad" id="gifts"><div className="gifts-heading"><Eyebrow>A LITTLE NOTE</Eyebrow><h2>Your presence<br /><em>is our present.</em></h2><p>Having you with us to celebrate is more than enough. Truly. Your love and blessings are all we ask for.</p></div><div className="gift-photo"><img src={photos.table} alt="A beautifully set celebration table" /><span>WITH LOVE, K & V</span></div></section> */}

    <motion.section className="rsvp section-pad" id="rsvp" initial={{ opacity: 1, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: .75, ease: [0.22, 1, 0.36, 1] }}><div className="rsvp-heading"><h2>RSVP.</h2><p>Kindly let us know if you can join us.</p></div><div className="rsvp-actions"><a className="rsvp-button" href="https://wa.me/919791192672?text=Hello%20Karthi%2C%20I%20would%20like%20to%20RSVP%20for%20the%20wedding." target="_blank" rel="noreferrer"><MessageCircle size={16} /><span className="rsvp-button-copy"><b>Karthi</b></span><ArrowUpRight size={14} /></a><a className="rsvp-button" href="https://wa.me/919840062577?text=We%20are%20delighted%20to%20attend%20Karthi%20%26%20Varuna%27s%20wedding!" target="_blank" rel="noreferrer"><MessageCircle size={16} /><span className="rsvp-button-copy"><b>K R Hariharan</b></span><ArrowUpRight size={14} /></a><a className="rsvp-button" href="https://wa.me/918056138201?text=We%20are%20delighted%20to%20attend%20Karthi%20%26%20Varuna%27s%20wedding!" target="_blank" rel="noreferrer"><MessageCircle size={16} /><span className="rsvp-button-copy"><b>N Sankaranarayanan</b></span><ArrowUpRight size={14} /></a></div></motion.section>

    <motion.footer className="footer" initial={{ opacity: 1, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: .7, ease: [0.22, 1, 0.36, 1] }}><div className="footer-top"><a href="#top" className="back-top">BACK TO TOP <ArrowUpRight size={14} /></a></div><div className="footer-bottom"><a className="footer-brand" href="#top">K<span>&</span>V.</a><span>13 FEBRUARY 2027 · CHENNAI</span></div></motion.footer>
  </main>;
}
