export function GridBackground() {
  return (
    <div className="absolute inset-0 bg-grid pointer-events-none" style={{
      maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 70%)',
      WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 70%)',
    }} />
  )
}
