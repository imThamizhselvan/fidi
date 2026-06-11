import { motion } from 'framer-motion'
import {
  BrainCircuit, Database, Workflow, FlaskConical, MessageSquare, Cpu,
  ArrowRight, Layers, Network, Zap, Search, FileText, Bot,
  GitBranch, Shield, BarChart3, Sparkles, CheckCircle2,
  PenTool, Globe, Smartphone, Palette, MonitorSmartphone, Rocket,
} from 'lucide-react'
import { GlassCard } from '@/components/ui/GlassCard'
import { GradientOrb } from '@/components/backgrounds/GradientOrb'
import { GradientButton } from '@/components/ui/GradientButton'

interface ServiceData {
  icon: React.ReactNode
  title: string
  description: string
  capabilities: string[]
  techStack: string[]
  color: string
  illustration: React.ReactNode
}

const services: ServiceData[] = [
  {
    icon: <Database size={40} />,
    title: 'RAG & Knowledge Systems',
    description: 'Build intelligent retrieval-augmented generation pipelines that let your AI reason over your proprietary data. We design vector search, chunking strategies, and hybrid retrieval systems that deliver accurate, grounded answers.',
    capabilities: ['Document ingestion & chunking', 'Vector database design', 'Hybrid search (semantic + keyword)', 'Context window optimization', 'Hallucination reduction'],
    techStack: ['LangChain', 'Pinecone', 'ChromaDB', 'OpenAI Embeddings', 'Cohere'],
    color: '#00d4ff',
    illustration: (
      <div className="relative w-full h-full flex items-center justify-center">
        <div className="absolute w-20 h-20 rounded-2xl bg-accent-blue/10 border border-accent-blue/20 flex items-center justify-center top-6 left-[15%]">
          <FileText size={28} className="text-accent-blue/60" />
        </div>
        <div className="absolute w-20 h-20 rounded-2xl bg-accent-blue/10 border border-accent-blue/20 flex items-center justify-center top-6 right-[15%]">
          <FileText size={28} className="text-accent-blue/60" />
        </div>
        <div className="w-24 h-24 rounded-2xl bg-accent-blue/15 border border-accent-blue/30 flex items-center justify-center z-10">
          <Database size={36} className="text-accent-blue" />
        </div>
        <div className="absolute w-20 h-20 rounded-2xl bg-accent-purple/10 border border-accent-purple/20 flex items-center justify-center bottom-6 left-1/2 -translate-x-1/2">
          <Search size={28} className="text-accent-purple/60" />
        </div>
        <div className="absolute top-[68px] left-[28%] w-px h-10 bg-gradient-to-b from-accent-blue/30 to-transparent" />
        <div className="absolute top-[68px] right-[28%] w-px h-10 bg-gradient-to-b from-accent-blue/30 to-transparent" />
        <div className="absolute bottom-[68px] left-1/2 w-px h-10 bg-gradient-to-t from-accent-purple/30 to-transparent" />
      </div>
    ),
  },
  {
    icon: <Workflow size={40} />,
    title: 'AI Workflow Automation',
    description: 'Design and deploy intelligent automation pipelines that transform manual, repetitive processes into scalable AI-driven operations. From multi-step agent orchestration to event-driven triggers, we build workflows that run autonomously.',
    capabilities: ['Multi-agent orchestration', 'Event-driven pipelines', 'Human-in-the-loop approval flows', 'Error handling & retry logic', 'Real-time monitoring dashboards'],
    techStack: ['n8n', 'LangGraph', 'Temporal', 'Apache Airflow', 'FastAPI'],
    color: '#7c3aed',
    illustration: (
      <div className="relative w-full h-full flex items-center justify-center">
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-xl bg-accent-purple/15 border border-accent-purple/25 flex items-center justify-center">
            <Zap size={22} className="text-accent-purple/70" />
          </div>
          <div className="w-8 h-0.5 bg-gradient-to-r from-accent-purple/40 to-accent-blue/40" />
          <div className="w-14 h-14 rounded-xl bg-accent-blue/15 border border-accent-blue/25 flex items-center justify-center">
            <GitBranch size={22} className="text-accent-blue/70" />
          </div>
          <div className="w-8 h-0.5 bg-gradient-to-r from-accent-blue/40 to-accent-cyan/40" />
          <div className="w-14 h-14 rounded-xl bg-accent-cyan/15 border border-accent-cyan/25 flex items-center justify-center">
            <Bot size={22} className="text-accent-cyan/70" />
          </div>
          <div className="w-8 h-0.5 bg-gradient-to-r from-accent-cyan/40 to-emerald-500/40" />
          <div className="w-14 h-14 rounded-xl bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center">
            <CheckCircle2 size={22} className="text-emerald-500/70" />
          </div>
        </div>
        <div className="absolute top-8 left-1/2 -translate-x-1/2 text-xs text-gray-600 font-medium tracking-wider uppercase">Trigger → Process → Act → Deliver</div>
      </div>
    ),
  },
  {
    icon: <FlaskConical size={40} />,
    title: 'AI Prototyping & MVPs',
    description: 'Rapidly prototype and validate AI-powered concepts to de-risk innovation. We take your idea from napkin sketch to working prototype in weeks, not months — so you can test with real users and iterate fast before committing to a full build.',
    capabilities: ['Proof of concept in 2-4 weeks', 'Model evaluation & benchmarking', 'User testing & feedback loops', 'Feasibility & cost analysis', 'Production-readiness assessment'],
    techStack: ['Streamlit', 'Gradio', 'Next.js', 'Vercel AI SDK', 'Hugging Face'],
    color: '#FFB300',
    illustration: (
      <div className="relative w-full h-full flex items-center justify-center">
        <div className="relative">
          <div className="w-28 h-36 rounded-xl bg-amber-500/10 border border-amber-500/20 p-3 flex flex-col gap-2">
            <div className="h-2 w-16 rounded bg-amber-500/30" />
            <div className="h-2 w-12 rounded bg-amber-500/20" />
            <div className="flex-1 rounded bg-amber-500/10 flex items-center justify-center">
              <FlaskConical size={24} className="text-amber-500/50" />
            </div>
            <div className="h-2 w-20 rounded bg-amber-500/20" />
          </div>
          <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center">
            <Sparkles size={14} className="text-emerald-500" />
          </div>
        </div>
        <div className="absolute bottom-8 left-[15%] flex items-center gap-1.5 text-xs text-gray-600">
          <div className="w-2 h-2 rounded-full bg-emerald-500/50" />
          Iterate fast
        </div>
        <div className="absolute bottom-8 right-[15%] flex items-center gap-1.5 text-xs text-gray-600">
          <div className="w-2 h-2 rounded-full bg-amber-500/50" />
          Ship early
        </div>
      </div>
    ),
  },
  {
    icon: <Cpu size={40} />,
    title: 'AI Implementation & Integration',
    description: 'Seamlessly embed AI capabilities into your existing products, platforms, and business systems. We handle the full engineering lifecycle — from model selection and fine-tuning to API design, deployment, and monitoring in production.',
    capabilities: ['LLM API integration', 'Custom model fine-tuning', 'Microservice architecture', 'CI/CD for ML models', 'Performance monitoring & observability'],
    techStack: ['OpenAI', 'Anthropic', 'AWS SageMaker', 'Docker', 'Kubernetes'],
    color: '#34D7FF',
    illustration: (
      <div className="relative w-full h-full flex items-center justify-center">
        <div className="grid grid-cols-3 gap-3">
          <div className="w-14 h-14 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center">
            <Layers size={20} className="text-sky-500/60" />
          </div>
          <div className="w-14 h-14 rounded-lg bg-accent-blue/15 border border-accent-blue/30 flex items-center justify-center">
            <Cpu size={20} className="text-accent-blue" />
          </div>
          <div className="w-14 h-14 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center">
            <Shield size={20} className="text-sky-500/60" />
          </div>
          <div className="w-14 h-14 rounded-lg bg-accent-blue/10 border border-accent-blue/20 flex items-center justify-center">
            <Network size={20} className="text-accent-blue/60" />
          </div>
          <div className="w-14 h-14 rounded-lg bg-accent-blue/10 border border-accent-blue/20 flex items-center justify-center">
            <BarChart3 size={20} className="text-accent-blue/60" />
          </div>
          <div className="w-14 h-14 rounded-lg bg-accent-blue/10 border border-accent-blue/20 flex items-center justify-center">
            <Zap size={20} className="text-accent-blue/60" />
          </div>
        </div>
      </div>
    ),
  },
  {
    icon: <MessageSquare size={40} />,
    title: 'Conversational AI & Agents',
    description: 'Build intelligent chatbots, virtual assistants, and autonomous AI agents that understand context, handle complex multi-turn conversations, and take actions on behalf of users across your tools and systems.',
    capabilities: ['Multi-turn dialogue systems', 'Tool-use & function calling', 'Autonomous task execution', 'Multi-modal inputs (text, image, voice)', 'Memory & personalization'],
    techStack: ['Claude API', 'GPT-4', 'LangChain Agents', 'Rasa', 'Twilio'],
    color: '#FF699B',
    illustration: (
      <div className="relative w-full h-full flex flex-col items-center justify-center gap-3">
        <div className="flex items-end gap-3 w-full max-w-[260px]">
          <div className="flex-1 rounded-2xl rounded-bl-sm bg-accent-blue/10 border border-accent-blue/20 px-4 py-2.5">
            <div className="h-2 w-24 rounded bg-accent-blue/30 mb-1.5" />
            <div className="h-2 w-16 rounded bg-accent-blue/20" />
          </div>
        </div>
        <div className="flex items-end gap-3 w-full max-w-[260px] justify-end">
          <div className="flex-1 max-w-[180px] rounded-2xl rounded-br-sm bg-accent-purple/10 border border-accent-purple/20 px-4 py-2.5">
            <div className="h-2 w-20 rounded bg-accent-purple/30 mb-1.5" />
            <div className="h-2 w-28 rounded bg-accent-purple/20" />
          </div>
          <div className="w-8 h-8 rounded-full bg-accent-purple/15 border border-accent-purple/25 flex items-center justify-center shrink-0">
            <Bot size={16} className="text-accent-purple/70" />
          </div>
        </div>
        <div className="flex items-end gap-3 w-full max-w-[260px]">
          <div className="flex-1 max-w-[200px] rounded-2xl rounded-bl-sm bg-accent-blue/10 border border-accent-blue/20 px-4 py-2.5">
            <div className="h-2 w-32 rounded bg-accent-blue/30 mb-1.5" />
            <div className="h-2 w-12 rounded bg-accent-blue/20" />
          </div>
        </div>
      </div>
    ),
  },
  {
    icon: <BrainCircuit size={40} />,
    title: 'AI Strategy & Consulting',
    description: 'Strategic guidance on AI adoption — from identifying the highest-impact use cases to building your long-term AI roadmap. We assess your data readiness, evaluate build-vs-buy tradeoffs, and design an implementation plan that delivers measurable ROI.',
    capabilities: ['AI readiness assessment', 'Use case prioritization', 'Build vs. buy analysis', 'Data strategy & governance', 'Team training & enablement'],
    techStack: ['Workshops', 'Technical Audits', 'Roadmap Design', 'Cost Modeling'],
    color: '#C58CFF',
    illustration: (
      <div className="relative w-full h-full flex items-center justify-center">
        <div className="relative">
          <div className="w-24 h-24 rounded-full bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
            <BrainCircuit size={36} className="text-purple-400/70" />
          </div>
          <div className="absolute -top-1 -right-6 w-10 h-10 rounded-full bg-accent-blue/10 border border-accent-blue/20 flex items-center justify-center">
            <BarChart3 size={16} className="text-accent-blue/60" />
          </div>
          <div className="absolute -bottom-1 -right-6 w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
            <CheckCircle2 size={16} className="text-emerald-500/60" />
          </div>
          <div className="absolute -bottom-1 -left-6 w-10 h-10 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
            <Layers size={16} className="text-amber-500/60" />
          </div>
          <div className="absolute -top-1 -left-6 w-10 h-10 rounded-full bg-pink-500/10 border border-pink-500/20 flex items-center justify-center">
            <Sparkles size={16} className="text-pink-500/60" />
          </div>
        </div>
      </div>
    ),
  },
  {
    icon: <PenTool size={40} />,
    title: 'UI/UX Design',
    description: 'Great UX is critical to successful projects, memorable brands and happy users. Fidisys provides user experience design services to businesses large and small — from research and prototyping to complete visual identity and branding.',
    capabilities: ['Research', 'UI/UX design', 'Visual design', 'Branding', 'Prototyping'],
    techStack: ['Figma', 'Sketch', 'Adobe XD', 'Framer'],
    color: '#FF699B',
    illustration: (
      <div className="relative w-full h-full flex items-center justify-center">
        <div className="relative">
          <div className="w-32 h-24 rounded-xl bg-pink-500/10 border border-pink-500/20 p-3 flex flex-col gap-2">
            <div className="h-2 w-20 rounded bg-pink-500/30" />
            <div className="h-2 w-14 rounded bg-pink-500/20" />
            <div className="flex-1 rounded bg-pink-500/10 flex items-center justify-center">
              <Palette size={20} className="text-pink-400/60" />
            </div>
          </div>
          <div className="absolute -bottom-3 -right-6 w-12 h-12 rounded-xl bg-accent-purple/15 border border-accent-purple/25 flex items-center justify-center">
            <PenTool size={18} className="text-accent-purple/70" />
          </div>
          <div className="absolute -top-3 -left-6 w-12 h-12 rounded-full bg-accent-blue/10 border border-accent-blue/20 flex items-center justify-center">
            <Sparkles size={18} className="text-accent-blue/60" />
          </div>
        </div>
      </div>
    ),
  },
  {
    icon: <Globe size={40} />,
    title: 'Web Development',
    description: 'Developing responsive websites with complete content control and scalability. As an official Gatsby partner, we build performance into every site by leveraging the latest web technologies such as React and GraphQL.',
    capabilities: ['Responsive web development', 'CMS & complete content control', 'Performance & scalability', 'Static site generation with Gatsby', 'Progressive web apps'],
    techStack: ['HTML', 'CSS', 'JavaScript', 'Sass', 'ReactJS', 'Vue', 'Angular', 'Gatsby'],
    color: '#34D7FF',
    illustration: (
      <div className="relative w-full h-full flex items-center justify-center">
        <div className="w-44 h-32 rounded-xl bg-sky-500/10 border border-sky-500/20 overflow-hidden">
          <div className="h-6 bg-sky-500/10 border-b border-sky-500/20 flex items-center gap-1.5 px-2.5">
            <div className="w-2 h-2 rounded-full bg-sky-500/30" />
            <div className="w-2 h-2 rounded-full bg-sky-500/30" />
            <div className="w-2 h-2 rounded-full bg-sky-500/30" />
          </div>
          <div className="p-3 flex flex-col gap-2">
            <div className="h-2 w-24 rounded bg-sky-500/30" />
            <div className="h-2 w-32 rounded bg-sky-500/20" />
            <div className="h-2 w-20 rounded bg-sky-500/20" />
          </div>
        </div>
        <div className="absolute bottom-8 right-[18%] w-12 h-12 rounded-full bg-accent-blue/15 border border-accent-blue/25 flex items-center justify-center">
          <Globe size={18} className="text-accent-blue/70" />
        </div>
      </div>
    ),
  },
  {
    icon: <Smartphone size={40} />,
    title: 'Mobile Development',
    description: 'Developing iOS and Android apps for smartphones and tablets with great attention to design. From paperless ordering apps to healthcare platforms, we ship mobile experiences users love.',
    capabilities: ['iOS & Android development', 'Cross-platform apps', 'Tablet & smartphone experiences', 'App store deployment', 'Design-led development'],
    techStack: ['Flutter', 'React Native', 'Kotlin', 'Java'],
    color: '#C58CFF',
    illustration: (
      <div className="relative w-full h-full flex items-center justify-center gap-4">
        <div className="w-20 h-36 rounded-2xl bg-purple-500/10 border border-purple-500/20 p-2.5 flex flex-col gap-2">
          <div className="h-1.5 w-8 rounded bg-purple-500/30 mx-auto" />
          <div className="flex-1 rounded-lg bg-purple-500/10 flex items-center justify-center">
            <MonitorSmartphone size={20} className="text-purple-400/60" />
          </div>
          <div className="h-1.5 w-6 rounded bg-purple-500/20 mx-auto" />
        </div>
        <div className="w-20 h-36 rounded-2xl bg-accent-blue/10 border border-accent-blue/20 p-2.5 flex flex-col gap-2 translate-y-4">
          <div className="h-1.5 w-8 rounded bg-accent-blue/30 mx-auto" />
          <div className="flex-1 rounded-lg bg-accent-blue/10 flex items-center justify-center">
            <Rocket size={20} className="text-accent-blue/60" />
          </div>
          <div className="h-1.5 w-6 rounded bg-accent-blue/20 mx-auto" />
        </div>
      </div>
    ),
  },
]

const stagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

export function ServicesPage() {
  return (
    <div className="min-h-screen pt-24">
      {/* Hero */}
      <section className="relative px-6 py-20 overflow-hidden">
        <GradientOrb color="purple" position="top-[-10%] right-[-10%]" size="w-[500px] h-[500px]" />
        <GradientOrb color="blue" position="bottom-[-20%] left-[-10%]" size="w-[400px] h-[400px]" />

        <motion.div
          className="relative max-w-4xl mx-auto text-center z-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Technology services you can{' '}
            <span className="gradient-text text-glow">count on</span> for your business needs
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            End-to-end AI, design, web, and mobile solutions — from strategy and prototyping to production deployment and beyond.
          </p>
        </motion.div>
      </section>

      {/* Services */}
      <motion.section
        className="px-6 py-16 max-w-7xl mx-auto"
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        <div className="space-y-32">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              variants={fadeUp}
              className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
            >
              <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center"
                    style={{ background: `${service.color}15`, color: service.color }}
                  >
                    {service.icon}
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-white">{service.title}</h2>
                </div>
                <p className="text-gray-400 text-lg leading-relaxed mb-6">
                  {service.description}
                </p>

                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-3">Capabilities</h4>
                  <ul className="space-y-2">
                    {service.capabilities.map((cap) => (
                      <li key={cap} className="flex items-center gap-2 text-sm text-gray-400">
                        <CheckCircle2 size={14} style={{ color: service.color }} className="shrink-0" />
                        {cap}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2">
                  {service.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="glass-card rounded-full px-3 py-1.5 text-xs font-medium text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                <GlassCard className="aspect-[4/3] relative overflow-hidden" hoverGlow>
                  {service.illustration}
                </GlassCard>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Gatsby Partnership */}
      <section className="px-6 py-16 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <GlassCard className="text-center py-12 px-8" hoverGlow>
            <p className="text-sm uppercase tracking-wider text-gray-500 mb-3">
              We are an official partner to
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="gradient-text">Gatsby</span>
            </h2>
            <p className="text-gray-400 leading-relaxed max-w-2xl mx-auto">
              Gatsby is an open source, modern website framework that builds performance into
              every site by leveraging the latest web technologies such as React and GraphQL.
              We can be a valuable partner in your digital journey using Gatsby.
            </p>
          </GlassCard>
        </motion.div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-glow">
            Not sure where to start?
          </h2>
          <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
            Book a free consultation. We&apos;ll assess your needs and recommend the right approach for your business.
          </p>
          <GradientButton href="https://app.lemcal.com/@fidisys/contact-us">
            Schedule a Call <ArrowRight size={18} />
          </GradientButton>
        </motion.div>
      </section>
    </div>
  )
}
