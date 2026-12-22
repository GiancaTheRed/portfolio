// =====================================================================
// CHIP: small label (technology, role, tag).
// With a project color it takes that tint, otherwise it stays neutral.
// =====================================================================
import type { CSSProperties, ReactNode } from 'react';
import styles from './Chip.module.css';

type Props = { children: ReactNode; colorVar?: string };

export function Chip({ children, colorVar }: Props) {
  const style = colorVar ? ({ '--chip-color': `var(${colorVar})` } as CSSProperties) : undefined;
  return (
    <span className={`${styles.chip} ${colorVar ? styles.colored : ''}`} style={style}>
      {children}
    </span>
  );
}
