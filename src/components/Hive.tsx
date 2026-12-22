// =====================================================================
// HIVE: visual index of the site made of interlocking hexagons.
// Every hexagon is a real link (reachable by keyboard and read by screen readers).
// Hexagons wrap every 2, and odd rows are shifted by half a hexagon.
// Variants:
//   - "accent": filled orange (only one, the main entry point)
//   - "strong": filled dark/light, in contrast with the background
//   - "default": neutral surface
// A hexagon that stands for a project shows a dot in the project color.
// Without "to" the hexagon is not a link: used for hives to look at (e.g. the team of a project).
// =====================================================================
import type { CSSProperties } from 'react';
import { Link } from 'react-router';
import styles from './Hive.module.css';

export type HiveItem = {
  label: string;
  // Route of a project ("/escape-nexus") or anchor of a section ("/#developer").
  // If missing, the hexagon is only informative
  to?: string;
  variant?: 'accent' | 'strong' | 'default';
  // CSS variable of the project color, if it is a project
  colorVar?: string;
};

type Props = { items: HiveItem[]; label: string };

// Splits the hexagons into rows of 2
const toRows = (items: HiveItem[]) =>
  items.reduce<HiveItem[][]>((rows, item, i) => {
    if (i % 2 === 0) rows.push([item]);
    else rows[rows.length - 1].push(item);
    return rows;
  }, []);

export function Hive({ items, label }: Props) {
  // If at least one hexagon is a link the hive is a navigation, otherwise a plain group
  const Wrapper = items.some((i) => i.to) ? 'nav' : 'div';
  return (
    <Wrapper className={styles.hive} aria-label={label}>
      {toRows(items).map((row, r) => (
        <ul key={r} className={`${styles.row} ${r % 2 ? styles.offset : ''}`}>
          {row.map((item) => {
            const className = `${styles.hex} ${styles[item.variant ?? 'default']}`;
            const style = item.colorVar ? ({ '--dot': `var(${item.colorVar})` } as CSSProperties) : undefined;
            const content = (
              <>
                {item.colorVar && <span className={styles.dot} aria-hidden="true" />}
                <span>{item.label}</span>
              </>
            );
            return (
              <li key={item.label}>
                {item.to ? (
                  <Link to={item.to} className={className} style={style}>
                    {content}
                  </Link>
                ) : (
                  <div className={`${className} ${styles.static}`} style={style}>
                    {content}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      ))}
    </Wrapper>
  );
}
