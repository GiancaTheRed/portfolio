// =====================================================================
// GAMES & XR: one card per project, generated from data/projects.ts.
// Each card opens the case study.
// =====================================================================
import { ProjectCard } from '../components/ProjectCard';
import { Section } from '../components/Section';
import { projects } from '../data/projects';
import styles from './Games.module.css';

export function Games() {
  return (
    <Section
      id="games"
      eyebrow="Games & XR"
      title="Worlds, games and VR experiences"
      intro="From the first idea to the store page: stories, game design, 3D and the team that brings them to life."
    >
      <div className={styles.grid}>
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </Section>
  );
}
