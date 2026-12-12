import type { Metadata } from 'next'
import BackgroundElements from '@/components/BackgroundElements'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'JobBot case study | Harmanpreet Singh Sagar',
  description:
    'A Discord bot that watches 254 job boards and posts new internship and new grad tech roles in Canada, the US and the UK: how it reads six hiring platforms, decides what counts, posts each job once, and survived Workday rate limits on a free cloud VM.',
}

const stats = [
  { value: '254', label: 'job boards, career sites and lists watched' },
  { value: '99.3%', label: 'agreement on 71,844 real location strings' },
  { value: '5.5x', label: 'faster Workday check, failures 20 to 0' },
  { value: '67%', label: 'of shared jobs posted before another bot' },
]

const sources = [
  { kind: 'Company job boards', platforms: 'Workday 71, Greenhouse 70, Ashby 47, iCIMS 40, Lever 13, SmartRecruiters 4', count: '245' },
  { kind: 'Big Tech career sites', platforms: 'Amazon, Microsoft, Google, Apple, Netflix, IBM', count: '6' },
  { kind: 'Community lists', platforms: 'SimplifyJobs New Grad and Internships, Frogg Canadian internships', count: '3' },
]

const keys = [
  { name: 'Listing key', body: 'Source, company and job ID: the same listing on the next check.' },
  { name: 'Job key', body: 'Normalized company, title and first location: the same job from two different sources.' },
  { name: 'Link key', body: 'The apply link with the scheme, www, query, language prefix and /apply stripped: a community list linking straight to the company’s own board.' },
]

const snags = [
  {
    title: 'A clearance job slipped through on the first run',
    body: (
      <>
        Community lists carry no job description, so the sponsorship check had nothing to read. The bot
        now also looks for clearance and US-citizen signals in the title and the link, and I left
        defense contractors out of the source list entirely.
      </>
    ),
  },
  {
    title: 'Workday stopped paging after two pages',
    body: (
      <>
        Its search API only fills in the total on the first page and reports 0 afterwards, and asking
        for more than 20 results returns an error. The fetcher reads the total once and pages in twenties.
      </>
    ),
  },
  {
    title: 'One company, 5,071 jobs',
    body: (
      <>
        Bosch&rsquo;s SmartRecruiters board lists jobs worldwide across 51 pages. Filtering by country on
        the server, per request, keeps it to the three countries that matter.
      </>
    ),
  },
  {
    title: 'A Platform Engineering intern got rejected',
    body: (
      <>
        A fixed-income &ldquo;Platform Engineering&rdquo; internship lost to the word
        &ldquo;investment&rdquo; in the role check. &ldquo;Platform engineering&rdquo; is now a strong tech
        phrase, and the case is a test.
      </>
    ),
  },
  {
    title: 'The optional command took the whole bot down',
    body: (
      <>
        After an update, the server was missing the Discord library the slash command needs, and the bot
        crashed on start. The import is now caught, so a missing library only turns the command off and
        posting carries on.
      </>
    ),
  },
  {
    title: 'The daily summary arrived at 2 pm',
    body: (
      <>
        The VM runs on UTC, so a 7 pm summary landed mid-afternoon in Toronto. Setting the server&rsquo;s
        time zone fixed it, and it is now a step in the setup guide.
      </>
    ),
  },
]

