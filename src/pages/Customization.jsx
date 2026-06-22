import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Palette, Package, Scissors, Layers } from 'lucide-react';
import clsx from 'clsx';
import { useFadeUp } from '../hooks/useGsap';

const materials = [
  {
    id: 'velour', name: 'Velour', sub: 'Toque aterciopelado',
    body: 'Microfibra con textura suave y densa. Ideal para hoteles boutique y spas de primera categoría que buscan transmitir lujo desde el primer contacto.',
    attrs: ['Ultra suave al tacto', 'Alta durabilidad', 'Absorbe la humedad', 'Aspecto premium'],
    img: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&q=80&w=700',
  },
  {
    id: 'terry', name: 'Terry Algodón', sub: 'Esencia del bienestar',
    body: '100% algodón peinado de rizo. Alta absorción, suavidad y durabilidad. Estándar de hoteles 5 estrellas alrededor del mundo.',
    attrs: ['Algodón 100% natural', 'Alta absorción', 'Lavable y reutilizable', 'Certificable Oeko-Tex'],
    img: 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?auto=format&fit=crop&q=80&w=700',
  },
  {
    id: 'nonwoven', name: 'Non-Woven', sub: 'Elegancia descartable',
    body: 'Uso único en densidades 60–100gr. Apariencia nítida e impecable para clínicas y hospitalidad de alto volumen.',
    attrs: ['Uso único higiénico', 'Diversas densidades', 'Ligero y resistente', 'Blanco óptico o color'],
    img: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&q=80&w=700',
  },
];

const colorGroups = [
  {
    cat: 'Comerciales', desc: 'Disponibles sin mínimo especial.',
    colors: [{ n: 'Blanco Óptico', h: '#FAFAFA', border: true }, { n: 'Negro', h: '#1A1A1A' }, { n: 'Borgoña', h: '#7B1A1A' }, { n: 'Rosado Suave', h: '#F4C2C2' }]
  },
  {
    cat: 'Personalizados', desc: 'Desarrollados a medida con aprobación de muestra.',
    colors: [{ n: 'Nude Arena', h: '#E8D5C4' }, { n: 'Palo de Rosa', h: '#DBA39A' }, { n: 'Camel', h: '#C19A6B' }, { n: 'Gris Perla', h: '#D1CEC9' }]
  },
];

