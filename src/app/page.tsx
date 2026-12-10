import { About } from '@/components/About';
import { Contact } from '@/components/Contact';
import { ExperienceTimeline } from '@/components/ExperienceTimeline';
import { Hero } from '@/components/Hero';
import { Playground } from '@/components/Playground';
import { Projects } from '@/components/Projects';
import { Skills } from '@/components/Skills';
import { experience } from '@/content/experience';
import { projects } from '@/content/projects';
import { skills } from '@/content/skills';

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <ExperienceTimeline items={experience} />
      <Projects items={projects} />
      <Playground />
      <Skills groups={skills} />
      <Contact />
    </>
  );
}
