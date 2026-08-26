import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowLeft, ArrowRight, Camera as Instagram, Mail, MapPin, Quote } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { faqs, process, testimonials, trainer } from '../../data/trainer'
import { Reveal } from '../motion/Reveal'
import { Button } from '../ui/Button'

export function ResultsSection() {
  const [active, setActive] = useState(0)
  const reduce = useReducedMotion()
  const change = (direction: number) => setActive(current => (current + direction + testimonials.length) % testimonials.length)
  return <section id="results" className="section results"><div className="container"><Reveal className="section-heading"><p className="eyebrow">Demo client stories</p><h2>Progress you can <em>feel.</em></h2></Reveal><div className="results__panel"><Quote className="quote-mark" aria-hidden="true" /><AnimatePresence mode="wait"><motion.div key={active} initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? {} : { opacity: 0, y: -12 }} transition={{ duration: .35 }}><p className="results__quote">“{testimonials[active].quote}”</p><div className="results__meta"><span><b>{testimonials[active].label}</b>{testimonials[active].outcome}</span><small>Demo content — replace with a verified client result.</small></div></motion.div></AnimatePresence><div className="result-controls"><button onClick={() => change(-1)} aria-label="Previous story"><ArrowLeft /></button><span>0{active + 1} / 0{testimonials.length}</span><button onClick={() => change(1)} aria-label="Next story"><ArrowRight /></button></div></div><div className="metrics"><div><strong>1:1</strong><span>Personalized attention</span></div><div><strong>100%</strong><span>Goal-focused programming</span></div><div><strong>Weekly</strong><span>Progress accountability</span></div></div></div></section>
}

export function ProcessSection() {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !ref.current) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.process-line__fill', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top 65%', end: 'bottom 65%', scrub: .5 } })
      gsap.utils.toArray<HTMLElement>('.process-step').forEach(step => ScrollTrigger.create({ trigger: step, start: 'top 65%', end: 'bottom 65%', toggleClass: { targets: step, className: 'is-active' } }))
    }, ref)
    return () => ctx.revert()
  }, [])
  return <section ref={ref} id="process" className="section process section--cream"><div className="container process__grid"><Reveal className="process__intro"><p className="eyebrow eyebrow--dark">How it works</p><h2>Your path <em>forward.</em></h2><p>From the first conversation to every measured win, you’ll know what comes next.</p><Button href={trainer.bookingUrl}>Start with step one</Button></Reveal><div className="process__steps"><div className="process-line"><span className="process-line__fill" /></div>{process.map(([number, title, text]) => <div className="process-step" key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div></div>)}</div></div></section>
}

export function SocialSection() {
  const crops = ['social--one', 'social--two', 'social--three', 'social--four']
  return <section className="section social"><div className="container"><Reveal className="social__heading"><div><p className="eyebrow">Stay connected</p><h2>Train with me.<br /><em>Follow the journey.</em></h2></div><Button href={trainer.instagram} variant="secondary"><Instagram size={18} /> Follow on Instagram</Button></Reveal><div className="social-grid">{crops.map((name, i) => <Reveal key={name} className={`social-tile ${name}`} delay={i * .06}><img src={`${import.meta.env.BASE_URL}${i % 2 ? 'images/coaching-session.webp' : 'images/sled-training.webp'}`} alt={i % 2 ? 'Personal coaching session in the gym' : 'Strength and conditioning workout in progress'} loading="lazy" /><span><Instagram /> Sample post</span></Reveal>)}</div><p className="demo-label">Static sample gallery. Replace images and connect the trainer’s real Instagram profile.</p></div></section>
}

export function FAQSection() {
  const [open, setOpen] = useState<number | null>(0)
  return <section id="faq" className="section faq section--cream"><div className="container faq__grid"><Reveal><p className="eyebrow eyebrow--dark">Common questions</p><h2>Start with <em>clarity.</em></h2><p>Still wondering if coaching is right for you? A free consultation is simply a conversation—no pressure.</p><Button variant="text" href={trainer.emailHref}>Ask a different question</Button></Reveal><div className="accordion">{faqs.map(([question, answer], index) => { const expanded = open === index; return <div className={`faq-item ${expanded ? 'is-open' : ''}`} key={question}><h3><button aria-expanded={expanded} aria-controls={`faq-panel-${index}`} onClick={() => setOpen(expanded ? null : index)}><span>{question}</span><i>{expanded ? '−' : '+'}</i></button></h3><div id={`faq-panel-${index}`} className="faq-panel" role="region" hidden={!expanded}><p>{answer}</p></div></div> })}</div></div></section>
}

export function FinalCTA() {
  return <section id="contact" className="final-cta"><img src={`${import.meta.env.BASE_URL}images/sled-training.webp`} alt="Athlete pushing a weighted sled during a coached training session" loading="lazy" /><div className="final-cta__veil" /><div className="container"><Reveal><p className="eyebrow">Your next step</p><h2>Ready to <em>start?</em></h2><p>Tell me where you are today and where you want to go. We’ll figure out the next step together.</p><div className="hero__actions"><Button href={trainer.bookingUrl}>Book your free consultation</Button><Button href={trainer.emailHref} variant="secondary"><Mail /> Ask a question</Button></div><span className="location"><MapPin /> {trainer.location}</span></Reveal></div></section>
}
