import { profile } from '@/content/profile';
import { Section } from './Section';
import styles from './About.module.scss';

export function About() {
  return (
    <Section id="about" title="About">
      <div className={styles.text}>
        {profile.about.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </div>
    </Section>
  );
}
