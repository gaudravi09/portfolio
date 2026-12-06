import { roleUses, sameSkill } from '@/lib/skills';
import type { Company, Role } from '@/types/resume';
import { Section } from '@/components/portfolio/sections/section';
import { LogoTile } from '@/components/portfolio/graphics/logo-tile';
import { DateRange } from '@/components/portfolio/sections/date-range';

type ExperienceProps = {
  id: string;
  experience: Company[];
  /** Roles that used this skill are lit, and the rest are dimmed. */
  focusSkill: string | null;
  onPickSkill: (skill: string, jump: boolean) => void;
  onClearSkill: () => void;
};

/** The timeline: one logo and rail per company, with its roles down the rail. */
export function Experience({ id, experience, focusSkill, onPickSkill, onClearSkill }: ExperienceProps) {
  return (
    <Section id={id} title="Experience">
      {focusSkill && (
        <p className="spt-filter" role="status">
          <span>
            Highlighting roles with <b>{focusSkill}</b>
          </span>

          <button type="button" onClick={onClearSkill}>
            Clear
          </button>
        </p>
      )}

      <ol className="spt-tl">
        {experience.map((co, ci) => (
          <li key={ci} className="spt-co" data-multi={co.roles.length > 1 ? '' : undefined}>
            <LogoTile logo={co.logo} name={co.company} />

            <div className="spt-roles">
              {co.roles.map((role, ri) => (
                <RoleEntry key={ri} role={role} company={co.company} focusSkill={focusSkill} onPickSkill={onPickSkill} />
              ))}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

type RoleEntryProps = Pick<ExperienceProps, 'focusSkill' | 'onPickSkill'> & { role: Role; company: string };

function RoleEntry({ role, company, focusSkill, onPickSkill }: RoleEntryProps) {
  const hit = focusSkill ? roleUses(role, focusSkill) : false;
  return (
    <article className="spt-role" data-hit={hit ? '' : undefined} data-dim={focusSkill && !hit ? '' : undefined}>
      <div className="spt-role-head">
        <div>
          <h3 className="spt-serif">{role.title}</h3>

          <p className="spt-meta">
            {company}
            {role.client && (
              <>
                <span aria-hidden="true">•</span>
                Client: {role.client.logo && <LogoTile logo={role.client.logo} name={role.client.name} size={15} />}
                {role.client.href ? (
                  <a href={role.client.href} target="_blank" rel="noreferrer">
                    {role.client.name}
                  </a>
                ) : (
                  role.client.name
                )}
              </>
            )}
          </p>
        </div>
        <DateRange start={role.start} end={role.end} />
      </div>

      {role.summary && <p className="spt-p">{role.summary}</p>}

      {role.highlights && role.highlights.length > 0 && (
        <ul className="spt-bul">
          {role.highlights.map((h, i) => (
            <li key={i}>{h}</li>
          ))}
        </ul>
      )}

      {role.skills && role.skills.length > 0 && (
        <ul className="spt-tags" aria-label="Skills used">
          {role.skills.map((skill) => (
            <li key={skill}>
              <button type="button" aria-pressed={!!focusSkill && sameSkill(focusSkill, skill)} onClick={() => onPickSkill(skill, false)}>
                {skill}
              </button>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
