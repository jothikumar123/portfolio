import { Server, Database, Monitor } from 'lucide-react'
import Reveal from './Reveal'

const cards = [
  [Server, '01', 'Backend Engineering', 'Java, Spring Boot, Hibernate and REST APIs.'],
  [Database, '02', 'Database Management', 'MySQL, relational database design and CRUD operations.'],
  [Monitor, '03', 'Frontend Development', 'React.js, JavaScript, HTML5 and CSS3.'],
]

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container about">
        <Reveal>
          <p className="eyebrow">ABOUT ME</p>
          <h2>Engineering Mindset. <span className="grad">Continuous Growth.</span></h2>
        </Reveal>
        <Reveal delay={0.1} className="about__text">
          <p>I'm an MCA graduate and aspiring Java Full-Stack Developer passionate about building scalable backend applications and modern web interfaces. I work with Java, Spring Boot, Hibernate, MySQL, React.js, and RESTful APIs to develop reliable, user-friendly applications.</p>
          <p>My postgraduate studies gave me a strong grounding in computer science fundamentals, and I've applied them by building full-stack applications end to end: designing relational schemas, exposing REST APIs, and connecting them to React interfaces. I enjoy solving technical problems, designing efficient database structures, and writing clean, maintainable code.</p>
        </Reveal>
        <div className="about__cards">
          {cards.map(([Icon, n, t, d], i) => (
            <Reveal key={n} delay={0.1 * i} className="card infocard">
              <span className="infocard__n">{n}</span><Icon size={22} className="accent" />
              <h3>{t}</h3><p>{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
