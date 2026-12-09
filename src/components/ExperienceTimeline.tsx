import type { Experience } from '@/content/experience';
import { Section } from './Section';
import styles from './ExperienceTimeline.module.scss';

export function ExperienceTimeline({ items }: { items: Experience[] }) {
  return (
    <Section id="experience" title="Experience" alt>
      <ol className={styles.timeline}>
        {items.map((job) => (
          <li key={`${job.company}-${job.period}`} className={styles.item}>
            <div className={styles.head}>
              <h3>
                {job.role} <span className={styles.company}>· {job.company}</span>
              </h3>
              <p className={styles.period}>{job.period}</p>
            </div>
            <p className={styles.summary}>{job.summary}</p>
            <ul className={styles.highlights}>
              {job.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
