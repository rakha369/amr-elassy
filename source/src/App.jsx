import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useScroll, useSpring, useTransform, animate, AnimatePresence, useReducedMotion } from 'framer-motion'
import { LINKS, ORGS, STATS, CAREER, DEALS, REPORTS, SKILLS, EDU, GALLERY } from './data.js'
import amr from './assets/amr.jpg'
import ghazl from './assets/ghazl.png'
import { Pitch3D } from './three.jsx'

const I = ({ n, s = 18 }) => <svg className="i" width={s} height={s}><use href={'#' + n} /></svg>
const ease = [0.22, 1, 0.36, 1]
const up = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } }
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } }
const Reveal = ({ children, className, as = 'div', ...p }) => {
  const M = motion[as]
  return <M className={className} variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.01 }} {...p}>{children}</M>
}
const Rich = ({ t }) => Array.isArray(t) ? <>{t[0]}<b>{t[1]}</b>{t[2]}</> : t

function Counter({ to, suffix = '' }) {
  const ref = useRef(), seen = useInView(ref, { once: true }), [v, setV] = useState(0)
  useEffect(() => { if (!seen || typeof to !== 'number') return; const c = animate(0, to, { duration: 1.6, ease, onUpdate: x => setV(Math.round(x)) }); return () => c.stop() }, [seen, to])
  return <b ref={ref}>{typeof to === 'number' ? v.toLocaleString('en') : to}{suffix}</b>
}

function Head({ kick, title, sub }) {
  return <Reveal className="head">
    <motion.p variants={up} className="kick">{kick}</motion.p>
    <motion.h2 variants={up}>{title}</motion.h2>
    {sub && <motion.p variants={up} className="sub">{sub}</motion.p>}
  </Reveal>
}

function Nav() {
  const { scrollYProgress } = useScroll(), x = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return <nav><div className="wrap">
    <a className="brand" href="#top"><span className="mono">AE</span>AMR ELASSY</a>
    <div className="links">{[['clubs', 'Clubs'], ['experience', 'Experience'], ['transfers', 'Transfers'], ['reports', 'Reports'], ['skills', 'Skills'], ['gallery', 'Gallery'], ['contact', 'Contact']].map(([h, l]) => <a key={h} href={'#' + h}>{l}</a>)}</div>
    <div className="soc"><a href={LINKS.linkedin} aria-label="LinkedIn"><I n="in" /></a><a href={'mailto:' + LINKS.email} aria-label="Email"><I n="mail" /></a></div>
  </div><motion.i className="prog" style={{ scaleX: x }} /></nav>
}

function Hero() {
  const { scrollY } = useScroll(), y = useTransform(scrollY, [0, 600], [0, 90]), rm = useReducedMotion()
  const name = ['AMR', 'ELASSY']
  return <header className="hero" id="top">
    <div className="wrap hgrid">
      <div>
        <motion.span className="chip" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }}><i />Head Scout &amp; Football Data Analyst</motion.span>
        <h1>{name.map((w, wi) => <span key={w} className={wi ? 'blue' : ''}>{[...w].map((ch, i) =>
          <motion.span key={i} className="ch" initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ delay: 0.15 + wi * 0.25 + i * 0.05, duration: 0.8, ease }}>{ch}</motion.span>)}</span>)}</h1>
        <motion.p className="lede" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .8, duration: .7 }}>Head Scout and First-Team Data Analyst at Ghazl El Mahalla SC and Co-Founder &amp; CEO of RakTech Sports. 7+ years in football scouting, recruitment and player representation, combining statistical profiling with live and video evaluation to land the right signings.</motion.p>
        <motion.div className="btns" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
          <a className="btn p" href="#experience">MY EXPERIENCE <I n="arr" /></a>
          <a className="btn" href="#reports">SCOUTING REPORTS</a>
        </motion.div>
        <Reveal className="stats">{STATS.map(s => <motion.div key={s.label} variants={up}><Counter to={s.v} suffix={s.suffix} /><span>{s.label}</span></motion.div>)}</Reveal>
      </div>
      <motion.div className="visual" style={{ y: rm ? 0 : y }}>
        <motion.figure className="photo" initial={{ opacity: 0, scale: .92, rotate: -2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: .3, duration: .9, ease }}>
          <img src={amr} alt="Amr Alaa Elassy" />
          <motion.span className="tag" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.1 }}><img src={ghazl} alt="" />Head Scout · Ghazl El Mahalla</motion.span>
        </motion.figure>
      </motion.div>
    </div>
  </header>
}

