import React from 'react';
import './services.css';
import Card from '../components/ui/Card';

const Services = () => {
  const servicesList = [
    {
      title: 'Automatizaciones Operativas',
      description: 'Automatizamos procesos de terreno y backoffice, eliminando captura manual e integrando sistemas técnicos.',
      benefit: 'Menos retrabajo',
      icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
    },
    {
      title: 'Gestor Documental IA',
      description: 'Modelos procesan planimetría y manuales técnicos para dar acceso instantáneo a información crítica.',
      benefit: 'Mejor acceso a datos',
      icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2a10 10 0 1 0 10 10H12V2z"/><path d="M12 12 2.1 7.1"/></svg>
    },
    {
      title: 'Arquitectura IA Industrial',
      description: 'Mapeamos sus procesos operativos y definimos el roadmap para integrar IA con ROI medible.',
      benefit: 'Procesos más escalables',
      icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/></svg>
    },
    {
      title: 'Integración Técnica',
      description: 'Conectamos ERPs, sistemas de control de avance y repositorios dispersos con IA moderna.',
      benefit: 'Mayor visibilidad operativa',
      icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
    },
    {
      title: 'IA para Ingeniería y O&M',
      description: 'Análisis automático de reportes masivos y extracción inteligente de datos técnicos.',
      benefit: 'Menor fricción entre áreas',
      icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m14.7 13.5 5.3 5.3a2 2 0 0 1-2.8 2.8l-5.3-5.3"/><path d="M12 12 9 9"/><path d="M9 15 6 12 3 15M15 9l3-3 3 3"/></svg>
    },
    {
      title: 'IA para Proyectos y Commissioning',
      description: 'Trazabilidad inteligente, control automático de readiness y auditoría de entregables.',
      benefit: 'Mejor trazabilidad',
      icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
    }
  ];

  return (
    <section className="section services-section" id="servicios">
      <div className="container">
        <div className="mb-12 animate-fade-in-up">
          <span className="section-tag">Soluciones</span>
          <h2 className="h2-title mb-4">Soluciones útiles de verdad</h2>
          <p className="text-secondary max-w-2xl">
            Implementamos inteligencia que opera en el mundo real. Entendemos los desafíos
            técnicos y de gestión, construyendo herramientas que reducen la fricción y escalan operaciones.
          </p>
        </div>

        <div className="grid grid-cols-3 services-grid">
          {servicesList.map((service, index) => (
            <Card key={index} className={`service-card delay-${(index % 3 + 1) * 100} animate-fade-in-up`}>
              <div className="service-icon mb-4">
                {service.icon}
              </div>
              <h3 className="h3-title text-white mb-3">{service.title}</h3>
              <p className="description text-secondary mb-4 flex-grow">
                {service.description}
              </p>
              <div className="service-benefit mt-auto pt-4 border-t border-subtle">
                <span className="benefit-label text-xs uppercase text-muted font-bold tracking-wider">Beneficio</span>
                <p className="text-accent text-sm font-bold mt-1">{service.benefit}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
