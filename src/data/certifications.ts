export interface Certification {
  name: string
  organization: string
  duration: string
  status: 'completed' | 'in-progress'
  url?: string
}

export const CERTIFICATIONS: Certification[] = [
  {
    name: 'Python Programming',
    organization: 'Alkhidmat Bano Qabil 2.0',
    duration: 'Dec 2023 - Feb 2024',
    status: 'completed',
  },
  {
    name: 'Web Development',
    organization: 'PITP Phase 2, NED University',
    duration: 'Sep 2025 - Nov 2025',
    status: 'completed',
  },
  {
    name: 'GenAI, Web3 and Metaverse',
    organization: 'Governor Initiative',
    duration: 'Feb 2024 - Ongoing',
    status: 'in-progress',
  },
  {
    name: 'Claude Academy: AI Fluency: Framework and foundations',
    organization: 'Anthropic',
    duration: 'Sep 2026',
    status: 'completed',
    url: 'https://academy.claude.com/verify/3d8b9fd1c5a0786a23d5cbc277b850ca', // TODO: paste Anthropic e-certificate credential URL
  },
  {
    name: 'Certificate of Participation · Karachi Regional Technical Evaluation',
    organization: 'Alibaba Cloud AI Hackathon Pakistan 2026',
    duration: 'Oct 2026',
    status: 'completed',
    url: 'https://aihackathon.cognix-pk.com/certificate/QNA9-Y20Y-PC6C', // TODO: paste Alibaba Cloud e-certificate credential URL
  },
  {
    name: 'Certificate of Participation · Build2Launch',
    organization: 'National Incubation Center Karachi',
    duration: 'Nov 2026',
    status: 'completed',
  },
]
