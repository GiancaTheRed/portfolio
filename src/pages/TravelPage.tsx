// =====================================================================
// TRAVEL JOURNAL: view of a trip (/travel/slug).
// The story at the top, then the roll of film scrolling with the page,
// and the link to the next trip at the bottom.
// =====================================================================
import { Link, useParams } from 'react-router';
import { FilmStrip } from '../components/FilmStrip';
import { PencilLine } from '../components/PencilLine';
import { Seo } from '../components/Seo';
import { getTravel, travels } from '../data/travels';
import { NotFound } from './NotFound';
import styles from './TravelPage.module.css';

// Longest line (in characters) that fits on a phone in the handwritten font: see .verse in the CSS
const SHORT_LINE = 32;

export function TravelPage() {
  const { slug } = useParams();
  const travel = getTravel(slug);
  if (!travel) return <NotFound />;

  // Long lines do not fit on a phone and flow as paragraphs (.flow).
  // Short ones, like a haiku, keep their line breaks everywhere.
  const longLines = travel.story.some((p) => p.split('\n').some((line) => line.length > SHORT_LINE));

  // "Japan · January 2026": on narrow screens the title breaks after the dot, never inside the date
  const [, place, date] = travel.name.match(/^(.*·) (.*)$/) ?? [null, travel.name, ''];

  const index = travels.indexOf(travel);
  const next = travels[(index + 1) % travels.length];

  return (
    <article>
      <Seo
        title={`${travel.name} · Travel journal · Giancarlo Avalle`}
        description={travel.story[0].replace(/\n/g, ' ')}
        image={`${travel.cover.base}-1280.webp`}
      />

      {/* Header and story */}
      <div className={`container ${styles.intro}`}>
        <Link to="/travel" className={styles.back}>
          ← All trips
        </Link>
        <p className={styles.eyebrow}>Travel journal</p>
        <h1 className={styles.title}>
          {place} {date && <span className={styles.date}>{date}</span>}
        </h1>
        <div className={travel.verse ? `${styles.verse} ${longLines ? styles.flow : ''}` : styles.story}>
          {travel.verse && <PencilLine className={styles.pencil} />}
          {travel.story.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        {travel.note && <p className={styles.note}>{travel.note}</p>}
        <p className={styles.hint} aria-hidden="true">
          Scroll to wind the film ↓
        </p>
      </div>

      {/* Roll: vertical film scrolling with the page */}
      <FilmStrip photos={travel.photos} label={`Photos from ${travel.name}`} />

      {/* Next trip */}
      {next !== travel && (
        <div className={`container ${styles.footer}`}>
          <Link to={`/travel/${next.slug}`} className={styles.next}>
            Next trip: {next.name} →
          </Link>
        </div>
      )}
    </article>
  );
}
