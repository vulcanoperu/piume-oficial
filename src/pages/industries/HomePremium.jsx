import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';
import { useFadeUp, useParallax } from '../../hooks/useGsap';

const HomePremium = () => {
  const heroImgRef = useParallax(0.2);
  const s1 = useFadeUp({ stagger: 0.12 });
  const s2 = useFadeUp({ stagger: 0.1 });

  return (
    <div className="bg-brand-white">

      {/* Hero */}
      <section className="relative min-h-[75vh] flex items-end pb-20 overflow-hidden">
        <div ref={heroImgRef} className="absolute inset-0 scale-110">
          <img src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=2000"
            alt="Spa de lujo" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-ink via-brand-ink/50 to-transparent" />
        </div>
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <span className="badge bg-white/10 border border-white/15 text-brand-sand mb-6">
            <Heart className="w-3 h-3" /> Hogar & Spa Premium
          </span>
          <h1 className="text-[clamp(3rem,6.5vw,5.5rem)] font-serif font-medium text-white leading-[1.05] max-w-xl">
            El ritual del<br /><span className="text-brand-sand/80 italic">bienestar</span> en casa.
          </h1>
          <p className="body-desc text-white/80 mt-5 max-w-[44ch]">
            Para quienes comprenden que el lujo cotidiano vive en los detalles más íntimos del hogar.
          </p>
        </div>
      </section>

      {/* Collections */}
      <section ref={s1} className="py-28">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="fade-up mb-16">
            <span className="section-label">La filosofía</span>
            <h2 className="text-headline font-serif font-medium text-brand-ink max-w-xl">
              El hogar como santuario de bienestar.
            </h2>
            <p className="body-desc mt-5 max-w-[50ch]">
              El movimiento wellness ha transformado el hogar en un espacio de salud integral. La pantufla premium es el punto de partida de ese ritual de autocuidado que sus clientes valoran.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {[
              { title: 'Colecciones para Spas', body: 'Terry de algodón peinado de alta gramaje. Suavidad que sus clientes asociarán con su marca desde el primer uso.', img: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=600' },
              { title: 'Línea Doméstica Exclusiva', body: 'Para distribuidores y tiendas premium. Diseño minimalista en colores nude, paloma y beige que encajan con cualquier hogar de gusto.', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=600' },
              { title: 'Kits de Bienvenida', body: 'Para Airbnb y alquileres de lujo. Presentación individual elegante como parte del welcome package para huéspedes exigentes.', img: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=600' },
            ].map((item, i) => (
              <div key={i} className="fade-up group">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-6 shadow-md">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <h3 className="font-serif text-xl font-medium text-brand-ink mb-3">{item.title}</h3>
                <p className="body-muted">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Peruvian Identity */}
      <section ref={s2} className="py-28 bg-brand-ink relative overflow-hidden">
        <div className="absolute inset-0 bg-andean opacity-40" />
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="fade-up">
              <span className="section-label text-brand-earth">Identidad peruana</span>
              <h2 className="text-headline font-serif font-medium text-white mb-6">
                Las fibras de nuestra tierra, al servicio del bienestar global.
              </h2>
              <p className="font-sans text-white/70 font-normal text-lg leading-[1.75] max-w-[44ch]">
                Perú posee una tradición textil milenaria que ha inspirado a marcas de lujo globales. Llevamos esa herencia a un producto moderno y funcional, sin estridencias ni folclore.
              </p>
            </div>
            <div className="fade-up grid grid-cols-2 gap-4">
              <div className="aspect-square rounded-2xl overflow-hidden"><img src="https://images.unsplash.com/photo-1584985640708-2e86b20ceea9?auto=format&fit=crop&q=80&w=500" alt="" className="w-full h-full object-cover" /></div>
              <div className="aspect-square rounded-2xl overflow-hidden mt-8"><img src="https://images.unsplash.com/photo-1620127581566-6eb324a35cf9?auto=format&fit=crop&q=80&w=500" alt="" className="w-full h-full object-cover" /></div>
              <div className="col-span-2 bg-brand-earth/25 rounded-2xl p-8 flex items-center justify-center">
                <p className="font-serif text-white text-xl italic text-center">"Hecho en Perú, sentido en el mundo."</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-brand-sand text-center">
        <div className="container mx-auto px-6 max-w-xl">
          <h2 className="text-headline font-serif font-medium text-brand-ink mb-5">Elevemos juntos el estándar</h2>
          <p className="font-sans text-brand-ink/65 font-normal text-lg mb-10" style={{lineHeight:'1.75'}}>
            Contáctenos para conocer nuestras colecciones y desarrollar una línea personalizada para su marca.
          </p>
          <Link to="/contacto" className="btn-primary mx-auto">
            Explorar Colecciones <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePremium;
