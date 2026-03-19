import React from 'react';
import './finalCta.css';
import Button from '../components/ui/Button';

const FinalCTA = () => {
  return (
    <section className="section final-cta-section" id="contacto">
      {/* Background flare */}
      <div className="cta-bg-glow"></div>
      
      <div className="container relative z-10 text-center animate-fade-in-up">
        <h2 className="h1-title mb-6 max-w-3xl mx-auto">
          Convirtamos procesos complejos en soluciones inteligentes
        </h2>
        <p className="text-secondary text-lg mb-10 max-w-2xl mx-auto">
          Soluciones útiles, creíbles y escalables para modernizar su operación técnica o industrial. 
          Agendemos una reunión para entender sus desafíos actuales.
        </p>
        
        <div className="flex flex-col items-center justify-center gap-4">
          <Button variant="primary" size="lg">
            Hablemos de tu proyecto
          </Button>
          <span className="text-muted text-sm mt-2">Reunión consultiva inicial · Sin costo asociado</span>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
