import React from 'react';
import './valueProposition.css';

const ValueProposition = () => {
  const blocks = [
    {
      title: 'Qué Resolvemos',
      description: 'Ayudamos a eliminar tareas manuales, conectar información dispersa y transformar procesos complejos en flujos inteligentes y trazables.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
      )
    },
    {
      title: 'Para Quién',
      description: 'Trabajamos con equipos de operaciones, ingeniería, mantenimiento, proyectos y commissioning que necesitan mayor visibilidad, eficiencia y control.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
      )
    },
    {
      title: 'Impacto',
      description: 'Mejoramos la trazabilidad, reducimos fricción entre terreno y oficina, y aceleramos la toma de decisiones con información más accesible y útil.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
      )
    }
  ];

  return (
    <section className="section value-prop-section bg-carbon" id="nosotros">
      <div className="container">
        <div className="text-center mb-12 animate-fade-in-up">
          <span className="section-tag">Propuesta de Valor</span>
          <h2 className="h2-title max-w-2xl mx-auto">
            Visión técnica, operación real y automatización inteligente
          </h2>
        </div>

        <div className="grid grid-cols-3 value-prop-grid mt-12">
          {blocks.map((block, index) => (
            <div 
              key={index} 
              className={`value-prop-card delay-${(index + 1) * 100} animate-fade-in-up`}
            >
              <div className="icon-wrapper mb-6 text-primary">
                {block.icon}
              </div>
              <h3 className="h3-title text-white mb-3">{block.title}</h3>
              <p className="text-secondary">{block.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValueProposition;
