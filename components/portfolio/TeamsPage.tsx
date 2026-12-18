import { CaseLayout } from "./CaseLayout"
import { CaseSection, Prose, ShinyLink, Split } from "./Blocks"
import { PortfolioMedia } from "./PortfolioMedia"
import { TeamsClassroomCover } from "./TeamsClassroomIllustrations"

const chapters = [
  { id: "context", label: "Overview" },
  { id: "research", label: "Decision 1: Solve for participation, not retention" },
  { id: "solution", label: "Decision 2: Persistent tables, not a drawn classroom" },
  { id: "teacher-control", label: "Decision 3: The whole class from one panel" },
  { id: "impact", label: "Outcome: What carried forward" },
] as const

export function TeamsPage() {
  return <CaseLayout
    page="teams"
    title="A classroom needs more than a video grid."
    deck="Broadcast-style classes made participation and belonging difficult. We explored a more persistent structure for small-group learning."
    call="We reframed the retention brief around stable groups, peer conversation and teacher awareness—not more features."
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
    <CaseSection id="context" eyebrow="Overview" title="The retention brief became a participation problem.">
      <Prose>
        <p>During the pandemic, more than 150 million students and educators were on Teams, and for many of them it was the classroom. Our brief was to keep that growth. I led interaction design for the virtual classroom and ran research sessions with educators and students. What we heard changed the question. A video grid could carry a lecture, but it didn’t give a class the structure of a classroom. We designed and tested a concept built on stable small groups. The full concept didn’t ship, and the research went on to inform Class Home Page.</p>
      </Prose>
      <TeamsClassroomCover />
    </CaseSection>

    <CaseSection id="research" eyebrow="Decision 1" title="Solve for participation, not retention." tone="paper-warm">
      <Prose>
        <p>The brief asked how to keep people on Teams. The research said the better question was what they were missing. Teachers were juggling attendance, chat, breakout rooms and technical problems while trying to teach. Students told us speaking to the whole class was uncomfortable, and that they missed talking with their peers. Small groups made speaking up easier, so we rebuilt the brief around them.</p>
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
            <h3>A smaller audience.</h3>
            <p>Speaking up felt easier in a small group. There was less overlap, less awkward silence, and more room to take a turn.</p>
          </div>
          <div>
            <p className="fn-label">Student sessions</p>
            <h3>A sense of belonging.</h3>
            <p>Students missed group activities, talking with friends, and feeling part of a class—not simply being present on a call.</p>
          </div>
        </div>
      </figure>
      <Prose><p>We needed to keep collaboration inside the class’s existing workflow while making the group itself recognizable. That pointed toward a place people could return to, not a new set of meeting controls.</p></Prose>
    </CaseSection>

    <CaseSection id="solution" eyebrow="Decision 2" title="Persistent tables, not a drawn classroom.">
      <Prose>
        <p>We considered three ways to give a class a sense of place. A literal classroom map, with avatars at drawn tables, felt gimmicky inside Teams. Renamed breakout channels were simple, but too abstract to feel like a group. We chose persistent virtual tables: stable seats and a group identity that carry notes, materials and instructions from one class to the next.</p>
      </Prose>
      <Split>
        <Prose>
          <p>Before class, teachers prepare groups, assign students to seats, and attach materials or instructions. The table is a continuing home for the group across sessions, not a setup step for one meeting.</p>
        </Prose>
        <PortfolioMedia id="teams-prepare" />
      </Split>
      <Split className="pf-student-split">
        <PortfolioMedia id="teams-student" />
        <Prose>
          <p>At the table, a group reopens the notes and documents from its last class and picks up where it left off.</p>
        </Prose>
      </Split>
    </CaseSection>

    <CaseSection id="teacher-control" eyebrow="Decision 3" title="The teacher sees the whole class from one panel.">
      <Prose>
        <p>Small groups need room to talk, and teachers still need to know what’s happening in every one. Reviews of the meeting experience showed how easily that got lost: chat and participants competed for space, presenting hid the students, and controls lived in different places. We put group status and the Start, Join and Stop controls in one groups panel, so the teacher’s next action is always in the same place.</p>
      </Prose>
      <PortfolioMedia id="teams-classroom" />
    </CaseSection>

    <CaseSection id="impact" eyebrow="Outcome" title="What carried forward.">
      <Split className="pf-teams-impact">
        <Prose>
          <p>Concept testing suggested that stable groups and a smaller audience helped students speak up. Teachers could move between groups and notice students who needed support, without losing their view of the class. The full virtual-tables experience did not ship as designed. But the research informed Class Home Page: a persistent starting point for class resources, assignments and schedules.</p>
          <p>The lasting shift was from adding meeting features to creating the conditions for learning: shared context, social connection and a place to return to.</p>
        </Prose>
        <PortfolioMedia id="teams-class-home" sizes="(max-width: 850px) 92vw, 45vw" />
      </Split>
      <div className="pf-teams-reception">
        <h3>A clearer home for the class.</h3>
        <p className="pf-caption">Educators welcomed Class Home Page. These public reactions are to that experience, not the virtual-tables concept.</p>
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
