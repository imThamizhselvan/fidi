interface GradientOrbProps {
  color?: 'blue' | 'purple' | 'cyan'
  position?: string
  size?: string
}

const colorMap = {
  blue: 'bg-accent-blue/20',
  purple: 'bg-accent-purple/20',
  cyan: 'bg-accent-cyan/20',
}

export function GradientOrb({
  color = 'blue',
  position = 'top-0 right-0',
  size = 'w-96 h-96',
}: GradientOrbProps) {
  return (
    <div
      className={`absolute ${position} ${size} ${colorMap[color]} rounded-full blur-[128px] pointer-events-none`}
      style={{ animation: 'float-slow 8s ease-in-out infinite' }}
    />
  )
}
