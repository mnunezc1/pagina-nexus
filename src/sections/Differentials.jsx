import React from 'react';
import './differentials.css';

const Differentials = () => {
  const benefits = [
    'IA aplicada a resultados, no solo teoría',
    'Soluciones diseñadas según el proceso real del cliente',
    'Integración con herramientas existentes (ERPs, Bases de datos)',
    'Enfoque en productividad, trazabilidad y eficiencia',
    'Visión técnica y estratégica combinada',
    'Acompañamiento continuo post-implementación',
    'Experiencia en entornos operativos e industriales',
    'Capacidad de convertir complejidad en flujos de trabajo usables'
  ];

  return (
    <section className="section differentials-section" id="diferenciales">
      <div className="container">
        <div className="grid grid-cols-2 gap-12 align-center">
          
          <div className="differentials-content animate-fade-in-up">
            <span className="section-tag">Diferenciación Técnica</span>
            <h2 className="h2-title mb-6">No solo hacemos IA; entendemos operación real e ingeniería</h2>
            <p className="text-secondary mb-8 text-lg">
              La diferencia entre un "bot" genérico y una solución de alto impacto radica en entender el proceso técnico. 
              Por eso construimos herramientas útiles de verdad para entornos donde la precisión, los protocolos y la trazabilidad no son opcionales.
            </p>
            
            <ul className="benefits-list grid grid-cols-1 gap-4">
              {benefits.map((benefit, index) => (
                <li key={index} className={`benefit-item delay-${(index % 4 + 1) * 100} animate-fade-in-up`}>
                  <div className="check-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  </div>
                  <span className="text-white font-medium">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="differentials-visual delay-300 animate-fade-in-up">
            <div className="tech-stack-container glass-panel">
              <div className="layer app-layer">
                <span className="layer-label">Operation & Engineering Teams</span>
                <div className="layer-blocks">
                  <div className="block bg-blue">Operational Dashboards</div>
                  <div className="block bg-blue">Automation Workflows</div>
                </div>
              </div>
              
              <div className="connection-lines">
                <div className="line animated"></div>
                <div className="line animated delay"></div>
              </div>
              
              <div className="layer core-layer">
                <span className="layer-label text-accent">NEXUS AI Core Engines</span>
                <div className="layer-blocks">
                  <div className="block bg-dark border-cyan">Specialized LLMs</div>
                  <div className="block bg-dark border-cyan">Data Orchestration</div>
                </div>
              </div>
              
              <div className="connection-lines">
                <div className="line"></div>
                <div className="line"></div>
              </div>
              
              <div className="layer infra-layer">
                <span className="layer-label">Industrial Data & Docs</span>
                <div className="layer-blocks">
                  <div className="block bg-carbon">ERP / Field Systems</div>
                  <div className="block bg-carbon">Legacy Databases</div>
                  <div className="block bg-carbon">Technical Docs / P&IDs</div>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Differentials;
