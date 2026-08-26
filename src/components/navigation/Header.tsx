import { useEffect, useState } from 'react'
import { Camera as InstagramIcon, Menu, X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { navigation, trainer } from '../../data/trainer'
import { Button } from '../ui/Button'
import { useActiveSection } from '../../hooks/useActiveSection'

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const reduce = useReducedMotion()
  const active = useActiveSection(navigation.map(item => item.href.slice(1)))

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey) }
  }, [open])

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav-shell">
        <a className="wordmark" href="#home" aria-label="Trainer Pro Charlotte, home"><span>TP</span><b>TRAINER PRO</b></a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navigation.map(item => <a key={item.href} className={active === item.href.slice(1) ? 'active' : ''} href={item.href}>{item.label}</a>)}
        </nav>
        <Button href={trainer.bookingUrl} className="nav-cta">Book consultation</Button>
        <button className="menu-button" aria-label="Open menu" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(true)}><Menu /></button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div id="mobile-menu" className="mobile-menu" role="dialog" aria-modal="true" aria-label="Navigation menu" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="mobile-menu__top"><div className="wordmark"><span>TP</span><b>TRAINER PRO</b></div><button onClick={() => setOpen(false)} aria-label="Close menu"><X /></button></div>
            <nav aria-label="Mobile navigation">
              {navigation.map((item, index) => <motion.a key={item.href} href={item.href} onClick={() => setOpen(false)} initial={reduce ? false : { opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .08 + index * .06 }}><em>0{index + 1}</em>{item.label}</motion.a>)}
            </nav>
            <div className="mobile-menu__bottom"><Button href={trainer.bookingUrl}>Book free consultation</Button><a href={trainer.instagram}><InstagramIcon size={19} /> Follow the journey</a></div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