function Clubs() {
  return <section className="band alt" id="clubs"><div className="wrap">
    <Head kick="Trusted by" title="Clubs & Organisations" sub="Clubs, agencies and companies Amr has scouted, recruited and advised for." />
    <div className="marquee" aria-hidden="true"><div className="track">{[...ORGS, ...ORGS, ...ORGS].map((o, i) => <span key={i} className="mq" style={o.bg ? { background: o.bg } : null}><img src={o.logo} alt="" /></span>)}</div></div>
    <Reveal className="clubs">{ORGS.map(o => <motion.a variants={up} whileHover={{ y: -6 }} key={o.name} className="club" href={o.url}>
      <div className="crest" style={o.bg ? { background: o.bg, borderColor: o.bg } : null}><img src={o.logo} alt={o.name} /></div><strong>{o.name}</strong><small>{o.role}</small></motion.a>)}</Reveal>
  </div></section>
}

function Career() {
  const ref = useRef(), { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] }), h = useSpring(scrollYProgress, { stiffness: 80, damping: 25 })
  return <section className="band" id="experience"><div className="wrap">
    <Head kick="Career" title="Match Record" sub="Career progression laid out as a match timeline, latest first." />
    <div className="match" ref={ref}>
      <div className="kick-off" /><motion.i className="spine" style={{ scaleY: h }} />
      {CAREER.map((c, i) => <motion.div key={c.title} className={'ev ' + (i % 2 ? 'l' : 'r')} initial={{ opacity: 0, x: i % 2 ? -50 : 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .7, ease }}>
        <article>
          <div className="hd">{c.org.logo && <span className="lg" style={c.org.bg ? { background: c.org.bg, borderColor: c.org.bg } : null}><img src={c.org.logo} alt="" /></span>}
            <div><h3>{c.title}</h3>{c.org.url ? <a className="org" href={c.org.url}>{c.org.name}</a> : <span className="org">{c.org.name}</span>}</div></div>
          <span className="meta">{c.meta}</span>
          <ul>{c.points.map((p, j) => <li key={j}><Rich t={p} /></li>)}</ul>
          <div className="tags">{c.tags.map(t => <span key={t}>{t}</span>)}</div>
        </article>
        <motion.span className="min" initial={{ scale: 0, rotate: -20 }} whileInView={{ scale: 1, rotate: 0 }} viewport={{ once: true }} transition={{ type: 'spring', stiffness: 260, damping: 14, delay: .2 }}>{c.min}</motion.span>
      </motion.div>)}
    </div>
  </div></section>
}

function Transfers({ openReport }) {
  return <section className="band alt" id="transfers"><div className="wrap">
    <Head kick="Results" title="Transfer Record" sub="Signings and deals Amr scouted, recommended or worked on directly." />
    <Reveal className="deals">{DEALS.map(d => <motion.div variants={up} whileHover={{ y: -6 }} key={d.title} className="deal">
      <div className={'dl' + (d.dark ? ' dk' : '') + (d.purple ? ' pu' : '')}><img src={d.logo} alt="" /></div>
      <span className="lab">{d.lab}</span><h3>{d.title}</h3><div className="who">{d.who}</div><p>{d.text}</p>
      {d.sheet && <ul className="sheet">{d.sheet.map(n => <li key={n}>{n}{d.reports.includes(n) && <button onClick={() => openReport(n)}>Report <I n="arr" s={14} /></button>}</li>)}</ul>}
      {d.big && <><div className="big"><Counter to={d.big} /></div><p>{d.bigLabel}</p></>}
    </motion.div>)}</Reveal>
  </div></section>
}

function Bar({ label, value, max, pct }) {
  return <div className="bar"><div className="bl"><span>{label}</span><b>{pct ? value + '%' : value}</b></div>
    <div className="bt"><motion.i initial={{ width: 0 }} whileInView={{ width: (pct ? value : value / max * 100) + '%' }} viewport={{ once: true }} transition={{ duration: 1.1, ease }} /></div></div>
}

