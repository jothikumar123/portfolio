import { useState } from 'react'
import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'
import ProjectDetails from './ProjectDetails'
import Reveal from './Reveal'

export default function Projects() {
  const [selected, setSelected] = useState(null)
  return (
    <section id="projects" className="section">
      <div className="container">
        <Reveal>
          <p className="eyebrow">FEATURED WORK</p>
          <h2>Selected Projects <span className="grad">&amp; Engineering Work</span></h2>
        </Reveal>
        <div className="projects">
          {projects.map((p, i) => <Reveal key={p.id} delay={0.1 * i}><ProjectCard project={p} onOpen={() => setSelected(p)} /></Reveal>)}
        </div>
      </div>
      <ProjectDetails project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
