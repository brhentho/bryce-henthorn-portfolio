import Image from "next/image"
import { CaseLayout } from "./CaseLayout"
import { CaseSection, Prose, ShinyLink, Split } from "./Blocks"
import { PortfolioMedia } from "./PortfolioMedia"

const chapters = [
  { id: "context", label: "Overview" },
  { id: "process", label: "Decision 1: On the taskbar, like an app" },
  { id: "taskbar", label: "Decision 2: A state for questions" },
  { id: "constraints", label: "Decision 3: Apps report the status, Windows draws it" },
  { id: "impact", label: "Outcome: From Researcher to a Windows API" },
] as const

const states = [
  { label: "Running", meaning: "Work is continuing." },
  { label: "Needs attention", meaning: "A person needs to respond." },
  { label: "Completed", meaning: "The result is ready to inspect." },
  { label: "Paused", meaning: "Work is on hold." },
  { label: "Failed", meaning: "Work could not finish." },
]

const explorations = [
  {
    label: "Beside the widgets", src: "/assets/Frame 2147262308.png", width: 651, height: 157,
    alt: "Taskbar exploration with two agent icons grouped beside the weather widget.",
  },
  {
    label: "With the app that started it", src: "/assets/Frame 2147262306.png", width: 651, height: 155,
    alt: "Taskbar exploration with numbered activity indicators beside Copilot and File Explorer.",
  },
  {
    label: "In their own section", src: "/assets/Frame 2147262307.png", width: 651, height: 159,
    alt: "Taskbar exploration with distinct agent icons grouped before the application icons.",
  },
]

const sources = [
  { label: "Windows.UI.Shell.Tasks on Microsoft Learn", href: "https://learn.microsoft.com/en-us/uwp/api/windows.ui.shell.tasks" },
  { label: "Windows Insider build 26220.7523 post (Dec 19, 2025)", href: "https://blogs.windows.com/windows-insider/2025/12/19/announcing-windows-11-insider-preview-build-26220-7522-dev-beta-channels/" },
  { label: "Microsoft 365 Copilot release notes, July 1, 2026", href: "https://learn.microsoft.com/en-us/copilot/microsoft-365/release-notes#july-01-2026" },
]

export function AgentsPage() {
  return <CaseLayout
    page="agents"
    title="Giving agents a home in Windows"
    deck="We designed how AI agents run alongside you in Windows 11: what they’re doing, when they need you, and how you step in."
    call="We gave apps a shared way to report task status on the Windows taskbar."
    status="Shipped in Windows 11"
    ledger={[
      { label: "Role", value: "Design lead, Agents in Windows" },
      { label: "Team", value: "3 engineering partner teams" },
      { label: "Platform", value: "Windows 11 shell, taskbar, Ask Copilot" },
      { label: "Years", value: "2025–present" },
      { label: "Shipped", value: "Windows 11 taskbar, Windows.UI.Shell.Tasks API" },
    ]}
    hero={{
      src: "/images/agents/hero-taskbar-attention.png", width: 2000, height: 1125,
      alt: "Windows desktop with Copilot and Researcher taskbar previews, showing a needs-attention state",
      caption: "A task needs an answer while you’re working in another app.",
    }}
    chapters={chapters}
  >
    <CaseSection id="context" eyebrow="Overview" title="Finding the right chat" tone="cool">
      <Prose>
        <p>In Ask Copilot, you could use @ to hand work to an agent. Getting back to it was harder. You had to remember where you started, find the right chat, or hope you caught a notification.</p>
        <p>I led design for that handoff and for what came next in Windows. Working with three engineering teams, we had to decide how much of the experience belonged to the app and how much belonged to Windows. What we built shipped on the Windows 11 taskbar and became a public Windows API.</p>
      </Prose>
      <PortfolioMedia id="agents-ignite-demo" />
    </CaseSection>

    <CaseSection id="process" eyebrow="Decision 1" title="Agent work lives on the taskbar, like an app.">
      <Prose>
        <p>We tried putting agents over by the widgets, next to the app that started the task, and in a section of their own. A dedicated section raised a concern for us. You shouldn’t have to know whether an app or an agent is doing the work to know where to find it.</p>
        <p>We chose to treat agents like apps on the taskbar. You could get back to the work the same way you’d get back to an open window. That left us very little room to explain what was happening.</p>
      </Prose>
      <figure className="pf-media pf-agents-explorations">
        <ol className="pf-agents-exploration-strip">
          {explorations.map(item => <li key={item.src}>
            <div className="pf-media-frame pf-media-cutout">
              <Image src={item.src} width={item.width} height={item.height} alt={item.alt} sizes="(max-width: 850px) 92vw, 30vw" />
            </div>
            <p className="fn-label">{item.label}</p>
          </li>)}
        </ol>
      </figure>
    </CaseSection>

    <CaseSection id="taskbar" eyebrow="Decision 2" title="A question from an agent gets its own state." tone="graphite">
      <Split>
        <Prose>
          <p>An agent can stop making progress for a few reasons. Only some of them mean you need to respond. We gave “Needs attention” its own state so a question from an agent wouldn’t look like a task you’d put on hold.</p>
        <p>We settled on five states. Each team could keep the details of its workflow in the app and map them to the same five states in Windows.</p>
        </Prose>
        <PortfolioMedia id="agents-taskbar" />
      </Split>
      <div id="simulation" className="pf-state-figure pf-anchor">
        <ul className="pf-state-lexicon" aria-label="The five agent task states">
          {states.map(state => <li key={state.label}><h3>{state.label}</h3><p>{state.meaning}</p></li>)}
        </ul>
      </div>
    </CaseSection>

    <CaseSection id="constraints" eyebrow="Decision 3" title="Apps report the status. Windows draws it." tone="paper" className="pf-constraints-section">
      <Prose>
        <p>Some teams wanted to design their own taskbar UI. With one agent running, that seemed reasonable. With several running side by side, you’d have to learn how each one asks for help. So we said no.</p>
        <p>We prototyped those state changes in the Windows shell with engineering and product partners. We kept the app’s part small. It supplies a title, a state and a short result. Windows decides how to show them.</p>
      </Prose>
      <PortfolioMedia id="agents-people-and-agents" />
    </CaseSection>

    <CaseSection id="impact" eyebrow="Outcome" title="From Researcher to a Windows API">
      <Split>
        <Prose>
          <p>Researcher was the first agent on the taskbar. The most consequential decision we made was leaving anything specific to Researcher out of the API.</p>
          <p>Microsoft published the five states in the Windows SDK as Windows.UI.Shell.Tasks. The next team could put a long-running task on the taskbar without designing a new way to get someone’s attention. Windows sorts by state, so whatever needs you comes first.</p>
          <p>Microsoft announced the feature at Ignite in November 2025. Researcher reached Windows Insiders that December, followed by Release Preview in April 2026. Microsoft 365 Copilot enabled it for long-running agents in July 2026.</p>
        </Prose>
        <PortfolioMedia id="agents-insider-researcher" caption sizes="(max-width: 850px) 92vw, 50vw" />
      </Split>
      <ul className="pf-sources" aria-label="Microsoft sources">
        {sources.map(source => <li key={source.href}><a href={source.href} target="_blank" rel="noreferrer">{source.label} ↗</a></li>)}
      </ul>
      <nav className="pf-next" aria-label="Next case"><ShinyLink href="/recall">Windows Recall</ShinyLink></nav>
    </CaseSection>
  </CaseLayout>
}