function Report({ r }) {
  const max = r.groups ? Math.max(...r.groups.flatMap(g => g.rows.map(x => x[1]))) : 0
  return <motion.article key={r.id} className="report" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: .5, ease }}>
    <div className="rtop">
      <div>
        <span className="stamp">Scouting report · {r.outcome}</span>
        <h3>{r.name}</h3><p className="full">{r.full} · {r.role}</p>
        <dl className="facts">{r.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        <div className="season">{r.season.map(([k, v]) => <div key={k}><Counter to={v} /><span>{k}</span></div>)}</div>
      </div>
      <div className="pitchbox"><Pitch3D zone={r.zone} /><span className="zl">Primary zone · {r.zone.label}</span></div>
    </div>
    {r.groups && <div className="groups">{r.groups.map(g => <div key={g.title} className="grp"><h4>{g.title}</h4>
      {g.rows.map(([k, v]) => <Bar key={k} label={k} value={v} max={max} />)}
      <div className="pcts">{g.pct.map(([k, v]) => <Ring key={k} label={k} value={v} />)}</div></div>)}</div>}
    {r.record && <div className="grp"><h4>Goal record</h4><div className="scroll"><table><thead><tr><th>Club</th><th>Level</th><th>Apps</th><th>Goals</th><th>Assists</th></tr></thead>
      <tbody>{r.record.map(row => <tr key={row[0]}><td>{row[0]}</td><td>{row[1]}</td><td>{row[2]}</td><td><b>{row[3]}</b></td><td>{row[4] ?? '–'}</td></tr>)}</tbody></table></div></div>}
    <blockquote className="verdict"><I n="eye" />{r.verdict}</blockquote>
    <div className="sw">
      <div className="plus"><h4>Strengths</h4><ul>{r.strengths.map(s => <li key={s}>{s}</li>)}</ul></div>
      {r.watch.length > 0 && <div className="minus"><h4>Watch points</h4><ul>{r.watch.map(s => <li key={s}>{s}</li>)}</ul></div>}
    </div>
    <div className="grp"><h4>Career path</h4><ol className="path">{r.path.map(s => <li key={s}>{s}</li>)}</ol></div>
    <div className="vids">{r.videos.map((v, i) => <a key={v} className="btn p" href={v}><I n="play" />Watch video {r.videos.length > 1 ? i + 1 : ''}</a>)}</div>
  </motion.article>
}

function Ring({ label, value }) {
  const C = 2 * Math.PI * 26
  return <div className="ring"><svg viewBox="0 0 64 64" width="64" height="64"><circle cx="32" cy="32" r="26" className="rb" />
    <motion.circle cx="32" cy="32" r="26" className="rf" strokeDasharray={C} initial={{ strokeDashoffset: C }} whileInView={{ strokeDashoffset: C * (1 - value / 100) }} viewport={{ once: true }} transition={{ duration: 1.3, ease }} /></svg>
    <b>{value}%</b><span>{label}</span></div>
}

function Reports({ active, setActive }) {
  const r = REPORTS.find(x => x.id === active)
  return <section className="band" id="reports"><div className="wrap">
    <Head kick="Documented work" title="Scouting Reports" sub="Pre-signing reports Amr wrote on players who went on to join Ghazl El Mahalla SC." />
    <div className="tabs" role="tablist">{REPORTS.map(x => <button key={x.id} role="tab" aria-selected={x.id === active} className={x.id === active ? 'on' : ''} onClick={() => setActive(x.id)}>
      {x.id === active && <motion.i layoutId="tabbg" className="tabbg" />}<span>{x.name}</span><small>{x.role}</small></button>)}</div>
    <AnimatePresence mode="wait"><Report key={r.id} r={r} /></AnimatePresence>
  </div></section>
}

function Skills() {
  return <section className="band alt" id="skills"><div className="wrap">
    <Head kick="Toolkit" title="Scouting Arsenal" sub="Skills and platforms behind every shortlist, report and deal." />
    <Reveal className="ars">{SKILLS.map(s => <motion.div variants={up} key={s.t} className="ar"><h3><I n={s.i} />{s.t}</h3>
      <div className="pills">{s.p.map(x => <motion.span whileHover={{ scale: 1.06 }} key={x}>{x}</motion.span>)}</div></motion.div>)}</Reveal>
  </div></section>
}

function Edu() {
  return <section className="band" id="education"><div className="wrap">
    <Head kick="Education" title="Courses & Certifications" sub="An engineering degree and data diplomas behind the data-led scouting." />
    <Reveal className="edu">{EDU.map(e => <motion.div variants={up} key={e.t} className="ed"><span className="ic"><I n={e.i} /></span>
      <div><strong>{e.t}</strong>{e.ou ? <a className="o" href={e.ou}>{e.o}</a> : <span className="o">{e.o}</span>}<p>{e.d} {e.link && <a className="o" href={e.link[1]}>{e.link[0]}</a>}</p></div><time>{e.when}</time></motion.div>)}</Reveal>
  </div></section>
}

