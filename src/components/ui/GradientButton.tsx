import { Link } from 'react-router-dom'

interface GradientButtonProps {
  children: React.ReactNode
  variant?: 'primary' | 'outline'
  href?: string
  onClick?: () => void
  className?: string
}

export function GradientButton({
  children,
  variant = 'primary',
  href,
  onClick,
  className = '',
}: GradientButtonProps) {
  const baseClasses = 'inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 font-semibold text-sm transition-all duration-300 cursor-pointer'

  const variantClasses =
    variant === 'primary'
      ? 'bg-gradient-to-r from-accent-blue to-accent-purple text-white hover:shadow-[0_0_30px_rgba(0,212,255,0.3)] hover:scale-105'
      : 'gradient-border bg-transparent text-white hover:bg-white/5 hover:scale-105'

  const classes = `${baseClasses} ${variantClasses} ${className}`

  if (href) {
    const isExternal = href.startsWith('http') || href.startsWith('mailto:')
    const isHash = href.startsWith('#')

    if (isExternal || isHash) {
      return (
        <a href={href} className={classes} {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
          {children}
        </a>
      )
    }

    return (
      <Link to={href} className={classes}>
        {children}
      </Link>
    )
  }

  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  )
}
