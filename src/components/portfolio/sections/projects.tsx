import * as React from 'react';
import type { Project } from '@/types/resume';
import { Section } from '@/components/portfolio/sections/section';
import { LogoTile } from '@/components/portfolio/graphics/logo-tile';

export function Projects({ id, projects }: { id: string; projects: Project[] }) {
  return (
    <Section id={id} title="Projects">
      <ul className="spt-cards">
        {projects.map((project, i) => (
          <li key={i} className="spt-card">
            <LogoTile logo={project.logo} name={project.name} />

            <div>
              <h3 className="spt-serif">{project.name}</h3>

              <p className="spt-meta">
                {project.kind}

                {project.links?.map((link) => (
                  <React.Fragment key={link.href}>
                    <span aria-hidden="true">•</span>
                    <a href={link.href} target="_blank" rel="noreferrer">
                      {link.label}
                    </a>
                  </React.Fragment>
                ))}
              </p>

              {project.highlights && project.highlights.length > 0 && (
                <ul className="spt-bul">
                  {project.highlights.map((h, hi) => (
                    <li key={hi}>{h}</li>
                  ))}
                </ul>
              )}

              {project.tech && project.tech.length > 0 && (
                <ul className="spt-tags" aria-label="Built with">
                  {project.tech.map((t) => (
                    <li key={t}>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
