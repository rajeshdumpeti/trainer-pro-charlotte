import type { Variants } from 'motion/react'

export const stagger: Variants = { visible: { transition: { staggerChildren: .09 } } }
export const rise: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: .65, ease: [.22, 1, .36, 1] } },
}
