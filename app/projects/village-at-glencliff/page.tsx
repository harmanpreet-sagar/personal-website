import type { Metadata } from 'next'
import Image from 'next/image'
import BackgroundElements from '@/components/BackgroundElements'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'The Village at Glencliff case study | Harmanpreet Singh Sagar',
  description:
    'A client website for a Nashville nonprofit with no technical staff: how I chose the platform, built 3 of its 8 main pages from Figma, and handed them over so staff can run them.',
}

const stats = [
  { value: '16', label: 'week client engagement' },
  { value: '3 of 8', label: 'main pages built' },
  { value: '4', label: 'build options compared' },
  { value: '~10', label: 'people in user testing' },
]

function Figure({ src, alt, caption, width, height, max = 720 }: { src: string; alt: string; caption: string; width: number; height: number; max?: number }) {
  return (
    <figure className="cs-figure">
      <Image src={src} alt={alt} width={width} height={height} sizes={`(max-width: 900px) 100vw, ${max}px`} style={{ maxWidth: max, margin: '0 auto' }} />
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

export default function GlencliffCaseStudy() {
  return (
    <>
      <BackgroundElements />
      <header className="cs-topbar">
        <a href="/" className="logo">Harmanpreet Singh Sagar</a>
        <a href="/#projects" className="cs-back">&larr; All projects</a>
      </header>

      <main className="container cs">
        <p className="cs-kicker">Case study &middot; The Village at Glencliff &middot; Develop for Good, Summer 2026</p>
        <h1 className="cs-title">A website that has to work after the developers leave</h1>
        <p className="cs-lede">
          The Village at Glencliff (TVG) is a nonprofit in Nashville that gives people without a home a safe
          place to recover after a hospital stay. Its website did not clearly guide the people it depends on:
          donors, volunteers and the partners who refer patients. It also had no technical staff to look after
          a new one. I was one of three engineers on a volunteer team that redesigned it.
        </p>

        <div className="cs-stats">
          {stats.map((s) => (
            <div key={s.label} className="cs-stat">
              <span className="cs-stat-value">{s.value}</span>
              <span className="cs-stat-label">{s.label}</span>
            </div>
          ))}
        </div>

        <section className="cs-section">
          <h2>1. Choosing a platform for people, not developers</h2>
          <p>
            We could write custom code or use WordPress, Wix or Webflow. I compared all four against the one fact
            that mattered most: when our 16 weeks ended, nobody at TVG would be able to fix code. That ruled out a
            custom site. I recommended <strong>Webflow</strong>, because staff can change text and images on the
            page itself while the design still matches what our designers drew.
          </p>
        </section>

        <section className="cs-section">
          <h2>2. The pages I built</h2>
          <p>
            Our designers worked in Figma, and I turned three of the eight main pages into working Webflow pages
            for desktop, tablet and mobile: About Us, Referrals and Contact Us.
          </p>
          <Figure
            src="/images/projects/tvg-contact.webp"
            alt="Contact Us page with a dark blue header, buttons to the FAQs and referrals, and a form asking for name, email and topic"
            caption="Contact Us. Visitors can jump to the FAQs or referrals first, and the form sorts messages by topic."
            width={1337}
            height={848}
          />
          <p>
            <strong>Contact Us</strong> has a form sorted by topic and an FAQ in three categories. The FAQ taught me
            something about Webflow: placing one dropdown inside another causes conflicts. So the categories are
            dropdowns, and each question inside them has its own click interaction. Staff can add a question by
            copying an existing one.
          </p>
          <Figure
            src="/images/projects/tvg-referral.webp"
            alt="Referral inquiry form card with an Accepting Referrals label, a button that opens the form, and a warning not to include patient health information"
            caption="Referrals. The warning sits right below the button that opens the form."
            width={851}
            height={542}
            max={560}
          />
          <p>
            <strong>Referrals</strong>{' '}
            puts the whole process on one page: who qualifies, the steps to follow, and a
            button that opens TVG&rsquo;s existing Microsoft form. Because the people being referred are patients, the
            page clearly says not to enter health information.
          </p>
          <Figure
            src="/images/projects/tvg-stats.webp"
            alt="Impact statistics section: 154 days average length of stay, 100 percent of graduates remain housed, 46 residents admitted since 2021"
            caption="About Us. The results section, with TVG’s own numbers."
            width={1001}
            height={438}
            max={640}
          />
        </section>

        <section className="cs-section">
          <h2>3. Testing it with people</h2>
          <p>
            Roughly 10 people tried the early design. I took part in those sessions, then made design changes based
            on what they told us.
          </p>
        </section>

        <section className="cs-section">
          <h2>4. The handoff</h2>
          <p>
            For a client with no developer, the instructions matter as much as the pages. I wrote step-by-step Notion
            guides for my pages: how to change text, swap an image, update a link or add an FAQ, and which shared
            parts to leave alone because they appear on every page. Each guide also lists what still needs a decision
            from TVG.
          </p>
          <p>
            We handed over the site and its documentation in August 2026. At that point TVG still had to
            add its final wording and photos, and choose its hosting and domain, so these screenshots show the pages
            as we handed them over.
          </p>
        </section>

        <section className="cs-section">
          <h2>5. The team</h2>
          <p>
            Monica Cortes and Nishan Dhaliwal were the other engineers. Emily Anderson, Shalini Daniel and Shima
            Ndikuryayo designed the site, and Ava Nguyen and Audrey Agbeve managed the project.
          </p>
        </section>

        <div className="cs-actions cs-actions-end">
          <a href="/#projects" className="project-link-btn project-link-github">&larr; Back to all projects</a>
        </div>
      </main>
      <Footer />
    </>
  )
}
