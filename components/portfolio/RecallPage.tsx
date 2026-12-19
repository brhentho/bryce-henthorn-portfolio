import { CaseLayout } from "./CaseLayout"
import { CaseSection, Pair, Prose, ShinyLink } from "./Blocks"
import { PortfolioMedia } from "./PortfolioMedia"
import { RecallProvenance } from "./RecallModel"

const SECURITY_POST = "https://blogs.windows.com/windowsexperience/2024/09/27/update-on-recall-security-and-privacy-architecture/"

const chapters = [
  { id: "context", label: "Overview" },
  { id: "transparency", label: "Decision 1: Every result says why it matched" },
  { id: "performance", label: "Decision 2: We cut the generated answer" },
  { id: "trust", label: "Decision 3: Deleting is separate from capture settings" },
  { id: "impact", label: "Outcome: Search carried into File Explorer and Windows Search" },
] as const

export function RecallPage() {
  return <CaseLayout
    page="recall"
    title="You remember the red barn, not the file name."
    deck="With Recall, you can search for what you remember seeing on your PC. Then you have to make sense of what comes back."
    call="We separated text matches from visual matches so you could tell at a glance what Recall found."
    status="Search relevance & snapshot controls"
    ledger={[
      { label: "Role", value: "Design lead, Recall search: match types, result cards, delete and capture controls" },
      { label: "Team", value: "Design, research & ML engineering" },
      { label: "Platform", value: "Windows 11, Copilot+ PCs" },
      { label: "Years", value: "2023–2025" },
    ]}
    hero={{
      src: "/images/recall/hero-text-matches.png", width: 2000, height: 1165,
      alt: "Recall text-match results for a presentation with a red barn on a Windows desktop",
      caption: "Text matches for a search about a presentation with a red barn.",
    }}
    chapters={chapters}
  >
    <CaseSection id="context" eyebrow="Overview" title="A match can be the words or the picture." tone="ink">
      <Prose>
        <p>Imagine typing “red barn” and getting back a photo of a barn and a slide with those two words on it. Both are good results. Which one you want depends on what you remember.</p>
        <p>I led search design for Recall. A lot of our work with the research and machine learning teams came down to how much you could tell about a result before opening it.</p>
      </Prose>
      <PortfolioMedia id="recall-copilot-plus-pcs" />
    </CaseSection>

    <CaseSection id="transparency" eyebrow="Decision 1" title="Every result says why it matched.">
      <Prose>
        <p>When we mixed the results together, an image that looked a little like a barn carried the same weight as an exact text match. We split the results by match type and labeled each card. We kept the app, time and surrounding content in view. Even if you can’t remember the file, you might recognize the meeting it was open in.</p>
      </Prose>
      <RecallProvenance />
    </CaseSection>

    <CaseSection id="performance" eyebrow="Decision 2" title="We cut the generated answer.">
      <Prose>
        <p>We tried having Recall answer questions with a summary. It took longer, and you still had to open the original to check what the model got right. If you’re looking for a slide you’ve already seen, you’ll probably recognize it the second it shows up. So we made the results update as you type.</p>
      </Prose>
      <PortfolioMedia id="recall-search" device="surface-book" />
    </CaseSection>

    <CaseSection id="trust" eyebrow="Decision 3" title="Deleting a snapshot is separate from capture settings." tone="ink">
      <Prose>
        <p>Deleting a snapshot of a document doesn’t decide whether Recall captures it again tomorrow. That depends on your settings. We separated those decisions. Delete confirms that the snapshot is gone. Capture settings let you change what gets saved in the future. Snapshots are processed on the device, and <a href={SECURITY_POST} target="_blank" rel="noreferrer">Microsoft’s security write-up</a> covers how.</p>
      </Prose>
      <Pair>
        <PortfolioMedia id="recall-delete-snapshot" sizes="(max-width: 850px) 92vw, 45vw" />
        <PortfolioMedia id="recall-capture-settings" sizes="(max-width: 850px) 92vw, 45vw" />
      </Pair>
      <p className="pf-caption">Deleting a snapshot leaves your capture settings alone.</p>
    </CaseSection>

    <CaseSection id="impact" eyebrow="Outcome" title="The search work carried into File Explorer and Windows Search." className="pf-recall-impact">
      <Prose>
        <p>Microsoft announced Recall with Copilot+ PCs in May 2024 and released it in April 2025. The work we did on semantic search also carried over to File Explorer and Windows Search.</p>
      </Prose>
      <nav className="pf-next" aria-label="Next case"><ShinyLink href="/teams-for-education">Teams for Education</ShinyLink></nav>
    </CaseSection>
  </CaseLayout>
}
