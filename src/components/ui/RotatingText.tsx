import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

interface RotatingTextProps {
  words: string[]
  interval?: number
}

export function RotatingText({ words, interval = 2800 }: RotatingTextProps) {
  const [index, setIndex] = useState(0)
  const [width, setWidth] = useState<number | null>(null)
  const measureRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((current) => (current + 1) % words.length)
    }, interval)
    return () => clearInterval(id)
  }, [words.length, interval])

  useEffect(() => {
    const measure = () => {
      if (measureRef.current) {
        setWidth(measureRef.current.offsetWidth)
      }
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [index])

  return (
    <motion.span
      className="relative inline-flex justify-center whitespace-nowrap"
      animate={width === null ? undefined : { width }}
      transition={{ type: 'spring', stiffness: 150, damping: 22 }}
      style={{ width: width ?? 'auto' }}
    >
      {/* Hidden copy of the current word, used only for measurement */}
      <span ref={measureRef} aria-hidden className="absolute invisible whitespace-nowrap">
        {words[index]}
      </span>
      <AnimatePresence mode="wait">
        <motion.span
          key={words[index]}
          initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -24, filter: 'blur(8px)' }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="whitespace-nowrap gradient-text text-glow"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </motion.span>
  )
}
