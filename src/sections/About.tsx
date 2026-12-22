// =====================================================================
// ABOUT: short introduction and skills grouped by area.
// =====================================================================
import { Chip } from '../components/Chip';
import { Section } from '../components/Section';
import { about, skills } from '../data/profile';
import styles from './About.module.css';

export function About() {
  return (
    <Section id="about" eyebrow="About" title="Code, images and stories">
      <div className={styles.grid}>
        {/* Introduction */}
        <div className={styles.text}>
          {about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        {/* Skills: one group per row, each item is a neutral chip */}
        <dl className={styles.skills}>
          {skills.map((s) => (
            <div key={s.group}>
              <dt>{s.group}</dt>
              <dd>
                {s.items.map((item) => (
                  <Chip key={item}>{item}</Chip>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
