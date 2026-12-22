// =====================================================================
// DEVELOPER: live demos (d3 chart and three.js model),
// list of other professional work and link to GitHub.
// Demos are downloaded only when the section is about to enter the viewport,
// to keep the initial load of the home light.
// =====================================================================
import { lazy } from 'react';
import { Button } from '../components/Button';
import { LazyWhenVisible } from '../components/LazyWhenVisible';
import { Loading } from '../components/Loading';
import { Section } from '../components/Section';
import { otherWork, profile } from '../data/profile';
import styles from './Developer.module.css';

// d3 bee demo: separate module (d3 + data), downloaded only when needed
const BeeHive = lazy(() => import('../demos/bees/BeeHive'));
// three.js owl demo: three.js and the model are downloaded only when needed
const OwlDemo = lazy(() => import('../demos/owl/OwlDemo'));

export function Developer() {
  return (
    <Section
      id="developer"
      eyebrow="Developer"
      title="Code you can play with"
      intro="Small live demos built for this site, plus a selection of work I can describe but not show."
    >
      {/* d3 demo: public data about bees, interactive */}
      <LazyWhenVisible name="bee-hive" fallback={<Loading label="Loading the d3.js demo" ratio="16 / 10" />}>
        <BeeHive />
      </LazyWhenVisible>

      {/* three.js demo: the 3D owl that follows the cursor */}
      <div className={styles.demos}>
        <LazyWhenVisible name="owl" skipPrerender fallback={<Loading label="Loading the three.js demo" ratio="2 / 1" />}>
          <OwlDemo />
        </LazyWhenVisible>
      </div>

      {/* Other professional work: the first item (with details and link) takes the full row */}
      <h3 className={styles.subtitle}>Other professional work</h3>
      <ul className={styles.list}>
        {otherWork.map((item) => (
          <li key={item.text} className={item.detail ? styles.featured : undefined}>
            <strong className={item.detail ? styles.featuredTitle : undefined}>{item.text}</strong>
            {item.detail && <p className={styles.detail}>{item.detail}</p>}
            {item.link && (
              <a href={item.link.href} target="_blank" rel="noopener noreferrer" className={styles.link}>
                {item.link.label} ↗<span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
          </li>
        ))}
      </ul>

      <div className={styles.actions}>
        <Button href={profile.github} variant="primary">
          See my code on GitHub
        </Button>
      </div>
    </Section>
  );
}
