import { profile } from '@/content/profile';
import btn from './Button.module.scss';
import styles from './Hero.module.scss';

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className="container">
        <p className={styles.eyebrow}>{profile.role}</p>
        <h1 id="hero-title" className={styles.title}>
          Hi, I&apos;m {profile.name}.
        </h1>
        <p className={styles.stack}>{profile.stack}</p>
        <p className={styles.intro}>{profile.intro}</p>
        <div className={btn.row}>
          <a className={`${btn.button} ${btn.primary}`} href={profile.links.resume} download>
            Download resume
          </a>
          <a className={`${btn.button} ${btn.secondary}`} href={profile.links.github}>
            GitHub
          </a>
          <a className={`${btn.button} ${btn.secondary}`} href={profile.links.linkedin}>
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
