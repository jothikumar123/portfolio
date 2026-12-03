import { GraduationCap, Award } from 'lucide-react'
import Reveal from './Reveal'

const timeline = [
  { degree: 'Master of Computer Applications (MCA)', place: 'S. Veerasamy Chettiar College of Engineering and Technology (SVCET), Puliyangudi', uni: 'Anna University', score: '87%', when: 'Jul 2023 – Sep 2025' },
  { degree: 'B.Sc. Computer Science', place: 'MSU College, Tenkasi', uni: 'Manonmaniam Sundaranar University', score: '82%', when: 'Jul 2020 – May 2023' },
  { degree: 'Higher Secondary Certificate (HSC)', place: 'Nadar Committee Higher Secondary School, Ramanathapuram', when: 'Jun 2018 – Apr 2020' },
]
const certs = [['Java Full Stack Development', 'QSpiders'], ['Software Testing', 'Open Mentor']]

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <Reveal>
          <p className="eyebrow">EDUCATION</p>
          <h2>Education &amp; <span className="grad">Academic Background</span></h2>
        </Reveal>
        <ol className="timeline">
          {timeline.map((t, i) => (
            <li key={t.degree}>
              <Reveal delay={0.1 * i} className="card tl">
                <span className="edu__icon"><GraduationCap size={24} /></span>
                <div>
                  <span className="tl__when">{t.when}</span>
                  <h3>{t.degree}</h3>
                  <p>{t.place}</p>
                  {t.uni && <p className="muted">{t.uni}</p>}
                  {t.score && <span className="score">{t.score}</span>}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
        <Reveal><h4 className="certhead">Certifications</h4></Reveal>
        <div className="certs">
          {certs.map(([n, o], i) => (
            <Reveal key={n} delay={0.1 * i} className="card cert"><Award size={20} className="accent" /><div><strong>{n}</strong><p className="muted">{o}</p></div></Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
