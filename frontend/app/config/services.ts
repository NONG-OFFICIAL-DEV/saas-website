// Nexstack Solutions page — one typed entry per service. To add a new
// service: append an entry here (pick the next `number`, an `id` used as
// both the anchor id and the footer/nav target, and a `tileSpan` that keeps
// the overview grid's 7/5 alternation), then add a matching `#preview` slot
// case in `pages/solutions/index.vue`'s service-detail loop.

export interface NexstackService {
  id: 'web' | 'software' | 'mobile' | 'design' | 'cloud' | 'api'
  number: string
  category: string
  name: string
  tileDescription: string
  detailParagraph: string
  subServices: string[]
  /** 12-column span for the services-overview tile (alternates 7/5). */
  tileSpan: 7 | 5
  /** Detail-section composition: left/right alternate text+preview sides; 'stacked' is full-width (design section only). */
  layout: 'left' | 'right' | 'stacked'
}

export const services: NexstackService[] = [
  {
    id: 'web',
    number: '01',
    category: 'WEB',
    name: 'Website development',
    tileDescription: 'Marketing sites, storefronts and content-managed websites built to convert.',
    detailParagraph:
      'We design and build fast, maintainable websites — from marketing sites to full e-commerce storefronts — with content you can manage yourself after launch.',
    subServices: [
      'Business websites',
      'Corporate websites',
      'E-commerce websites',
      'Landing pages',
      'CMS development'
    ],
    tileSpan: 7,
    layout: 'left'
  },
  {
    id: 'software',
    number: '02',
    category: 'SOFTWARE',
    name: 'Software and system development',
    tileDescription: 'Custom systems that match how your business actually runs.',
    detailParagraph:
      'We build custom software for the exact way your business operates — from CRMs and ERPs to POS systems, booking tools, and the automations that connect them.',
    subServices: [
      'Custom business systems',
      'ERP and CRM',
      'POS systems',
      'Booking management',
      'Workflow automation'
    ],
    tileSpan: 5,
    layout: 'right'
  },
  {
    id: 'mobile',
    number: '03',
    category: 'MOBILE',
    name: 'Mobile app development',
    tileDescription: 'Native and cross-platform apps connected to the systems behind them.',
    detailParagraph:
      'We build iOS, Android and cross-platform apps, connected to the APIs and systems that power them — one codebase where it makes sense, native where it matters.',
    subServices: [
      'iOS applications',
      'Android applications',
      'Cross-platform applications',
      'Mobile API integration'
    ],
    tileSpan: 5,
    layout: 'left'
  },
  {
    id: 'design',
    number: '04',
    category: 'DESIGN',
    name: 'UI/UX and product design',
    tileDescription: 'Wireframes, interfaces and design systems before a single line of code.',
    detailParagraph:
      'We design the product before we build it — wireframes, high-fidelity interfaces, clickable prototypes and the design systems that keep everything consistent as it grows.',
    subServices: [
      'Website design',
      'Mobile app design',
      'SaaS dashboard design',
      'Prototyping',
      'Design systems'
    ],
    tileSpan: 7,
    layout: 'stacked'
  },
  {
    id: 'cloud',
    number: '05',
    category: 'DEVOPS',
    name: 'Cloud and DevOps',
    tileDescription: 'Infrastructure and pipelines that ship safely and scale quietly.',
    detailParagraph:
      'We set up the infrastructure, containers and pipelines your product runs on, so every change ships the same safe way, every time.',
    subServices: [
      'Cloud infrastructure',
      'Docker deployment',
      'CI/CD pipelines',
      'Server configuration'
    ],
    tileSpan: 7,
    layout: 'right'
  },
  {
    id: 'api',
    number: '06',
    category: 'API',
    name: 'API and system integration',
    tileDescription: 'APIs and integrations that connect your product to the tools you already use.',
    detailParagraph:
      'We build REST APIs and connect your product to the payment providers, accounting tools and third-party services your business already depends on.',
    subServices: [
      'REST API development',
      'Third-party integrations',
      'Payment integrations',
      'Business automation'
    ],
    tileSpan: 5,
    layout: 'left'
  }
]
