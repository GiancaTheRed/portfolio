// =====================================================================
// TRAVEL JOURNAL on the home: the title leads to the whole collection (/travel),
// below there are only the first polaroids as a preview.
// =====================================================================
import { Link } from 'react-router';
import { PolaroidGrid } from '../components/PolaroidGrid';
import { Section } from '../components/Section';
import { travelIntro, travels } from '../data/travels';
import styles from './Travel.module.css';

const PREVIEW = 3;

export function Travel() {
  return (
    <Section
      id="travel"
      eyebrow="On the road"
      title={
        <Link to="/travel" className={styles.titleLink}>
          Travel journal <span aria-hidden="true">→</span>
        </Link>
      }
      intro={travelIntro}
    >
      <PolaroidGrid travels={travels.slice(0, PREVIEW)} />
    </Section>
  );
}
