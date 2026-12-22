// =====================================================================
// TRIP COLLECTION (/travel): all the polaroids, each one opens its trip.
// =====================================================================
import { Link } from 'react-router';
import { PolaroidGrid } from '../components/PolaroidGrid';
import { Seo } from '../components/Seo';
import { travelIntro, travels } from '../data/travels';
import styles from './TravelPage.module.css';

export function TravelsPage() {
  return (
    <article className={`container ${styles.collection}`}>
      <Seo
        title="Travel journal · Giancarlo Avalle"
        description="Travel photography by Giancarlo Avalle: a collection of trips, each with its own story and roll of film."
      />
      <Link to="/#travel" className={styles.back}>
        ← Home
      </Link>
      <p className={styles.eyebrow}>On the road</p>
      <h1 className={styles.title}>Travel journal</h1>
      <p className={styles.collectionIntro}>{travelIntro}</p>
      <PolaroidGrid travels={travels} />
    </article>
  );
}
