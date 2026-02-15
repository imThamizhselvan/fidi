interface SectionProps {
  id: string
  children: React.ReactNode
  className?: string
  background?: 'grid' | 'dots' | 'none'
}

export function Section({ id, children, className = '', background = 'none' }: SectionProps) {
  const bgClass = background === 'grid' ? 'bg-grid' : background === 'dots' ? 'bg-dots' : ''

  return (
    <section id={id} className={`relative py-20 md:py-32 px-6 overflow-hidden ${className}`}>
      {background !== 'none' && (
        <div className={`absolute inset-0 ${bgClass} pointer-events-none`} />
      )}
      <div className="relative w-full max-w-7xl mx-auto">
        {children}
      </div>
    </section>
  )
}
