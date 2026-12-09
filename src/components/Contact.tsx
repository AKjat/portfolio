import { profile } from '@/content/profile';
import { Section } from './Section';
import btn from './Button.module.scss';
import styles from './Contact.module.scss';

export function Contact() {
  return (
    <Section id="contact" title="Contact">
      <p className={styles.text}>
        Open to full-stack, frontend, backend and AI product roles. The quickest way to reach me is
        email.
      </p>
      <div className={btn.row}>
        <a className={`${btn.button} ${btn.primary}`} href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <a className={`${btn.button} ${btn.secondary}`} href={profile.links.linkedin}>
          LinkedIn
        </a>
        <a className={`${btn.button} ${btn.secondary}`} href={profile.links.github}>
          GitHub
        </a>
      </div>
    </Section>
  );
}
