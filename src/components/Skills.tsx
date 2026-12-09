import type { SkillGroup } from '@/content/skills';
import { Section } from './Section';
import styles from './Skills.module.scss';

export function Skills({ groups }: { groups: SkillGroup[] }) {
  return (
    <Section id="skills" title="Skills" alt>
      <dl className={styles.groups}>
        {groups.map((g) => (
          <div key={g.label} className={styles.group}>
            <dt>{g.label}</dt>
            <dd>
              <ul>
                {g.items.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
