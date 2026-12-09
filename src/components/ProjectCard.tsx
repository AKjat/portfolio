import Link from 'next/link';
import type { Project } from '@/content/projects';
import styles from './ProjectCard.module.scss';

export function ProjectCard({ project }: { project: Project }) {
  const inProgress = project.status === 'in-progress';
  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <h3>
          <Link href={`/projects/${project.slug}`} className={styles.link}>
            {project.name}
          </Link>
        </h3>
        {inProgress && <span className={styles.badge}>In progress</span>}
      </div>
      <p className={styles.tagline}>{project.tagline}</p>
      <ul className={styles.tags} aria-label="Technologies">
        {project.tech.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </article>
  );
}
