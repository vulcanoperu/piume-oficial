import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Award, Target } from 'lucide-react';
import { useFadeUp } from '../hooks/useGsap';

const About = () => {
  const s1 = useFadeUp({ stagger: 0.12 });
  const s2 = useFadeUp({ stagger: 0.1 });

  return (
    <div className="bg-brand-white">

      {/* Hero */}
      <section className="pt-32 pb-0">
        <div className="container mx-auto px-6 max-w-7xl mb-16">
          <span className="section-label">Quiénes somos</span>
          <h1 className="text-[clamp(3rem,6.5vw,5.5rem)] font-serif font-medium text-brand-ink leading-[1.05] max-w-2xl mb-6">
            Una empresa peruana<br />con <span className="text-brand-earth italic">visión</span> latinoamericana.
          </h1>
          <p className="body-desc max-w-[48ch]">
            Nacimos en Lima con una convicción: los detalles textiles de más alta calidad no deberían importarse. Perú tiene la materia prima, el oficio y el talento para liderar este segmento.
          </p>
        </div>
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="aspect-[21/8] rounded-3xl overflow-hidden shadow-xl relative">
            <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=2000" alt="Lima, Perú" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-ink/70 via-transparent to-transparent flex items-end p-14">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="w-4 h-4 text-brand-earth" />
                  <span className="font-sans text-brand-sand/70 text-sm">Lima, Perú</span>
                </div>
                <p className="font-serif text-white text-2xl font-medium">Desde los Andes al mundo.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats + Story */}
      <section ref={s1} className="py-28">
        <div className="container mx-auto px-6 max-w-7xl grid lg:grid-cols-2 gap-20 items-center">
          <div className="fade-up">
            <span className="section-label">Nuestra historia</span>
            <h2 className="text-headline font-serif font-medium text-brand-ink mb-7">
              El detalle que nadie notaba, pero todos sentían.
            </h2>
            <div className="space-y-5">
              <p className="body-desc">
                Piume Confort nació al observar que los hoteles más exigentes del país importaban sus amenities textiles cuando podían tenerlos mejor hechos localmente, con mayor calidad.
              </p>
              <p className="body-desc">
                Iniciamos con hoteles en Lima. Hoy proveemos a clientes en Perú, Chile, Colombia y Ecuador, con la convicción de que el textil peruano puede estar en los mejores establecimientos de Latinoamérica.
              </p>
            </div>
          </div>
          <div className="fade-up grid grid-cols-2 gap-4">
            {[['8+', 'Años de Especialidad'], ['120+', 'Clientes Corporativos'], ['5', 'Países'], ['100%', 'Producción Local']].map(([n, l], i) => (
              <div key={i} className="aspect-square bg-brand-nude-light rounded-2xl flex flex-col items-center justify-center text-center p-6">
                <p className="font-serif text-4xl font-medium text-brand-earth mb-1">{n}</p>
                <p className="font-sans text-xs text-brand-ink/50 uppercase tracking-label">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section ref={s2} className="py-28 bg-brand-nude-light">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="fade-up mb-16">
            <span className="section-label">Enfoque peruano</span>
            <h2 className="text-headline font-serif font-medium text-brand-ink max-w-xl">
              Nuestra peruanidad es la razón de nuestra calidad.
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6 fade-up">
            {[
              { icon: <Award className="w-5 h-5 text-brand-earth" />, title: 'Fibras Selectas', body: 'Acceso directo a las mejores materias primas textiles de Sudamérica. Algodón tangüis y fibras naturales de primera categoría.' },
              { icon: <MapPin className="w-5 h-5 text-brand-earth" />, title: 'Producción Nacional', body: 'Todo se produce en Perú. Control de calidad estricto y visitas de planta disponibles para nuestros clientes institucionales.' },
              { icon: <Target className="w-5 h-5 text-brand-earth" />, title: 'Visión Global', body: 'Exportamos con los mismos estándares que exigimos localmente. El objetivo: ser el referente latinoamericano en este segmento.' },
            ].map((v, i) => (
              <div key={i} className="bg-brand-white p-9 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300">
                <div className="w-11 h-11 bg-brand-earth/10 rounded-xl flex items-center justify-center mb-6">{v.icon}</div>
                <h3 className="font-serif text-xl font-medium text-brand-ink mb-3">{v.title}</h3>
                <p className="body-desc">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="py-28 bg-brand-ink relative overflow-hidden">
        <div className="absolute inset-0 bg-andean opacity-30" />
        <div className="container mx-auto px-6 max-w-3xl relative z-10 text-center">
          <span className="section-label text-brand-earth">Nuestra visión</span>
          <blockquote className="font-serif text-[clamp(1.5rem,3.5vw,2.5rem)] font-medium text-white leading-snug italic mb-10">
            "Ser el referente latinoamericano en textiles de hospitalidad premium, llevando la excelencia del textil peruano a las mejores instituciones del continente."
          </blockquote>
          <p className="font-sans text-white/30 text-xs uppercase tracking-label">Piume Confort — Lima, Perú</p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-brand-sand text-center">
        <div className="container mx-auto px-6 max-w-xl">
          <h2 className="text-headline font-serif font-medium text-brand-ink mb-5">Construyamos algo juntos</h2>
          <p className="font-sans text-brand-ink/65 font-normal text-lg mb-10" style={{lineHeight:'1.75'}}>
            Conózcanos virtualmente o en nuestras instalaciones en Lima. Le mostramos nuestras colecciones.
          </p>
          <Link to="/contacto" className="btn-primary mx-auto">
            Agendar Reunión <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
