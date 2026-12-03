import { Github, ExternalLink, ArrowUpRight, Check } from 'lucide-react'
import { motion } from 'framer-motion'
import { projectImages } from '../data/projectImages'

export function Links({ project }) {
  const ph = (label, Icon, url) => url
    ? <a className="linkbtn" href={url} target="_blank" rel="noreferrer"><Icon size={16} /> {label}</a>
    : <span className="linkbtn linkbtn--off" title="Link to be added"><Icon size={16} /> {label} · placeholder</span>
  return <div className="linkrow">{ph('GitHub', Github, project.github)}{ph('Live Demo', ExternalLink, project.demo)}</div>
}

function Mock({ name }) {
  return (
    <div className="mock" aria-hidden="true">
      <div className="mock__bar"><i /><i /><i /><span>{name.toLowerCase().replace(/[^a-z]+/g, '-')}.app</span></div>
      <div className="mock__body">
        <div className="mock__side"><b /><b /><b /><b /></div>
        <div className="mock__main">
          <div className="mock__stats"><u /><u /><u /></div>
          <div className="mock__chart">{[40, 65, 50, 80, 58, 90, 70].map((h, i) => <em key={i} style={{ height: `${h}%` }} />)}</div>
          <div className="mock__rows"><s /><s /><s /></div>
        </div>
      </div>
    </div>
  )
}

export default function ProjectCard({ project: p, onOpen }) {
  return (
    <motion.article className="card project" whileHover={{ y: -6 }} transition={{ duration: 0.25 }}>
      {(() => { const imgs = projectImages(p.id); return imgs.length ? <img className="shot" src={imgs[0]} alt={`${p.name} screenshot`} loading="lazy" /> : <Mock name={p.name} /> })()}
      <div className="project__body">
        <div className="project__head"><span className="eyebrow">{p.index} · {p.category}</span><h3>{p.name}</h3></div>
        <p>{p.overview}</p>
        <p className="muted"><strong>Problem:</strong> {p.problem}</p>
        <h4>Implemented features</h4>
        <ul className="checks">{p.implemented.map((f) => <li key={f}><Check size={14} />{f}</li>)}</ul>
        {p.planned.length > 0 && (<><h4>Planned / to confirm</h4><ul className="checks checks--planned">{p.planned.map((f) => <li key={f}>{f}</li>)}</ul></>)}
        <ul className="chips">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
        <h4>Architecture highlights</h4>
        <ul className="plain">{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
        <Links project={p} />
        <button className="btn btn--primary btn--full" onClick={onOpen}>View Case Study <ArrowUpRight size={18} /></button>
      </div>
    </motion.article>
  )
}
