// =====================================================================
// HOME: the single page, made of the sections in order.
// Work first, then what I love. To move or remove a section, change the order here
// (and in the menu, in Header.tsx).
// =====================================================================
import { PersonSchema } from '../components/PersonSchema';
import { Seo } from '../components/Seo';
import { profile } from '../data/profile';
import { About } from '../sections/About';
import { Contact } from '../sections/Contact';
import { Developer } from '../sections/Developer';
import { Experience } from '../sections/Experience';
import { Games } from '../sections/Games';
import { Hero } from '../sections/Hero';
import { Media } from '../sections/Media';
import { Research } from '../sections/Research';
import { Travel } from '../sections/Travel';

export function Home() {
  return (
    <>
      <Seo
        title={`${profile.name} · ${profile.title}`}
        description="Giancarlo Avalle, frontend engineer and creative technologist based in Italy. React and TypeScript interfaces, data visualization, 3D on the web, VR games and the stories behind them."
      />
      <PersonSchema />
      <Hero />
      <About />
      <Developer />
      <Games />
      <Research />
      <Experience />
      <Media />
      <Travel />
      <Contact />
    </>
  );
}
