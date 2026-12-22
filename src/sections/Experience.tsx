// =====================================================================
// EXPERIENCE: work experience and education in two columns.
// =====================================================================
import { Section } from '../components/Section';
import { education, experience } from '../data/profile';
import styles from './Experience.module.css';

export function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I have worked and studied">
      <div className={styles.grid}>
        <div>
          <h3 className={styles.subtitle}>Work</h3>
          <ol className={styles.list}>
            {experience.map((job) => (
              <li key={job.role}>
                <strong>{job.role}</strong>
                {job.previousRole && <span>Previously {job.previousRole}</span>}
                <span>
                  {job.company}
                  {job.team && ` · ${job.team}`} · {job.place}
                </span>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h3 className={styles.subtitle}>Education</h3>
          <ul className={styles.list}>
            {education.map((e) => (
              <li key={e.degree}>
                <strong>{e.degree}</strong>
                <span>{e.school}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
