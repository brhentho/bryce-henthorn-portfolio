import { CaseLayout } from "./CaseLayout"
import { CaseSection, Pair, Prose, ShinyLink } from "./Blocks"
import { PortfolioMedia } from "./PortfolioMedia"
import { RecallProvenance } from "./RecallModel"

const SECURITY_POST = "https://blogs.windows.com/windowsexperience/2024/09/27/update-on-recall-security-and-privacy-architecture/"

const chapters = [
  { id: "context", label: "Overview" },
  { id: "transparency", label: "Decision 1: Every result says why it matched" },
  { id: "performance", label: "Decision 2: Fast search over generated answers" },
  { id: "trust", label: "Decision 3: Removing a moment is separate from capture" },
  { id: "impact", label: "Outcome: What shipped" },
] as const

export function RecallPage() {
  return <CaseLayout
    page="recall"
    title="Finding remembered moments, not exact filenames."
    deck="A chart, a conversation, a half-remembered page. Recall’s search experience had to work with fragments—and make its matches understandable."
    call="We separated text and visual matches, kept source context visible, and connected snapshot recovery to capture controls."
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
      caption: "Recall search design: results presented as captured moments with source context.",
    }}
    chapters={chapters}
  >
    <CaseSection id="context" eyebrow="Overview" title="Memory starts with fragments." tone="ink">
      <Prose>
        <p>People remember moments, not file names. They remember a red barn in a photo or a chart from a meeting, not the folder they saved it in. Recall lets you search what you’ve seen on your PC by describing it. I led the search experience: how a query becomes results, how each result shows why it matched, and how people remove what they don’t want kept. Microsoft announced Recall with Copilot+ PCs in May 2024 and released it in April 2025.</p>
      </Prose>
      <PortfolioMedia id="recall-copilot-plus-pcs" />
    </CaseSection>

    <CaseSection id="transparency" eyebrow="Decision 1" title="Every result says why it matched.">
      <Prose>
        <p>Recall finds things two ways: by the words on screen and by what an image looks like. Mixed into one list, a weak visual match looked as confident as an exact text hit. We split the two and labeled the match type on every card, with the source app, the time, and the context around it. People can judge a result at a glance instead of opening it.</p>
      </Prose>
      <RecallProvenance />
    </CaseSection>

    <CaseSection id="performance" eyebrow="Decision 2" title="Fast search over generated answers.">
      <Prose>
        <p>We explored having Recall answer questions with a generated summary, and we cut it. It was slow, and it put a model’s guess between people and the thing they actually saw. Search that refines as you type was the better promise.</p>
      </Prose>
      <PortfolioMedia id="recall-search" device="surface-book" />
    </CaseSection>

    <CaseSection id="trust" eyebrow="Decision 3" title="Removing a moment is separate from controlling capture." tone="ink">
      <Prose>
        <p>Deleting one snapshot and changing what Recall captures from now on are different jobs, and mixing them made both harder to trust. Delete removes that moment and confirms it’s gone. What Recall captures going forward lives in settings. Snapshots are processed on the device, and <a href={SECURITY_POST} target="_blank" rel="noreferrer">Microsoft’s security write-up</a> covers how.</p>
      </Prose>
      <Pair>
        <PortfolioMedia id="recall-delete-snapshot" sizes="(max-width: 850px) 92vw, 45vw" />
        <PortfolioMedia id="recall-capture-settings" sizes="(max-width: 850px) 92vw, 45vw" />
      </Pair>
      <p className="pf-caption">Delete the moment, then decide what Recall captures next. Two decisions, kept separate on purpose.</p>
    </CaseSection>

    <CaseSection id="impact" eyebrow="Outcome" title="What shipped." className="pf-recall-impact">
      <Prose>
        <p>Microsoft announced Recall in May 2024 and released it in April 2025. The semantic search work carried into the semantic search behind File Explorer and Windows Search.</p>
      </Prose>
      <nav className="pf-next" aria-label="Next case"><ShinyLink href="/teams-for-education">Teams for Education</ShinyLink></nav>
    </CaseSection>
  </CaseLayout>
}
