import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Gift } from 'lucide-react';
import { useFadeUp, useParallax } from '../../hooks/useGsap';

const Events = () => {
  const heroImgRef = useParallax(0.2);
  const s1 = useFadeUp({ stagger: 0.1 });
  const s2 = useFadeUp({ stagger: 0.12 });

  return (
    <div className="bg-brand-white">

      {/* Hero */}
      <section className="relative min-h-[75vh] flex items-end pb-20 overflow-hidden">
        <div ref={heroImgRef} className="absolute inset-0 scale-110">
          <img src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=2000"
            alt="Evento premium" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-ink via-brand-ink/50 to-transparent" />
        </div>
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <span className="badge bg-white/10 border border-white/15 text-brand-sand mb-6">Eventos & Ceremonias</span>
          <h1 className="text-[clamp(3rem,6.5vw,5.5rem)] font-serif font-medium text-white leading-[1.05] max-w-2xl">
            Un detalle que<br />se <span className="text-brand-sand/80 italic">recuerda</span> siempre.
          </h1>
          <p className="body-desc text-white/80 mt-5 max-w-[44ch]">
            Convierta su evento en una experiencia que sus invitados continúan sintiendo al llegar a casa.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section ref={s1} className="py-28">
        <div className="container mx-auto px-6 max-w-7xl grid lg:grid-cols-2 gap-20 items-center">
          <div className="fade-up">
            <span className="section-label">El obsequio que perdura</span>
            <h2 className="text-headline font-serif font-medium text-brand-ink mb-6">
              Los eventos de lujo se miden por lo que los invitados llevan a casa.
            </h2>
            <p className="body-desc max-w-[44ch]">
              En bodas y eventos corporativos premium, el guest gift es una extensión de la identidad del anfitrión. Un objeto funcional y elegante que el invitado usa y por el que recuerda la experiencia.
            </p>
          </div>
          <div className="fade-up aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
            <img src="https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&q=80&w=800"
              alt="Evento de lujo" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* Occasions */}
      <section ref={s2} className="py-28 bg-brand-nude-light">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="fade-up mb-16">
            <span className="section-label">Ocasiones</span>
            <h2 className="text-headline font-serif font-medium text-brand-ink">Para cada celebración especial.</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { type: 'Bodas de Lujo', body: 'Pantuflas con iniciales de los novios o fecha de la boda. En caja de regalo forrada en seda o lino. Perfectas cuando las novias cambian de zapatos en la fiesta.', img: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&q=80&w=700' },
              { type: 'Cenas Corporativas', body: 'Con el logo de su empresa. El obsequio que une elegancia con practicidad, ideal para eventos de fin de año o lanzamientos. Disponible en colores corporativos.', img: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=700' },
              { type: 'Retiros Ejecutivos', body: 'Para retreats de alta dirección con alojamiento. La pantufla como parte del welcome kit que complementa la experiencia de desconexión.', img: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&q=80&w=700' },
              { type: 'Bags de Lujo', body: 'Incluidas en bags de regalo para lanzamientos de marca o fashion shows. El cliente lleva un recuerdo útil con su identidad de marca.', img: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=700' },
            ].map((item, i) => (
              <div key={i} className="fade-up group card flex flex-col md:flex-row">
                <div className="md:w-2/5 aspect-[4/3] md:aspect-auto overflow-hidden">
                  <img src={item.img} alt={item.type} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="flex-1 p-8 flex flex-col justify-center">
                  <div className="flex items-center gap-2 mb-3">
                    <Gift className="w-4 h-4 text-brand-earth" />
                    <span className="text-xs text-brand-earth uppercase tracking-label font-medium">{item.type}</span>
                  </div>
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
          <h2 className="text-headline font-serif font-medium text-white mb-5">Planifiquemos juntos</h2>
          <p className="font-sans text-white/70 font-normal text-lg mb-10" style={{lineHeight:'1.75'}}>
            Cuéntenos sobre su evento y le presentamos una propuesta de personalización exclusiva.
          </p>
          <Link to="/contacto" className="inline-flex items-center gap-3 bg-brand-earth text-white px-10 py-4 rounded-full font-medium hover:bg-white hover:text-brand-ink transition-colors duration-300">
            Cotizar para mi Evento <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Events;
