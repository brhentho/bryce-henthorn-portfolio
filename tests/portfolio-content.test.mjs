import assert from "node:assert/strict"
import { readFileSync, existsSync } from "node:fs"
import test from "node:test"
import { PORTFOLIO_MEDIA } from "../lib/portfolio/media.ts"

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), "utf8")
const pages = ["Agents", "Recall", "Teams", "About"].map(name => read(`components/portfolio/${name}Page.tsx`))

test("every composed media ID resolves and local ready sources exist", () => {
  for (const source of [...pages, read("components/portfolio/CopilotActionsPage.tsx")]) {
    for (const match of source.matchAll(/<PortfolioMedia\s+id="([^"]+)"/g)) {
      assert.ok(PORTFOLIO_MEDIA[match[1]], `Unregistered media ID ${match[1]}`)
    }
  }
  for (const media of Object.values(PORTFOLIO_MEDIA)) {
    for (const path of [media.src, media.poster].filter(path => path?.startsWith("/"))) {
      assert.ok(existsSync(new URL(`../public${path}`, import.meta.url)), `Missing asset ${path}`)
    }
  }
})

test("remaining artifact requests have explicit status and review instructions", () => {
  const checklist = read("docs/portfolio-content-review.md")
  for (const id of ["AGENTS-M01", "AGENTS-M02", "RECALL-M01", "TEAMS-M01", "TEAMS-M02"]) {
    const media = PORTFOLIO_MEDIA[id]
    assert.equal(media.kind, "request")
    assert.equal(media.requestId, id)
    assert.ok(["requested", "clearance-needed"].includes(media.reason))
    assert.ok(checklist.includes(`### ${id}`), `Missing artifact brief for ${id}`)
    assert.equal("src" in media, false, "Requests must not masquerade as playable media")
  }
})

