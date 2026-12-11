// Billboards on the portfolio scene. The accent color is shared with the
// matching read-more panel in ./content.jsx (so the project's "color" stays
// consistent between billboard and modal).
//
// `links` are the buttons on an opened billboard: `live` is something a
// visitor can use right now, `code` is the public repository.

import teamupShot from '../assets/projects/teamup-720.webp';
import inktonerShot from '../assets/projects/itm-page-720.webp';
import demureShot from '../assets/projects/demure-720.webp';
import naturalQueriesShot from '../assets/projects/nq-ask-720.webp';
import pixelShot from '../assets/projects/pixel-720.webp';

export const PROJECTS = [
  {
    id: 'teamup',
    name: 'TeamUp',
    tagline: 'Cross-disciplinary team matching for students',
    description:
      'A platform for students to find teammates and mentors from outside their own major. My SAIT capstone, built in 4 months as the only developer on a team with four designers: a NestJS and PostgreSQL API, a React frontend built from their Figma, skill matching with a language model, and the deploy on AWS.',
    links: { code: 'https://github.com/parsaj-dev/TeamUp-Backend' },
    shot: teamupShot,
    tech: ['React', 'TypeScript', 'NestJS', 'PostgreSQL', 'AWS'],
    accent: '#e98a3a',
    pos: { left: '7%', top: '36%' },
    rotate: -3,
    kind: 'billboard',
  },
  {
    id: 'inktoner',
    name: 'Ink, Toner & Moore',
    tagline: 'The app a print shop runs its counter on',
    description:
      'A purpose-built web app that replaced paper and third-party workarounds at a Calgary print and shipping shop. PDF receipts with destination-based tax, key and cartridge inventory, a customer portal for refill status, and one parcel tracker for UPS, FedEx and Purolator.',
    links: { live: 'https://inktonermoore.ca' },
    shot: inktonerShot,
    tech: ['React', 'TypeScript', 'Firebase', 'Cloudflare Workers'],
    accent: '#3a8ec7',
    pos: { right: '6%', top: '31%' },
    rotate: 4,
    kind: 'shop',
  },
  {
    id: 'schedule',
    name: 'Demure',
    tagline: 'Every timetable that fits, ranked',
    description:
      'A schedule builder for students. Load the sections on offer, pick your courses, and it searches every combination for conflict-free timetables, ranked by what you care about: days off, time of day, delivery mode, gaps. Runs entirely in the browser.',
    links: {
      live: 'https://demurecs.parsaj.dev',
      code: 'https://github.com/parsaj-dev/DemureCourseSelection',
    },
    shot: demureShot,
    tech: ['React', 'TypeScript', 'Vite', 'Mantine UI', 'Vitest'],
    accent: '#7c5cc7',
    pos: { left: '8%', bottom: '6%' },
    rotate: 2,
    kind: 'scroll',
  },
  {
    id: 'nl2sql',
    name: 'Natural Queries',
    tagline: 'Ask real data a question in plain English',
    description:
      'Type a question about Alberta’s water-well records and get an answer from the real data, along with the SQL that produced it. The query is written by an API, checked before it is shown, and run in your browser with DuckDB on Parquet files.',
    links: {
      live: 'https://naturalqueries.parsaj.dev',
      code: 'https://github.com/parsaj-dev/natural-queries',
    },
    shot: naturalQueriesShot,
    tech: ['React', 'TypeScript', 'Python', 'FastAPI', 'DuckDB'],
    accent: '#3aa07a',
    pos: { right: '12%', bottom: '10%' },
    rotate: -2,
    kind: 'book',
  },
  {
    id: 'pixel',
    name: 'pixel.parsaj.dev',
    tagline: 'The site you are standing in',
    description:
      'My 2026 portfolio, kept online as a project. A star field that bends around your pointer, a spiral intro you walk along, and this little meadow with billboards, clouds and a pond, by day or by night. All of the scenery is drawn in code, with no UI library.',
    links: { code: 'https://github.com/parsaj-dev/parsaj.dev' },
    shot: pixelShot,
    tech: ['React', 'Vite', 'Canvas', 'SVG'],
    accent: '#d18a4a',
    pos: { left: '40%', bottom: '4%' },
    rotate: -1,
    kind: 'plaque',
  },
];
