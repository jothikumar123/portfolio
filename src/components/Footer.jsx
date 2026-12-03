import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react'
import { LINKS } from './Contact'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__row">
        <div><strong>Jothikumar</strong><p>Java Full-Stack Developer</p></div>
        <div className="footer__links">
          <a href={LINKS.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>
          <a href={LINKS.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a>
          <a href={`mailto:${LINKS.email}`}><Mail size={16} /> Email</a>
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><ArrowUp size={16} /> Back to Top</button>
        </div>
      </div>
      <p className="container copy">© 2026 Jothikumar. All Rights Reserved.</p>
    </footer>
  )
}
