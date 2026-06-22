import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useHeroGsap, useFadeUp, gsap, ScrollTrigger } from '../hooks/useGsap';

/* ─── Hero Slider images ─────────────────────────────────────────────── */
const heroSlides = [
  {
    src: '/hero-slipper-edited.png',
    alt: 'Pantuflas premium Piume – elegancia en cada detalle',
    position: 'object-[0%_65%]',
    label: 'Premium',
  },
  {
    src: '/foto-pantuflas-hotel.png',
    alt: 'Pantuflas de hotel – hospitalidad de lujo',
    position: 'object-center',
    label: 'Hoteleras',
  },
  {
    src: '/slider-pantuflas-personalizadas.png',
    alt: 'Pantuflas personalizadas con branding corporativo',
    position: 'object-center',
    label: 'Personalizadas',
  },
  {
    src: '/slider-pantuflas-ecologicas.png',
    alt: 'Pantuflas ecológicas de algodón orgánico',
    position: 'object-center',
    label: 'Ecológicas',
  },
  {
    src: '/slider-pantuflas-spa.png',
    alt: 'Pantuflas premium con branding bordado para spa',
    position: 'object-center',
    label: 'Spa & Wellness',
  },
  {
    src: '/slider-pantuflas-clinicas.png',
    alt: 'Pantuflas descartables para clínicas y centros médicos',
    position: 'object-center',
    label: 'Clínicas',
  },
];

