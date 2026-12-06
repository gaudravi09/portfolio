import type { Company } from '@/types/resume';
import { countRolesUsing, sameSkill } from '@/lib/skills';
import { Section } from '@/components/portfolio/sections/section';

type AboutProps = {
  id: string;
  paragraphs: string[];
  keySkills: string[];
  /** Counted to show how many roles are behind each key skill. */
  experience: Company[];
  /** The skill the timeline is highlighting, if any. */
  focusSkill: string | null;
  /** `jump` asks the page to scroll to the timeline as well. */
  onPickSkill: (skill: string, jump: boolean) => void;
};

export function About({ id, paragraphs, keySkills, experience, focusSkill, onPickSkill }: AboutProps) {
  return (
    <Section id={id} title="About">
      {paragraphs.map((p, i) => (
        <p key={i} className="spt-p">
          {p}
        </p>
      ))}
      {keySkills.length > 0 && (
        <>
          <p className="spt-label">Key skills:</p>
          <ul className="spt-chips">
            {keySkills.map((skill) => {
              const roles = countRolesUsing(experience, skill);
              const on = !!focusSkill && sameSkill(focusSkill, skill);
              return (
                <li key={skill}>
                  <button
                    type="button"
                    className="spt-chip"
                    aria-pressed={on}
                    onClick={() => onPickSkill(skill, roles > 0)}
                    title={roles ? 'Show the ' + roles + (roles === 1 ? ' role' : ' roles') + ' that used this' : undefined}
                  >
                    {skill}
                    {on && roles > 0 && <i>{roles}</i>}
                  </button>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </Section>
  );
}