const Customization = () => {
  const [active, setActive] = useState('velour');
  const sel = materials.find(m => m.id === active);
  const s1 = useFadeUp({ stagger: 0.1 });
  const s2 = useFadeUp({ stagger: 0.12 });
  const s3 = useFadeUp({ stagger: 0.1 });
  const s4 = useFadeUp({ stagger: 0.1 });

  return (
    <div className="bg-brand-white">

      {/* Hero */}
      <section className="pt-32 pb-24 bg-brand-ink relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&q=80&w=2000')] opacity-10 bg-cover bg-center" />
        <div className="container mx-auto px-6 max-w-7xl text-center relative z-10">
          <span className="badge bg-brand-earth/20 border border-brand-earth/30 text-brand-sand mb-8">Sección Clave</span>
          <h1 className="text-[clamp(3rem,6.5vw,5.5rem)] font-serif font-medium text-white leading-[1.05] mb-6">
            Su marca. Su identidad.<br />
            <span className="text-brand-sand/80 italic">Nuestro oficio.</span>
          </h1>
          <p className="body-desc text-white/80 max-w-[44ch] mx-auto">
            Material, color, branding y empaque — todo personalizable al detalle.
          </p>
        </div>
      </section>

      {/* Materials */}
      <section ref={s1} className="py-28">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="fade-up mb-16">
            <span className="section-label">01 — Materiales</span>
            <h2 className="text-headline font-serif font-medium text-brand-ink">Seleccione el tacto de su marca</h2>
          </div>
          <div className="flex flex-col lg:flex-row gap-10 items-start">
            <div className="lg:w-1/3 space-y-3 fade-up">
              {materials.map(m => (
                <button key={m.id} onClick={() => setActive(m.id)}
                  className={clsx('w-full text-left p-6 rounded-2xl border transition-all duration-300',
                    active === m.id ? 'border-brand-earth bg-brand-sand/30 shadow-sm' : 'border-brand-sand/50 hover:border-brand-earth/30')}>
                  <p className={clsx('font-serif font-medium text-lg mb-0.5', active === m.id ? 'text-brand-ink' : 'text-brand-ink/60')}>{m.name}</p>
                  <p className="text-xs text-brand-earth uppercase tracking-label">{m.sub}</p>
                </button>
              ))}
            </div>
            <div key={active} className="lg:w-2/3 fade-up grid md:grid-cols-2 gap-8 items-center">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                <img src={sel.img} alt={sel.name} className="w-full h-full object-cover" />
              </div>
              <div>
                <h3 className="font-serif text-2xl font-medium text-brand-ink mb-3">{sel.name}</h3>
                <p className="body-desc mb-7">{sel.body}</p>
                <ul className="space-y-2.5">
                  {sel.attrs.map((a, i) => (
                    <li key={i} className="flex items-center gap-3 font-sans text-brand-ink/75 font-normal text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-earth flex-shrink-0" />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Colors */}
      <section ref={s2} className="py-28 bg-brand-nude-light">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="fade-up mb-16">
            <span className="section-label">02 — Colores</span>
            <h2 className="text-headline font-serif font-medium text-brand-ink">Colores que comunican</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-14 max-w-3xl fade-up">
            {colorGroups.map((g, gi) => (
              <div key={gi}>
                <div className="flex items-center gap-2 mb-1.5">
                  <Palette className="w-4 h-4 text-brand-earth" />
                  <h3 className="font-sans font-medium text-brand-ink">{g.cat}</h3>
                </div>
                <p className="font-sans text-brand-ink/55 text-sm mb-6">{g.desc}</p>
                <div className="grid grid-cols-4 gap-3">
                  {g.colors.map((c, ci) => (
                    <div key={ci} className="text-center">
                      <div className={clsx('w-full aspect-square rounded-xl mb-2 shadow-sm', c.border && 'border border-brand-sand')} style={{ backgroundColor: c.h }} />
                      <p className="font-sans text-[11px] text-brand-ink/55">{c.n}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Branding */}
      <section ref={s3} className="py-28">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="fade-up mb-16">
            <span className="section-label">03 — Branding</span>
            <h2 className="text-headline font-serif font-medium text-brand-ink">Su identidad en cada par</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl fade-up">
            {[
              { icon: <Scissors className="w-5 h-5 text-brand-earth" />, title: 'Bordado', sub: 'La técnica del lujo', body: 'Hilo en relieve sobre velour o terry. Para marcas que valoran la artesanía y la permanencia del detalle sobre el tejido.', note: 'Muestreo: 5–7 días hábiles' },
              { icon: <Layers className="w-5 h-5 text-brand-earth" />, title: 'Estampado', sub: 'Precisión fotográfica', body: 'Serigrafía o sublimación de alta definición para logotipos complejos o diseños con gradiente y múltiples colores.', note: 'Muestreo: 3–5 días hábiles' },
            ].map((item, i) => (
              <div key={i} className="p-8 border border-brand-sand/60 rounded-2xl hover:border-brand-earth/40 hover:shadow-md transition-all duration-400">
                <div className="w-11 h-11 bg-brand-earth/10 rounded-xl flex items-center justify-center mb-5">{item.icon}</div>
                <h3 className="font-serif text-xl font-medium text-brand-ink mb-0.5">{item.title}</h3>
                <p className="text-xs text-brand-earth uppercase tracking-label mb-4">{item.sub}</p>
                <p className="body-desc text-[0.9375rem] mb-5">{item.body}</p>
                <p className="font-sans text-xs text-brand-ink/35 italic border-t border-brand-sand pt-4">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packaging */}
      <section ref={s4} className="py-28 bg-brand-ink">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="fade-up mb-16">
            <span className="section-label text-brand-earth">04 — Empaque</span>
            <h2 className="text-headline font-serif font-medium text-white">La presentación es parte del producto</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl fade-up">
            {[
              { title: 'Individual Sellado', body: 'Bolsa OPP transparente o blanca con cierre de presión. Transmite higiene e integridad en el momento de entrega.', note: 'Estándar para hoteles y clínicas.' },
              { title: 'Presentación Premium', body: 'Caja rígida forrada, bolsa de organza o sobre kraft con lacre. Ideal para eventos y regalos corporativos de alto valor.', note: 'Disponible con branding en la caja.' },
            ].map((item, i) => (
              <div key={i} className="border border-white/10 rounded-2xl p-8 hover:border-brand-earth/40 transition-colors duration-300">
                <Package className="w-5 h-5 text-brand-earth mb-5" />
                <h3 className="font-serif text-xl font-medium text-white mb-3">{item.title}</h3>
                <p className="font-sans text-white/65 font-normal text-[1rem] leading-[1.75] mb-4">{item.body}</p>
                <p className="font-sans text-xs text-brand-earth italic">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-brand-sand text-center">
        <div className="container mx-auto px-6 max-w-xl">
          <h2 className="text-headline font-serif font-medium text-brand-ink mb-5">Diseñemos juntos</h2>
          <p className="font-sans text-brand-ink/65 font-normal text-lg mb-10" style={{lineHeight:'1.75'}}>
            Compártanos su brief. Le presentamos la solución exacta a su medida.
          </p>
          <Link to="/contacto" className="btn-primary mx-auto">
            Iniciar Personalización <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Customization;
