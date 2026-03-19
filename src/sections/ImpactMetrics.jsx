import React from 'react';
import './impactMetrics.css';

const ImpactMetrics = () => {
  const metrics = [
    { value: '-70%', label: 'Tareas manuales y de data entry' },
    { value: '3x', label: 'Mayor velocidad operativa de respuesta' },
    { value: '100%', label: 'Trazabilidad y control de procesos' },
    { value: '24/7', label: 'Monitorización de sistemas integrados' }
  ];

  return (
    <section className="section impact-section" id="impacto">
      <div className="container">
        <div className="impact-container glass-panel animate-fade-in-up">
          <div className="impact-content">
            <h2 className="h2-title mb-4">Resultados técnicos y comerciales medibles</h2>
            <p className="text-secondary text-lg mb-8">
              Reducimos la fricción entre terreno y oficina al unificar sistemas dispersos y delegar
              la complejidad manual en flujos inteligentes. Aceleramos decisiones con datos accesibles.
            </p>
            
            <ul className="impact-list">
              <li><span className="bullet"></span> Integración de información dispersa para mayor visibilidad</li>
              <li><span className="bullet"></span> Procesos técnicos estandarizados, escalables y auditables</li>
              <li><span className="bullet"></span> Decisiones más veloces con menor margen de error o retrabajo</li>
            </ul>
          </div>
          
          <div className="impact-stats grid grid-cols-2 gap-6">
            {metrics.map((metric, index) => (
              <div key={index} className="stat-box">
                <div className="stat-value text-accent">{metric.value}</div>
                <div className="stat-label text-secondary">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImpactMetrics;
