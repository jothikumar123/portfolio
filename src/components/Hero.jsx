import { motion, useReducedMotion } from 'framer-motion'
import { Github, Linkedin, Mail, ArrowRight, Download, User } from 'lucide-react'
import { LINKS } from './Contact'

// Drop your photo at src/assets/profile.webp (png/jpg also work). Falls back to a silhouette if absent.
const found = import.meta.glob('../assets/profile.{webp,png,jpg,jpeg}', { eager: true, query: '?url', import: 'default' })
const photo = Object.values(found)[0]

const badges = ['MCA Graduate', 'Java Developer', 'Full-Stack Development', 'Open to Opportunities']
const tech = ['JAVA', 'SPRING BOOT', 'HIBERNATE', 'MYSQL', 'REACT.JS', 'REST API']
const floats = [['JAVA', 'f1'], ['SPRING BOOT', 'f2'], ['REACT', 'f3'], ['MYSQL', 'f4']]

export default function Hero() {
  const reduce = useReducedMotion()
  const item = (i) => ({ initial: reduce ? false : { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay: 0.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] } })
  return (
    <section id="home" className="hero">
      <div className="hero__glow" aria-hidden="true" />
      <div className="container hero__grid">
        <div className="hero__copy">
          <motion.p className="eyebrow" {...item(0)}>HELLO, I'M JOTHIKUMAR</motion.p>
          <motion.h1 {...item(1)}>
            Building <span className="grad">Scalable</span><br />
            <span className="grad">Backend Systems</span> &amp;<br />
            Modern Web Experiences.
          </motion.h1>
          <motion.p className="lead" {...item(2)}>
            Java Full-Stack Developer specializing in Spring Boot, REST APIs, database architecture, and modern React applications.
          </motion.p>
          <motion.ul className="badges" {...item(3)}>
            {badges.map((b, i) => <li key={b} className={i === 3 ? 'badge badge--live' : 'badge'}>{b}</li>)}
          </motion.ul>
          <motion.div className="cta" {...item(4)}>
            <a className="btn btn--primary" href="#projects">Explore My Projects <ArrowRight size={18} /></a>
            <a className="btn btn--ghost" href={LINKS.resume} download>Download Resume <Download size={18} /></a>
          </motion.div>
          <motion.div className="social" {...item(5)}>
            <a href={LINKS.github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>
            <a href={LINKS.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a>
            <a href={`mailto:${LINKS.email}`}><Mail size={18} /> Email</a>
          </motion.div>
        </div>

        <motion.div className="hero__visual" initial={reduce ? false : { opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.3 }}>
          <div className="gridfx" aria-hidden="true" />
          <div className="portrait">
            {photo
              ? <img src={photo} alt="Portrait of Jothikumar, Java Full-Stack Developer" fetchpriority="high" />
              : <div className="portrait__empty" role="img" aria-label="Profile photo placeholder"><User size={96} strokeWidth={1} /><span>Add src/assets/profile.webp</span></div>}
          </div>
          {floats.map(([t, c]) => <span key={t} className={`float ${c}`} aria-hidden="true">{t}</span>)}
        </motion.div>
      </div>

      <div className="techstrip" aria-label="Core technologies">
        <div className="container techstrip__row">
          {tech.map((t, i) => <span key={t}>{t}{i < tech.length - 1 && <i aria-hidden="true">|</i>}</span>)}
        </div>
      </div>
    </section>
  )
}
