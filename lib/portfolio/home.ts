import { PROJECTS, type Project } from "@/lib/explore/content"

export const PORTFOLIO_PROJECTS: readonly (Project & { artifactStatus: string })[] = PROJECTS.map(project => {
  if (project.slug === "agents") return {
    ...project,
    image: "/images/agents/hero-taskbar-attention.png", imageWidth: 2000, imageHeight: 1125,
    imageAlt: "Windows desktop with Copilot and Researcher taskbar previews, showing a needs-attention state",
    title: "How we got different agents to ask for help the same way.",
    proof: "Windows taskbar and public API", artifactStatus: "Shipped platform design",
  }
  if (project.slug === "recall") return {
    ...project,
    image: "/images/recall/hero-text-matches.png", imageWidth: 2000, imageHeight: 1165,
    imageAlt: "Recall text-match results for a presentation with a red barn on a Windows desktop",
    title: "Why we cut generated answers from Recall search.", artifactStatus: "Search interaction design",
  }
  return {
    ...project,
    image: "/images/teams/hero-classroom-groups.png", imageWidth: 2000, imageHeight: 1075,
    imageAlt: "Teams classroom concept showing group rooms and the teacher's Groups management panel",
    title: "What students missed about sitting next to each other.",
    proof: "Tested concept · classroom research", artifactStatus: "Tested concept prototype",
  }
})
