import Header from './components/Header';
import Hero from './sections/Hero';
import About from './sections/About';
import Research from './sections/Research';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Education from './sections/Education';
import Contact from './sections/Contact';
import { profile } from './data';

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Research />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <footer>
        <div className="wrap">
          <span suppressHydrationWarning>
            © {new Date().getFullYear()} {profile.firstNames} {profile.lastName}
          </span>
          <a href="#top">Back to top</a>
        </div>
      </footer>
    </>
  );
}
