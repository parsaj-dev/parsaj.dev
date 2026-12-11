// Long-form copy for the modal panels.
//
// Each entry has the same shape:
//   { label, color, accent, body: ({ Section, P, Tag, Row, Job, A }) => JSX }
//
// `body` receives small render helpers from panel-typography.jsx so the prose
// doesn't have to repeat all the inline styling. Keep the entries as plain
// data - no hooks, no state - they're called inside FogPanel.
//
// Names, dates and places here follow the current site (parsaj.dev). When
// something changes there, change it here too.

// ── Cloud labels (about, experiences, skills, certificates, education) ────────

export const CLOUD_CONTENT = {
  about: {
    label: 'About Me',
    color: '#f5f1e8',
    accent: '#d18a4a',
    body: ({ P, A }) => (
      <>
        <P tone="lead">
          <strong>Parsa Jafari</strong> · Software Developer
        </P>
        <P tone="meta">Calgary, AB · Canada · TypeScript · React · Python · SQL</P>
        <P>
          I'm a full-stack software developer in Calgary. I enjoy building things that actually
          get used - whether that's the app a print shop runs its counter on, an AI-powered
          platform for teachers, a team-matching app for students, or an accessibility tool
          built with university researchers.
        </P>
        <P>
          I studied Software Development at SAIT, where my capstone had me engineering an entire
          full-stack application on my own - from database schema to cloud deployment. I'm
          strongest in TypeScript, React, Python and PostgreSQL, and I've picked up new stacks
          before without too much friction.
        </P>
        <P>
          This site is the portfolio I built in 2026. I've since moved to a plainer one with
          longer write-ups, and kept this one online as a project of its own. For the current
          version of everything here, see <A href="https://parsaj.dev">parsaj.dev</A>.
        </P>
      </>
    ),
  },

  experiences: {
    label: 'Experiences',
    color: '#eaf3ff',
    accent: '#3a8ec7',
    body: ({ P, Job }) => (
      <>
        <Job
          company="Ink, Toner & Moore"
          title="Software Developer"
          when="June 2025 - October 2025, October 2026 - Present"
          where="Calgary, AB"
        >
          <P>
            Built the internal web application a local print and shipping shop runs its counter
            on, replacing manual processes and third-party workarounds with a single
            purpose-built tool.
          </P>
          <P>
            Features: a PDF receipt generator that handles shipping receipts with
            destination-based tax and variable costs; inventory tracking for keys and
            cartridges; a portal where customers can check their own refill status; a unified
            package tracker for FedEx, Purolator and UPS; shifts and a timesheet; an internal
            notes system; and a quick-access directory.
          </P>
          <P>
            The shop stays open while I work on it, so every release follows one rule: do not
            break the shop. React, TypeScript, Vite, Tailwind CSS and Firebase.
          </P>
        </Job>

        <Job
          company="HoneyBeeLogic"
          title="Frontend Software Developer"
          when="May 2024 - October 2024, May 2025 - May 2026"
          where="Remote"
        >
          <P>
            Frontend developer on an AI-powered K-12 lesson-planning platform built with React,
            TypeScript, Vite, and Mantine UI, in English and French. Led the frontend of{' '}
            <strong>CaseCraft</strong>, a tool that helps educators create case studies -
            customized scenario generation for K-12 and professional learning, complex state
            management, and multi-format document export (PDF, Word, plain text).
          </P>
          <P>
            Also contributed to <strong>Ally</strong>, which generates personalized learning plans
            based on curriculum outcomes, and helped establish the core frontend architecture for
            the broader toolkit - including AWS Cognito authentication and a shared component
            structure across multiple mini-apps.
          </P>
        </Job>

        <Job
          company="TeamUp · SAIT capstone"
          title="Full-Stack Software Developer"
          when="January 2025 - April 2025"
          where="Calgary, AB"
        >
          <P>
            Sole developer on a 4-month SAIT capstone alongside four UI/UX and graphic
            designers. Built <strong>TeamUp</strong> from the ground up - a platform helping
            students find teammates and mentors from other majors for personal projects.
          </P>
          <P>
            Designed the schema in PostgreSQL with TypeORM and built the REST API with NestJS:
            students, mentors, projects, skills, profiles, group management, and role-based
            access control. On the frontend, translated my teammates' Figma designs into a
            React app, and added skill matching with a language model so students from any
            major could describe their skills freely.
          </P>
          <P>
            Deployed on AWS: EC2 for the NestJS backend, RDS for PostgreSQL, Amplify for the
            React frontend, plus the domain and DNS.
          </P>
        </Job>

        <Job
          company="University of Calgary"
          title="Mobile Application Developer"
          when="July 2022 - August 2022"
          where="Calgary, AB"
        >
          <P>
            Volunteered full-time with a research group at the University of Calgary to build an
            accessibility-focused sidewalk navigation app for iOS and Android using React Native.
            Worked across both frontend and backend - Google Maps API integration, interactive
            pin-dropping UI for mapping sidewalk routes, Firebase authentication, and database
            connectivity.
          </P>
        </Job>

        <Job
          company="Meyar Keyfiat Co."
          title="Full-Stack Software Developer"
          when="July 2021 - January 2022, November 2026"
          where="Remote"
        >
          <P>
            Built a web application with Django and Python that lets staff at different
            locations save and view wagon inspection data. Came back in 2026 to modernize it
            while it stayed in use.
          </P>
        </Job>
      </>
    ),
  },

  skills: {
    label: 'Skills',
    color: '#eef9ee',
    accent: '#3aa07a',
    body: ({ Section, Tag, Row }) => (
      <>
        <Section title="Languages & Databases" />
        <Row>
          {['TypeScript', 'JavaScript (ES6+)', 'Python', 'SQL', 'PostgreSQL', 'SQLite', 'Firebase', 'NoSQL']
            .map((t) => <Tag key={t}>{t}</Tag>)}
        </Row>
        <Section title="Frontend" />
        <Row>
          {['React', 'React Native', 'Vite', 'Mantine UI', 'HTML', 'CSS', 'Tailwind', 'React Hook Form']
            .map((t) => <Tag key={t}>{t}</Tag>)}
        </Row>
        <Section title="Backend" />
        <Row>
          {['Node.js', 'NestJS', 'TypeORM', 'Django', 'FastAPI', 'Flask']
            .map((t) => <Tag key={t}>{t}</Tag>)}
        </Row>
        <Section title="Cloud, DevOps & Tools" />
        <Row>
          {['AWS - EC2', 'AWS - RDS', 'AWS - Lambda', 'AWS - Amplify', 'AWS - Cognito',
            'Docker', 'CI/CD', 'Git', 'GitHub', 'Swagger', 'Linux', 'Figma']
            .map((t) => <Tag key={t}>{t}</Tag>)}
        </Row>
      </>
    ),
  },

  certificates: {
    label: 'Certificates',
    color: '#fff4e0',
    accent: '#e98a3a',
    body: ({ Section, P }) => (
      <>
        <Section title="Python Programming" />
        <P>Programming fundamentals, OOP, and data manipulation with Python.</P>
        <Section title="CompTIA Network+" />
        <P>Networking concepts, infrastructure, operations, security, and troubleshooting.</P>
        <Section title="Web Design" />
        <P>HTML, CSS, Dreamweaver, Bootstrap, JavaScript, and jQuery - full client-side web build.</P>
      </>
    ),
  },

  education: {
    label: 'Education',
    color: '#f3eaff',
    accent: '#7c5cc7',
    body: ({ Section, P }) => (
      <>
        <Section title="Southern Alberta Institute of Technology (SAIT)" />
        <P tone="lead"><strong>Diploma - Software Development</strong></P>
        <P tone="meta">September 2023 - April 2025 · Calgary</P>
        <P>
          Two-year diploma covering full-stack web development, software architecture, databases,
          networking, mobile development, and a 4-month capstone shipped on AWS.
        </P>
        <Section title="Activities" />
        <P><strong>Member</strong> - SAIT Student Code Club (SSC), 2025 · Calgary</P>
        <P><strong>Youth Coding Mentor</strong> - Calgary Public Library Code Club, 2022 · Calgary</P>
      </>
    ),
  },
};

