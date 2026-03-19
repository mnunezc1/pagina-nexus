import React from 'react';
import './hero.css';
import Button from '../components/ui/Button';
import heroImg from '../assets/hero-nexus.png';

const Hero = () => {
  return (
    <section className="hero" id="inicio">
      {/* Background Graphic Elements */}
      <div className="hero-bg-glow"></div>
      <div className="hero-grid-pattern"></div>
      
      <div className="container hero-container relative">
        <div className="hero-content animate-fade-in-up" style={{ margin: '0 auto' }}>
          
          <h1 className="h1-title mb-6 uppercase" style={{ maxWidth: '1000px', margin: '0 auto', fontSize: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
            INTEGRAMOS EL FUTURO DE SU NEGOCIO CON NEXUS AI
          </h1>
          
          <p className="hero-subtitle text-secondary mb-10 delay-100 animate-fade-in-up" style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.25rem' }}>
            Automatización y optimización de flujos de trabajo en Mantenimiento,
            Operaciones, Proyectos, Logística y ERP de Personal.
          </p>
          
          <div className="hero-actions delay-200 animate-fade-in-up mb-12" style={{ justifyContent: 'center' }}>
            <Button variant="primary" size="lg" onClick={() => document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' })}>
              Hablemos de tu proyecto
            </Button>
            <Button variant="secondary" size="lg" onClick={() => document.getElementById('casos').scrollIntoView({ behavior: 'smooth' })}>
              Explorar Soluciones
            </Button>
          </div>
        </div>

        {/* Hero Image replacement for node visual */}
        <div className="hero-image-container delay-300 animate-fade-in-up mt-24 w-full max-w-6xl mx-auto px-4" style={{ marginTop: '5rem' }}>
          <img 
            src={heroImg} 
            alt="Nexus AI System Ecosystem" 
            className="w-full h-auto object-contain drop-shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
