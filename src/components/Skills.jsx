import { skillGroups } from '../data/skills'
import Reveal from './Reveal'

export default function Skills() {
  return (
    <section id="skills" className="section section--alt">
      <div className="container">
        <Reveal>
          <p className="eyebrow">TECHNICAL SKILLS</p>
          <h2>Tools &amp; Technologies <span className="grad">I Work With.</span></h2>
        </Reveal>
        <div className="skills">
          {skillGroups.map((g, i) => (
            <Reveal key={g.title} delay={0.08 * i} className="card skillcard">
              <h3>{g.title}</h3>
              <ul>
                {g.items.map(([name, Icon]) => (
                  <li key={name} tabIndex={0}><Icon size={16} aria-hidden="true" /> {name}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
