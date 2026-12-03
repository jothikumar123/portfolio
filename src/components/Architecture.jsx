import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { Monitor, Send, Cpu, Workflow, Layers, Database } from 'lucide-react'
import Reveal from './Reveal'

const layers = [
  [Monitor, 'React.js Frontend', 'Component-driven UI that manages state and calls the backend.'],
  [Send, 'REST API Requests', 'JSON over HTTP using clear, resource-oriented endpoints.'],
  [Cpu, 'Spring Boot Controllers', 'Receive requests, validate input and delegate to services.'],
  [Workflow, 'Service Layer', 'Holds business rules and transaction boundaries.'],
  [Layers, 'Spring Data JPA / Hibernate', 'Maps entities to tables and removes boilerplate data access.'],
  [Database, 'MySQL Database', 'Relational storage with well-defined entity relationships.'],
]

export default function Architecture() {
  const reduce = useReducedMotion()
  const [on, setOn] = useState(0)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (reduce || paused) return
    const t = setInterval(() => setOn((v) => (v + 1) % layers.length), 1800)
    return () => clearInterval(t)
  }, [reduce, paused])

  return (
    <section id="architecture" className="section section--alt">
      <div className="container">
        <Reveal>
          <p className="eyebrow">ARCHITECTURE</p>
          <h2>How I Build <span className="grad">Applications</span></h2>
        </Reveal>
        <ol className="flow" onMouseLeave={() => setPaused(false)}>
          {layers.map(([Icon, t, d], i) => (
            <li key={t} className={`flow__step ${i === on ? 'is-on' : ''} ${i < on ? 'is-past' : ''}`}
              onMouseEnter={() => { setPaused(true); setOn(i) }} onFocus={() => { setPaused(true); setOn(i) }} tabIndex={0}>
              <span className="flow__icon"><Icon size={20} /></span>
              <div><h3>{t}</h3><p>{d}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