// ── Project read-more panels (opened from the billboard "READ MORE" button) ──

export const PROJECT_DETAILS = {
  teamup: {
    label: 'TeamUp',
    color: '#fff4e0',
    accent: '#e98a3a',
    body: ({ Section, P, Tag, Row }) => (
      <>
        <Section title="Overview" />
        <P>
          <strong>TeamUp</strong> is a cross-disciplinary team-matching platform for students. It
          lets them post project ideas, find teammates from majors outside their own, and connect
          with professors willing to mentor. I built it as my SAIT capstone over 4 months as the
          sole developer, alongside four UI/UX and graphic designers.
        </P>
        <Section title="The Problem" />
        <P>
          Almost every student has had this experience. You have a project idea, you need someone
          with a different skillset (a developer if you're a designer, a data scientist if you're
          in business), but your network is mostly people from your own program. The school is
          full of talented people; you just have no way to find them. TeamUp was built to fix
          that, like a mini LinkedIn scoped to your school and centered on project collaboration.
        </P>
        <Section title="What I Built" />
        <P>
          With all my teammates focused on design, I architected and built the entire backend and
          database. The domain ended up fairly involved: students, mentors, projects, skills,
          profiles, group management, and role-based access control. I designed the schema from
          scratch in PostgreSQL with TypeORM and built out the full REST API with NestJS, with
          login through AWS Cognito.
        </P>
        <P>
          On the frontend, I translated my teammates' Figma designs into a React app, sticking
          faithfully to their vision rather than improvising. Skill matching uses a language
          model, intentionally flexible so students from any major could describe their skills
          in their own words instead of picking from a fixed list.
        </P>
        <Section title="Deployment" />
        <P>
          The stack was deployed on AWS: EC2 for the NestJS backend, RDS for PostgreSQL, and
          Amplify for the React frontend. I also configured the domain and DNS.
        </P>
        <Section title="Tech" />
        <Row>
          {['React', 'TypeScript', 'NestJS', 'PostgreSQL', 'TypeORM', 'AWS Cognito', 'AWS EC2',
            'AWS RDS', 'AWS Amplify', 'Figma'].map((t) => <Tag key={t}>{t}</Tag>)}
        </Row>
      </>
    ),
  },

  inktoner: {
    label: 'Ink, Toner & Moore',
    color: '#eaf3ff',
    accent: '#3a8ec7',
    body: ({ Section, P, Tag, Row }) => (
      <>
        <Section title="Overview" />
        <P>
          The web application I built for <strong>Ink, Toner & Moore</strong>, a print and
          shipping shop in Calgary, to digitize its day-to-day operations. The goal was to
          replace paper and a patchwork of third-party tools with one purpose-built system that
          fit the way the shop actually worked.
        </P>
        <Section title="Highlights" />
        <P>
          A PDF receipt generator that handles shipping receipts with destination-based tax for
          every province and territory. Inventory tracking for keys and printer cartridges. A
          portal where customers can look up their own refill without having to call in. A
          package tracker covering FedEx, Purolator, and UPS in one view. On top of that, shifts
          and a timesheet, an internal notes system and a quick-access directory for staff.
        </P>
        <Section title="One Rule" />
        <P>
          The shop is open while I work on it, so everything I release follows one rule: do not
          break the shop.
        </P>
        <Section title="Tech" />
        <Row>
          {['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'React Router', 'React Hook Form',
            'Firebase', 'Cloudflare Workers'].map((t) => <Tag key={t}>{t}</Tag>)}
        </Row>
      </>
    ),
  },

  schedule: {
    label: 'Demure',
    color: '#f3eaff',
    accent: '#7c5cc7',
    body: ({ Section, P, Tag, Row }) => (
      <>
        <Section title="Overview" />
        <P>
          A schedule builder I made to take the pain out of registration week. For any given set
          of courses there are an absurd number of possible section combinations, and most of
          them have weird two-hour gaps, awkward early mornings, or one lonely class on a Friday.
          Finding the genuinely good ones by hand is brutal.
        </P>
        <Section title="How It Works" />
        <P>
          You load the sections on offer (CSV, JSON, paste, or by hand) and pick your courses.
          A branch-and-bound search walks the combinations, drops the ones that clash, and keeps
          the best timetables on a weekly grid you can page through. Results update as you
          change anything; there is no Generate button.
        </P>
        <Section title="Limits and Preferences" />
        <P>
          Things that must hold (earliest start, latest end, days that stay free) are kept apart
          from things you would merely like (mornings, online classes, compact days). Every
          result says why it ranks where it does, and when nothing fits, it tells you which
          limit or which pair of courses is in the way.
        </P>
        <Section title="Architecture" />
        <P>
          The whole thing is client-side, with zero backend. A timetable can be shared as a
          link that carries its own data, or exported as a calendar file. It is covered by unit
          tests and a browser test suite, and hosted on GitHub Pages so it stays free.
        </P>
        <Section title="Tech" />
        <Row>
          {['React', 'TypeScript', 'Vite', 'Mantine UI', 'Vitest', 'Cypress', 'GitHub Pages']
            .map((t) => <Tag key={t}>{t}</Tag>)}
        </Row>
      </>
    ),
  },

  nl2sql: {
    label: 'Natural Queries',
    color: '#eef9ee',
    accent: '#3aa07a',
    body: ({ Section, P, Tag, Row }) => (
      <>
        <Section title="Overview" />
        <P>
          Alberta publishes its water-well records: where wells were drilled, when, by what
          method, and what the driller reported. It is millions of rows, and it ships as a 2 GB
          Access database. To ask it anything you need Access, the table layout and SQL.{' '}
          <strong>Natural Queries</strong> is a page where you type a question in plain English
          and get an answer from the real records, along with the query that produced it, so
          you can check the answer instead of trusting it.
        </P>
        <Section title="How It Works" />
        <P>
          The Access database is converted to Parquet files small enough for a browser to
          query. An API turns your question into SQL and checks it before it is shown. The query
          then runs on your own machine, with DuckDB in the browser, so the data itself needs
          no server.
        </P>
        <Section title="Backstory" />
        <P>
          I originally pitched this as my SAIT capstone, but since my teammates were all UI/UX
          and graphic designers, it leaned a bit too technical for the team's strengths, so we
          ended up going with TeamUp instead. Natural Queries stuck with me though. The first
          version was a frontend prototype with scripted answers; I came back and built the
          real thing on my own.
        </P>
        <Section title="Tech" />
        <Row>
          {['React', 'TypeScript', 'Python', 'FastAPI', 'DuckDB', 'Parquet', 'Azure', 'Terraform',
            'Docker', 'GitHub Actions'].map((t) => <Tag key={t}>{t}</Tag>)}
        </Row>
      </>
    ),
  },

  pixel: {
    label: 'pixel.parsaj.dev',
    color: '#f5f1e8',
    accent: '#d18a4a',
    body: ({ Section, P, Tag, Row, A }) => (
      <>
        <Section title="Overview" />
        <P>
          The site you're standing in. I built it in 2026 as my portfolio and wanted the
          homepage itself to be a project, not just a wrapper around one; something that's mine,
          and creative - so it borrows a bit from Stardew Valley and the weirder corners of the
          early web instead of looking like another templated dev portfolio.
        </P>
        <Section title="What's In It" />
        <P>
          The opening is a star field on canvas where the pointer pushes the stars around. The
          spiral is a sampled path you actually walk along, by arc length, not a CSS tween. The
          landing scene is a small pastoral world: project billboards you can flip open,
          drifting clouds with hanging info banners, a pond with ripples and a frog hiding in
          the grass, plus the usual fireflies and butterflies. Flip the switch in the corner and
          the sun goes down.
        </P>
        <Section title="Constraints" />
        <P>
          No UI library, no CMS, no headless anything. One React page, plain SVG and canvas for
          the art, CSS animations for the ambient life. Every sprite is a few rows of text
          turned into pixels. The point was to see if I could make something that felt custom
          without reaching for a templated stack.
        </P>
        <Section title="Kept Honest" />
        <P>
          The intro can be skipped or walked from the keyboard, visitors who ask for less motion
          go straight to the scene, and the Guide menu reaches everything the clouds do. The
          geometry and star physics are unit-tested, and a browser test walks the whole spiral
          before any change is deployed. The code is on{' '}
          <A href="https://github.com/parsaj-dev/parsaj.dev">GitHub</A>.
        </P>
        <Section title="Tech" />
        <Row>
          {['React', 'Vite', 'Canvas', 'SVG', 'CSS Animations', 'Vitest', 'Playwright']
            .map((t) => <Tag key={t}>{t}</Tag>)}
        </Row>
      </>
    ),
  },
};

// Every panel by id, for anything that opens one (clouds, billboards, the
// Guide menu). Ids are unique across the two groups.
export const PANELS = { ...CLOUD_CONTENT, ...PROJECT_DETAILS };