test("Recall recovery replaces the request with approved images in flow order", () => {
  const recall = pages[1]
  assert.match(recall, /<Pair>\s*<PortfolioMedia id="recall-delete-snapshot"[^>]+\/>\s*<PortfolioMedia id="recall-capture-settings"[^>]+\/>\s*<\/Pair>/)
  assert.doesNotMatch(recall, /id="RECALL-M02"/)
  assert.equal(PORTFOLIO_MEDIA["RECALL-M02"], undefined)
  assert.match(read("docs/portfolio-content-review.md"), /### RECALL-M02/)
  const dimensions = []
  for (const id of ["recall-delete-snapshot", "recall-capture-settings"]) {
    const media = PORTFOLIO_MEDIA[id]
    assert.equal(media.kind, "image")
    assert.ok(media.alt)
    const png = readFileSync(new URL(`../public${media.src}`, import.meta.url))
    assert.equal(png.toString("ascii", 1, 4), "PNG")
    assert.equal(media.width, png.readUInt32BE(16))
    assert.equal(media.height, png.readUInt32BE(20))
    dimensions.push([media.width, media.height])
  }
  assert.deepEqual(dimensions[0], dimensions[1], "Recovery crops must share dimensions")
})

test("the device trial is limited to Recall search and uses local source shell assets", () => {
  const optedIn = pages.flatMap(source => [...source.matchAll(/<PortfolioMedia\s+id="([^"]+)"[^>]*device="surface-book"/g)].map(match => match[1]))
  assert.deepEqual(optedIn, ["recall-search"])
  const frame = read("components/portfolio/SurfaceBookFrame.tsx")
  const sources = [...frame.matchAll(/href="([^"]+)"/g)].map(match => match[1])
  assert.equal(sources.length, 3)
  for (const source of sources) {
    assert.ok(source.startsWith("/images/recall/device/"))
    assert.ok(readFileSync(new URL(`../public${source}`, import.meta.url)).length > 0)
  }
  assert.doesNotMatch(frame, /localhost:3845|<video|<canvas/)
  assert.match(frame, /aria-hidden="true"/)
})

test("case heroes share the laptop frame without changing body-media opt-ins", () => {
  const layout = read("components/portfolio/CaseLayout.tsx")
  const frame = read("components/portfolio/SurfaceBookFrame.tsx")
  for (const name of ["Agents", "Recall", "Teams", "CopilotActions"]) {
    assert.match(read(`components/portfolio/${name}Page.tsx`), /<CaseLayout/)
  }
  assert.match(layout, /<SurfaceBookFrame laptop><Image/)
  assert.doesNotMatch(layout, /className="fn-device"/)
  assert.match(layout, /hero\.linkToOriginal[\s\S]*href=\{hero\.src\}[\s\S]*\{image\}/)
  assert.match(frame, /laptop = false/)
  assert.match(frame, /laptop && <div className="pf-surface-laptop-base" aria-hidden="true"/)
  for (const name of ["PortfolioMedia", "PortfolioVideo"]) {
    assert.doesNotMatch(read(`components/portfolio/${name}.tsx`), /<SurfaceBookFrame\s+laptop/)
  }
})

test("Teams films follow inspected content rather than historic captions", () => {
  assert.match(PORTFOLIO_MEDIA["teams-prepare"].src, /Teams_fig04-/)
  assert.match(PORTFOLIO_MEDIA["teams-classroom"].src, /Teams_fig06-/)
  assert.match(PORTFOLIO_MEDIA["teams-student"].src, /Teams_fig05-/)
  assert.match(PORTFOLIO_MEDIA["teams-student"].caption, /shared notes/)
  const teams = pages[2]
  assert.doesNotMatch(teams, /<HeroSchematic|<Decisions|pf-teams-findings|pf-teams-scale/)
  const solution = sectionsOf(teams).find(section => section[1] === "solution")[0]
  assert.ok(solution.indexOf('id="teams-prepare"') > 0 && solution.indexOf('id="teams-prepare"') < solution.indexOf('id="teams-student"'))
  assert.match(solution, /Before class, teachers prepare groups, assign students to seats, and attach materials or instructions\./)
  assert.match(solution, /continuing home for the group across sessions/)
  assert.ok(teams.indexOf('id="teams-student"') < teams.indexOf('id="teams-classroom"'))
  for (const id of ["teams-prepare", "teams-student", "teams-classroom"]) assert.equal(teams.split(`id="${id}"`).length - 1, 1)
  const research = sectionsOf(teams).find(section => section[1] === "research")[0]
  assert.ok(research.indexOf("~70%") < research.indexOf("keep collaboration inside the class’s existing workflow"))
  assert.match(research, /a place people could return to, not a new set of meeting controls/)
  assert.match(teams, /ran research sessions with educators and students/)
})

test("Recall provenance uses the trimmed composition at its intrinsic dimensions", () => {
  const media = PORTFOLIO_MEDIA["recall-provenance"]
  assert.equal(media.kind, "image")
  assert.equal(media.src, "/images/recall/provenance-search-results-cropped.png")
  const png = readFileSync(new URL(`../public${media.src}`, import.meta.url))
  assert.equal(png.toString("ascii", 1, 4), "PNG")
  assert.equal(media.width, png.readUInt32BE(16))
  assert.equal(media.height, png.readUInt32BE(20))
})

const sectionsOf = source => [...source.matchAll(/<CaseSection id="([^"]+)"[\s\S]*?<\/CaseSection>/g)]
const chapterIds = (source, name) => [...source.split(`export function ${name}`)[0].matchAll(/\{ id: "([^"]+)", label:/g)].map(match => match[1])
const CUT_MEDIA = [
  "agents-composer", "agents-constraints", "agents-announcement", "AGENTS-M01",
  "recall-card-anatomy", "recall-separated-results", "RECALL-M01", "recall-retrieval", "recall-announcement",
]

test("Agents, Recall and Teams run overview, three decisions and outcome with one visual each", () => {
  const expected = {
    Agents: [
      ["context", "Overview", "agents-ignite-demo"],
      ["process", "Decision 1", "pf-agents-exploration-strip"],
      ["taskbar", "Decision 2", "agents-taskbar"],
      ["constraints", "Decision 3", "agents-people-and-agents"],
      ["impact", "Outcome", "agents-insider-researcher"],
    ],
    Teams: [
      ["context", "Overview", "<TeamsClassroomCover"],
      ["research", "Decision 1", "pf-teams-evidence"],
      ["solution", "Decision 2", "teams-student"],
      ["teacher-control", "Decision 3", "teams-classroom"],
      ["impact", "Outcome", "teams-class-home"],
    ],
    Recall: [
      ["context", "Overview", "recall-copilot-plus-pcs"],
      ["transparency", "Decision 1", "<RecallProvenance"],
      ["performance", "Decision 2", "recall-search"],
      ["trust", "Decision 3", "recall-delete-snapshot"],
      ["impact", "Outcome", null],
    ],
  }
  for (const [name, plan] of Object.entries(expected)) {
    const source = pages[["Agents", "Recall", "Teams"].indexOf(name)]
    const sections = sectionsOf(source)
    assert.deepEqual(sections.map(section => section[1]), plan.map(item => item[0]))
    assert.deepEqual(chapterIds(source, `${name}Page`), plan.map(item => item[0]))
    plan.forEach(([, eyebrow, visual], index) => {
      const section = sections[index][0]
      assert.match(section, new RegExp(`eyebrow="${eyebrow}"`))
      if (visual) assert.ok(section.includes(visual), `${name} ${eyebrow} is missing ${visual}`)
      else assert.doesNotMatch(section, /<PortfolioMedia|<Image/)
    })
  }
})

test("the twelve cut screens and their hedges stay off Agents and Recall", () => {
  const content = pages[0] + pages[1]
  for (const id of CUT_MEDIA) assert.doesNotMatch(content, new RegExp(`id="${id}"`))
  assert.doesNotMatch(content, /<AgentsTaskField|<RecallIdentity|<RecallModel\b/)
  assert.doesNotMatch(content, /Ongoing platform work|platform work is ongoing|Build 2024|not a blanket claim|not a quantified claim|version-specific documentation|depend on the product version/)
  assert.doesNotMatch(read("components/portfolio/AgentsTaskField.tsx"), /accordian/)
})

test("Microsoft videos are registered as click-to-load embeds with local posters and credit", () => {
  for (const [id, videoId] of [["agents-ignite-demo", "C37UQU6L6_o"], ["agents-people-and-agents", "wbpfbL3_C3g"], ["recall-copilot-plus-pcs", "5JmkWJNng2I"]]) {
    const media = PORTFOLIO_MEDIA[id]
    assert.equal(media.kind, "youtube")
    assert.equal(media.videoId, videoId)
    assert.match(media.caption, /Video: Microsoft\.$/)
    assert.ok(media.poster.startsWith("/images/"))
    assert.equal((pages[0] + pages[1]).split(`id="${id}"`).length - 1, 1)
  }
  const embed = read("components/portfolio/PortfolioYouTube.tsx")
  assert.match(embed, /youtube-nocookie\.com\/embed/)
  assert.match(embed, /playing\s*\?\s*<iframe/)
  assert.match(embed, /aria-label=\{`Play video: \$\{media\.title\}`\}/)
  const insider = PORTFOLIO_MEDIA["agents-insider-researcher"]
  assert.match(insider.caption, /Image: Microsoft\.$/)
  const png = readFileSync(new URL(`../public${insider.src}`, import.meta.url))
  assert.equal(insider.width, png.readUInt32BE(16))
  assert.equal(insider.height, png.readUInt32BE(20))
})

test("Agents shows the three taskbar explorations as one strip and the five states as text", () => {
  const agents = pages[0]
  const sections = sectionsOf(agents)
  const process = sections.find(section => section[1] === "process")[0]
  const taskbar = sections.find(section => section[1] === "taskbar")[0]
  assert.match(process, /<ol className="pf-agents-exploration-strip">/)
  assert.doesNotMatch(process, /<Decisions|chosen:|Selected direction|<figcaption/)
  const frames = [...agents.matchAll(/src: "(\/assets\/Frame [^"]+)", width: (\d+), height: (\d+)/g)]
  assert.deepEqual(frames.map(frame => frame[1]), [
    "/assets/Frame 2147262308.png",
    "/assets/Frame 2147262306.png",
    "/assets/Frame 2147262307.png",
  ])
  for (const [, src, width, height] of frames) {
    const png = readFileSync(new URL(`../public${src}`, import.meta.url))
    assert.equal(Number(width), png.readUInt32BE(16))
    assert.equal(Number(height), png.readUInt32BE(20))
  }
  assert.match(taskbar, /className="pf-state-lexicon"/)
  assert.doesNotMatch(taskbar, /state-\$\{|<Image/)
  const labels = [...agents.matchAll(/\{ label: "([^"]+)", meaning:/g)].map(match => match[1])
  assert.deepEqual(labels, ["Running", "Needs attention", "Completed", "Paused", "Failed"])
})

test("Agents outcome states what shipped and links Microsoft's sources", () => {
  const agents = pages[0]
  const impact = sectionsOf(agents).find(section => section[1] === "impact")[0]
  assert.match(agents, /\{ label: "Role", value: "Design lead" \}/)
  assert.match(agents, /\{ label: "Platform", value: "Windows 11" \}/)
  assert.match(impact, /title="The five states shipped on the Windows taskbar\."/)
  assert.match(impact, /Windows\.UI\.Shell\.Tasks/)
  for (const href of ["learn.microsoft.com/en-us/uwp/api/windows.ui.shell.tasks", "blogs.windows.com/windows-insider/2025/12/19/", "release-notes#july-01-2026"]) {
    assert.ok(agents.includes(href), `Missing source link ${href}`)
  }
})

test("Recall keeps the device trial, the paired recovery dialogs and the security link", () => {
  const recall = pages[1]
  const sections = sectionsOf(recall)
  const performance = sections.find(section => section[1] === "performance")[0]
  const trust = sections.find(section => section[1] === "trust")[0]
  assert.ok(performance.indexOf("</Prose>") < performance.indexOf('<PortfolioMedia id="recall-search"'))
  assert.equal((recall.match(/id="recall-search"/g) ?? []).length, 1)
  assert.match(trust, /Two decisions, kept separate on purpose\./)
  assert.match(recall, /2024\/09\/27\/update-on-recall-security-and-privacy-architecture/)
  assert.match(recall, /\{ label: "Role", value: "Design lead" \}/)
})

test("title, level history and dates agree across the home page, About and metadata", () => {
  const about = pages[3]
  // The home title is assembled once from the person record, and the layout takes it from there.
  assert.match(read("lib/explore/content.ts"), /role: "Senior Product Designer, Windows AI"/)
  assert.match(read("lib/portfolio/meta.ts"), /HOME_TITLE = `\$\{PERSON\.name\} \| \$\{PERSON\.role\}`/)
  assert.match(read("app/layout.tsx"), /title: \{ default: HOME_TITLE, template: `%s \| \$\{SITE_NAME\}` \}/)
  assert.doesNotMatch(read("lib/portfolio/meta.ts") + read("app/layout.tsx"), /ambient agents|Product designer focused/)
  assert.doesNotMatch(read("components/explore/final/FinalHome.tsx"), /\/ Microsoft \/ Senior Product Designer</)
  assert.match(about, /Senior Product Designer, Windows AI at Microsoft\./)
  assert.match(about, /Microsoft \/ 2017–present/)
  assert.match(about, /UX Designer from 2017, then UX Designer II, and Senior Product Designer since 2021\./)
  assert.match(about, /year: "2017–2020", title: "Microsoft Education"/)
  assert.doesNotMatch(about, /2018|not a sequence of promotions|Build 2024/)
  const entries = [...about.matchAll(/title: "([^"]+)"(?:, concurrent: true)?,\s*description:/g)].map(match => match[1])
  assert.equal(entries.length, 6, "Every About entry needs a line under its heading")
})

test("publication holds do not leak back into main page content", () => {
  const content = pages.join("\n")
  assert.doesNotMatch(content, /problem-opentable|trust-sensitive-content|trust-delete-snapshot|teams-cocreation|impact-tweets/)
  assert.doesNotMatch(content, /200MS|Windows updates quarterly/)
  assert.doesNotMatch(content, /href=["']\/(?:copilot-actions|explore)/)
  assert.match(pages[2], /Tested concept/)
})

test("Copilot draft uses the shared case shell without lifting its publication hold", () => {
  const route = read("app/copilot-actions/page.tsx")
  const draft = read("components/portfolio/CopilotActionsPage.tsx")
  assert.match(route, /<PortfolioScope><CopilotActionsPage \/><\/PortfolioScope>/)
  assert.match(draft, /<CaseLayout\s+page="copilot-actions"/)
  assert.match(read("components/portfolio/CaseLayout.tsx"), /"copilot-actions": "Copilot Actions"/)
  assert.match(read("app/copilot-actions/layout.tsx"), /robots: \{ index: false, follow: false \}/)
  assert.doesNotMatch(read("components/portfolio/PortfolioHome.tsx"), /href=["']\/copilot-actions/)
  for (const { 1: id } of draft.matchAll(/\{ id: "([^"]+)", label:/g)) {
    assert.ok(draft.includes(`id="${id}"`), `Missing draft chapter target ${id}`)
  }
})

test("Copilot supplied hero retains its source dimensions and full-size access", () => {
  const draft = read("components/portfolio/CopilotActionsPage.tsx")
  const hero = draft.match(/src: "([^"]+)", width: (\d+), height: (\d+)/)
  assert.ok(hero)
  assert.equal(hero[1], "/images/copilot-actions/cua-working.png")
  const png = readFileSync(new URL(`../public${hero[1]}`, import.meta.url))
  assert.equal(png.readUInt32BE(16), Number(hero[2]))
  assert.equal(png.readUInt32BE(20), Number(hero[3]))
  assert.match(draft, /linkToOriginal: true/)
  assert.match(draft, /Supplied design image/)
  assert.match(read("components/portfolio/CaseLayout.tsx"), /href=\{hero.src\} target="_blank"/)
})

test("Copilot runs overview, three decisions and outcome without placeholders or draft scaffolding", () => {
  const draft = read("components/portfolio/CopilotActionsPage.tsx")
  const sections = sectionsOf(draft)
  const plan = [
    ["challenge", "Overview", null],
    ["access", "Decision 1", "cua-onboarding"],
    ["workspace", "Decision 2", "cua-intervention"],
    ["intervention", "Decision 3", "cua-take-control"],
    ["sources", "Outcome", null],
  ]
  assert.deepEqual(sections.map(section => section[1]), plan.map(item => item[0]))
  assert.deepEqual(chapterIds(draft, "CopilotActionsPage"), plan.map(item => item[0]))
  plan.forEach(([, eyebrow, visual], index) => {
    const section = sections[index][0]
    assert.match(section, new RegExp(`eyebrow="${eyebrow}"`))
    if (visual) assert.ok(section.includes(`id="${visual}"`))
    else assert.doesNotMatch(section, /<PortfolioMedia|<Image/)
  })
  assert.match(sections[3][0], /<Pair>\s*<PortfolioMedia id="cua-take-control"[^>]+\/>\s*<PortfolioMedia id="cua-hand-raise"[^>]+\/>\s*<\/Pair>/)
  assert.match(draft, /<PortfolioMedia id="cua-onboarding"[^>]+linkToOriginal/)
  assert.match(draft, /<PortfolioMedia id="cua-intervention" caption/)
  assert.doesNotMatch(draft, /CUA-M01|<MediaSlot|<SectionLabel|<CoverPlate|<DelegationSequence|<ComposerExplorations|Draft review notes|recordings? (?:is|are) planned|<figcaption\b|Fig\. \d/)
  assert.match(draft, /stops to ask, and the trust levels people choose for it, from conservative to broad/)
  for (const href of ["securing-ai-agents-on-windows", "making-every-windows-11-pc-an-ai-pc"]) assert.ok(draft.includes(href))
})

test("Copilot media keeps source dimensions, credit and the pending walkthrough brief", () => {
  for (const id of ["cua-intervention"]) {
    const media = PORTFOLIO_MEDIA[id]
    assert.equal(media.kind, "image")
    assert.match(media.caption, /October 2025\. Image: Microsoft/)
    const png = readFileSync(new URL(`../public${media.src}`, import.meta.url))
    assert.equal(media.width, png.readUInt32BE(16))
    assert.equal(media.height, png.readUInt32BE(20))
  }
  const onboarding = PORTFOLIO_MEDIA["cua-onboarding"]
  assert.equal(onboarding.src, "/images/copilot-actions/fre.png")
  const firstRun = readFileSync(new URL(`../public${onboarding.src}`, import.meta.url))
  assert.equal(onboarding.width, firstRun.readUInt32BE(16))
  assert.equal(onboarding.height, firstRun.readUInt32BE(20))
  assert.match(onboarding.alt, /Introducing Actions.*Experimental agentic features/)
  for (const id of ["cua-take-control", "cua-hand-raise"]) {
    const media = PORTFOLIO_MEDIA[id]
    assert.equal(media.kind, "image")
    const png = readFileSync(new URL(`../public${media.src}`, import.meta.url))
    assert.equal(media.width, png.readUInt32BE(16))
    assert.equal(media.height, png.readUInt32BE(20))
  }
  const request = PORTFOLIO_MEDIA["CUA-M01"]
  assert.equal(request.kind, "request")
  assert.equal("src" in request, false)
  assert.match(read("docs/copilot-actions-review.md"), /### CUA-M01/)
})

test("public figures omit caption lines while retaining accessible media and task descriptions", () => {
  const media = read("components/portfolio/PortfolioMedia.tsx")
  const hero = read("components/portfolio/CaseLayout.tsx")
  const tasks = read("components/portfolio/AgentsTaskField.tsx")
  const figures = ["RecallModel", "RecallIdentity"].map(name => read(`components/portfolio/${name}.tsx`))
  assert.doesNotMatch([...pages, media, hero, tasks, ...figures].join("\n"), /<figcaption\b/)
  assert.match(media, /alt=\{media\.alt\}/)
  assert.match(hero, /alt=\{hero\.alt\}/)
  assert.match(tasks, /aria-label="Examples of distributed work"/)
  assert.doesNotMatch(tasks, /<button\b|Pause motion|Resume motion/)
  assert.match(media, /Planned media/)
})

test("Teams places pandemic scale before research without claiming a project outcome", () => {
  const teams = pages[2]
  const context = teams.slice(teams.indexOf('<CaseSection id="context"'), teams.indexOf('<CaseSection id="research"'))
  assert.match(context, /more than 150 million students and educators were on Teams/)
  assert.match(context, /<TeamsClassroomCover \/>/)
  assert.doesNotMatch(teams.slice(teams.indexOf('<CaseSection id="impact"')), /150M\+/)
})

test("Teams classroom cover uses local source layers rather than an embedded reference frame", () => {
  const cover = read("components/portfolio/TeamsClassroomIllustrations.tsx")
  const sources = [...cover.matchAll(/from "@\/public\/([^"]+)"/g)]
  assert.ok(sources.length > 0)
  for (const [, path] of sources) {
    assert.ok(readFileSync(new URL(`../public/${path}`, import.meta.url)).length > 0, `Empty classroom source ${path}`)
  }
  assert.ok(existsSync(new URL("../public/images/teams/classroom/initials.svg", import.meta.url)))
  assert.doesNotMatch(cover, /figma\.com|<button|tabIndex|onClick/)
  assert.match(cover, /Classroom concept with thirteen/)
})

test("Recall distinguishes inspected answer-preview exploration from chosen result grid", () => {
  assert.match(PORTFOLIO_MEDIA["recall-search"].description, /Text matches and Visual matches/)
  assert.match(PORTFOLIO_MEDIA["recall-retrieval"].title, /Exploratory answer-preview/)
  assert.match(PORTFOLIO_MEDIA["recall-retrieval"].caption, /not a matched comparison/)
})

test("Recall model keeps source planes local and qualifies capture and illustrative scores", () => {
  const model = read("components/portfolio/RecallModel.tsx")
  for (const stage of ["capture", "ocr", "meaning", "index"]) {
    const icon = read(`public/images/recall/model-${stage}-icon.svg`)
    assert.match(icon, /<svg\b/)
  }
  for (const stage of ["capture", "meaning"]) {
    const plane = read(`public/images/recall/model-${stage}.svg`)
    assert.match(plane, /viewBox="0 0 330\.702 224\.763"/)
    assert.doesNotMatch(plane, /(?:href|src)="https?:/)
  }
  assert.match(model, /When capture is enabled and content is eligible/)
  assert.match(model, /Similarity scores are illustrative, not measured results/)
  assert.doesNotMatch(model, /figma\.com\/api\/mcp\/asset|continuously monitors/)
})

test("Recall layer explanations are a reading list, not selectable controls", () => {
  const model = read("components/portfolio/RecallModel.tsx").split("export function RecallProvenance")[0]
  assert.match(model, /<ol[^>]+aria-label="Capture-to-index layers"/)
  assert.match(model, /<li[^>]+tabIndex=\{0\}/)
  assert.doesNotMatch(model, /<input|<button|<label|<fieldset|onClick|onChange|defaultChecked|aria-selected|Select a layer/)
})

test("Teams impact separates Class Home Page reception from the unshipped concept", () => {
  const impact = pages[2].slice(pages[2].indexOf('<CaseSection id="impact"'))
  assert.match(impact, /full virtual-tables experience did not ship as designed/)
  assert.match(impact, /Teachers could move between groups and notice students who needed support, without losing their view of the class\./)
  assert.match(impact, /research informed Class Home Page/)
  assert.match(impact, /not the virtual-tables concept/)
  assert.doesNotMatch(impact, /Read reaction summaries|Fig\. 07 \/ Public reactions|pf-teams-reaction-text/)
  for (const name of ["kim", "ellis", "megan", "madeline"]) {
    const id = `teams-reaction-${name}`
    assert.ok(impact.includes(`id="${id}"`))
    const media = PORTFOLIO_MEDIA[id]
    assert.match(media.caption, /@/)
    const png = readFileSync(new URL(`../public${media.src}`, import.meta.url))
    assert.equal(png.toString("ascii", 1, 4), "PNG")
    assert.equal(media.width, png.readUInt32BE(16))
    assert.equal(media.height, png.readUInt32BE(20))
  }
  assert.doesNotMatch(impact, /150M\+|retention (lift|increase)|<iframe|twitter\.com|x\.com/)
})

test("floating compositions keep their cutout treatment and keynote dimensions match the source", () => {
  for (const id of ["agents-constraints", "recall-card-anatomy"]) {
    assert.equal(PORTFOLIO_MEDIA[id].presentation, "cutout")
  }
  const media = PORTFOLIO_MEDIA["recall-announcement"]
  const png = readFileSync(new URL(`../public${media.src}`, import.meta.url))
  assert.equal(png.toString("ascii", 1, 4), "PNG")
  assert.equal(media.width, png.readUInt32BE(16))
  assert.equal(media.height, png.readUInt32BE(20))
})

test("case studies share one ledger, one heading style and the team voice", () => {
  const cases = pages.slice(0, 3)
  const outcomes = []
  for (const source of cases) {
    const ledger = source.slice(source.indexOf("ledger={["), source.indexOf("hero={{"))
    assert.deepEqual([...ledger.matchAll(/label: "([^"]+)"/g)].map(match => match[1]), ["Role", "Team", "Platform", "Years", "Status"])
    // Team decisions are credited with "we"; the page index label reads the years from this ledger.
    assert.doesNotMatch(source, /I explored|I’m proudest|I was design lead/)
    const titles = [...source.matchAll(/eyebrow="(Decision \d|Outcome)" title="([^"]+)"/g)]
    assert.equal(titles.length, 4)
    for (const [, eyebrow, title] of titles) {
      // Plain declarative statements: a subject and a verb, not a fragment, a command or "What ...".
      assert.match(title, /^(?!What |Solve )[A-Z][^.]+ (lives|describe|reports|says|stays|is|get|sees|shipped|carried)\b[^.]*\.$/, `${eyebrow}: ${title}`)
      if (eyebrow === "Outcome") outcomes.push(title)
    }
  }
  assert.equal(new Set(outcomes).size, 3, "Each outcome heading is its own statement")
  const recall = cases[1]
  assert.equal(recall.split("released it in April 2025").length - 1, 1, "Recall states its dates once")
  assert.doesNotMatch(recall, /connected snapshot recovery/)
  assert.match(recall, /carried into the semantic search behind File Explorer and Windows Search/)
})

test("every public route has its own metadata and sharing image, built from its own copy", () => {
  const meta = read("lib/portfolio/meta.ts")
  const routes = { home: "app", about: "app/about", agents: "app/agents-in-windows", recall: "app/recall", teams: "app/teams-for-education" }
  for (const [key, dir] of Object.entries(routes)) {
    const source = read(key === "home" ? "app/page.tsx" : `${dir}/layout.tsx`)
    assert.match(source, new RegExp(`metadata: Metadata = pageMetadata\\("${key}"\\)`))
    assert.match(read(`${dir}/opengraph-image.tsx`), new RegExp(`pageImage\\("${key}"\\)`))
  }
  // Headline, summary and years on the preview are the case page's own title, deck and ledger.
  for (const [index, key] of ["agents", "recall", "teams"].entries()) {
    const entry = meta.slice(meta.indexOf(`  ${key}: {`), meta.indexOf("  },", meta.indexOf(`  ${key}: {`)))
    const headline = entry.match(/headline: "([^"]+)"/)[1], description = entry.match(/description: "([^"]+)"/)[1]
    const years = entry.match(/caseLabel\("[a-z]+", "([^"]+)"\)/)[1]
    assert.ok(pages[index].includes(`title="${headline}"`), `${key} headline`)
    assert.ok(pages[index].includes(`deck="${description}"`), `${key} description`)
    assert.ok(pages[index].includes(`{ label: "Years", value: "${years}" }`), `${key} years`)
  }
  assert.match(pages[3], /text="A systems thinker\." \/><br \/><RevealWords as="span" text="A hands-on designer\."/)
  // One black for browser chrome, the manifest and generated images.
  assert.match(meta, /SITE_INK = "#0b0d12"/)
  assert.match(read("app/globals.css"), /--fn-black: #0b0d12;/)
  assert.match(read("app/layout.tsx"), /themeColor: SITE_INK/)
  assert.match(read("app/manifest.ts"), /background_color: SITE_INK,\s+theme_color: SITE_INK/)
  assert.equal(existsSync(new URL("../public/manifest.json", import.meta.url)), false)
  for (const dir of ["explore", "experiments", "copilot-actions"]) {
    assert.match(read(`app/${dir}/layout.tsx`), /robots: \{ index: false, follow: false \}/)
  }
})
