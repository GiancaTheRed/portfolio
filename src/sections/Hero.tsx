// =====================================================================
// HERO: first screen. Name, title and buttons on the left; on the right the hive
// that works as an index of the site (projects → their own views, other items → sections).
// =====================================================================
import { Button } from '../components/Button';
import { Hive, type HiveItem } from '../components/Hive';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { emailHref } from '../email';
import styles from './Hero.module.css';

// Hexagons of the hive: the three projects among the main sections
const [escapeNexus, museum, worldBuilding] = projects;
const hiveItems: HiveItem[] = [
  { label: escapeNexus.title, to: `/${escapeNexus.slug}`, colorVar: escapeNexus.colorVar },
  { label: 'Developer', to: '/#developer', variant: 'accent' },
  { label: 'Video', to: '/#media', variant: 'strong' },
  { label: worldBuilding.title, to: `/${worldBuilding.slug}`, colorVar: worldBuilding.colorVar },
  { label: museum.title, to: `/${museum.slug}`, colorVar: museum.colorVar },
  { label: 'Contact', to: '/#contact' },
];

export function Hero() {
  const [first, last] = profile.name.split(' ');
  return (
    <section className={`container ${styles.hero}`} aria-label="Introduction">
      <div>
        <h1 className={styles.name}>
          {first}{' '}
          <br />
          <span className={styles.last}>{last}</span>
        </h1>
        <p className={styles.title}>{profile.title}</p>
        <p className={styles.tagline}>{profile.tagline}</p>
        <p className={styles.location}>{profile.location}</p>
        <div className={styles.actions}>
          <Button href={profile.linkedin} variant="primary">
            LinkedIn
          </Button>
          <Button href={emailHref}>Email</Button>
        </div>
      </div>
      <Hive items={hiveItems} label="Site index" />
    </section>
  );
}
