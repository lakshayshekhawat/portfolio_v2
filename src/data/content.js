// Home page content. Edit text here; the page picks it up on the next build.

// The numbers row under the hero. Every figure is on the resume; keep the wording as careful as the case studies.
export const proof = [
  { fig: '70% → 90%', note: 'customer retention year over year, on the product I owned' },
  { fig: '550+', note: 'live API automations on the product I own today' },
  { fig: '~$450K', note: 'a year in billed build work, about 50 builds a month with 2 engineers' },
  { fig: '12', note: 'engineers I led on the company’s only customer-facing product at the time' },
];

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
    statNote: 'use the API, some building their own middleware to adopt it; 6 use the extension',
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

// Side projects with a clip: wide cards, text beside a looping clip. Clips use sample data only.
export const featured = [
  {
    title: 'Job-hunt copilot',
    status: 'Shipped and running daily',
    what: 'Every morning at 09:06, four AI agents search my job-alert emails, Indeed, job boards and company career pages. A fifth agent scores each role for fit, and the best ones land in a Google Sheet with the resume to send.',
    detail: 'I wrote a short PRD first and scoped the dashboard to one question: did today’s run work? Each agent sits at a desk in a pixel-art office and shows working, done, partial or failed, with a week of history. Job lists and applying stay in the Sheet.',
    video: '/media/job-hunt-copilot.mp4',
    poster: '/media/job-hunt-copilot.webp',
    caption: 'The dashboard during a run, with sample data. Agents type at their desks, walk to Main once they finish, then one agent’s results open.',
    // Public edition: same dashboard and agent briefs, with personal data removed.
    repo: 'https://github.com/lakshayshekhawat/personal-dashboard-public',
    repoLabel: 'Code on GitHub (public edition)',
  },
  {
    title: 'Hybrid Coach',
    status: 'Shipped and in use',
    what: 'Fitness apps showed my stats, but not what I actually did against my plan. Hybrid Coach is one log and one weekly load across lifting, running, swimming and cycling: an editable plan, each day’s sessions, meals and a 20-second morning check-in. Every weekly change comes from a named rule worked out in code, not by AI.',
    detail: 'I scoped it as a full product with a PRD: a Supabase backend with email and Google sign-in, per-user data security, rate limits, offline logging that syncs later, export, account deletion with a 7-day undo, and encrypted daily backups. The paid Plus tier, where Claude explains the rules report and re-plans the month, is designed and behind a demand test: I build billing and AI once 100 people confirm on the waitlist.',
    video: '/media/hybrid-coach.mp4',
    poster: '/media/hybrid-coach.webp',
    caption: 'The app with sample data: logging tonight’s gym session, the editable plan and its rule check, the week’s trends, then last week’s rules report.',
    repo: 'https://github.com/lakshayshekhawat/hybrid-coach',
    repoLabel: 'Code on GitHub',
  },
];

// The /projects/ page ("See more things I've built"): same card as `featured`.
export const moreBuilt = [
  {
    title: 'Reel Studio',
    status: 'Built and in use for my own reels',
    what: 'I run Instagram pages and wanted to go from a rough idea to a post-ready file in one place. Reel Studio is a local web app that turns an idea, clips and photos into a script, a voiceover in my own cloned voice, and a finished reel, carousel or post.',
    detail: 'Renders are slow on my laptop, so the app shows four key frames to approve before it renders any video, and runs one render at a time. It uses Gemini when a key is set and falls back to local models when not, and always shows which engine and voice it is using.',
    video: '/media/reel-studio.mp4',
    poster: '/media/reel-studio.webp',
    caption: 'One of my own reels in the app: the rough idea and the script it became, the four key frames to approve, then the finished reel playing.',
    repo: '',
  },
];

// Each card: the problem first, then what I built, then the decision that mattered.
export const building = [
  {
    title: 'Ticket-to-LLM extension',
    status: 'Shipped and used in my support work',
    what: 'At AVRL I answered the same customer questions again and again. Macros and templates helped, but every reply still needed tailoring to the customer and the situation. I built a Chrome extension that turns a ticket thread into a draft reply.',
    detail: 'Two rules from day one: no customer-specific data is ever shared with the LLM, only the generic question behind the ticket, and I review every draft before it goes to a customer.',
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
