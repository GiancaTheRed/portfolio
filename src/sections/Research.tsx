// =====================================================================
// RESEARCH: scientific publications, with my contribution to each one.
// =====================================================================
import { Button } from '../components/Button';
import { Section } from '../components/Section';
import { publications } from '../data/profile';
import styles from './Research.module.css';

export function Research() {
  return (
    <Section id="research" eyebrow="Research" title="The paper from my thesis">
      {publications.map((p) => (
        <article key={p.href} className={styles.paper}>
          <h3 className={styles.title}>{p.title}</h3>
          <p className={styles.meta}>
            {p.authors.join(', ')} · <cite>{p.venue}</cite>
          </p>
          <p>{p.summary}</p>
          <p>
            <strong>My contribution:</strong> {p.contribution}
          </p>
          <div className={styles.actions}>
            <Button href={p.href}>Read it on IEEE Xplore ↗</Button>
          </div>
        </article>
      ))}
    </Section>
  );
}
