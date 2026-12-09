import { profile } from '@/content/profile';
import styles from './Footer.module.scss';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <p>
          © {new Date().getFullYear()} {profile.name} · Built with Next.js, TypeScript and SCSS ·{' '}
          <a href="https://github.com/AKjat/portfolio">Source</a>
        </p>
      </div>
    </footer>
  );
}
