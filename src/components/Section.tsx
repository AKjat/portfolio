import styles from './Section.module.scss';

type Props = { id: string; title: string; alt?: boolean; children: React.ReactNode };

export function Section({ id, title, alt = false, children }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={alt ? `${styles.section} ${styles.alt}` : styles.section}
    >
      <div className="container">
        <h2 id={`${id}-title`} className={styles.title}>
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}
