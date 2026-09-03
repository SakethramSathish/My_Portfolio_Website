import { useScrollReveal } from './hooks/useScrollReveal';
import { SpeedInsights } from "@vercel/speed-insights/react";
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Ticker from './components/Ticker';
import Work from './components/Work';
import About from './components/About';
import Toolkit from './components/Toolkit';
import Approach from './components/Approach';
import Contact from './components/Contact';
import './index.css';

function App() {
  useScrollReveal();

  return (
    <>
      <CustomCursor />
      <Navbar />
      <main id="top">
        <Hero />
        <Ticker />
        <Work />
        <About />
        <Toolkit />
        <Approach />
        <Contact />
      </main>
      <SpeedInsights />
    </>
  );
}

export default App;
