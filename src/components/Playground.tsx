import { Section } from './Section';
import { WhiteLabelDemo } from './WhiteLabelDemo';
import styles from './Playground.module.scss';

export function Playground() {
  return (
    <Section id="playground" title="Playground" alt>
      <p className={styles.intro}>
        A pattern I like: keep every difference between brands in data, so one codebase can serve
        any number of them. Pick a brand.
      </p>
      <WhiteLabelDemo />
    </Section>
  );
}
