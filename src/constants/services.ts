import type { Service } from '@/types'

export const services: Service[] = [
  {
    icon: 'Database',
    title: 'RAG & Knowledge Systems',
    description: 'Build intelligent retrieval-augmented generation pipelines that let your AI reason over your proprietary data.',
    features: [
      'Vector database design',
      'Hybrid search (semantic + keyword)',
      'Hallucination reduction',
      'Context optimization',
    ],
  },
  {
    icon: 'Workflow',
    title: 'AI Workflow Automation',
    description: 'Design and deploy intelligent automation pipelines that transform manual processes into scalable AI-driven operations.',
    features: [
      'Multi-agent orchestration',
      'Event-driven pipelines',
      'Human-in-the-loop flows',
      'Real-time monitoring',
    ],
  },
  {
    icon: 'FlaskConical',
    title: 'AI Prototyping & MVPs',
    description: 'Rapidly prototype and validate AI-powered concepts to de-risk innovation and accelerate time to market.',
    features: [
      'Proof of concept in 2-4 weeks',
      'Model evaluation & benchmarking',
      'User testing & feedback loops',
      'Feasibility analysis',
    ],
  },
  {
    icon: 'Cpu',
    title: 'AI Implementation & Integration',
    description: 'Seamlessly embed AI capabilities into your existing products, platforms, and business systems.',
    features: [
      'LLM API integration',
      'Custom model fine-tuning',
      'CI/CD for ML models',
      'Performance monitoring',
    ],
  },
  {
    icon: 'MessageSquare',
    title: 'Conversational AI & Agents',
    description: 'Build intelligent chatbots, virtual assistants, and autonomous AI agents that understand context and take action.',
    features: [
      'Multi-turn dialogue systems',
      'Tool-use & function calling',
      'Autonomous task execution',
      'Memory & personalization',
    ],
  },
  {
    icon: 'BrainCircuit',
    title: 'AI Strategy & Consulting',
    description: 'Strategic guidance on AI adoption — from identifying high-impact use cases to building your AI roadmap.',
    features: [
      'AI readiness assessment',
      'Use case prioritization',
      'Build vs. buy analysis',
      'Team training & enablement',
    ],
  },
]
