import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Vision from './components/Vision';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Industries from './components/Industries';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Vision />
        <Projects />
        <Skills />
        <Industries />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
