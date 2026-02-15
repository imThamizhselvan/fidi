export interface Work {
  title: string
  description: string
  categories: string[]
  tags: { title: string; color: string }[]
  image: string
  link?: string
}

export const works: Work[] = [
  {
    title: 'Interior Design',
    description: 'Built for the global, industry-leading design magazine. Integrated AI-powered content recommendations and smart search to boost reader engagement across their digital platform.',
    image: '/images/works/interior-design.png',
    categories: ['websites', 'ai-enhanced'],
    tags: [
      { title: 'React', color: '#34D7FF' },
      { title: 'Gatsby', color: '#C58CFF' },
      { title: 'AI Search', color: '#00d4ff' },
      { title: 'Figma', color: '#FF699B' },
    ],
    link: 'https://fidi-interior.netlify.app/',
  },
  {
    title: 'Archimedis',
    description: 'Revamped the website for a WHO-GMP certified pharmaceutical manufacturer. Added AI-driven lead scoring and intelligent product catalog that improved customer conversion.',
    image: '/images/works/archimedis.png',
    categories: ['websites', 'ui-ux', 'ai-enhanced'],
    tags: [
      { title: 'React', color: '#34D7FF' },
      { title: 'AI Analytics', color: '#7c3aed' },
      { title: 'Figma', color: '#FF699B' },
    ],
    link: 'https://archimedis-digital.netlify.app/',
  },
  {
    title: 'ContentConcepts',
    description: 'Built the website and CMS for an editing & proofreading service. Integrated AI-assisted grammar checking and automated content quality scoring for their editorial workflow.',
    image: '/images/works/contentconcepts.png',
    categories: ['websites', 'ui-ux', 'ai-enhanced'],
    tags: [
      { title: 'React', color: '#34D7FF' },
      { title: 'Gatsby', color: '#C58CFF' },
      { title: 'NLP', color: '#00d4ff' },
      { title: 'Figma', color: '#FF699B' },
    ],
    link: 'https://contentconcepts.in/',
  },
  {
    title: 'Design System',
    description: 'A modular, AI-ready design system with smart component suggestions and automated accessibility checks. Built for seamless integration with modern build tools like webpack.',
    image: '/images/works/design-system.png',
    categories: ['websites'],
    tags: [
      { title: 'React', color: '#34D7FF' },
      { title: 'Component AI', color: '#7c3aed' },
      { title: 'Figma', color: '#FF699B' },
    ],
  },
  {
    title: 'Eatout',
    description: 'Paperless menu and ordering app for restaurants using QR code. Enhanced with AI-powered dish recommendations based on user preferences and dietary needs.',
    image: '/images/works/eatout.png',
    categories: ['mobileapp', 'ui-ux', 'ai-enhanced'],
    tags: [
      { title: 'Native Android', color: '#34D7FF' },
      { title: 'Recommendation AI', color: '#00d4ff' },
      { title: 'Figma', color: '#FF699B' },
    ],
  },
  {
    title: 'Fidisys Invoice',
    description: 'Smart invoicing app that generates and shares invoices instantly. Features AI-powered auto-fill from past invoices and intelligent tax computation.',
    image: '/images/works/invoice.png',
    categories: ['mobileapp', 'ui-ux'],
    tags: [
      { title: 'Native Android', color: '#34D7FF' },
      { title: 'Smart Auto-fill', color: '#7c3aed' },
      { title: 'Figma', color: '#FF699B' },
    ],
  },
  {
    title: 'Hotkup',
    description: 'Productivity tool that saves you one hour daily. Uses AI to analyze usage patterns and suggest workflow optimizations tailored to each user.',
    image: '/images/works/hotkup.png',
    categories: ['mobileapp', 'ui-ux', 'websites', 'ai-enhanced'],
    tags: [
      { title: 'Flutter', color: '#34D7FF' },
      { title: 'Workflow AI', color: '#00d4ff' },
      { title: 'Figma', color: '#FF699B' },
    ],
  },
  {
    title: 'SpotCare',
    description: 'Healthcare app enabling new age technology for public health. Integrated AI symptom checker and smart triage system for faster, more accurate health assessments.',
    image: '/images/works/spotcare.png',
    categories: ['mobileapp', 'ai-enhanced'],
    tags: [
      { title: 'Native Android', color: '#34D7FF' },
      { title: 'Health AI', color: '#00d4ff' },
      { title: 'Figma', color: '#FF699B' },
    ],
  },
  {
    title: 'Housemates',
    description: 'Gamified household task management app. AI assigns and balances chores based on schedules, preferences, and past completion patterns for fair distribution.',
    image: '/images/works/housemates.png',
    categories: ['mobileapp', 'ui-ux'],
    tags: [
      { title: 'Native Android', color: '#34D7FF' },
      { title: 'Smart Scheduling', color: '#7c3aed' },
      { title: 'Figma', color: '#FF699B' },
    ],
  },
  {
    title: 'Needsmart',
    description: 'Local grocery ordering app connecting users to nearby outlets. Features AI-powered smart lists that learn shopping habits and predict weekly needs.',
    image: '/images/works/needsmart.png',
    categories: ['mobileapp', 'ui-ux', 'websites', 'ai-enhanced'],
    tags: [
      { title: 'Native Android', color: '#34D7FF' },
      { title: 'Predictive AI', color: '#00d4ff' },
      { title: 'React', color: '#34D7FF' },
      { title: 'Figma', color: '#FF699B' },
    ],
  },
]

export const workCategories = [
  { id: 'all', label: 'All Projects' },
  { id: 'ai-enhanced', label: 'AI Enhanced' },
  { id: 'websites', label: 'Websites' },
  { id: 'mobileapp', label: 'Mobile Apps' },
  { id: 'ui-ux', label: 'UI/UX Projects' },
]
