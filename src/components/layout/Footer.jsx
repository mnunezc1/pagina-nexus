import React from 'react';
import './footer.css';

const Footer = () => {
  return (
    <footer className="footer border-t border-subtle">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="logo mb-4">
              <span className="logo-text">NEXUS</span>
              <span className="logo-accent">.AI</span>
            </div>
            <p className="text-secondary max-w-sm">
              Implementamos soluciones de inteligencia artificial que automatizan operaciones, 
              integran sistemas y mejoran la trazabilidad en entornos industriales y empresariales.
            </p>
          </div>
          
          <div className="footer-links">
            <div>
              <h4 className="footer-title">Plataforma</h4>
              <ul>
                <li><a href="#servicios">Servicios</a></li>
                <li><a href="#proceso">Metodología</a></li>
                <li><a href="#casos">Casos de Uso</a></li>
              </ul>
            </div>
            <div>
              <h4 className="footer-title">Contacto</h4>
              <ul>
                <li><a href="#contacto">Hablar con Consultor</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p className="text-muted text-sm">
            &copy; {new Date().getFullYear()} NEXUS AI System. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
