
export const campaignData = {
  title: 'RELEASE THE RUSSO CUT',
  tagline: 'GIVE US THE COMPLETE VISION.',
  description:
    'The story isn’t over. We want the complete cut.',
  signatureCount: null as number | null,
  signatureTarget: 1000,
  countriesRepresented: null as number | null,
}

export type Supporter = {
  id: number
  name: string
  country: string
}

export const supporters: Supporter[] = []

export const newsItems = [
  {
    id: 1,
    category: 'MOVIE NEWS',
    title: 'The latest Avengers: Doomsday updates',
    description:
      'Movie announcements, production developments and official updates will be featured here.',
    date: 'UPDATES COMING SOON',
    source: '',
    isPlaceholder: true,
  },
  {
    id: 2,
    category: 'CAMPAIGN',
    title: 'The Russo Cut Project',
    description:
      'Follow the campaign, its objectives and important developments.',
    date: 'CAMPAIGN UPDATE',
    source: '/about',
    isPlaceholder: true,
  },
  {
    id: 3,
    category: 'REPORTS & RUMOURS',
    title: 'Separating facts from speculation',
    description:
      'Reports and rumours will be clearly labelled and accompanied by their sources.',
    date: 'EDITORIAL STANDARD',
    source: '/about',
    isPlaceholder: true,
  },
]

export const fanVoices = [
  {
    id: 1,
    message: 'The story isn’t over. We want the complete cut.',
    author: 'Campaign statement',
    isOfficialCampaignStatement: true,
  },
]

export const pollData = {
  question: 'Would you watch an extended version?',
  options: [
    'Absolutely. I want the complete vision.',
    'Yes, I would love to see additional scenes.',
    'I would like to know what additional material exists.',
  ],
  totalVotes: null as number | null,
}
