import React from 'react';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { About } from '../components/About';
import { Experience } from '../components/Experience';
import { TechStack } from '../components/TechStack';
import { Projects } from '../components/Projects';
import { BlogPreview } from '../components/BlogPreview';
import { Contact } from '../components/Contact';
import { Footer } from '../components/Footer';
interface HomeProps {
  theme: string;
  toggleTheme: () => void;
}
export const Home: React.FC<HomeProps> = ({
  theme,
  toggleTheme
}) => {
  return <>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Experience />
        <TechStack />
        <Projects />
        <BlogPreview />
        <Contact />
      </main>
      <Footer />
    </>;
};