import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageSquare, Ruler, Factory, Truck } from 'lucide-react';
import { useFadeUp } from '../hooks/useGsap';

const steps = [
  { num: '01', icon: <MessageSquare className="w-5 h-5 text-brand-earth" />, title: 'Asesoría', sub: 'Entendemos su necesidad', body: 'Conversamos sobre contexto de uso, perfil del cliente final, volúmenes y marca. Sin tecnicismos, sin compromisos.', note: 'Primera consulta sin costo.' },
  { num: '02', icon: <Ruler className="w-5 h-5 text-brand-earth" />, title: 'Diseño y Muestreo', sub: 'Creamos antes de producir', body: 'Desarrollamos un prototipo físico con el material, color, branding y empaque seleccionados para su aprobación directa.', note: 'Muestra física en 5–10 días hábiles.' },
  { num: '03', icon: <Factory className="w-5 h-5 text-brand-earth" />, title: 'Producción', sub: 'Control en cada etapa', body: 'Supervisión de calidad en tejido, confección, bordado y empaque. Le enviamos informes periódicos de avance.', note: 'Plazo: 15–30 días según volumen.' },
  { num: '04', icon: <Truck className="w-5 h-5 text-brand-earth" />, title: 'Entrega', sub: 'En el tiempo acordado', body: 'Despacho nacional e internacional. Lotes programados para clientes hoteleros con alta rotación de insumos.', note: 'Perú y Latinoamérica.' },
];

const faqs = [
  { q: '¿Cuál es el pedido mínimo?', a: '100 pares sin branding. Con bordado o estampado: desde 200 pares. Conversemos sobre su caso específico.' },
  { q: '¿Cuánto dura la primera producción?', a: 'Desde la aprobación de la muestra: 15 a 30 días según volumen y personalización elegida.' },
  { q: '¿Hacen envíos internacionales?', a: 'Sí. Despachamos con frecuencia a Chile, Colombia, Ecuador, México y Miami. Puerta a puerta o hasta puerto de destino.' },
  { q: '¿Puedo hacer pedidos de reabastecimiento frecuentes?', a: 'Absolutamente. Muchos clientes trabajan bajo un esquema mensual o trimestral con fichas técnicas aprobadas y congeladas.' },
];

const Process = () => {
  const s1 = useFadeUp({ stagger: 0.1 });
  const s2 = useFadeUp({ stagger: 0.1 });

  return (
    <div className="bg-brand-white">

      {/* Hero */}
      <section className="pt-32 pb-24 bg-brand-nude-light">
        <div className="container mx-auto px-6 max-w-7xl">
          <span className="section-label">Cómo trabajamos</span>
          <h1 className="text-[clamp(3rem,6.5vw,5.5rem)] font-serif font-medium text-brand-ink leading-[1.05] max-w-xl mb-6">
            Un proceso B2B<br /><span className="text-brand-earth italic">claro</span> y sin fricciones.
          </h1>
          <p className="body-desc max-w-[44ch]">
            Desde la primera conversación hasta la entrega, cada etapa está diseñada para que el resultado supere sus expectativas.
          </p>
        </div>
      </section>

      {/* Steps */}
      <section ref={s1} className="py-28">
        <div className="container mx-auto px-6 max-w-7xl space-y-24">
          {steps.map((step, i) => (
            <div key={step.num} className={`fade-up grid lg:grid-cols-2 gap-16 items-center ${i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-11 h-11 bg-brand-earth/10 rounded-xl flex items-center justify-center">{step.icon}</div>
                  <span className="text-5xl font-sans font-light text-brand-sand leading-none">{step.num}</span>
                </div>
                <h2 className="font-serif text-2xl font-medium text-brand-ink mb-1">{step.title}</h2>
                <p className="text-brand-earth text-xs uppercase tracking-label mb-5">{step.sub}</p>
                <p className="body-desc mb-6">{step.body}</p>
                <span className="badge bg-brand-sand/50 text-brand-earth">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-earth" />
                  {step.note}
                </span>
              </div>
              <div className="aspect-[16/10] rounded-2xl overflow-hidden shadow-lg">
                <img
                  src={[
                    'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=800',
                    'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&q=80&w=800',
                    'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&q=80&w=800',
                    'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80&w=800',
                  ][i]}
                  alt={step.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section ref={s2} className="py-28 bg-brand-nude-light">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="fade-up mb-14">
            <span className="section-label">Preguntas frecuentes</span>
            <h2 className="text-headline font-serif font-medium text-brand-ink">Lo que más nos preguntan</h2>
          </div>
          <div className="space-y-5">
            {faqs.map((f, i) => (
              <div key={i} className="fade-up bg-brand-white p-7 rounded-2xl border border-brand-sand/60">
                <h3 className="font-sans font-medium text-brand-ink text-[1.0625rem] mb-2">{f.q}</h3>
                <p className="body-desc">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-brand-ink text-center">
        <div className="container mx-auto px-6 max-w-xl">
          <h2 className="text-headline font-serif font-medium text-white mb-5">¿Listo para comenzar?</h2>
          <p className="font-sans text-white/65 font-normal text-lg mb-10" style={{lineHeight:'1.75'}}>
            Un asesor lo guiará desde la primera consulta hasta la recepción de su pedido.
          </p>
          <Link to="/contacto" className="inline-flex items-center gap-3 bg-brand-earth text-white px-10 py-4 rounded-full font-medium hover:bg-white hover:text-brand-ink transition-colors duration-300">
            Iniciar el Proceso <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Process;
