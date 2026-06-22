import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, CheckCircle } from 'lucide-react';
import { useFadeUp, useParallax } from '../../hooks/useGsap';

const Clinics = () => {
  const heroImgRef = useParallax(0.2);
  const s1 = useFadeUp({ stagger: 0.1 });
  const s2 = useFadeUp({ stagger: 0.12 });
  const s3 = useFadeUp({ stagger: 0.1 });

  return (
    <div className="bg-brand-white">

      {/* Hero */}
      <section className="relative min-h-[75vh] flex items-end pb-20 overflow-hidden">
        <div ref={heroImgRef} className="absolute inset-0 scale-110">
          <img src="https://images.unsplash.com/photo-1538108149393-cebb47ac0900?auto=format&fit=crop&q=80&w=2000"
            alt="Clínica moderna" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-ink via-brand-ink/50 to-transparent" />
        </div>
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <span className="badge bg-white/10 border border-white/15 text-brand-sand mb-6">
            <Shield className="w-3 h-3" /> Clínicas & Salud
          </span>
          <h1 className="text-[clamp(3rem,6.5vw,5.5rem)] font-serif font-medium text-white leading-[1.05] max-w-2xl">
            Calidez en cada<br /><span className="text-brand-sand/80 italic">momento</span> de cuidado.
          </h1>
          <p className="body-desc text-white/80 mt-5 max-w-[44ch]">
            En salud, la confianza se construye con cada detalle. Una pantufla limpia y segura es parte del protocolo.
          </p>
        </div>
      </section>

      {/* Context */}
      <section ref={s1} className="py-28">
        <div className="container mx-auto px-6 max-w-7xl grid lg:grid-cols-2 gap-20 items-center">
          <div className="fade-up">
            <span className="section-label">El contexto clínico</span>
            <h2 className="text-headline font-serif font-medium text-brand-ink mb-6">
              El entorno de salud exige más que funcionalidad.
            </h2>
            <p className="body-desc max-w-[44ch]">
              La percepción del paciente es parte del proceso de recuperación. Un ambiente que transmite limpieza y calidez contribuye directamente a su bienestar emocional.
            </p>
            <p className="body-desc max-w-[44ch] mt-5">
              Las pantuflas descartables cumplen dos funciones críticas: higiene operativa y confort durante la estadía. Ambas con la misma exigencia que cualquier insumo médico.
            </p>
          </div>
          <div className="fade-up aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl shadow-brand-ink/8">
            <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800"
              alt="Habitación clínica" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* Attributes */}
      <section ref={s2} className="py-28 bg-brand-nude-light">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="fade-up mb-16">
            <span className="section-label">Atributos clínicos</span>
            <h2 className="text-headline font-serif font-medium text-brand-ink">Diseñado para entornos de alta responsabilidad.</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Descartable Higiénico', body: 'Uso único sellado en bolsa individual. Garantiza integridad sanitaria en cada entrega al paciente.' },
              { title: 'Material Suave', body: 'Non-woven 80gr o terry algodón que no irrita pieles sensibles en proceso de recuperación.' },
              { title: 'Suela Antideslizante', body: 'Base EVA con tratamiento antideslizante. Requerido para movilización segura de pacientes.' },
              { title: 'Neutralidad Visual', body: 'Tonos blancos o beige clínico que proyectan asepsia y transmiten tranquilidad.' },
            ].map((item, i) => (
              <div key={i} className="fade-up bg-brand-white rounded-2xl p-8 border border-brand-sand/60 hover:border-brand-earth/30 hover:shadow-md transition-all duration-300">
                <div className="w-10 h-10 bg-brand-earth/10 rounded-xl flex items-center justify-center mb-6">
                  <Shield className="w-5 h-5 text-brand-earth" />
                </div>
                <h3 className="font-serif text-xl font-medium text-brand-ink mb-3">{item.title}</h3>
                <p className="body-muted">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Applications */}
      <section ref={s3} className="py-28">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="fade-up mb-16">
            <span className="section-label">Aplicaciones</span>
            <h2 className="text-headline font-serif font-medium text-brand-ink">Dónde marcamos la diferencia.</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-5 max-w-4xl fade-up">
            {[
              { area: 'Hospitalización', body: 'Reemplazo en cada turno según protocolo de asepsia del área.' },
              { area: 'Cirugía Ambulatoria', body: 'Entrega en kit de bienvenida pre-quirúrgico para una experiencia completa.' },
              { area: 'Maternidad', body: 'Mayor suavidad y calidez para madres en recuperación postparto.' },
              { area: 'Consultas VIP', body: 'Detalle de bienvenida en salas de espera y consultorios premium.' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-5 p-7 rounded-2xl border border-brand-sand/50 hover:border-brand-earth/30 transition-colors duration-300">
                <CheckCircle className="w-5 h-5 text-brand-earth flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-serif text-lg font-medium text-brand-ink mb-1.5">{item.area}</h3>
                  <p className="body-muted">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-brand-ink text-center">
        <div className="container mx-auto px-6 max-w-xl">
          <h2 className="text-headline font-serif font-medium text-white mb-5">Hablemos de su protocolo</h2>
          <p className="font-sans text-white/70 font-normal text-lg mb-10" style={{lineHeight:'1.75'}}>
            Adaptamos materiales y volumetrías a los requerimientos de su institución.
          </p>
          <Link to="/contacto" className="inline-flex items-center gap-3 bg-brand-earth text-white px-10 py-4 rounded-full font-medium hover:bg-white hover:text-brand-ink transition-colors duration-300">
            Solicitar Propuesta Clínica <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Clinics;
