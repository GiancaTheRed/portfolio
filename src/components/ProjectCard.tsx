// =====================================================================
// PROJECT CARD: image, title, short sentence and chips.
// The whole card is clickable and leads to the case study.
// The project color only appears on the top border and on the chips.
// =====================================================================
import type { CSSProperties } from 'react';
import { Link } from 'react-router';
import type { Project } from '../data/projects';
import { Chip } from './Chip';
import { Photo } from './Photo';
import styles from './ProjectCard.module.css';

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={styles.card} style={{ '--project': `var(${project.colorVar})` } as CSSProperties}>
      <Photo image={project.images[0]} ratio="16 / 10" sizes="(max-width: 760px) 100vw, 360px" />
      <div className={styles.body}>
        <h3 className={styles.title}>
          {/* The link covers the whole card thanks to the pseudo-element in the CSS */}
          <Link to={`/${project.slug}`} className={styles.link}>
            {project.title}
          </Link>
        </h3>
        <p className={styles.summary}>{project.summary}</p>
        <div className={styles.tags}>
          {project.tags.map((tag) => (
            <Chip key={tag} colorVar={project.colorVar}>
              {tag}
            </Chip>
          ))}
        </div>
      </div>
    </article>
  );
}
