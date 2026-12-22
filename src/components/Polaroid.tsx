// =====================================================================
// POLAROID: cover photo of a trip with its name written on the white border.
// The whole polaroid is a link to the travel journal of that trip.
// The slight (alternating) rotation is decided by the CSS, based on the position.
// =====================================================================
import { Link } from 'react-router';
import type { Travel } from '../data/travels';
import { Photo } from './Photo';
import styles from './Polaroid.module.css';

export function Polaroid({ travel }: { travel: Travel }) {
  return (
    <Link to={`/travel/${travel.slug}`} className={styles.polaroid}>
      {/* The inside of the photo always uses the dark theme, like a print */}
      <div className={styles.photo} data-theme="dark">
        <Photo image={travel.cover} ratio="1 / 1" sizes="300px" />
      </div>
      <span className={styles.name}>{travel.name}</span>
    </Link>
  );
}
