import Hero from '../components/sections/Hero.jsx';
import About from '../components/sections/About.jsx';
import Services from '../components/sections/Services.jsx';
import Personas from '../components/sections/Personas.jsx';
import Empresas from '../components/sections/Empresas.jsx';
import Process from '../components/sections/Process.jsx';
import Differentiators from '../components/sections/Differentiators.jsx';

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Personas />
      <Empresas />
      <Process />
      <Differentiators />
    </>
  );
}