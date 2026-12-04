import { Story } from '@/components/home/Story';
import { Experience } from '@/components/home/Experience';
import { Skills } from '@/components/home/Skills';
import { About } from '@/components/home/About';
import { Manifesto } from '@/components/home/Manifesto';
import { Contact, SiteFooter } from '@/components/home/Contact';
import { MotionRoot } from '@/components/system/MotionRoot';
import { PersonJsonLd } from '@/components/system/PersonJsonLd';

export default function Home() {
  return (
    <>
      <PersonJsonLd />
      <MotionRoot />
      <main id="main">
        <Story />
        <Experience />
        <Skills />
        <About />
        <Manifesto />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
