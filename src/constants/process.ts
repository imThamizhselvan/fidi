import type { ProcessStep } from '@/types'

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: 'Discover',
    description: 'We analyze your business, data, and goals to identify the highest-impact AI opportunities.',
    icon: 'Search',
  },
  {
    step: 2,
    title: 'Design',
    description: 'We architect the solution, select the right models, and design the user experience.',
    icon: 'PenTool',
  },
  {
    step: 3,
    title: 'Develop',
    description: 'We build, train, and integrate AI models with rigorous testing and iteration.',
    icon: 'Code',
  },
  {
    step: 4,
    title: 'Deploy',
    description: 'We launch, monitor, and continuously optimize your AI solution for peak performance.',
    icon: 'Rocket',
  },
]
