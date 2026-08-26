import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { twMerge } from 'tailwind-merge'

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { children: ReactNode; variant?: 'primary' | 'secondary' | 'text' }

export function Button({ children, className, variant = 'primary', ...props }: Props) {
  return (
    <a className={twMerge('button', `button--${variant}`, className)} {...props}>
      <span>{children}</span><ArrowUpRight aria-hidden="true" size={18} />
    </a>
  )
}
