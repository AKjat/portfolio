import type { Project } from '@/content/projects';
import { ProjectCard } from './ProjectCard';
import { Section } from './Section';
import styles from './ProjectCard.module.scss';

export function Projects({ items }: { items: Project[] }) {
  return (
    <Section id="projects" title="Projects">
      <div className={styles.grid}>
        {items.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </Section>
  );
}