function Gallery() {
  const [i, setI] = useState(-1), n = GALLERY.length
  useEffect(() => {
    if (i < 0) return
    const k = e => { if (e.key === 'Escape') setI(-1); if (e.key === 'ArrowRight') setI(x => (x + 1) % n); if (e.key === 'ArrowLeft') setI(x => (x - 1 + n) % n) }
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k)
  }, [i, n])
  return <section className="band alt" id="gallery"><div className="wrap">
    <Head kick="On the ground" title="Photo Gallery" sub="Stadiums, clubs, academies and events from Amr’s work in Egyptian football." />
    <div className="gal">{GALLERY.map((g, j) => <motion.button initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: .6, ease }} key={j} className="ph" onClick={() => setI(j)} whileHover={{ y: -4 }} aria-label={'Open photo: ' + g.cap}>
      <img src={g.src} alt={g.cap} loading="lazy" style={{ objectPosition: g.pos }} /><span className="cap"><small>{g.tag}</small>{g.cap}</span></motion.button>)}</div>
  </div>
  <AnimatePresence>{i >= 0 && <motion.div className="lb" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setI(-1)} role="dialog" aria-modal="true">
    <motion.figure key={i} initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .35, ease }} onClick={e => e.stopPropagation()}>
      <img src={GALLERY[i].src} alt={GALLERY[i].cap} /><figcaption>{GALLERY[i].cap}<span>{i + 1} / {n}</span></figcaption>
    </motion.figure>
    <button className="lbx" aria-label="Close" onClick={() => setI(-1)}>×</button>
    <button className="lbn p" aria-label="Previous photo" onClick={e => { e.stopPropagation(); setI((i - 1 + n) % n) }}>‹</button>
    <button className="lbn n" aria-label="Next photo" onClick={e => { e.stopPropagation(); setI((i + 1) % n) }}>›</button>
  </motion.div>}</AnimatePresence></section>
}

function Contact() {
  return <section className="band contact" id="contact"><div className="wrap">
    <Reveal><motion.h2 variants={up}>Looking for the Right Signing?</motion.h2>
      <motion.p variants={up} className="sub">Open to scouting, recruitment and advisory roles with clubs, agencies and investors.</motion.p>
      <motion.div variants={up} className="btns center"><a className="btn w" href={'mailto:' + LINKS.email}><I n="mail" />GET IN TOUCH</a><a className="btn o" href={LINKS.linkedin}><I n="in" />CONNECT ON LINKEDIN</a></motion.div></Reveal>
    <Reveal className="cgrid">
      <motion.div variants={up}><I n="pin" s={26} /><b>Egypt</b><small>Based in Egypt</small></motion.div>
      <motion.a variants={up} href={LINKS.tel}><I n="ph" s={26} /><b>{LINKS.phone}</b><small>Direct call</small></motion.a>
      <motion.a variants={up} href={'mailto:' + LINKS.email}><I n="mail" s={26} /><b>{LINKS.email}</b><small>Email me</small></motion.a>
    </Reveal>
  </div></section>
}

const ICONS = <svg width="0" height="0" style={{ position: 'absolute' }}>
  <symbol id="in" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" /></symbol>
  <symbol id="mail" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></symbol>
  <symbol id="pin" viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></symbol>
  <symbol id="ph" viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></symbol>
  <symbol id="arr" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6" /></symbol>
  <symbol id="play" viewBox="0 0 24 24"><path d="M7 5v14l12-7z" /></symbol>
  <symbol id="eye" viewBox="0 0 24 24"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></symbol>
  <symbol id="bar" viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></symbol>
  <symbol id="pen" viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16z" /><path d="m13.5 6.5 4 4" /></symbol>
  <symbol id="ball" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="m12 7 4 3-1.5 4.5h-5L8 10z" /></symbol>
  <symbol id="db" viewBox="0 0 24 24"><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></symbol>
  <symbol id="cap" viewBox="0 0 24 24"><path d="m2 9 10-5 10 5-10 5z" /><path d="M6 11v5c3 2.5 9 2.5 12 0v-5" /></symbol>
  <symbol id="brief" viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5h6v2M3 13h18" /></symbol>
  <symbol id="user" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6" /></symbol>
</svg>

export default function App() {
  const [active, setActive] = useState(REPORTS[0].id)
  const openReport = name => { const r = REPORTS.find(x => x.name === name); if (r) { setActive(r.id); document.getElementById('reports').scrollIntoView({ behavior: 'smooth' }) } }
  return <>{ICONS}<Nav /><Hero /><Clubs /><Career /><Transfers openReport={openReport} /><Reports active={active} setActive={setActive} /><Skills /><Edu /><Gallery /><Contact />
    <footer>© 2026 Amr Alaa Elassy · <a href={LINKS.facebook}>Facebook</a> · <a href={LINKS.linkedin}>LinkedIn</a></footer></>
}
