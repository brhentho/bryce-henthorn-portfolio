import { EvidenceReveal, Prose, ShinyLink } from "./Blocks"
import { PortfolioShell } from "./PortfolioShell"
import { PortfolioMedia } from "./PortfolioMedia"
import { RevealWords } from "../explore/RevealWords"

const experience = [
  {
    year: "2025–present", title: "Windows Agent Platform", concurrent: true,
    description: "I lead design for how agents show up on the Windows taskbar, working with three engineering teams across Windows, Copilot and Microsoft 365.",
  },
  {
    year: "2025–present", title: "Copilot Actions", concurrent: true,
    description: "I designed how people set limits on what an agent can do on their PC and when it has to stop and ask.",
  },
  {
    year: "2023–2025", title: "Windows Recall",
    description: "I led search design for Recall on Copilot+ PCs and worked on how people find and manage their privacy settings.",
  },
  {
    year: "2022–2023", title: "File Explorer Modernization (Windows 11)",
    description: "I redesigned navigation and the command bar within the constraints of Win32 and the needs of enterprise customers.",
  },
  {
    year: "2020–2021", title: "Teams for Education",
    description: "I led interaction design and ran research sessions with teachers and students. We tested a classroom built around small groups.",
  },
  {
    year: "2017–2020", title: "Microsoft Education",
    description: "I worked on tools for teachers and students before joining Teams for Education.",
  },
]

export function AboutPage() {
  return <PortfolioShell page="about">
    <main id="main" className="pf-about-main">
      <header className="pf-about-hero" data-env="ink" data-env-start="1" data-env-end=".4">
        <div>
          <p className="fn-label">Bryce Henthorn / About</p>
          <h1><RevealWords as="span" text="Hi, I’m Bryce." /><br /><RevealWords as="span" text="I work on Windows." delay={96} /></h1>
          <p className="pf-about-role">Senior Product Designer, Windows AI at Microsoft.</p>
          <Prose><p>I’m based near Seattle. Lately I’ve been working on what happens after you ask an AI agent to do something and get on with your day.</p></Prose>
        </div>
        <EvidenceReveal><PortfolioMedia id="about-portrait" number="01" className="pf-portrait" /></EvidenceReveal>
      </header>

      <section id="bio" className="pf-about-section">
        <h2>How I make a design call</h2>
        <div className="pf-working-examples">
          <article>
            <span className="fn-label">Windows</span>
            <h3>Run three agents at once.</h3>
            <p>I can make almost any taskbar idea look good with one app open and one agent running. I’d rather get it into the shell with an engineer and see what happens when several agents need you at once. That’s where we found out which decisions each app could make for itself and which ones Windows had to make for everyone.</p>
            <ShinyLink href="/agents-in-windows#constraints">See what Windows owns</ShinyLink>
          </article>
          <article>
            <span className="fn-label">Teams for Education</span>
            <h3>Ask what’s missing from a school day.</h3>
            <p>We went into the classroom work with a business question about retention. I came out of conversations with students thinking about how hard it was to ask the kid next to you a question. That gave us something specific to design and test.</p>
            <ShinyLink href="/teams-for-education#research">Read what students told us</ShinyLink>
          </article>
        </div>
      </section>

      <section id="experience" className="pf-about-section">
        <div><p className="fn-label">Microsoft / 2017–present</p><h2>My time at Microsoft</h2></div>
        <p className="pf-caption">I joined as a UX Designer in 2017, moved to UX Designer II and became a Senior Product Designer in 2021. Some of these projects overlapped.</p>
        <dl className="pf-experience">
          {experience.map(item => <div key={item.title}>
            <dt className="fn-label">{item.year}{item.concurrent && <span className="pf-concurrent">Concurrent work</span>}</dt>
            <dd><h3>{item.title}</h3>{item.description && <p>{item.description}</p>}</dd>
          </div>)}
        </dl>
        <div className="pf-prior-work">
          <h3>Prior contract work</h3>
          <dl><div><dt>Amazon</dt><dd>Contract</dd></div><div><dt>Nordstrom</dt><dd>Contract</dd></div></dl>
        </div>
      </section>

      <section id="philosophy" className="pf-about-section">
        <h2>The part I keep coming back to</h2>
        <div className="pf-about-philosophy">
          <p>If I hand something off to an agent and spend the next ten minutes checking on it, how much work did I actually get off my plate?</p>
          <p>That’s why I spend so much time on things like a tiny indicator on the taskbar. I want to be able to glance down, see that everything’s fine and go right back to what I was doing. And when something does need me, I want to know exactly what I can do about it.</p>
        </div>
      </section>
    </main>
  </PortfolioShell>
}
