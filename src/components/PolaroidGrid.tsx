// =====================================================================
// POLAROID GRID: tilted in alternating directions, as if laid on a table.
// Used on the home (latest trips) and on the /travel page (whole collection).
// =====================================================================
import type { Travel } from '../data/travels';
import { Polaroid } from './Polaroid';
import styles from './PolaroidGrid.module.css';

export function PolaroidGrid({ travels }: { travels: Travel[] }) {
  return (
    <ul className={styles.polaroids}>
      {travels.map((travel) => (
        <li key={travel.slug}>
          <Polaroid travel={travel} />
        </li>
      ))}
    </ul>
  );
}
