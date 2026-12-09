import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProject, projects } from '@/content/projects';
import btn from '@/components/Button.module.scss';
import styles from './project.module.scss';

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return { title: project.name, description: project.tagline };
}

export default async function ProjectPage({ params }: Params) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  return (
    <article className={`container ${styles.page}`}>
      <Link href="/#projects" className={styles.back}>
        ← All projects
      </Link>
      <header className={styles.header}>
        <h1>{project.name}</h1>
        {project.status === 'in-progress' && <span className={styles.badge}>In progress</span>}
      </header>
      <p className={styles.tagline}>{project.tagline}</p>

      <ul className={styles.tags} aria-label="Technologies">
        {project.tech.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>

      <h2>The problem</h2>
      <p>{project.problem}</p>

      <h2>Approach</h2>
      <ul className={styles.list}>
        {project.approach.map((a) => (
          <li key={a}>{a}</li>
        ))}
      </ul>

      <h2>What I learned</h2>
      <ul className={styles.list}>
        {project.learned.map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ul>

      {(project.demo || project.repo) && (
        <div className={`${btn.row} ${styles.links}`}>
          {project.demo && (
            <a className={`${btn.button} ${btn.primary}`} href={project.demo}>
              Live demo
            </a>
          )}
          {project.repo && (
            <a className={`${btn.button} ${btn.secondary}`} href={project.repo}>
              Source code
            </a>
          )}
        </div>
      )}
    </article>
  );
}
