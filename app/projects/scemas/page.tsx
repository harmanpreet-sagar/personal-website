import type { Metadata } from 'next'
import Image from 'next/image'
import BackgroundElements from '@/components/BackgroundElements'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'SCEMAS case study | Harmanpreet Singh Sagar',
  description:
    'A live monitoring platform for city air, noise and climate data: how I led a team of five and built the alert rules, access control, encrypted sensor messaging and deployment.',
}

const stats = [
  { value: '5', label: 'person team, as lead' },
  { value: '7', label: 'alert-rule API endpoints' },
  { value: '23 of 47', label: 'backend tests I wrote' },
  { value: '4', label: 'checks on every pull request' },
]

function Figure({ src, alt, caption, width, height }: { src: string; alt: string; caption: string; width: number; height: number }) {
  return (
    <figure className="cs-figure">
      <Image src={src} alt={alt} width={width} height={height} sizes="(max-width: 900px) 100vw, 720px" />
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

function Links() {
  return (
    <>
      <a
        href="https://sfwreng-3a04-group6-t01-scemas.vercel.app"
        className="project-link-btn project-link-demo"
        target="_blank"
        rel="noopener noreferrer"
      >
        Live Demo
      </a>
      <a
        href="https://github.com/harmanpreet-sagar/sfwreng-3a04-group6-t01-scemas"
        className="project-link-btn project-link-github"
        target="_blank"
        rel="noopener noreferrer"
      >
        Code on GitHub
      </a>
    </>
  )
}

export default function ScemasCaseStudy() {
  return (
    <>
      <BackgroundElements />
      <header className="cs-topbar">
        <a href="/" className="logo">Harmanpreet Singh Sagar</a>
        <a href="/#projects" className="cs-back">&larr; All projects</a>
      </header>

      <main className="container cs">
        <p className="cs-kicker">Case study &middot; SCEMAS &middot; SFWRENG 3A04, Winter 2026</p>
        <h1 className="cs-title">Who decides when the air is bad enough to warn someone?</h1>
        <p className="cs-lede">
          Unsafe air, noise or heat often goes unnoticed until it is serious. A city can have plenty of sensors
          and still miss it, because nobody can watch a constant stream of raw numbers. SCEMAS (Smart City
          Environmental Monitoring and Alert System) checks each reading, compares it with rules that people set,
          and warns an operator when a rule is broken. I led our team of five and built the rules, the access
          control and the deployment. The sensors are simulated; everything after them is real.
        </p>

        <div className="cs-actions">
          <Links />
        </div>

        <div className="cs-stats">
          {stats.map((s) => (
            <div key={s.label} className="cs-stat">
              <span className="cs-stat-value">{s.value}</span>
              <span className="cs-stat-label">{s.label}</span>
            </div>
          ))}
        </div>

        <section className="cs-section">
          <h2>1. From a reading to a warning</h2>
          <Figure
            src="/images/projects/scemas-dashboard.webp"
            alt="Operator dashboard with a zone map, a chart of active rules by severity, metric history, a current air quality gauge and pipeline health"
            caption="The operator dashboard, from our demo video: zones on a map, active rules by severity, and how many readings passed the checks."
            width={1300}
            height={790}
          />
          <ul>
            <li><strong>Collect.</strong> Simulated sensors in four zones send air quality, temperature, humidity and noise readings over MQTT, a lightweight messaging system made for devices.</li>
            <li><strong>Check.</strong> Impossible values, such as 600 decibels, are rejected. Values far from a sensor&rsquo;s last 10 readings are flagged as unusual.</li>
            <li><strong>Compare.</strong> Every five seconds, the newest accepted reading for each rule&rsquo;s zone is compared with that rule.</li>
            <li><strong>Warn.</strong> A broken rule creates one alert and sends it straight to the dashboard. It can also send a text message when the alert is critical.</li>
          </ul>
          <p>
            It was a real team build. Aakash Satishkumar made the live alerts, the rule checker and the public API.
            Ali Shareeff made the data checks, Jason Kim the accounts, and Praneet Singh the five-minute and hourly
            summaries. I built the alert rules, the shared entry point that connects every part, and the deployment.
          </p>
        </section>

        <section className="cs-section">
          <h2>2. Drawing it before building it</h2>
          <p>
            We designed the system before writing its code: class diagrams, state charts and a sequence diagram for
            each main thing it had to do. I drew the ones for my parts and for a broken rule, then the class diagram
            for the whole system, and reviewed everyone else&rsquo;s.
          </p>
          <Figure
            src="/images/projects/scemas-sequence.webp"
            alt="Sequence diagram: a sensor sends telemetry through the API facade and aggregation manager to the threshold manager, which asks the alerts manager to store and display an alert that the operator acknowledges"
            caption="My sequence diagram for a broken rule, from sensor to operator."
            width={1339}
            height={739}
          />
          <p>
            The final build is not identical to the drawing. In the diagram, readings are averaged before they
            reach the rules. In the finished system, the rules check the latest accepted reading directly, and
            averages are used for history and charts.
          </p>
        </section>

        <section className="cs-section">
          <h2>3. Rules that people can change</h2>
          <p>
            What counts as too hot or too loud depends on the place, so the limits could not be fixed in the code.
            I built the rules feature from the database to the screen: seven API endpoints, the rules table, the
            form, and the chart of active rules by severity. A rule is easy to read: in this zone, when this
            measurement goes above this number, treat it as this serious.
          </p>
          <Figure
            src="/images/projects/scemas-rule-alert.webp"
            alt="Left: the edit threshold form for temperature above 40 in zone b. Right: a red Threshold violated alert showing CO2 observed at 900 against a threshold of 400"
            caption="Left: the form I built for editing a rule. Right: the live alert that appears when a rule is broken, built by Aakash."
            width={1140}
            height={610}
          />
          <p>Three choices made it safer to use:</p>
          <ul>
            <li><strong>Pause, not just delete.</strong> Turning a rule off keeps its settings, so it can come back exactly as it was.</li>
            <li><strong>Change one thing at a time.</strong> An edit only touches the fields that were sent, so changing a limit can never clear the severity by accident.</li>
            <li><strong>Leave a trail.</strong> Each change is recorded with who made it, and an edit records only what changed.</li>
          </ul>
        </section>

        <section className="cs-section">
          <h2>4. Who may change a rule</h2>
          <p>
            Raising a limit can silence a real warning. So operators can see every rule, but only administrators can
            change one. I wrote the shared access checks that the backend uses. The function that reads a sign-in
            token is kept private, and protected routes use one of two checks instead: administrators only, or any
            signed-in staff. That makes it harder to add a route and forget to check the person&rsquo;s role.
          </p>
        </section>

        <section className="cs-section">
          <h2>5. The same code, two message brokers</h2>
          <p>
            Sensor messages travel encrypted. On our laptops, the message broker ran in Docker with a certificate we
            generated ourselves. Our hosting service had no broker to offer, so for the public version I moved to a
            hosted one, HiveMQ, which uses a normal public certificate. Rather than keep two versions of the code, I
            made it a setting: one value tells the backend which certificates to trust.
          </p>
        </section>

        <section className="cs-section">
          <h2>6. Testing with no sensors and no database</h2>
          <p>
            When the backend starts, it also connects to the broker, fills the database with starter data and
            launches three background jobs. A test that needs all of that is slow and breaks for the wrong reasons.
            I set up the test suite to replace those parts with stand-ins for the whole run, so it tests our logic
            and nothing else. The full suite of 47 tests finishes in under a second.
          </p>
          <p>
            I wrote 23 of them, all for the alert rules. Seven only check that the wrong people are turned away: two
            with no sign-in at all, and five as an operator trying to change something.
          </p>
        </section>

        <section className="cs-section">
          <h2>7. Putting it online</h2>
          <p>
            One Docker Compose command starts all three services on a laptop: the website, the backend and the
            broker. Online, the website runs on Vercel and the backend on Render. I also set up GitHub Actions to
            run four checks on every pull request: the backend tests, the website build, both Docker builds and a
            security scan.
          </p>
        </section>

        <section className="cs-section">
          <h2>8. What I would fix next</h2>
          <ul>
            <li><strong>A sudden spike is treated with suspicion.</strong> The unusual-value check cannot tell a faulty sensor from a real emergency, and the rules ignore flagged readings. A single spike can pass with no alert. A lasting one usually gets through on the next reading, but I would rather show the operator the first one straight away, marked &ldquo;unconfirmed&rdquo;.</li>
            <li><strong>Sign-in should expire.</strong> Tokens currently last forever, which is fine for a class demo and not for a city.</li>
            <li><strong>The security scan reports but does not block.</strong> It should stop a merge when it finds something serious.</li>
            <li><strong>Real sensors.</strong> Simulated data never goes missing, drifts or arrives late. Real data does all three.</li>
          </ul>
        </section>

        <div className="cs-actions cs-actions-end">
          <a href="/#projects" className="project-link-btn project-link-github">&larr; Back to all projects</a>
          <Links />
        </div>
      </main>
      <Footer />
    </>
  )
}
