import { ArrowDown, CalendarCheck, MapPin } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { trainer } from '../../data/trainer'
import { Button } from '../ui/Button'

export function HeroSection() {
  const reduce = useReducedMotion()
  const item = reduce ? {} : { initial: { opacity: 0, y: 22 }, animate: { opacity: 1, y: 0 } }
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__type" aria-hidden="true">STRONGER</div>
      <div className="hero__content">
        <motion.p className="eyebrow" {...item} transition={{ delay: .08, duration: .6 }}>Personal training <i /> Charlotte, NC</motion.p>
        <h1 id="hero-title" aria-label="Build the strongest version of yourself">
          {['Build the', 'strongest version', 'of yourself.'].map((line, index) => <span className={index === 1 ? 'outline-word' : ''} key={line}><motion.b initial={reduce ? false : { y: '110%' }} animate={{ y: 0 }} transition={{ delay: .12 + index * .09, duration: .72, ease: [.22, 1, .36, 1] }}>{line}</motion.b></span>)}
        </h1>
        <motion.p className="hero__copy" {...item} transition={{ delay: .46, duration: .65 }}>Personalized strength coaching built around your body, your goals, and the life you actually live.</motion.p>
        <motion.div className="hero__actions" {...item} transition={{ delay: .56, duration: .65 }}><Button href={trainer.bookingUrl}>Book a free consultation</Button><Button href="#coaching" variant="secondary">Explore coaching</Button></motion.div>
      </div>
      <motion.div className="hero__visual" initial={reduce ? false : { clipPath: 'inset(100% 0 0)' }} animate={{ clipPath: 'inset(0% 0 0)' }} transition={{ delay: .25, duration: 1, ease: [.22, 1, .36, 1] }}>
        <img src={`${import.meta.env.BASE_URL}images/hero-trainer.webp`} alt="Personal trainer standing in a modern strength gym" width="1152" height="1536" fetchPriority="high" />
        <div className="hero__image-fade" />
      </motion.div>
      <motion.div className="hero-chip hero-chip--one" initial={reduce ? false : { opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .82 }}><CalendarCheck /><span><b>1:1 coaching</b>Built for your goal</span></motion.div>
      <motion.div className="hero-chip hero-chip--two" initial={reduce ? false : { opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .94 }}><MapPin /><span><b>Charlotte, NC</b>Local personal training</span></motion.div>
      <a className="scroll-cue" href="#about"><span>Scroll to move</span><ArrowDown /></a>
    </section>
  )
}
