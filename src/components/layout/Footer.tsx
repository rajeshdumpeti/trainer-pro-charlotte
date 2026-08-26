import { Camera as InstagramIcon, Mail, MapPin, Phone } from 'lucide-react'
import { navigation, trainer } from '../../data/trainer'

export function Footer() {
  return <footer><div className="container footer__grid"><div><a className="wordmark wordmark--footer" href="#home"><span>TP</span><b>TRAINER PRO<br />CHARLOTTE</b></a><p>Personal coaching for strength, confidence, and sustainable progress.</p></div><div><b>Explore</b>{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</div><div><b>Connect</b><a href={trainer.phoneHref}><Phone /> {trainer.phone}</a><a href={trainer.emailHref}><Mail /> Email the coach</a><a href={trainer.instagram}><InstagramIcon /> Instagram</a><span><MapPin /> {trainer.location}</span></div></div><div className="container footer__bottom"><span>© {new Date().getFullYear()} Trainer Pro Charlotte</span><span>{trainer.demoNotice}</span><a href="#home">Back to top ↑</a></div></footer>
}
