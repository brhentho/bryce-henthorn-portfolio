import styles from "@/app/copilot-actions/copilot-actions.module.css"
import { CaseLayout } from "./CaseLayout"
import { CaseSection, Pair, Prose, ShinyLink } from "./Blocks"
import { PortfolioMedia } from "./PortfolioMedia"

const chapters = [
  { id: "challenge", label: "Overview" },
  { id: "access", label: "Decision 1: Make the first handoff explicit" },
  { id: "workspace", label: "Decision 2: Keep the work in view" },
  { id: "intervention", label: "Decision 3: Pause to steer, take control to do" },
  { id: "sources", label: "Outcome: Announced as an opt-in experiment" },
] as const

const SOURCES = [
  { label: "Securing AI agents on Windows (Microsoft, Oct 16, 2025)", href: "https://blogs.windows.com/windowsexperience/2025/10/16/securing-ai-agents-on-windows/" },
  { label: "Making every Windows 11 PC an AI PC (Microsoft, Oct 16, 2025)", href: "https://blogs.windows.com/windowsexperience/2025/10/16/making-every-windows-11-pc-an-ai-pc/" },
  { label: "Microsoft explains how it will secure AI agents in Windows 11 (Thurrott, Oct 16, 2025)", href: "https://www.thurrott.com/windows/windows-11/328457/microsoft-explains-how-it-will-secure-ai-agents-in-windows-11" },
  { label: "Microsoft really wants you to talk to your PC (PCMag, Oct 16, 2025)", href: "https://www.pcmag.com/news/microsoft-heres-why-you-should-talk-to-your-windows-11-pc" },
]

export function CopilotActionsPage() {
  return (
    <CaseLayout
      page="copilot-actions"
      title="Delegating work. Keeping control."
      deck="An agent that operates your apps and files has to stay understandable and interruptible."
      call="We kept the task, its workspace and the takeover action in view together."
      status="Working draft · narrative for review"
      ledger={[
        { label: "Role", value: "Product & interaction design" },
        { label: "Scope", value: "Computer-use patterns, settings & safety" },
        { label: "Platform", value: "Copilot on Windows 11" },
        { label: "Milestone", value: "Oct 2025 · experimental, announced" },
      ]}
      hero={{
        src: "/images/copilot-actions/cua-working.png", width: 1504, height: 1024,
        alt: "Copilot on a blue desktop background, working on a restaurant reservation with a browser workspace, task progress and a Take control action beside the conversation",
        caption: "Restaurant reservation task: the workspace, progress and Take control action stay in view. Supplied design image.",
        linkToOriginal: true,
      }}
      chapters={chapters}
    >
      <CaseSection id="challenge" eyebrow="Overview" title="An answer is something you read. An action changes something." tone="ink">
        <div className={styles.bodyWithMargin}>
          <Prose>
            <p>Computer use changes what it means to ask for help. An answer stays in the conversation. An agent operates the apps and files the conversation is about. I worked on product and interaction design for Copilot Actions on Windows 11: the computer-use patterns, settings and safety. I designed when an agent acting on your PC stops to ask, and the trust levels people choose for it, from conservative to broad.</p>
            <p>The question under all of it was how someone hands over a task without feeling they have handed over their computer. Microsoft announced Copilot Actions in October 2025 as an opt-in, experimental feature.</p>
          </Prose>
          <aside className={styles.questions} aria-label="Questions the experience needs to answer" data-pf-reveal="reading">
            <p className="fn-label">The user’s questions</p>
            <ul>
              <li>What am I allowing?</li>
              <li>What is happening now?</li>
              <li>How do I step in?</li>
            </ul>
          </aside>
        </div>
      </CaseSection>

      <CaseSection id="access" eyebrow="Decision 1" title="Make the first handoff explicit.">
        <Prose>
          <p>Copilot Actions is opt-in, so the first decision belongs to the person. The first-run screens introduce Actions, tie turning it on to access to local folders, say plainly that it is experimental, and send people to Windows Settings to enable it. We designed for what someone needs to understand before they make that choice.</p>
        </Prose>
        <PortfolioMedia id="cua-onboarding" linkToOriginal />
      </CaseSection>

      <CaseSection id="workspace" eyebrow="Decision 2" title="Keep the work in view.">
        <Prose>
          <p>The agent works in its own workspace: a contained environment under a separate agent account, with boundaries around what it can reach. That separation creates a design problem, because work that happens somewhere else is easy to lose track of. So we kept the task, its workspace and the takeover action in view together. You can see what the agent is doing and reach it from beside the conversation.</p>
        </Prose>
        <PortfolioMedia id="cua-intervention" caption />
      </CaseSection>

      <CaseSection id="intervention" eyebrow="Decision 3" title="Pause to steer. Take control to do.">
        <Prose>
          <p>Stepping in doesn’t always mean taking over. Sometimes you want to do a step yourself. Sometimes the agent needs an answer before it can continue. We designed them as two distinct moments. “You’re in control” makes the handoff explicit and keeps Resume nearby. When the agent asks which app to use, you answer in the composer. One changes who is operating the workspace. The other supplies the decision the agent was missing.</p>
        </Prose>
        <Pair>
          <PortfolioMedia id="cua-take-control" linkToOriginal />
          <PortfolioMedia id="cua-hand-raise" linkToOriginal />
        </Pair>
      </CaseSection>

      <CaseSection id="sources" eyebrow="Outcome" title="Announced in October 2025 as an opt-in experiment.">
        <Prose>
          <p>Microsoft announced Copilot Actions, with computer use on local apps and files, in October 2025 as an opt-in, experimental feature. This work sits alongside Agents in Windows: Copilot Actions goes deep on computer use inside one app, and the Windows work makes agent activity visible across the operating system.</p>
        </Prose>
        <ul className="pf-sources" aria-label="Public sources">
          {SOURCES.map(source => <li key={source.href}><a href={source.href} target="_blank" rel="noreferrer">{source.label} ↗</a></li>)}
        </ul>
        <nav className="pf-next" aria-label="Next case"><ShinyLink href="/agents-in-windows">Agents in Windows</ShinyLink></nav>
      </CaseSection>
    </CaseLayout>
  )
}
