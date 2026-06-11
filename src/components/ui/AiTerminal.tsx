import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

interface TerminalLine {
  prefix: string
  text: string
  className: string
}

const LINES: TerminalLine[] = [
  { prefix: '$', text: 'fidisys deploy --agent business-pipeline', className: 'text-gray-300' },
  { prefix: '▸', text: 'Analyzing your business workflows…', className: 'text-accent-blue' },
  { prefix: '▸', text: 'Connecting RAG knowledge base…', className: 'text-purple-400' },
  { prefix: '▸', text: 'Orchestrating multi-agent pipeline…', className: 'text-accent-cyan' },
  { prefix: '✓', text: '40+ hours of manual work automated', className: 'text-emerald-400' },
  { prefix: '✓', text: 'AI agents live in production', className: 'text-emerald-400' },
]

const LINE_INTERVAL_MS = 1200

export function AiTerminal() {
  const [visibleCount, setVisibleCount] = useState(1)

  useEffect(() => {
    const id = setInterval(() => {
      setVisibleCount((count) => (count >= LINES.length ? 1 : count + 1))
    }, LINE_INTERVAL_MS)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="glass rounded-xl border-glow overflow-hidden text-left font-mono text-sm">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-white/[0.02]">
        <span className="w-3 h-3 rounded-full bg-red-500/60" />
        <span className="w-3 h-3 rounded-full bg-amber-500/60" />
        <span className="w-3 h-3 rounded-full bg-emerald-500/60" />
        <span className="ml-3 text-xs text-gray-500 tracking-wide">
          fidisys-ai — agent console
        </span>
        <span className="ml-auto flex items-center gap-1.5 text-xs text-emerald-400">
          <span
            className="w-1.5 h-1.5 rounded-full bg-emerald-400"
            style={{ animation: 'pulse-glow 1.6s ease-in-out infinite' }}
          />
          live
        </span>
      </div>

      <div className="px-5 py-4 space-y-2 h-[224px] overflow-hidden">
        {LINES.slice(0, visibleCount).map((line) => (
          <motion.div
            key={line.text}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className={`flex gap-3 ${line.className}`}
          >
            <span className="shrink-0 opacity-70">{line.prefix}</span>
            <span>{line.text}</span>
          </motion.div>
        ))}
        <div className="flex gap-3 text-gray-500">
          <span className="shrink-0 opacity-70">$</span>
          <span
            className="inline-block w-2.5 h-4 bg-accent-blue/80"
            style={{ animation: 'blink 1.1s step-end infinite' }}
          />
        </div>
      </div>
    </div>
  )
}
