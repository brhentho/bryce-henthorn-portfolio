"use client"

import Image from "next/image"
import type { Project } from "@/lib/explore/content"
import { Chapter } from "../explore/final/Shared"
import { PortfolioAction } from "./PortfolioAction"
import { PortfolioLink } from "./PortfolioLink"

const TONES = ["cool", "plum", "warm"] as const
const DESTINATIONS = ["/agents-in-windows", "/recall", "/teams-for-education"] as const

/**
 * A public homepage project. Copy and image arrive with the site's one scroll reveal (the
 * left-to-right resolve run by PortfolioReveals). Hovering the image fills the paired action,
 * so the chapter has a single response instead of a separate image effect.
 */
export function HomeProject({ index, project }: { index: number; project: Project }) {
  const destination = DESTINATIONS[index]
  return <Chapter tone={TONES[index]} band={[1, .35]} id={`work-${project.slug}`} className={`fn-project fn-project-${index}`}>
    <div className="fn-project-grid">
      <div className="fn-project-copy" data-project-copy={project.slug}>
        <div className="fn-project-heading">
          <p className="fn-label" data-pf-reveal="reading">{project.years}</p>
          <h2 data-pf-reveal="reading">{project.name}</h2>
          <p className="fn-project-thesis" data-pf-reveal="reading">{project.title}</p>
        </div>
        <PortfolioAction href={destination} data-pf-reveal="reading">Read the case study</PortfolioAction>
      </div>
      <div className="fn-project-entry" data-project-entry={project.slug}>
        <figure className="fn-project-plate" data-project-art={project.slug} data-pf-reveal="evidence">
          <div className="fn-device">
            <div className="fn-device-view">
              <PortfolioLink href={destination} aria-label={`Read ${project.name} case study`} className="pf-project-link">
                <div className="fn-device-image">
                  <Image src={project.image} alt={project.imageAlt} width={project.imageWidth} height={project.imageHeight}
                    sizes="(max-width: 850px) 92vw, 60vw" />
                </div>
              </PortfolioLink>
            </div>
          </div>
        </figure>
      </div>
    </div>
  </Chapter>
}
