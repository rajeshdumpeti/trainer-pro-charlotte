import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { trainer } from '../../data/trainer'

export function MobileCTA() {
  const [visible, setVisible] = useState(false)
  useEffect(() => { const onScroll = () => setVisible(window.scrollY > window.innerHeight * .8 && window.scrollY < document.documentElement.scrollHeight - window.innerHeight * 1.4); onScroll(); window.addEventListener('scroll', onScroll, { passive: true }); return () => window.removeEventListener('scroll', onScroll) }, [])
  return <a className={`mobile-cta ${visible ? 'is-visible' : ''}`} href={trainer.bookingUrl}><span>Book free consultation</span><ArrowUpRight /></a>
}
