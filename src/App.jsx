import React from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './sections/Hero';
import ValueProposition from './sections/ValueProposition';
import Services from './sections/Services';
import Process from './sections/Process';
import Differentials from './sections/Differentials';
import UseCases from './sections/UseCases';
import ImpactMetrics from './sections/ImpactMetrics';
import FinalCTA from './sections/FinalCTA';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      
      <main>
        <Hero />
        <ValueProposition />
        <Services />
        <Process />
        <Differentials />
        <UseCases />
        <ImpactMetrics />
        <FinalCTA />
      </main>

      <Footer />
    </div>
  );
}

export default App;
