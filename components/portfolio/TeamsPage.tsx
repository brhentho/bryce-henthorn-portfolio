import { CaseLayout } from "./CaseLayout"
import { CaseSection, Prose, ShinyLink, Split } from "./Blocks"
import { PortfolioMedia } from "./PortfolioMedia"
import { TeamsClassroomCover } from "./TeamsClassroomIllustrations"

const chapters = [
  { id: "context", label: "Overview" },
  { id: "research", label: "Decision 1: Students missed talking to each other" },
  { id: "solution", label: "Decision 2: Keep the table between classes" },
  { id: "teacher-control", label: "Decision 3: Every group in one panel" },
  { id: "impact", label: "Outcome: The research informed Class Home Page" },
] as const

export function TeamsPage() {
  return <CaseLayout
    page="teams"
    title="A table to come back to in an online class."
    deck="Asking the person next to you a question is a small thing. On a video call, it can mean speaking up in front of the whole class."
    call="We tested a version of Teams where students came back to the same group each day."
    status="Tested concept"
    ledger={[
      { label: "Role", value: "Lead interaction designer, virtual classroom" },
      { label: "Team", value: "Design, research & engineering" },
      { label: "Years", value: "2020–2021" },
      { label: "Status", value: "Prototype and concept testing" },
    ]}
    hero={{
      src: "/images/teams/hero-classroom-groups.png", width: 2000, height: 1075,
      alt: "Teams classroom concept showing group rooms and the teacher's Groups management panel",
      caption: "Virtual classroom concept with persistent groups and a teacher’s overview.",
    }}
    chapters={chapters}
  >
    <CaseSection id="context" eyebrow="Overview" title="We started with a retention goal.">
      <Prose>
        <p>During the pandemic, more than 150 million students and educators were using Teams. We were asked how we’d keep them using it. I led interaction design for the virtual classroom and ran research sessions with teachers and students to find out what was missing from a school day on Teams.</p>
      </Prose>
      <TeamsClassroomCover />
    </CaseSection>

    <CaseSection id="research" eyebrow="Decision 1" title="Students missed talking to each other." tone="paper-warm">
      <Prose>
        <p>A teacher could give a lesson to a full class on Teams. But while they were teaching, they were also taking attendance, watching chat, setting up breakout rooms and troubleshooting the call. Students told us they missed talking to friends and felt uncomfortable speaking to everyone at once.</p>
      </Prose>
      <figure className="pf-teams-evidence" data-pf-reveal="reading">
        <div className="pf-teams-evidence-grid">
          <div className="pf-teams-evidence-stat">
            <p className="pf-teams-evidence-number">~70%</p>
            <p>of teachers preferred their existing school platform for group work.</p>
            <p className="fn-label">K–12 teacher survey / February 2020</p>
          </div>
          <div>
            <p className="fn-label">Student sessions</p>
            <h3>A chance to talk</h3>
            <p>In a smaller group, students found it easier to take a turn without talking over someone else.</p>
          </div>
          <div>
            <p className="fn-label">Student sessions</p>
            <h3>Familiar faces</h3>
            <p>Students wanted time with classmates they knew, including the conversations that happen around an assignment.</p>
          </div>
        </div>
      </figure>
      <Prose><p>Most teachers wanted group work to stay in the platform they already used. So the groups had to fit the class’s existing workflow, without giving teachers another thing to set up every day.</p></Prose>
    </CaseSection>

    <CaseSection id="solution" eyebrow="Decision 2" title="Keep the table between classes.">
      <Prose>
        <p>We considered a classroom map with avatars sitting at tables. It looked like a classroom, but the part worth keeping was who sat together. Renaming breakout channels went too far the other way. A channel name alone didn’t give students much sense of belonging.</p>
        <p>We kept the idea of a table. The same people would be there next time, along with the work they’d started.</p>
      </Prose>
      <Split>
        <Prose>
          <p>Before class, the teacher assigns seats and leaves instructions and materials at each table.</p>
        </Prose>
        <PortfolioMedia id="teams-prepare" />
      </Split>
      <Split className="pf-student-split">
        <PortfolioMedia id="teams-student" />
        <Prose>
          <p>When students come back, they can open yesterday’s notes and keep working in the same document.</p>
        </Prose>
      </Split>
    </CaseSection>

    <CaseSection id="teacher-control" eyebrow="Decision 3" title="The teacher sees every group from one panel.">
      <Prose>
        <p>In the meeting UI, presenting could hide the students. Chat and the participant list competed for the same space. Moving between groups would make it even easier to lose track of the class.</p>
        <p>We put every group’s status in one panel. A teacher could start group work, join a table and end the session from there.</p>
      </Prose>
      <PortfolioMedia id="teams-classroom" />
    </CaseSection>

    <CaseSection id="impact" eyebrow="Outcome" title="The research informed Class Home Page.">
      <Split className="pf-teams-impact">
        <Prose>
          <p>In concept testing, students seemed more comfortable speaking up in familiar groups. Teachers could move between tables and see who needed help while keeping the rest of the class in view.</p>
          <p>The research went on to inform Class Home Page. It gave students one place to return to for materials, assignments and schedules.</p>
        </Prose>
        <PortfolioMedia id="teams-class-home" sizes="(max-width: 850px) 92vw, 45vw" />
      </Split>
      <div className="pf-teams-reception">
        <h3>Class Home Page</h3>
        <p className="pf-caption">These educators are responding to the shipped Class Home Page. We tested virtual tables separately.</p>
        <div className="pf-teams-reaction-grid">
          <PortfolioMedia id="teams-reaction-kim" sizes="(max-width: 850px) 88vw, 45vw" />
          <PortfolioMedia id="teams-reaction-ellis" sizes="(max-width: 850px) 88vw, 45vw" />
          <PortfolioMedia id="teams-reaction-megan" sizes="(max-width: 850px) 88vw, 45vw" />
          <PortfolioMedia id="teams-reaction-madeline" sizes="(max-width: 850px) 88vw, 45vw" />
        </div>
      </div>
      <nav className="pf-next" aria-label="Next case"><ShinyLink href="/agents-in-windows">Agents in Windows</ShinyLink></nav>
    </CaseSection>
  </CaseLayout>
}
