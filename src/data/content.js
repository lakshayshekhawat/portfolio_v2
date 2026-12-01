// Home page content. Edit text here; the page picks it up on the next build.

export const work = [
  {
    slug: 'bots-to-apis',
    title: 'From on-portal automations to APIs',
    stat: 'About 2x faster',
    statNote: 'in a sample run, with roughly 40–50% fewer VMs per automation',
    story:
      'TMS portals started blocking our on-portal automations with CAPTCHAs and restrictions. I proposed moving to their APIs and led the customer side of the migration.',
  },
  {
    slug: 'pricing-api',
    title: 'One rating API instead of a custom build per shipper',
    stat: '12 carriers',
    statNote: 'use the API, and 6 use the extension',
    story:
      'Shippers with their own APIs each needed a custom quote integration. I proposed one standard rating API, then drove a Chrome extension when carriers wanted rates for their own teams.',
  },
  {
    slug: 'self-service-rules',
    title: 'Letting customers change their own rules',
    stat: '40% fewer',
    statNote: 'rule-change tickets, and changes went from days to real time',
    story:
      'The same ticket kept coming back: please change my pricing rule. I designed a wizard so customers make those changes themselves, then drove adoption.',
  },
  {
    slug: 'support-on-zendesk',
    title: 'From shared inboxes to one organized, fair support queue',
    stat: 'Every ticket owned',
    statNote: 'and customers see live ticket status',
    story:
      'Requests lived in shared inboxes, with no status for customers and sorting done by hand. I moved the org onto Zendesk, then designed activation slots so no customer can crowd out the rest.',
  },
];

// The shipped side project, shown above "Building now" with a looping clip of its dashboard.
export const featured = {
  title: 'Job-hunt copilot',
  status: 'Shipped and running daily',
  what: 'Every morning at 09:06, four AI agents search my job-alert emails, Indeed, job boards and company career pages. A fifth agent scores each role for fit, and the best ones land in a Google Sheet with the resume to send.',
  dashboard: 'So I can tell whether a run worked without reading logs, I built a dashboard: each agent sits at a desk in a pixel-art office and shows working, done, partial or failed, with a week of history.',
  call: 'I wrote a PRD before building and kept the dashboard to one question: did today’s run work? Job lists and applying stay in the Sheet.',
  video: '/media/job-hunt-copilot.mp4',
  poster: '/media/job-hunt-copilot.webp',
  caption: 'The dashboard during a run, with sample data. Agents type at their desks, walk to Main once they finish, then one agent’s results open.',
};

export const building = [
  {
    title: 'Training dashboard',
    what: 'Pulls Apple Health data into one view of my gym progress.',
    next: 'Working on: the data sync',
    repo: '',
  },
  {
    title: 'Ticket-to-LLM extension',
    what: 'A Chrome extension that copies a whole support-ticket thread so an LLM can draft the reply.',
    next: 'Working on: drafting replies to routine tickets',
    repo: '',
  },
];

// Swap each link for the Google Doc version once it's fixed.
export const prds = [
  { title: 'Community Wisdom', line: 'Slowing misinformation on social platforms', href: 'https://drive.google.com/file/d/1XHeLF7iWbJPJaGidGBS8IyCn-lSOrO6_/view' },
  { title: 'Pocket Paisa', line: 'Instant UPI credit with no credit history', href: 'https://drive.google.com/file/d/1Liu8GpBoiudxm7eNcb08hyukvk-yjx7W/view' },
  { title: 'Samooh', line: 'Community platform for small-town creators', href: 'https://drive.google.com/file/d/1dLjPoW7HAgY--XgeZfAHyhYjd_-Dua26/view' },
  { title: 'Happy Mind', line: 'Why mental-health apps struggle to convert', href: 'https://drive.google.com/file/d/15wBypBQxLTAY-cO-VQFUKKEytbGtafTu/view' },
  { title: '1% PM', line: 'A game that teaches product management', href: 'https://drive.google.com/file/d/1iIGQ0FUAFir7JMIH_LGAIWjqJtbutSSz/view' },
  { title: 'Shiksha-Shaala', line: 'Keeping learners in self-paced courses', href: 'https://drive.google.com/file/d/1mgjGyC1qJWgTr1YZ7CQjp10T_7Ifl7_P/view' },
];
