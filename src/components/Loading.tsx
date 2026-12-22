// =====================================================================
// LOADING BOX: holds the space of a live demo while its code is downloading,
// so the page does not jump when the demo appears.
// =====================================================================
import styles from './Loading.module.css';

type Props = {
  label: string;
  // Proportions of the box, e.g. "16 / 9" or "4 / 5"
  ratio: string;
};

export function Loading({ label, ratio }: Props) {
  return (
    <div className={styles.loading} style={{ aspectRatio: ratio }}>
      <span>{label}</span>
    </div>
  );
}
