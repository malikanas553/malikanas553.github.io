import Navigation from './components/Navigation';
import Hero from './sections/Hero';
import About from './sections/About';
import ElectricalProjects from './sections/ElectricalProjects';
import Skills from './sections/Skills';
import Extracurriculars from './sections/Extracurriculars';
import Contact from './sections/Contact';

function App() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <About />
      <ElectricalProjects />
      <Skills />
      <Extracurriculars />
      <Contact />
    </div>
  );
}

export default App;
