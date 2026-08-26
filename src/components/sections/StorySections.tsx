import { ArrowRight, Award, Check, Dumbbell, Focus, HeartPulse, ShieldCheck, Sparkles } from 'lucide-react'
import { motion } from 'motion/react'
import { goals, programs, trainer } from '../../data/trainer'
import { Reveal } from '../motion/Reveal'
import { rise, stagger } from '../motion/variants'
import { Button } from '../ui/Button'

const trust = [
  [ShieldCheck, 'Coach-led'], [Focus, 'Personalized programming'], [HeartPulse, 'Progress tracking'], [Dumbbell, 'Real accountability'],
] as const

export function TrustStrip() {
  return <section className="trust-strip" aria-label="Coaching benefits"><div className="container"><motion.ul initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>{trust.map(([Icon, label]) => <motion.li variants={rise} key={label}><Icon aria-hidden="true" /><span>{label}</span></motion.li>)}</motion.ul></div></section>
}

export function AboutSection() {
  return (
    <section id="about" className="section about section--cream">
      <div className="container about__grid">
        <Reveal className="about__visual"><div className="image-frame"><img src={`${import.meta.env.BASE_URL}images/coaching-session.webp`} alt="Coach guiding a client through a kettlebell movement" width="1536" height="1152" loading="lazy" /><span>Technique • Confidence • Consistency</span></div><div className="about__stamp"><Sparkles /><b>Built for real life</b></div></Reveal>
        <Reveal className="about__copy" delay={.12}><p className="eyebrow eyebrow--dark">Meet your coach</p><h2>Training should fit your life—<em>not take it over.</em></h2><p className="lead">Great coaching starts by meeting you where you are. No punishment. No random workouts. Just clear, thoughtful training that helps you move well and build momentum.</p><p>{trainer.name} is a realistic demo identity created to show how a trainer’s story can feel personal, credible, and easy to understand. Replace this copy with the coach’s verified background.</p><ul className="tick-list"><li><Check /> Technique that builds confidence</li><li><Check /> Progressions matched to your level</li><li><Check /> Accountability without guilt</li></ul><Button variant="text" href="#process">See how coaching works</Button><small className="demo-label">{trainer.demoNotice}</small></Reveal>
      </div>
    </section>
  )
}

export function GoalsSection() {
  return (
    <section className="section goals" aria-labelledby="goals-title"><div className="container"><Reveal className="section-heading"><p className="eyebrow">Who I help</p><h2 id="goals-title">Coaching built around <em>your goal.</em></h2><p>You don’t need to fit a fitness stereotype. Your training should meet your starting point and move toward what matters to you.</p></Reveal><div className="goal-list">{goals.map(([number, title, text]) => <Reveal key={number} className="goal-row"><span>{number}</span><h3>{title}</h3><p>{text}</p><ArrowRight aria-hidden="true" /></Reveal>)}</div></div>
    </section>
  )
}

export function ProgramsSection() {
  return (
    <section id="coaching" className="section programs section--cream"><div className="container"><Reveal className="section-heading section-heading--dark"><p className="eyebrow eyebrow--dark">Ways to train</p><h2>Structure that turns <em>effort into progress.</em></h2></Reveal><div className="program-grid">{programs.map((program, i) => <Reveal className={`program-card program-card--${i + 1}`} key={program.number} delay={i * .06}><div className="program-card__top"><span>{program.number}</span><em>{program.tag}</em></div><h3>{program.title}</h3><p>{program.text}</p><a href={trainer.bookingUrl}>Start with a consultation <ArrowRight /></a></Reveal>)}</div><p className="program-note">Healthy-habit support is general and subject to the trainer’s qualifications. No medical or dietetic services are implied.</p></div></section>
  )
}

export function PhilosophySection() {
  const ideas = ['Form before ego', 'Consistency before intensity', 'Progress over perfection', 'A plan built around you']
  return <section className="philosophy"><div className="container"><Reveal><p className="eyebrow">The coaching standard</p><h2>No extremes.<br />No random workouts.<br /><em>Just a plan that fits.</em></h2></Reveal><motion.div className="principles" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>{ideas.map((idea, i) => <motion.div variants={rise} key={idea}><span>0{i + 1}</span><p>{idea}</p></motion.div>)}</motion.div></div></section>
}

export function CredentialsSection() {
  return <section className="section credentials section--cream"><div className="container credentials__grid"><Reveal><p className="eyebrow eyebrow--dark">Why trust your coach</p><h2>Attention to detail, backed by <em>education.</em></h2><p>Credentials matter—and so does how a coach listens, explains, adapts, and keeps learning. These placeholders are ready for verified trainer information.</p></Reveal><div className="credential-list">{[['Certification', 'Add verified credential'], ['Experience', 'Add verified years'], ['Specialties', 'Strength • Beginners • Mobility'], ['Education', 'Add continuing education']].map(([title, text], i) => <Reveal className="credential" delay={i * .06} key={title}><Award /><span><b>{title}</b>{text}</span></Reveal>)}</div></div></section>
}
