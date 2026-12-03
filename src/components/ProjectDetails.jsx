import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { Links } from './ProjectCard'
import { projectImages } from '../data/projectImages'

function Diagram({ nodes }) {
  const w = 150, gap = 34, h = 56
  const total = nodes.length * w + (nodes.length - 1) * gap
  return (
    <div className="diagram" role="img" aria-label={`Architecture flow: ${nodes.join(' to ')}`}>
      <svg viewBox={`0 0 ${total + 4} ${h + 4}`} width="100%" style={{ minWidth: total / 1.4 }}>
        <defs><marker id="ar" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" fill="#E63946" /></marker></defs>
        {nodes.map((n, i) => {
          const x = 2 + i * (w + gap)
          return (
            <g key={n}>
              <rect x={x} y="2" width={w} height={h} rx="12" fill="#151515" stroke={i === 0 || i === nodes.length - 1 ? '#E63946' : 'rgba(255,255,255,.18)'} />
              <text x={x + w / 2} y={2 + h / 2 + 5} textAnchor="middle" fill="#fff" fontSize="14" fontFamily="Manrope, sans-serif" fontWeight="600">{n}</text>
              {i < nodes.length - 1 && <line x1={x + w + 4} y1={2 + h / 2} x2={x + w + gap - 4} y2={2 + h / 2} stroke="#E63946" strokeWidth="2" markerEnd="url(#ar)" />}
            </g>
          )
        })}
      </svg>
    </div>
  )
}

export default function ProjectDetails({ project: p, onClose }) {
  const ref = useRef(null)
  useEffect(() => {
    if (!p) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    ref.current?.focus()
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey) }
  }, [p, onClose])

  return (
    <AnimatePresence>
      {p && (
        <motion.div className="modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div className="modal__panel" role="dialog" aria-modal="true" aria-label={`${p.name} case study`} tabIndex={-1} ref={ref}
            initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 24, opacity: 0 }} transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}>
            <button className="modal__close" onClick={onClose} aria-label="Close case study"><X size={20} /></button>
            <p className="eyebrow">CASE STUDY · {p.category}</p>
            <h2>{p.name}</h2>
            <p className="lead">{p.overview}</p>

            {projectImages(p.id).length > 0 && <div className="gallery">{projectImages(p.id).map((u, i) => <img key={u} src={u} alt={`${p.name} screenshot ${i + 1}`} loading="lazy" />)}</div>}
            <h4>Architecture</h4><Diagram nodes={p.flow} />
            <div className="modal__cols">
              <div><h4>Technology stack</h4><ul className="chips">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
                <h4>API workflow</h4>
                <ol className="plain">{p.workflow.map((w) => <li key={w}>{w}</li>)}</ol>
              </div>
              <div><h4>Database design overview</h4>
                <ul className="chips">{p.entities.map((s) => <li key={s}>{s}</li>)}</ul>
                <p className="muted small">Core entities shown for orientation. Update to match your final schema.</p>
                <h4>Key implementation decisions</h4>
                <ul className="plain">{p.decisions.map((d) => <li key={d}>{d}</li>)}</ul>
              </div>
            </div>
            {p.planned.length > 0 && <p className="note"><strong>To confirm:</strong> {p.planned.join(' · ')}</p>}
            <Links project={p} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
