import React from 'react';
import './process.css';

const Process = () => {
  const steps = [
    {
      number: '01',
      title: 'Diagnóstico Operativo',
      description: 'Mapeamos en terreno cómo fluye la información hoy. Identificamos cuellos de botella reales, tareas manuales redundantes y silos de datos entre departamentos.'
    },
    {
      number: '02',
      title: 'Diseño de Arquitectura',
      description: 'Arquitectamos la solución técnica. Seleccionamos los modelos de IA correctos y diseñamos cómo se integrarán con sus sistemas actuales (ERP, SCADA, CRM).'
    },
    {
      number: '03',
      title: 'Implementación Ágil',
      description: 'Desplegamos por fases. Priorizamos el quick-win que genere retorno inmediato y tracción en los equipos, escalando luego a procesos más complejos.'
    },
    {
      number: '04',
      title: 'Optimización Continua',
      description: 'La adopción es clave. Monitoreamos los resultados, refinamos los modelos con nuevos datos y aseguramos que la operación diaria esté adoptando la herramienta.'
    }
  ];

  return (
    <section className="section process-section bg-carbon" id="proceso">
      <div className="container">
        <div className="text-center mb-16 animate-fade-in-up">
          <span className="section-tag">Metodología</span>
          <h2 className="h2-title mb-4">Proceso Técnico y Orientado a Resultados</h2>
          <p className="text-secondary max-w-2xl mx-auto">
            Abordamos la inteligencia artificial no como un experimento de software, 
            sino como una actualización de ingeniería para su operación.
          </p>
        </div>

        <div className="process-timeline relative">
          <div className="timeline-line hidden md-block"></div>
          
          <div className="grid grid-cols-4 gap-8 process-grid">
            {steps.map((step, index) => (
              <div key={index} className={`process-step delay-${(index + 1) * 100} animate-fade-in-up`}>
                <div className="step-number mb-6">{step.number}</div>
                <h3 className="h3-title text-white mb-3">{step.title}</h3>
                <p className="text-secondary step-desc">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
