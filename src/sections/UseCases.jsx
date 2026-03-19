import React from 'react';
import './useCases.css';
import Card from '../components/ui/Card';

const UseCases = () => {
  const cases = [
    {
      title: 'Automatización de reportes operativos',
      description: 'Extracción de datos de Excel, ERP y correos para consolidar minutas y pendientes diarios sin horas hombre.',
      tag: 'Operaciones'
    },
    {
      title: 'Agentes internos para documentación',
      description: 'Modelos entrenados con P&IDs y manuales técnicos que responden preguntas de terreno al instante.',
      tag: 'Ingeniería'
    },
    {
      title: 'Gestión inteligente documental',
      description: 'Clasificación automática de miles de documentos dispersos y cruce con matrices de control.',
      tag: 'Proyectos'
    },
    {
      title: 'Flujos de aprobación y trazabilidad',
      description: 'Sistemas que auditan automáticamente bases de datos para alertar inconsistencias en tiempo real.',
      tag: 'Commissioning'
    }
  ];

  return (
    <section className="section use-cases-section bg-carbon" id="casos">
      <div className="container">
        <div className="text-center mb-12 animate-fade-in-up">
          <span className="section-tag">Casos de Uso</span>
          <h2 className="h2-title mb-4">Ejemplos Reales de Aplicación</h2>
          <p className="text-secondary max-w-2xl mx-auto">
            Pasamos de la teoría al terreno operativo. Así es como la IA de NEXUS transforma 
            información dispersa en flujos accionables.
          </p>
        </div>

        <div className="grid grid-cols-2 use-cases-grid">
          {cases.map((useCase, index) => (
            <Card key={index} className={`use-case-card delay-${(index + 1) * 100} animate-fade-in-up`}>
              <span className="case-tag mb-4">{useCase.tag}</span>
              <h3 className="h3-title text-white mb-3">{useCase.title}</h3>
              <p className="text-secondary">{useCase.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCases;