export default function JobBotCaseStudy() {
  return (
    <>
      <BackgroundElements />
      <header className="cs-topbar">
        <a href="/" className="logo">Harmanpreet Singh Sagar</a>
        <a href="/#projects" className="cs-back">&larr; All projects</a>
      </header>

      <main className="container cs">
        <p className="cs-kicker">Case study &middot; JobBot &middot; Personal project, Dec 2026</p>
        <h1 className="cs-title">What if the job posting found me first?</h1>
        <p className="cs-lede">
          New grad and internship roles fill fast, and the good ones are scattered across hundreds of
          company career pages. A friend and I, both Canadian citizens, wanted every new entry-level tech
          role we could actually apply to in Canada, the US and the UK, in one Discord server, minutes
          after it is published. JobBot is the bot I built for that: it watches 254 sources, decides what
          counts, and posts each job once, with the visa rules that apply to us already checked.
        </p>

        <div className="cs-actions">
          <a
            href="https://jobbot-ca.vercel.app/"
            className="project-link-btn project-link-demo"
            target="_blank"
            rel="noopener noreferrer"
          >
            Project website
          </a>
          <a
            href="https://github.com/harmanpreet-sagar/canadian-jobs-discord-bot"
            className="project-link-btn project-link-github"
            target="_blank"
            rel="noopener noreferrer"
          >
            Code on GitHub
          </a>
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
          <h2>1. How it started</h2>
          <p>
            The first idea was smaller: copy a few job channels from a career Discord I am in into my own
            server. That turned out to need either the server admins&rsquo; permission or automating a user
            account, which breaks Discord&rsquo;s terms. So instead of copying someone else&rsquo;s feed, I
            decided to build my own from the sources those feeds come from: the companies&rsquo; job boards.
          </p>
          <p>
            Before any code, I wrote down the requirements: which roles count (software, data, hardware and
            IT, plus product, project management, UX, business analysis and tech consulting), which
            countries, that it must cost nothing to run, and what is out of bounds. LinkedIn, Indeed and
            Glassdoor forbid scraping, so the bot reads only public, unauthenticated listing feeds, the same
            data a visitor to a careers page sees.
          </p>
        </section>

        <section className="cs-section">
          <h2>2. 254 sources, one file per platform</h2>
          <p>
            Most companies post jobs through a handful of hiring platforms, and each platform has a public
            listing endpoint. The bot has one small fetcher per platform; adding a company is one line in a
            config file, and a test checks every line so a typo fails CI instead of silently breaking a
            source.
          </p>
          <div className="cs-table-wrap">
            <table className="cs-table">
              <thead>
                <tr>
                  <th scope="col">Kind</th>
                  <th scope="col">Platforms</th>
                  <th scope="col">Sources</th>
                </tr>
              </thead>
              <tbody>
                {sources.map((r) => (
                  <tr key={r.kind}>
                    <td>{r.kind}</td>
                    <td>{r.platforms}</td>
                    <td>{r.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Every platform has its quirks. iCIMS has no public API at all, and every company lays out its
            results page differently, so that fetcher reads the HTML by field label and takes the exact date
            and locations from the structured JobPosting data embedded in each job page. Microsoft starts
            refusing after two or three quick requests, so it gets one every six seconds. The community
            lists are 12 MB JSON files, fetched with an ETag so an unchanged file costs a single
            &ldquo;not modified&rdquo; reply. They catch companies whose own sites cannot be read, such as
            Shopify, Meta and Uber.
          </p>
        </section>

        <section className="cs-section">
          <h2>3. Deciding what counts</h2>
          <p>
            Almost all the judgement lives in the filters, and they work on messy free text from a dozen
            sources. The hardest part is the country. Addresses get more general to the right, so the
            rightmost part that names a country, state or province decides: &ldquo;Vancouver, WA&rdquo; is in
            the US, &ldquo;London, ON&rdquo; is in Canada, and a bare &ldquo;London&rdquo; is in the UK. A job
            listed in several countries counts as Canadian first, since that needs no visa.
          </p>
          <p>
            I did not want to trust that rule on a few examples, so I measured it against SimplifyJobs&rsquo;
            own tidy labels on 71,844 real location strings. It agrees on about 99.3% of them, with 100%
            recall for both Canada and the US; most of the remaining disagreements were gaps in the labels
            themselves. The role check, run on two random samples of 100 titles, was right about 96 to 97%
            of the time.
          </p>
          <p>
            Visa screening is done from our point of view as Canadian citizens. Canadian jobs need no
            check. A US job is dropped if it rules out sponsorship or needs US citizenship or a clearance,
            and the rest are labelled &ldquo;sponsors visas&rdquo; or &ldquo;sponsorship unknown&rdquo;. A UK
            job is dropped only if it needs UK citizenship or a clearance, because Canadians our age can work
            there on a Youth Mobility visa without a sponsor. Jobs older than seven days are skipped.
          </p>
        </section>

        <section className="cs-section">
          <h2>4. Posting each job once</h2>
          <p>
            The first full test run posted the same RBC internship twice: one list had split its two
            locations into separate rows, another sent them as one string. The bot now keeps three keys in
            SQLite and skips a job if any already-posted job shares one:
          </p>
          <ul>
            {keys.map((k) => (
              <li key={k.name}><strong>{k.name}.</strong> {k.body}</li>
            ))}
          </ul>
          <p>
            Two smaller rules keep the channels clean. The first time a source is checked, its existing jobs
            are recorded without posting, so adding a company never floods the server. Each job is marked
            as posted right after its own post, so a crash halfway through a batch never causes repeats.
          </p>
        </section>

        <section className="cs-section">
          <h2>5. When Workday pushed back</h2>
          <p>
            Workday hosts 71 of the companies, including the big Canadian banks, insurers and NVIDIA, and it
            was the source that nearly sank the project. My first timed test run took 18 minutes 54 seconds,
            and Workday alone took 1,133 seconds with 20 failures. Each cycle could send about 1,700 requests
            (71 companies, 8 search terms, up to 3 pages), and Workday limits requests per IP address across
            whole groups of companies on the same server cluster.
          </p>
          <p>
            The obvious fix, fewer search terms and pages, cut the load but lost about 30% of the jobs:
            NVIDIA alone lost 47 of 142, because relevant roles sit on later pages. The fix that worked was
            adaptive paging: keep reading pages only while they still contain entry-level titles. With five
            search terms, a pause between requests, one company at a time per cluster and the clusters in
            parallel, a test on seven companies kept 173 of 179 known jobs and found 110 more in 89 requests.
            The full Workday pass dropped to 205 seconds with no failures.
          </p>
          <p>
            Then it ran on a cloud server, where Workday throttles far harder than on a home connection, and
            the status channel filled with alerts saying companies had failed five checks in a row. They had
            not moved anywhere; they were rate limited. So a rate limit is no longer a failure: the whole
            cluster pauses instead of raising an alert, and Workday is checked hourly instead of every 15
            minutes.
          </p>
          <p>
            That was not the end of it. On the first full day only 2 posts came straight from Workday; the
            banks and chipmakers on it mostly reached us through the SimplifyJobs list instead. The searches
            still went out in bursts: 28 companies share one cluster, searched a second apart, with quick
            retries after each refusal, and the cool-down ended before the next hourly check. Now searches on
            a cluster are 8 seconds apart, a refusal stops that cluster instead of being retried, and the
            cool-down outlasts the hour. Workday&rsquo;s planned maintenance, which redirects every request to
            a maintenance page, also counts as a pause instead of 71 broken sources. Whether the server&rsquo;s
            address itself is blocked is still being confirmed; if it is, the fallback is checking Workday
            directly only for Canadian companies.
          </p>
        </section>

        <section className="cs-section">
          <h2>6. Running it for $0</h2>
          <p>
            It is one Python process on asyncio and aiohttp, with a loop per platform, SQLite for memory and
            three small dependencies. It runs 24/7 as a systemd service on an Oracle Cloud Always Free VM with
            1 GB of RAM, and peaks around 40 MB. Jobs are posted through Discord webhooks; a separate bot
            account answers a <code>/jobbot</code> slash command that lists recent posts by country, role and
            age, privately, split so it never passes Discord&rsquo;s message limits. A status channel gets a
            start-up message, a daily summary at 7 pm and an alert when a source is genuinely broken.
          </p>
          <p>
            523 offline tests run on GitHub Actions on Python 3.10 and 3.12 for every push: the filters, the
            duplicate keys, the iCIMS parser, the rate-limit cool-down, the command&rsquo;s size limits and
            every source entry. It is open source, with a project website and a setup guide for running your
            own copy in about 30 minutes.
          </p>
        </section>

        <section className="cs-section">
          <h2>7. Day one, against another bot</h2>
          <p>
            Our server already had a third-party job bot, so after the first full day I compared every post the
            two made, job by job. JobBot posted about 127 jobs to the other bot&rsquo;s 47. Of the 21 jobs both
            posted, JobBot was first on 14, by between 41 minutes and 4.7 hours. The other bot was first on 6,
            and every one of those reached JobBot through the SimplifyJobs list on GitHub, which seems to update
            hours after Simplify&rsquo;s own site. It also posted 25 jobs JobBot missed, mostly US roles.
          </p>
          <p>
            The comparison was more useful for what JobBot should not have posted. A US flight-software role
            needing US citizenship went out as &ldquo;sponsorship unknown&rdquo;, because community-list jobs have
            no description to check. UK apprenticeships, terms that had already started, &ldquo;returning interns
            only&rdquo;, PhD-only roles, a Software Engineer III whose level was only in the link, and four copies of
            one job, one per campus, all got through. Now a US job from a list is checked against its own page
            before it posts, and the filters drop each of those cases, all with tests.
          </p>
        </section>

        <section className="cs-section">
          <h2>8. What went wrong along the way</h2>
          <div className="cs-bugs">
            {snags.map((b) => (
              <div key={b.title} className="cs-bug">
                <h3>{b.title}</h3>
                <p>{b.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="cs-section">
          <h2>9. Limits and what comes next</h2>
          <p>
            It has two users, my friend and me, and it was built over two days, so real use will keep
            finding cases the filters miss; the day-one review alone produced eight new rules. Workday from the
            cloud server is still being confirmed, and jobs that only reach the bot through the SimplifyJobs
            list can arrive hours after other feeds. Some employers use platforms the bot cannot read, and
            Meta, Tesla and Uber block automated reading, so those jobs only arrive through the community
            lists. Ideas for later: marking a post closed when the
            job comes down, keyword alerts by direct message, and more search options for the command.
          </p>
        </section>

        <div className="cs-actions cs-actions-end">
          <a href="/#projects" className="project-link-btn project-link-github">&larr; Back to all projects</a>
          <a
            href="https://github.com/harmanpreet-sagar/canadian-jobs-discord-bot"
            className="project-link-btn project-link-demo"
            target="_blank"
            rel="noopener noreferrer"
          >
            Code on GitHub
          </a>
        </div>
      </main>
      <Footer />
    </>
  )
}