/* ─── Hero Slider component ──────────────────────────────────────────── */
const SLIDE_DURATION = 5000;

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev]       = useState(null);
  const [animating, setAnimating] = useState(false);
  const timerRef = useRef(null);

  const goTo = useCallback((idx) => {
    if (animating) return;
    setPrev(current);
    setCurrent(idx);
    setAnimating(true);
    setTimeout(() => {
      setPrev(null);
      setAnimating(false);
    }, 900);
  }, [current, animating]);

  const next = useCallback(() => {
    goTo((current + 1) % heroSlides.length);
  }, [current, goTo]);

  const prevSlide = useCallback(() => {
    goTo((current - 1 + heroSlides.length) % heroSlides.length);
  }, [current, goTo]);

  useEffect(() => {
    timerRef.current = setInterval(next, SLIDE_DURATION);
    return () => clearInterval(timerRef.current);
  }, [next]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft')  prevSlide();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, prevSlide]);

  return (
    <>
      <div className="absolute inset-0 w-full h-full">
        {heroSlides.map((slide, i) => {
          const isActive = i === current;
          const isPrev   = i === prev;
          return (
            <img
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              className={`absolute w-[110%] h-[115%] left-0 -top-[7.5%] object-cover pointer-events-none transition-opacity duration-[900ms] ease-in-out ${slide.position}
                ${isActive ? 'opacity-100 z-[2]' : isPrev ? 'opacity-0 z-[1]' : 'opacity-0 z-0'}`}
              style={{ transform: isActive ? 'scale(1.04)' : 'scale(1)', transition: 'opacity 900ms ease-in-out, transform 6000ms ease-in-out' }}
            />
          );
        })}
      </div>
      {/* Category label — top right */}
      <div className="absolute top-6 right-6 z-30">
        {heroSlides.map((slide, i) => (
          <span
            key={i}
            className={`block text-xs font-sans font-semibold uppercase tracking-widest px-3 py-1.5 rounded-full backdrop-blur-md border transition-all duration-500 ${
              i === current
                ? 'opacity-100 translate-y-0 bg-white/15 border-white/30 text-white'
                : 'opacity-0 translate-y-1 pointer-events-none absolute'
            }`}
          >
            {slide.label}
          </span>
        ))}
      </div>

      <button
        onClick={prevSlide}
        aria-label="Imagen anterior"
        className="absolute left-5 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-white/10 backdrop-blur-md border border-white/25 flex items-center justify-center text-white hover:bg-white/25 hover:scale-110 transition-all duration-200"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={next}
        aria-label="Imagen siguiente"
        className="absolute right-5 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-white/10 backdrop-blur-md border border-white/25 flex items-center justify-center text-white hover:bg-white/25 hover:scale-110 transition-all duration-200"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3">
        {heroSlides.map((slide, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Ir a ${slide.label}`}
            title={slide.label}
            className={`transition-all duration-300 rounded-full ${
              i === current
                ? 'w-7 h-2 bg-white'
                : 'w-2 h-2 bg-white/45 hover:bg-white/70'
            }`}
          />
        ))}
      </div>

      <div className="absolute bottom-0 left-0 w-full h-[2px] z-30 bg-white/10">
        <div
          key={current}
          className="h-full bg-brand-sand/80"
          style={{
            animation: `sliderProgress ${SLIDE_DURATION}ms linear forwards`,
          }}
        />
      </div>
    </>
  );
};

const industries = [
  { label: 'Hoteles',    path: '/industrias/hoteles',      img: '/foto-pantuflas-hotel.png' },
  { label: 'Clínicas',  path: '/industrias/clinicas',     img: 'https://images.unsplash.com/photo-1538108149393-cebb47ac0900?auto=format&fit=crop&q=80&w=800' },
  { label: 'Eventos',   path: '/industrias/eventos',      img: 'https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&q=80&w=800' },
  { label: 'Hogar & Spa', path: '/industrias/hogar-premium', img: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800' },
];

const propositions = [
  { num: '01', title: 'Materiales Selectos', body: 'Velour, terry 100% algodón y non-woven de alta densidad. Cada fibra elegida para comunicar calidad desde el primer tacto.' },
  { num: '02', title: 'Branding Preciso',    body: 'Bordado en relieve o estampado premium. Su identidad integrada en cada par de forma impecable.' },
  { num: '03', title: 'Logística Continua', body: 'Producción programada y abastecimiento sin interrupciones para su operación corporativa.' },
];

const Home = () => {
  const heroRef       = useHeroGsap();
  const aspirRef      = useRef(null);
  const aspirImgRef   = useRef(null);
  const industriesRef = useFadeUp({ stagger: 0.12 });
  const propRef       = useFadeUp({ stagger: 0.15, y: 30 });
  const ctaRef        = useFadeUp({ y: 20 });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(aspirImgRef.current, {
        yPercent: 15,
        ease: 'none',
        scrollTrigger: {
          trigger: aspirRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-brand-white">
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-end pb-24 overflow-hidden"
      >
        <HeroSlider />
        <div className="absolute inset-0 bg-gradient-to-tr from-black/85 via-black/40 to-transparent pointer-events-none z-10" />
        <div className="container mx-auto px-6 max-w-7xl w-full relative z-20">
          <div className="max-w-2xl">
            <span className="hero-badge badge bg-white/20 backdrop-blur-md text-white border border-white/30 mb-8 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
              Pantuflas de calidad hechas en Perú
            </span>
            <h1 className="hero-title text-[clamp(3.5rem,7vw,6rem)] font-serif font-medium text-white leading-[1.05] mb-6 drop-shadow-2xl">
              Detalles que<br />
              <span className="text-brand-terracotta italic font-semibold">elevan</span> la<br />
              experiencia.
            </h1>
            <p className="hero-sub mb-10 max-w-[46ch] text-white/95 text-xl font-light leading-relaxed drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
              Pantuflas corporativas de alta gama para hoteles, clínicas y eventos. Producción peruana, calidad global.
            </p>
            <div className="hero-cta flex flex-wrap gap-5 mt-2">
              <Link to="/contacto"
                className="group inline-flex items-center gap-2.5 bg-brand-ink text-white font-bold px-9 py-4 rounded-full hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(66,69,48,0.35)] transition-all duration-300 text-[13px] tracking-[0.1em] uppercase">
                <span>Ver modelos</span>
                <span className="bg-white/15 text-white rounded-full p-1.5 group-hover:bg-brand-terracotta transition-colors duration-300">
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-300" />
                </span>
              </Link>
              <Link to="/personalizacion"
                className="group inline-flex items-center gap-2.5 bg-brand-sand/10 backdrop-blur-md border border-brand-sand/40 text-brand-sand font-bold px-9 py-4 rounded-full hover:bg-brand-sand hover:text-brand-ink hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(235,223,205,0.15)] transition-all duration-300 text-[13px] tracking-[0.1em] uppercase">
                <span>Ver personalización</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section ref={industriesRef} className="py-32 bg-brand-white">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex items-end justify-between mb-16 fade-up">
            <div>
              <span className="section-label">Industrias</span>
              <h2 className="text-headline font-serif font-medium text-brand-ink">
                Diseñado para<br />su sector.
              </h2>
            </div>
            <Link to="/industrias/hoteles" className="hidden md:inline-flex items-center gap-2 font-sans text-sm text-brand-earth hover:text-brand-ink transition-colors font-medium">
              Ver todas <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {industries.map((ind) => (
              <Link key={ind.label} to={ind.path}
                className="fade-up group relative rounded-2xl overflow-hidden aspect-[3/4] block">
                <img src={ind.img} alt={ind.label} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-ink via-brand-ink/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-1 group-hover:translate-y-0 transition-transform duration-400">
                  <p className="font-serif text-white font-medium text-xl">{ind.label}</p>
                  <div className="flex items-center gap-1.5 font-sans text-brand-sand/70 text-xs mt-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span>Explorar</span> <ArrowUpRight className="w-3 h-3" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section ref={propRef} className="py-32 bg-brand-nude-light bg-andean">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-20 items-start">
            <div className="fade-up">
              <span className="section-label">Propuesta de valor</span>
              <h2 className="text-headline font-serif font-medium text-brand-ink mb-6">
                No vendemos insumos.<br />
                Proveemos una<br />
                <span className="text-brand-earth italic">sensación.</span>
              </h2>
              <p className="body-desc max-w-[42ch]">
                Cada empresa que nos elige comprende que el detalle textil define la percepción de calidad de sus clientes.
              </p>
            </div>
            <div className="space-y-8">
              {propositions.map((p) => (
                <div key={p.num} className="fade-up flex gap-8 items-start pb-8 border-b border-brand-sand last:border-0 last:pb-0">
                  <span className="font-sans text-4xl font-light text-brand-sand leading-none pt-1 flex-shrink-0">{p.num}</span>
                  <div>
                    <h3 className="font-serif text-xl font-medium text-brand-ink mb-2">{p.title}</h3>
                    <p className="body-muted">{p.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section ref={aspirRef} className="relative h-[60vh] overflow-hidden">
        <img
          ref={aspirImgRef}
          src="https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&q=80&w=2000"
          alt="Interior de hotel premium"
          className="absolute inset-0 w-full h-[120%] object-cover -top-[10%] pointer-events-none"
        />
        <div className="absolute inset-0 bg-brand-ink/55" />
        <div className="absolute inset-0 flex items-center justify-center text-center px-6">
          <h2 className="font-serif text-white text-[clamp(2rem,5vw,4rem)] font-medium max-w-2xl leading-tight">
            "El lujo reside en los detalles<br />que el huésped no espera."
          </h2>
        </div>
      </section>

      <section ref={ctaRef} className="py-32 bg-brand-ink text-center">
        <div className="container mx-auto px-6 max-w-2xl">
          <div className="fade-up">
            <span className="section-label text-brand-earth">Comience hoy</span>
            <h2 className="text-headline font-serif font-medium text-white mb-5">
              Eleve el estándar<br />de su marca.
            </h2>
            <p className="body-desc text-white/65 mb-10 max-w-[38ch] mx-auto" style={{lineHeight:'1.45'}}>
              Le enviamos un Sales Kit físico para que experimente la calidad antes de decidir.
            </p>
            <Link to="/contacto"
              className="inline-flex items-center gap-3 bg-brand-earth text-white px-10 py-4 rounded-full font-sans font-medium hover:bg-white hover:text-brand-ink transition-colors duration-300">
              Solicitar Sales Kit <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
