import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { useFadeUp, useParallax } from '../../hooks/useGsap';

const Hotels = () => {
  const heroImgRef = useParallax(0.2);
  const s1 = useFadeUp({ stagger: 0.1 });
  const s2 = useFadeUp({ stagger: 0.12 });
  const s3 = useFadeUp({ stagger: 0.1 });

  return (
    <div className="bg-brand-white">

      {/* Hero */}
      <section className="relative min-h-[75vh] flex items-end pb-20 overflow-hidden">
        <div ref={heroImgRef} className="absolute inset-0 scale-110">
          <img src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&q=80&w=2000"
            alt="Hotel Suite" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-ink via-brand-ink/50 to-transparent" />
        </div>
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <span className="badge bg-white/10 border border-white/15 text-brand-sand mb-6">Hotelería Premium</span>
          <h1 className="text-[clamp(3rem,6.5vw,5.5rem)] font-serif font-medium text-white leading-[1.05] max-w-2xl">
            Cada habitación<br /><span className="text-brand-sand/80 italic">cuenta</span> una historia.
          </h1>
          <p className="body-desc text-white/80 mt-5 max-w-[44ch]">La primera impresión comienza antes de ver la vista. Comienza al pisar el suelo.</p>
        </div>
      </section>

      {/* Challenge + Visual */}
      <section ref={s1} className="py-28">
        <div className="container mx-auto px-6 max-w-7xl grid lg:grid-cols-2 gap-20 items-center">
          <div className="fade-up">
            <span className="section-label">El desafío</span>
            <h2 className="text-headline font-serif font-medium text-brand-ink mb-6">
              Sus huéspedes perciben cada detalle.
            </h2>
            <p className="body-desc max-w-[44ch]">
              Una pantufla genérica contradice toda inversión en decoración. Transmite el mensaje equivocado en el momento más íntimo: la llegada a la habitación.
            </p>
          </div>
          <div className="fade-up aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl shadow-brand-ink/8">
            <img src="https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&q=80&w=800"
              alt="Habitación de hotel" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section ref={s2} className="py-28 bg-brand-nude-light">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="fade-up mb-16">
            <span className="section-label">Nuestra solución</span>
            <h2 className="text-headline font-serif font-medium text-brand-ink">Para hoteles que no aceptan compromisos.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: 'Descartables de Lujo', body: 'Non-woven de alta densidad o terry algodón. Transmiten limpieza impecable en presentación individual sellada.', img: 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?auto=format&fit=crop&q=80&w=600' },
              { title: 'Branding Integrado', body: 'Logo bordado con precisión artesanal o estampado premium. Su identidad presente en cada par.', img: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&q=80&w=600' },
              { title: 'Presentación Premium', body: 'Empaque individual elegante que el huésped descubre como parte del ritual de bienvenida.', img: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&q=80&w=600' },
            ].map((item, i) => (
              <div key={i} className="fade-up card group">
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="p-7">
                  <h3 className="font-serif text-xl font-medium text-brand-ink mb-2">{item.title}</h3>
                  <p className="body-muted">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section ref={s3} className="py-28">
        <div className="container mx-auto px-6 max-w-7xl grid lg:grid-cols-2 gap-20 items-center">
          <div className="fade-up grid grid-cols-2 gap-4">
            <div className="aspect-square rounded-2xl overflow-hidden"><img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=600" alt="" className="w-full h-full object-cover" /></div>
            <div className="aspect-square bg-brand-ink rounded-2xl flex items-center justify-center p-8"><p className="text-white font-light text-lg italic text-center leading-snug">"El lujo está en los detalles que el huésped no espera."</p></div>
            <div className="aspect-square bg-brand-sand/40 rounded-2xl flex flex-col items-center justify-center"><p className="text-4xl font-light text-brand-earth tracking-tighter">100%</p><p className="text-xs text-brand-ink/50 uppercase tracking-label mt-1">Personalizable</p></div>
            <div className="aspect-square rounded-2xl overflow-hidden"><img src="https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&q=80&w=600" alt="" className="w-full h-full object-cover" /></div>
          </div>
          <div className="fade-up">
            <span className="section-label">Por qué elegirnos</span>
            <h2 className="text-headline font-serif font-medium text-brand-ink mb-10">Beneficios operativos</h2>
            <ul className="space-y-5">
              {['Consistencia de calidad en cada lote.', 'Abastecimiento continuo programado.', 'Opciones talla única o diferenciadas.', 'Materiales hipoalergénicos certificados.', 'Asesoría en selección de material ideal.'].map((b, i) => (
                <li key={i} className="flex items-start gap-4">
                  <CheckCircle className="w-5 h-5 text-brand-earth flex-shrink-0 mt-0.5" />
                  <span className="font-sans text-brand-ink/80 font-normal text-[1.0625rem]">{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-brand-ink text-center">
        <div className="container mx-auto px-6 max-w-xl">
          <h2 className="text-headline font-serif font-medium text-white mb-5">¿Listo para elevar la experiencia?</h2>
          <p className="font-sans text-white/70 font-normal text-lg mb-10" style={{lineHeight:'1.75'}}>Solicite un kit de muestras físicas sin compromiso.</p>
          <Link to="/contacto" className="btn-primary bg-brand-earth hover:bg-white hover:text-brand-ink mx-auto">
            Solicitar Muestras <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Hotels;
