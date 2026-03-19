import React, { useState, useEffect } from 'react';
import './navbar.css';
import Button from '../ui/Button';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
  
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <div className="logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          {/* Espacio preparado para logo original. Si se agrega, descomentar: */}
          {/* <img src="/logo-nexus.png" alt="NEXUS AI SYSTEM Logo" className="logo-img" /> */}
          <div className="logo-mark">
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 20V4L19 20V4" stroke="#e5e7eb" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round"/>
              <path d="M5 20V4" stroke="#0052cc" strokeWidth="4" strokeLinecap="round"/>
            </svg>
          </div>
          <div className="logo-text-wrapper">
             <span className="logo-text">NEXUS</span>
             <span className="logo-accent">AI SYSTEM</span>
          </div>
        </div>

        {/* Desktop Menu */}
        <nav className="nav-menu desktop-only">
          <ul className="nav-links">
            <li><button className="nav-link" onClick={() => scrollToSection('servicios')}>Soluciones</button></li>
            <li><button className="nav-link" onClick={() => scrollToSection('casos')}>Casos de Uso</button></li>
            <li><button className="nav-link" onClick={() => scrollToSection('proceso')}>Metodología</button></li>
          </ul>
          <Button variant="primary" size="sm" onClick={() => scrollToSection('contacto')}>Contáctanos</Button>
        </nav>

        {/* Mobile menu toggle */}
        <button 
          className="mobile-toggle" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
           <span className={`hamburger ${mobileMenuOpen ? 'open' : ''}`}></span>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
        <ul className="mobile-links">
          <li><button className="mobile-link" onClick={() => scrollToSection('servicios')}>Soluciones</button></li>
          <li><button className="mobile-link" onClick={() => scrollToSection('casos')}>Casos de Uso</button></li>
          <li><button className="mobile-link" onClick={() => scrollToSection('proceso')}>Metodología</button></li>
          <li>
            <Button variant="primary" className="mt-4 w-full" onClick={() => scrollToSection('contacto')}>
              Hablemos de tu proyecto
            </Button>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Navbar;
