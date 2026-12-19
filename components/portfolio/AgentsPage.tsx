import Image from "next/image"
import { CaseLayout } from "./CaseLayout"
import { CaseSection, Prose, ShinyLink, Split } from "./Blocks"
import { PortfolioMedia } from "./PortfolioMedia"

const chapters = [
  { id: "context", label: "Overview" },
  { id: "process", label: "Decision 1: On the taskbar, not in a new place" },
  { id: "taskbar", label: "Decision 2: Five states that describe the work" },
  { id: "constraints", label: "Decision 3: One contract, no custom provider UI" },
  { id: "impact", label: "Outcome: What shipped" },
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
    title="Making AI agents visible and interruptible in Windows."
    deck="Agent work was scattered across apps, chats and notifications. Windows needed a reliable place to find it—and a clear way to step in."
    call="We anchored agents to the taskbar with one shared set of states."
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
      caption: "Agent visibility in the Windows shell.",
    }}
    chapters={chapters}
  >
    <CaseSection id="context" eyebrow="Overview" title="Agent work had no reliable return point." tone="cool">
      <Prose>
        <p>Agents were starting to do real work on Windows, and that work was scattered. A task ran in one app, waited for an answer in another, and finished somewhere nobody was looking. There was no single place to see what agents were doing or to step in. I was design lead on how agents show up in the Windows shell. The model we built shipped on the Windows 11 taskbar and became a public Windows API that any agent can report to.</p>
        <p>I also designed how people hand a task to an agent with @ in Ask Copilot. This story is about what happens after the handoff.</p>
      </Prose>
      <PortfolioMedia id="agents-ignite-demo" />
    </CaseSection>

    <CaseSection id="process" eyebrow="Decision 1" title="Agent work lives on the taskbar, not in a new place.">
      <Prose>
        <p>I explored three directions for where agent work should live on the taskbar: on the left beside the widgets area, as icons next to the app or provider that started each agent, and in their own section in the middle, between the composer and the apps. We went with treating agents like apps. An agent shows up on the taskbar the way an app does, so people see and use agentic tasks through something they already know. Agents bring a lot of new ideas, and this let us introduce them gradually instead of all at once. It also meant designing inside the taskbar’s space and rules instead of building a new place people would have to learn.</p>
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

    <CaseSection id="taskbar" eyebrow="Decision 2" title="Five states that describe the work, not the agent." tone="graphite">
      <Split>
        <Prose>
          <p>Every agent provider reports progress its own way. If each one set its own status, people would have to learn every agent separately. So we defined five states any agent maps to: running, needs attention, completed, paused, and failed. Needs attention is the one the design leans on, because it’s the moment an agent stops and waits for a person.</p>
        </Prose>
        <PortfolioMedia id="agents-taskbar" />
      </Split>
      <div id="simulation" className="pf-state-figure pf-anchor">
        <ul className="pf-state-lexicon" aria-label="The five agent task states">
          {states.map(state => <li key={state.label}><h3>{state.label}</h3><p>{state.meaning}</p></li>)}
        </ul>
      </div>
    </CaseSection>

    <CaseSection id="constraints" eyebrow="Decision 3" title="One contract, and no custom provider UI." tone="paper" className="pf-constraints-section">
      <Prose>
        <p>Providers wanted their own look in the taskbar. We said no. Agents report state and a short result through one contract, and Windows draws every agent the same way. That kept the taskbar readable with several agents running at once, and it’s why the contract could become a public API instead of a one-off for the first agent. We tested the contract in the shell before we committed to it.</p>
      </Prose>
      <PortfolioMedia id="agents-people-and-agents" />
    </CaseSection>

    <CaseSection id="impact" eyebrow="Outcome" title="What shipped.">
      <Split>
        <Prose>
          <p>The five states became the way every agent shows up on the Windows taskbar. Microsoft published them in the Windows SDK as Windows.UI.Shell.Tasks. Any app can now put a long-running task in the shell with a title, a state and a result, and Windows sorts by state so whatever needs you comes first.</p>
          <p>Microsoft announced agents on the taskbar at Ignite in November 2025. Researcher was the first agent in the Windows Insider build on December 19, 2025. The feature reached Release Preview in April 2026, and Microsoft 365 Copilot turned it on for long-running agents in July 2026.</p>
          <p>The part I’m proudest of is that the contract outlived the first agent. Researcher shipped first, but the states weren’t designed for Researcher. They were designed so the next agent wouldn’t need its own.</p>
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
