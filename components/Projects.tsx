import Image from 'next/image'

interface Project {
    title: string
    subtitle: string
    description: string
    summary?: string
    highlights?: Array<{ value?: string; label: string }>
    award?: string
    tech: string[]
    emoji: string
    githubUrl?: string
    demoUrl?: string
    websiteUrl?: string
    devpostUrl?: string
    caseStudyUrl?: string
    image?: string
    imageAlt?: string
    imageFit?: 'cover' | 'contain'
    imagePosition?: string
    videoUrl?: string
    mediaCaption?: string
    ascii?: string
    featured?: boolean
  }
  
  const projects: Project[] = [
    {
      title: 'F1 Battle Detector',
      image: '/images/projects/f1.webp',
      imageAlt: 'F1 Battle Detector replay dashboard during the 2025 British Grand Prix',
      imageFit: 'cover',
      imagePosition: 'top left',
      subtitle: 'Race Replay & Battle Ranking',
      summary: 'Full-stack Formula 1 race replay that streams six real 2025 Grands Prix through the same detection pipeline live timing uses, ranking on-track battles by gap, closing rate, pace delta and the championship points at stake. Runs on stateless Vercel serverless functions, so every viewer sees the same race moment.',
      description: 'Full-stack Formula 1 race replay that streams six real 2025 Grands Prix (167k+ OpenF1 rows) through the same detection pipeline live timing uses, ranking on-track battles by gap, closing rate, pace delta, and the championship points at stake. A live-equivalence test runs 8 laps of the 2025 Hungarian GP through a fake OpenF1 server and through the replay engine, and asserts identical battles at every 1.5-second tick. Runs on stateless Vercel serverless functions by deriving the broadcast position from the wall clock, so every viewer sees the same race moment.',
      highlights: [
        { value: '322', label: 'tests in CI' },
        { value: '6', label: 'races replayed' },
        { value: '30-40 ms', label: 'state rebuild per request' }
      ],
      tech: ['Python', 'FastAPI', 'asyncio', 'Pydantic', 'httpx', 'pytest', 'Next.js', 'TypeScript', 'SWR', 'Tailwind CSS', 'Docker', 'Vercel', 'GitHub Actions'],
      emoji: '🏎️',
      githubUrl: 'https://github.com/harmanpreet-sagar/F1-Battle-Detector-Summarizer',
      demoUrl: 'https://f1-battle-detector-summarizer.vercel.app/',
      caseStudyUrl: '/projects/f1-battle-detector',
      featured: true
    },
    {
      title: 'RunwayZero',
      image: '/images/projects/runwayzero-ai-call.webp',
      imageAlt: 'RunwayZero surface scope at Boston Logan: a vehicle holds short of runway 15R/33L while the ML player draws its forecast cone for an approaching aircraft',
      imageFit: 'cover',
      imagePosition: 'top left',
      subtitle: 'Human vs. AI Runway-Crossing Game',
      summary: 'Controller-training game on real Boston Logan surface traffic: call CLEAR or HOLD with a confidence, then an ML player forecasting aircraft with Kalman-filter and LightGBM models makes the same call before the recording reveals what happened. Scored by Brier score.',
      award: '🏆 Best In The Clouds Hack, HackRPI 2026',
      description: 'Controller-training game on real recorded Boston Logan surface traffic: the replay freezes as a vehicle holds short of a runway, you call CLEAR or HOLD with a confidence, and an ML player makes the same call before the recording reveals what really happened. A Python pipeline injects surveillance faults for Fog mode and forecasts aircraft with constant-velocity, Kalman-filter and LightGBM-corrected models; both players are scored by Brier score. Built with Harnoor Sagar at HackRPI 2026, where it won Best In The Clouds Hack among 80 teams.',
      highlights: [
        { value: '20', label: 'puzzles from real tracks' },
        { value: '8', label: 'playtesters' },
        { value: '40', label: 'tests in CI' }
      ],
      tech: ['Python', 'NumPy', 'pandas', 'scikit-learn', 'LightGBM', 'Kalman Filter', 'Gemini API', 'JSON Schema', 'pytest', 'Next.js', 'React', 'TypeScript', 'Vercel', 'GitHub Actions'],
      emoji: '🛬',
      githubUrl: 'https://github.com/harmanpreet-sagar/RunwayZero',
      demoUrl: 'https://runway-zero.vercel.app',
      devpostUrl: 'https://devpost.com/software/runwayzero',
      caseStudyUrl: '/projects/runwayzero',
      featured: true
    },
    {
      title: 'Revisit',
      image: '/images/projects/revisit-film.webp',
      imageAlt: 'Revisit film player paused on Lake Mead in 2010, captioned with a verified claim about the drought',
      imageFit: 'cover',
      imagePosition: 'center',
      videoUrl: 'https://www.youtube.com/watch?v=PfudpB_m-NY',
      mediaCaption: 'Demo video',
      subtitle: 'Narrated Satellite Films of 40 Years of Change',
      summary: 'Type any place on Earth and get a narrated, sourced film of how it changed since 1984, built from 43 summers of NASA Landsat imagery. An AI agent explains each change and keeps only claims whose quotes it verified word for word. Built with Vanessa Lai at Hack The Nest 2026.',
      description: 'Type any place on Earth and get a 60 to 90 second narrated, sourced film of how it changed since 1984. A Python pipeline builds one cloud-masked Landsat composite per summer, measures vegetation, water and built-up land, and detects lasting changes in two layers (place-wide trends and 4 ha pixel patches). A cause agent on Exa and Gemini keeps only claims whose quotes it verified word for word in code, with confidence set by rule. Built with Vanessa Lai at Hack The Nest 2026; she led the 3D globe, film player and ElevenLabs narration.',
      highlights: [
        { value: '7 of 7', label: 'test changes found' },
        { value: '0', label: 'unsupported claims' },
        { value: '43', label: 'summers of Landsat' }
      ],
      tech: ['Python', 'FastAPI', 'NumPy', 'STAC', 'Gemini API', 'Exa', 'JSON Schema', 'pytest', 'Next.js', 'React Three Fiber', 'TypeScript', 'ElevenLabs', 'Tailwind CSS', 'GitHub Actions'],
      emoji: '🛰️',
      githubUrl: 'https://github.com/vanessa-laii/Hack-The-Nest',
      demoUrl: 'https://revisit-earth.vercel.app/',
      devpostUrl: 'https://devpost.com/software/earth-memories',
      caseStudyUrl: '/projects/revisit',
      featured: true
    },
    {
      title: 'JobBot',
      summary: 'Discord bot that watches 254 job boards and Big Tech career sites and posts new internship and new grad tech roles in Canada, the US and the UK within minutes, screening each posting for the visa rules that matter to Canadian citizens. Runs 24/7 for $0 on Oracle Cloud.',
      image: '/images/projects/jobbot-moose.webp',
      imageAlt: 'JobBot logo: a moose in a graduation cap with a laptop',
      imageFit: 'contain',
      imagePosition: 'center',
      subtitle: 'Discord Alerts for Internship and New Grad Roles',
      description: 'An asynchronous Python bot that checks 245 company job boards on six hiring platforms, six Big Tech career sites and three community lists, keeps only recent entry-level tech roles, screens US and UK postings for sponsorship, citizenship and clearance rules, and posts each job once to Discord with a role ping. A rule-based location parser agrees with SimplifyJobs’ own labels on about 99% of 71,844 real location strings, and adaptive paging cut a Workday check from 1,133 to 205 seconds with no failures. Built for me and a friend, open source and self-hostable.',
      highlights: [
        { value: '254', label: 'sources watched' },
        { value: '1,133 to 205 s', label: 'Workday check' },
        { value: '2.7x', label: 'jobs posted vs another bot' }
      ],
      tech: ['Python', 'asyncio', 'aiohttp', 'SQLite', 'discord.py', 'Discord webhooks', 'pytest', 'GitHub Actions', 'Oracle Cloud', 'systemd'],
      emoji: '🍁',
      githubUrl: 'https://github.com/harmanpreet-sagar/canadian-jobs-discord-bot',
      websiteUrl: 'https://jobbot-ca.vercel.app/',
      caseStudyUrl: '/projects/jobbot'
    },
    {
      title: 'ASSURE',
      summary: 'Capstone accreditation and scheduling app: local LLMs pull deadlines and weights out of course-outline PDFs. I benchmarked three models on a GPU server and built the extraction module that traces every value back to its page.',
      image: '/images/projects/cas-card.webp',
      imageAlt: 'Team wireframe of the outline review screen: extracted assessments with dates, weights and the PDF page each one came from',
      imageFit: 'cover',
      imagePosition: 'top left',
      subtitle: 'Accreditation and Scheduling Support (Capstone)',
      description: 'ASSURE (Accreditation and Scheduling Support for Undergraduate Review and Evaluation) is a four-person capstone that checks CAS course outlines for clustered deadlines and policy gaps, running on local models because outlines cannot leave department servers. I built the evaluation harness, scored Gemma 4, Qwen3 and Llama 3.2 against 44 hand-labelled items on a shared H100 server, red-teamed them with prompt injection, and built the backend extraction module: five schema-checked model calls, with every value traced to its source page.',
      highlights: [
        { value: '30 to 42', label: 'of 44 items extracted' },
        { value: '3', label: 'local LLMs benchmarked' },
        { value: '25', label: 'extraction tests' }
      ],
      tech: ['Python', 'FastAPI', 'Ollama', 'Gemma 4', 'JSON Schema', 'PyMuPDF', 'pytest', 'NVIDIA H100', 'GitHub Actions'],
      emoji: '📅',
      githubUrl: 'https://github.com/shivyam/cas-course-optimization',
      caseStudyUrl: '/projects/assure'
    },
    {
      title: 'HDFS Log Anomaly Detection',
      summary: 'Course project comparing four models at spotting failed sessions in 575k HDFS log sessions. I built and tuned the unsupervised DeepLog-style LSTM in PyTorch on an H100 and wrote the team’s error analysis, which found the LSTM and Isolation Forest miss almost entirely different anomalies.',
      image: '/images/projects/hdfs-errors-by-length.webp',
      imageAlt: 'Bar charts of anomalies missed and normal sessions flagged by session length, for Isolation Forest and the DeepLog LSTM',
      imageFit: 'contain',
      imagePosition: 'center',
      subtitle: 'Supervised vs. Unsupervised Models (Course Project)',
      description: 'Three-person SFWRENG 4AL3 project detecting anomalous HDFS block sessions with logistic regression, XGBoost, Isolation Forest and a DeepLog-style LSTM on one shared split. I owned the LSTM end to end: an end-of-session token, a most-surprising-event score that gets 3.7x the F1 of the original DeepLog rule, an 18-setting search on an NVIDIA H100 that lifted test F1 from 0.553 to 0.613, 5-fold cross-validation and bootstrap confidence intervals. The supervised models still win on this dataset; my error analysis shows why, and that the LSTM and Isolation Forest share only 1 of their roughly 800 misses each.',
      highlights: [
        { value: '0.553 to 0.613', label: 'LSTM test F1 after tuning' },
        { value: '3.7x', label: 'F1 of the original DeepLog rule' },
        { value: '1', label: 'miss shared with Isolation Forest' }
      ],
      tech: ['Python', 'PyTorch', 'LSTM', 'NumPy', 'scikit-learn', 'pytest', 'NVIDIA H100'],
      emoji: '📜',
      githubUrl: 'https://github.com/Aditya-Tripuraneni/ml-log-anomaly-hdfs',
      caseStudyUrl: '/projects/hdfs-log-anomaly'
    },
    {
      title: 'The Village at Glencliff',
      summary: 'New website for a Nashville nonprofit that houses people recovering after a hospital stay. I recommended Webflow so its staff could run the site without a developer, then built 3 of the 8 main pages from Figma.',
      image: '/images/projects/tvg-contact.webp',
      imageAlt: 'Contact Us page built for The Village at Glencliff, with buttons to the FAQs and referrals above a contact form',
      imageFit: 'cover',
      imagePosition: 'top',
      subtitle: 'Nonprofit Client Website (Develop for Good)',
      description: 'A 16-week client engagement through Develop for Good. I compared custom code, WordPress, Wix and Webflow, recommended Webflow because the client has no technical staff, built the About Us, Referrals and Contact Us pages from Figma for desktop, tablet and mobile, and wrote step-by-step Notion guides so staff can edit them. Handed off to the client in August 2026.',
      highlights: [
        { value: '3 of 8', label: 'main pages built' },
        { value: '4', label: 'build options compared' },
        { value: '~10', label: 'people in user testing' }
      ],
      tech: ['Webflow', 'Webflow CMS', 'Custom CSS', 'Figma', 'Notion', 'Microsoft Forms'],
      emoji: '🏡',
      caseStudyUrl: '/projects/village-at-glencliff'
    },
    {
      title: 'SCEMAS',
      summary: 'Live monitoring for city air, noise and climate data. I led a team of five and built the alert rules from database to screen, role-based access, encrypted sensor messaging and the deployment pipeline.',
      image: '/images/projects/scemas-dashboard.webp',
      imageAlt: 'SCEMAS operator dashboard: zone map, active rules by severity, metric history, current air quality gauge and pipeline health',
      imageFit: 'cover',
      imagePosition: 'top left',
      subtitle: 'Smart City Environmental Monitoring & Alert System',
      description: 'Simulated sensors publish air quality, noise, temperature and humidity over MQTT; the system validates each reading, checks it against alert rules and streams live alerts to an operator dashboard, with a public summary for each zone. As team lead of five I built the alert rules feature (7 API endpoints, rules table, edit form, severity chart and a change log), JWT role-based access, the TLS-encrypted message broker, and a Docker Compose deployment with a 4-job CI pipeline. Teammates built live alerts and the public API, data validation, accounts and data summaries.',
      highlights: [
        { value: '7', label: 'alert-rule API endpoints' },
        { value: '23 of 47', label: 'backend tests written' },
        { value: '5', label: 'person team, as lead' }
      ],
      tech: ['React', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL', 'Supabase', 'MQTT', 'TLS', 'JWT', 'Leaflet', 'Recharts', 'Docker Compose', 'GitHub Actions', 'pytest'],
      emoji: '🌿',
      githubUrl: 'https://github.com/harmanpreet-sagar/sfwreng-3a04-group6-t01-scemas',
      demoUrl: 'https://sfwreng-3a04-group6-t01-scemas.vercel.app',
      caseStudyUrl: '/projects/scemas'
    },
    {
      title: 'RBC-BizConnect',
      summary: 'Investor-business matching platform with Firebase auth, where a single-pass algorithm cut matching from quadratic to linear time.',
      image: '/images/projects/rbc-bizconnect.webp',
      imageAlt: 'RBC-BizConnect home page shown on a laptop',
      imageFit: 'cover',
      imagePosition: 'center',
      subtitle: 'Investor-Business Matching Platform',
      description: 'Built a scalable platform with secure Firebase authentication and a SQLite-backed data layer. Cut investor-business matching from quadratic to linear time with a single-pass algorithm, letting the platform scale to large datasets.',
      award: '🏆 1st Place — DeltaHacks IX',
      tech: ['Python', 'JavaScript', 'SQL', 'Firebase', 'HTML', 'CSS', 'Figma'],
      emoji: '💼',
      githubUrl: 'https://github.com/harmanpreet-sagar/Delta-Hacks',
      devpostUrl: 'https://devpost.com/software/rbc-bizconnect'
    },
    {
      title: 'MacWater',
      summary: 'Real-time status of McMaster’s campus water filters, built with a 4-person team. I owned the Node.js backend and database.',
      image: '/images/projects/macwater.webp',
      imageAlt: 'MacWater prototype home page: Navigate your sip',
      imageFit: 'cover',
      imagePosition: 'center',
      videoUrl: 'https://www.youtube.com/watch?v=_ZAsiUIeOiM',
      mediaCaption: 'Prototype walkthrough',
      subtitle: 'Campus Water Filter Status Tracker',
      description: 'DeltaHacks X submission built with a 4-person team: a web app giving McMaster students real-time status of campus water filtration systems, showing which filters are working and which need replacement. Owned the backend and database in Node.js and SQL, serving status driven by the team’s image classifier.',
      award: '🎯 DeltaHacks X Submission',
      tech: ['HTML', 'CSS', 'JavaScript', 'SQL', 'Node.js', 'Figma'],
      emoji: '💧',
      githubUrl: 'https://github.com/harmanpreet-sagar/MacWater',
      devpostUrl: 'https://devpost.com/software/macwater'
    },
    {
      title: 'Humans vs Robots',
      summary: 'Space combat game in C# and XNA with a real-time game loop, collisions, projectile physics and CPU opponents.',
      image: '/images/projects/humans-vs-robots.webp',
      imageAlt: 'Humans vs Robots instructions screen',
      imageFit: 'cover',
      imagePosition: 'center',
      subtitle: 'Space Edition Game',
      description: 'Interactive combat game in C# with the XNA Framework, built on object-oriented design with a real-time game loop handling collision detection, projectile physics, and CPU opponent behaviour. Supports keyboard and Xbox 360 controller input.',
      highlights: [
        { label: 'XNA Framework' },
        { value: '20+', label: 'playtesters' }
      ],
      tech: ['C#', 'XNA Framework', 'OOP'],
      emoji: '🎮',
      githubUrl: 'https://github.com/harmanpreet-sagar/Humans-vs-Robots'
    },
    {
      title: 'Robotic Car',
      summary: 'Arduino car that detects obstacles with an ultrasonic sensor and halts before a collision.',
      image: '/images/projects/robotic-car.webp',
      imageAlt: 'Robotic Car circuit: Arduino Uno, L293D motor driver, HC-SR04 ultrasonic sensor',
      imageFit: 'cover',
      imagePosition: 'center',
      subtitle: 'Autonomous Navigation System',
      description: 'Autonomous vehicle that detects obstacles with an ultrasonic sensor and halts to avoid collision. Built on Arduino with motor control circuitry, breadboard assembly, and a dual battery supply, documented with a circuit diagram, schematic, and full component list.',
      highlights: [
        { label: 'Ultrasonic Sensing' },
        { label: 'Arduino' }
      ],
      tech: ['C++', 'Arduino', 'Ultrasonic Sensing', 'PWM Motor Control', 'Embedded Circuit Design'],
      emoji: '🤖',
      githubUrl: 'https://github.com/harmanpreet-sagar/Robotic-Car'
    },
    {
      title: 'Maze Runner',
      summary: 'Java maze solver using BFS and right-hand traversal, with 27 JUnit tests and a Maven CLI that benchmarks both strategies.',
      ascii: '#######\n#      \n### ###\n#     #\n### ###\n      #\n#######',
      subtitle: 'Maze Pathfinding Solver',
      description: 'Java maze solver that parses ASCII maze files and computes valid paths using BFS and right-hand traversal. Instruction parsing and validation covered by 27 JUnit tests for canonical and compressed paths, with a Maven CLI that benchmarks and times the two traversal strategies against each other.',
      highlights: [
        { label: 'BFS & Right-Hand' },
        { value: '27', label: 'JUnit tests' }
      ],
      tech: ['Java', 'Maven', 'JUnit', 'Algorithms', 'OOP'],
      emoji: '🧩',
      githubUrl: 'https://github.com/harmanpreet-sagar/Maze-Runner'
    },
    {
      title: 'Pacman',
      summary: 'Pacman in Python and Pygame with scripted ghosts, sound effects and persistent high scores.',
      image: '/images/projects/pacman.webp',
      imageAlt: 'Pacman gameplay with the four ghosts',
      imageFit: 'cover',
      imagePosition: 'center',
      subtitle: 'Classic Arcade Recreation',
      description: 'Pacman recreation in Python and Pygame with arrow-key movement, orb collection, monster collision, sound effects, and persistent high scores. The four ghosts follow scripted patrol routes rather than pathfinding.',
      highlights: [
        { label: '4 Scripted Ghosts' },
        { label: 'Pygame' }
      ],
      tech: ['Python', 'Pygame', 'Game Dev'],
      emoji: '👻',
      githubUrl: 'https://github.com/harmanpreet-sagar/Pacman'
    }
  ]
  
  // Newest first: Revisit leads the featured rows.
  const FEATURED_ORDER = ['Revisit', 'F1 Battle Detector', 'RunwayZero']
  const featured = projects
    .filter((p) => p.featured)
    .sort((a, b) => FEATURED_ORDER.indexOf(a.title) - FEATURED_ORDER.indexOf(b.title))
  const others = projects.filter((p) => !p.featured)

  function ProjectCard({ project, index }: { project: Project; index: number }) {
    return (
      <div key={index} className={`project-card${project.featured ? ' is-featured' : ''}`}>
        <div className={`project-image${project.image || project.ascii ? ' has-media' : ''}`}>
          {project.image ? (
            <Image
              src={project.image}
              alt={project.imageAlt ?? project.title}
              fill
              sizes={project.featured ? '(max-width: 900px) 100vw, 560px' : '(max-width: 700px) 100vw, 180px'}
              style={{ objectFit: project.imageFit ?? 'cover', objectPosition: project.imagePosition ?? 'center' }}
            />
          ) : project.ascii ? (
            <pre className="project-ascii" aria-label="Example maze input from the repository">{project.ascii}</pre>
          ) : (
            project.emoji
          )}
          {project.videoUrl && (
            <a
              href={project.videoUrl}
              className="project-video"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Watch the ${project.title} ${project.mediaCaption ?? 'video'} on YouTube`}
            >
              <span className="project-video-play" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
              </span>
              <span className="project-video-label">{project.mediaCaption ?? 'Watch video'}</span>
            </a>
          )}
        </div>
        <div className="project-content">
          <h3 className="project-title">{project.title}</h3>
          <p className="project-subtitle">{project.subtitle}</p>
          <p className="project-description">{project.summary ?? project.description}</p>
          <div className="project-highlights">
            {project.award && (
              <span className="project-award">{project.award}</span>
            )}
            {project.highlights?.map((highlight, highlightIndex) => (
              <div key={highlightIndex} className="project-highlight">
                {highlight.value && (
                  <span className="project-highlight-value">{highlight.value}</span>
                )}
                <span className="project-highlight-label">{highlight.label}</span>
              </div>
            ))}
          </div>
          {!project.featured && (
          <div className="project-tech">
            {project.tech.map((tech, techIndex) => (
              <span key={techIndex}>
                {tech}
                {techIndex < project.tech.length - 1 && ' • '}
              </span>
            ))}
          </div>
          )}
        </div>
        <div className="project-links">
          {project.caseStudyUrl && (
            <a
              href={project.caseStudyUrl}
              className="project-link-btn project-link-case"
            >
              {/* Document icon */}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="8" y1="13" x2="16" y2="13" />
                <line x1="8" y1="17" x2="13" y2="17" />
              </svg>
              Case Study
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              className="project-link-btn project-link-demo"
              target="_blank"
              rel="noopener noreferrer"
            >
              {/* External link icon */}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
              Live Demo
            </a>
          )}
          {project.websiteUrl && (
            <a
              href={project.websiteUrl}
              className="project-link-btn project-link-demo"
              target="_blank"
              rel="noopener noreferrer"
            >
              {/* Globe icon */}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
              </svg>
              Website
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              className="project-link-btn project-link-github"
              target="_blank"
              rel="noopener noreferrer"
            >
              {/* GitHub mark */}
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              GitHub
            </a>
          )}
          {project.devpostUrl && (
            <a
              href={project.devpostUrl}
              className="project-link-btn project-link-devpost"
              target="_blank"
              rel="noopener noreferrer"
            >
              {/* Devpost "D" logomark */}
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M6 3h6.5C17.09 3 21 6.91 21 11.5S17.09 20 12.5 20H6V3zm4 3.5v10h2.5c2.76 0 5-2.24 5-5s-2.24-5-5-5H10z" />
              </svg>
              Devpost
            </a>
          )}
        </div>
      </div>
    )
  }

  export default function Projects() {
    return (
      <section id="projects">
        <h2 className="section-title"><span className="section-num">03</span>Projects</h2>
        <h3 className="projects-subhead">Featured</h3>
        <div className="projects-grid projects-featured">
          {featured.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
        <h3 className="projects-subhead">More projects</h3>
        <div className="projects-grid projects-more">
          {others.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </section>
    )
}
  