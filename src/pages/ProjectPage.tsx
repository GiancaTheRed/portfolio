// =====================================================================
// CASE STUDY VIEW: a single component for all projects.
// Reads the slug from the address (/escape-nexus) and builds the page from the data.
// Loaded only when needed (see "lazy" in main.tsx), so the home stays light.
// Each block can hold paragraphs, a list, numbered steps (timeline) and the team hive.
// =====================================================================
import type { CSSProperties } from 'react';
import { Link, useParams } from 'react-router';
import { Button } from '../components/Button';
import { Chip } from '../components/Chip';
import { Hive } from '../components/Hive';
import { Photo } from '../components/Photo';
import { Seo } from '../components/Seo';
import { YouTubeEmbed } from '../components/YouTubeEmbed';
import { getProject, projects } from '../data/projects';
import { NotFound } from './NotFound';
import styles from './ProjectPage.module.css';

export function ProjectPage() {
  const { slug } = useParams();
  const project = getProject(slug);
  if (!project) return <NotFound />;

  // Next project (cyclic) for the link at the bottom of the page
  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  const galleryImages = project.images.slice(1);

  return (
    <article className={styles.page} style={{ '--project': `var(${project.colorVar})` } as CSSProperties}>
      {/* Tab title and preview: the short sentence of the project is the description */}
      <Seo title={`${project.title} · Giancarlo Avalle`} description={project.summary} />

      <div className="container">
        {/* Header: back to projects, title, short sentence, chips */}
        <Link to="/#games" className={styles.back}>
          ← All projects
        </Link>
        <header className={styles.header}>
          <span className={styles.marker} aria-hidden="true" />
          <h1 className={styles.title}>{project.title}</h1>
          <p className={styles.summary}>{project.summary}</p>
          <div className={styles.tags}>
            {project.tags.map((tag) => (
              <Chip key={tag} colorVar={project.colorVar}>
                {tag}
              </Chip>
            ))}
          </div>
        </header>

        {/* Main image, loaded right away */}
        <Photo image={project.images[0]} ratio="16 / 9" sizes="(max-width: 1120px) 100vw, 1072px" priority />

        {/* Quick facts grid */}
        <dl className={styles.facts}>
          {project.facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>

        {/* Text blocks of the case study */}
        <div className={styles.blocks}>
          {project.blocks.map((block) => (
            <section key={block.heading} className={styles.block}>
              <h2>{block.heading}</h2>
              <div>
                {block.paragraphs?.map((p) => <p key={p}>{p}</p>)}
                {block.list && (
                  <ul className={styles.list}>
                    {block.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                {/* Numbered steps: vertical timeline */}
                {block.steps && (
                  <ol className={styles.steps}>
                    {block.steps.map((step) => (
                      <li key={step.title}>
                        <h3>{step.title}</h3>
                        <p>{step.text}</p>
                      </li>
                    ))}
                  </ol>
                )}
                {/* Team hive, to look at */}
                {block.team && (
                  <div className={styles.team}>
                    <Hive items={block.team} label={`${project.title} team`} />
                  </div>
                )}
              </div>
            </section>
          ))}
        </div>

        {/* Video (e.g. trailer), loaded on click */}
        {project.video && (
          <div className={styles.video}>
            <YouTubeEmbed youtubeId={project.video.youtubeId} title={project.video.label} poster={project.video.poster} />
          </div>
        )}

        {/* Gallery: all the other images */}
        {galleryImages.length > 0 && (
          <div className={styles.gallery}>
            {galleryImages.map((image, i) => (
              <Photo key={`${image.alt}-${i}`} image={image} ratio={image.ratio ?? '16 / 9'} />
            ))}
          </div>
        )}

        {/* Mentions: links to public posts (LinkedIn, articles).
            No embeds: social widgets load trackers and slow the page down */}
        {project.mentions && project.mentions.length > 0 && (
          <section className={styles.mentions} aria-labelledby="mentions-title">
            <h2 id="mentions-title">Mentions</h2>
            <ul>
              {project.mentions.map((m) => (
                <li key={m.href}>
                  <a href={m.href} target="_blank" rel="noopener noreferrer" className={styles.mention}>
                    <span className={styles.mentionMeta}>
                      {m.source} · {m.date}
                    </span>
                    <span className={styles.mentionTitle}>{m.title}</span>
                    <span className={styles.mentionCta} aria-hidden="true">
                      Read the post ↗
                    </span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* External link (e.g. store) and next project */}
        <footer className={styles.footer}>
          {project.link && (
            <Button href={project.link.href} variant="primary">
              {project.link.label}
            </Button>
          )}
          {next !== project && (
            <Link to={`/${next.slug}`} className={styles.next}>
              Next: {next.title} →
            </Link>
          )}
        </footer>
      </div>
    </article>
  );
}
