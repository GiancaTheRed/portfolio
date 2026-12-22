// =====================================================================
// CONTACT: final invitation with email and social profiles.
// =====================================================================
import { Button } from '../components/Button';
import { Section } from '../components/Section';
import { SocialLinks } from '../components/SocialLinks';
import { profile } from '../data/profile';
import { email, emailHref } from '../email';
import styles from './Contact.module.css';

export function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title="Let's talk">
      <p className={styles.text}>
        Have an interface to build or a world to bring to life? The quickest way to reach me is by email. I am {profile.location.charAt(0).toLowerCase() + profile.location.slice(1)}.
      </p>
      <div className={styles.actions}>
        <Button href={emailHref} variant="primary">
          {email ?? 'Email'}
        </Button>
      </div>
      <h3 className={styles.subtitle}>Find me online</h3>
      <SocialLinks />
    </Section>
  );
}
