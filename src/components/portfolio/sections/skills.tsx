import type { SkillGroup } from '@/types/resume';
import { Section } from '@/components/portfolio/sections/section';

export function Skills({ id, skills }: { id: string; skills: SkillGroup[] }) {
  return (
    <Section id={id} title="Skills">
      <dl className="spt-groups">
        {skills.map((group) => (
          <div key={group.name} className="spt-group">
            <dt>{group.name}</dt>

            <dd>
              <ul className="spt-pills">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
