// =====================================================================
// EXPERIENCE: work experience and education in two columns.
// Each employer has its own block, with the roles held there in a small timeline.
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
          <ol className={styles.companies}>
            {experience.map((job) => (
              <li key={job.company}>
                <h4 className={styles.company}>{job.company}</h4>
                <p className={styles.meta}>
                  {job.team && `${job.team} · `}
                  {job.place}
                </p>
                {/* Roles in the same company: dots joined by a line, most recent on top */}
                <ol className={styles.list}>
                  {job.roles.map((role) => (
                    <li key={role.title}>
                      <strong>{role.title}</strong>
                      <span>
                        {role.start} to {role.end}
                      </span>
                    </li>
                  ))}
                </ol>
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
