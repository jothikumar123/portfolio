import { useState } from 'react'
import { Mail, Github, Linkedin, Download, Phone, MapPin, Loader2, CheckCircle2, AlertCircle } from 'lucide-react'
import Reveal from './Reveal'

export const LINKS = {
  email: 'jothikumar811@gmail.com',
  phone: '+919344798492',
  phoneDisplay: '+91 93447 98492',
  location: 'Chennai, Tamil Nadu',
  github: 'https://github.com/jothikumar123',
  linkedin: 'https://www.linkedin.com/in/jothi-kumar-amos',
  resume: '/Jothikumar_Resume.pdf',
}
// Messages are delivered to LINKS.email through FormSubmit (https://formsubmit.co).
// One-time setup: send the first message, then click the activation link FormSubmit emails to this inbox.
const ENDPOINT = `https://formsubmit.co/ajax/${LINKS.email}`
const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)

function validate(f) {
  const e = {}
  if (!f.name.trim()) e.name = 'Please enter your name.'
  if (!f.email.trim()) e.email = 'Please enter your email.'
  else if (!emailOk(f.email)) e.email = 'Enter a valid email address.'
  if (!f.subject.trim()) e.subject = 'Please add a subject.'
  if (f.message.trim().length < 10) e.message = 'Message should be at least 10 characters.'
  return e
}

export default function Contact() {
  const empty = { name: '', email: '', subject: '', message: '' }
  const [f, setF] = useState(empty)
  const [err, setErr] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [note, setNote] = useState('')

  const change = (k) => (e) => { setF({ ...f, [k]: e.target.value }); if (err[k]) setErr({ ...err, [k]: undefined }) }
  const mailto = `mailto:${LINKS.email}?subject=${encodeURIComponent(f.subject || 'Portfolio enquiry')}&body=${encodeURIComponent(f.message)}`

  const submit = async (e) => {
    e.preventDefault()
    const v = validate(f); setErr(v)
    if (Object.keys(v).length) return
    setStatus('loading'); setNote('')
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name: f.name, email: f.email, message: f.message, _subject: `Portfolio: ${f.subject}`, _template: 'table', _captcha: 'false' }),
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok && (data.success === true || data.success === 'true')) { setStatus('success'); setF(empty) }
      else if (/activat/i.test(data.message || '')) { setStatus('activate') }
      else { setStatus('error'); setNote(data.message || 'The message service rejected the request.') }
    } catch {
      setStatus('error'); setNote('Could not reach the message service.')
    }
  }

  const field = (k, label, props = {}) => (
    <label className="field">
      <span>{label}</span>
      {props.area
        ? <textarea rows="5" value={f[k]} onChange={change(k)} aria-invalid={!!err[k]} aria-describedby={err[k] ? `${k}-e` : undefined} />
        : <input type={props.type || 'text'} value={f[k]} onChange={change(k)} aria-invalid={!!err[k]} aria-describedby={err[k] ? `${k}-e` : undefined} />}
      {err[k] && <em id={`${k}-e`} role="alert">{err[k]}</em>}
    </label>
  )

  return (
    <section id="contact" className="section section--alt">
      <div className="container contact">
        <Reveal>
          <p className="eyebrow">CONTACT</p>
          <h2>Let's Build Something <span className="grad">Great Together.</span></h2>
          <p className="lead">I'm actively looking for opportunities as a Java Full-Stack Developer, Backend Developer, or Junior React Developer.</p>
          <ul className="contact__links">
            <li><Mail size={18} /><a href={`mailto:${LINKS.email}`}>{LINKS.email}</a></li>
            <li><Phone size={18} /><a href={`tel:${LINKS.phone}`}>{LINKS.phoneDisplay}</a></li>
            <li><MapPin size={18} />{LINKS.location}</li>
            <li><Github size={18} /><a href={LINKS.github} target="_blank" rel="noreferrer">github.com/jothikumar123</a></li>
            <li><Linkedin size={18} /><a href={LINKS.linkedin} target="_blank" rel="noreferrer">linkedin.com/in/jothi-kumar-amos</a></li>
            <li><Download size={18} /><a href={LINKS.resume} download="Jothikumar_Resume.pdf">Download resume (PDF)</a></li>
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <form className="card form" onSubmit={submit} noValidate>
            {field('name', 'Name')}
            {field('email', 'Email', { type: 'email' })}
            {field('subject', 'Subject')}
            {field('message', 'Message', { area: true })}
            <button className="btn btn--primary btn--full" disabled={status === 'loading'}>
              {status === 'loading' ? <><Loader2 size={18} className="spin" /> Sending…</> : 'Send Message'}
            </button>
            <div aria-live="polite">
              {status === 'success' && <p className="ok"><CheckCircle2 size={16} /> Message sent. It has been delivered to Jothikumar's inbox.</p>}
              {status === 'activate' && <p className="warn"><AlertCircle size={16} /> <span>One-time setup: the form service just emailed an activation link to {LINKS.email}. Click <b>Activate Form</b> in that email (check Spam/Promotions), then send this message again.</span></p>}
              {status === 'error' && <p className="warn"><AlertCircle size={16} /> <span>{note} You can still <a href={mailto}><u>email me directly</u></a>.</span></p>}
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
