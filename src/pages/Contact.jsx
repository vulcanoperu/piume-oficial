import React, { useState } from 'react';
import { MessageCircle, Mail, Phone, MapPin, Send, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { useFadeUp } from '../hooks/useGsap';
import clsx from 'clsx';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '', industry: '', message: '' });
  const s1 = useFadeUp({ stagger: 0.1 });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = e => { e.preventDefault(); setSubmitted(true); };

  return (
    <div className="bg-brand-white">

      {/* Hero */}
      <section className="pt-32 pb-20 bg-brand-nude-light relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-sand/30 rounded-l-[80px]" />
        <div className="container mx-auto px-6 max-w-7xl">
          <span className="section-label">Contacto institucional</span>
          <h1 className="text-[clamp(2.5rem,5.5vw,4.5rem)] font-light tracking-tighter text-brand-ink leading-[1.05] max-w-xl mb-6">
            El primer paso hacia una experiencia diferente.
          </h1>
          <p className="text-brand-ink/50 font-light text-lg max-w-[44ch]">
            Un asesor especializado le responde en menos de 24 horas hábiles.
          </p>
        </div>
      </section>

      {/* Main */}
      <section ref={s1} className="py-20">
        <div className="container mx-auto px-6 max-w-7xl grid lg:grid-cols-3 gap-16">

          {/* Info sidebar */}
          <div className="lg:col-span-1 space-y-10 fade-up">
            <div className="space-y-6">
              {[
                { icon: <Mail className="w-4 h-4 text-brand-earth" />, label: 'Correo', value: 'b2b@piume.com' },
                { icon: <Phone className="w-4 h-4 text-brand-earth" />, label: 'Teléfono & WhatsApp', value: '+51 987 654 321' },
                { icon: <MapPin className="w-4 h-4 text-brand-earth" />, label: 'Ubicación', value: 'Lima, Perú' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-9 h-9 bg-brand-earth/10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">{item.icon}</div>
                  <div>
                    <p className="text-[10px] text-brand-ink/35 uppercase tracking-label mb-0.5">{item.label}</p>
                    <p className="text-brand-ink font-light text-sm">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* WhatsApp */}
            <div className="bg-brand-nude-light rounded-2xl p-7 border border-brand-sand/60">
              <h3 className="font-medium text-brand-ink mb-2">¿Prefiere respuesta inmediata?</h3>
              <p className="text-brand-ink/50 text-sm font-light mb-6 leading-relaxed">
                Nuestro equipo atiende por WhatsApp en horario de oficina.
              </p>
              <a
                href="https://wa.me/51987654321?text=Hola,%20me%20interesa%20conocer%20más%20sobre%20Piume."
                target="_blank" rel="noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-[#25D366] text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-[#1ebe5d] transition-colors w-full"
              >
                <MessageCircle className="w-4 h-4" />
                Escribir por WhatsApp
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2 fade-up">
            {submitted ? (
              <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center py-20">
                <div className="w-16 h-16 bg-brand-earth/10 rounded-full flex items-center justify-center mb-7">
                  <Check className="w-7 h-7 text-brand-earth" />
                </div>
                <h2 className="text-2xl font-light tracking-tight text-brand-ink mb-3">¡Mensaje recibido!</h2>
                <p className="text-brand-ink/50 font-light max-w-[34ch] leading-relaxed">
                  Un asesor se pondrá en contacto en menos de 24 horas hábiles.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-brand-white border border-brand-sand rounded-[2rem] p-8 lg:p-12 shadow-[0_20px_40px_rgba(0,0,0,0.04)] space-y-7 relative">
                <h3 className="text-2xl font-serif text-brand-ink mb-1">Solicitar Cotización</h3>
                <p className="text-[14px] text-brand-ink/60 mb-6">Complete estos datos y un especialista le contactará hoy mismo.</p>
                
                <div className="grid md:grid-cols-2 gap-x-6 gap-y-7">
                  {[
                    { id: '1', name: 'name', label: 'Nombre Completo', placeholder: 'Ej. María Pérez', type: 'text', req: true },
                    { id: '2', name: 'company', label: 'Empresa', placeholder: 'Ej. Hotel San Antonio', type: 'text', req: true },
                    { id: '3', name: 'email', label: 'Correo Corporativo', placeholder: 'maria@empresahotelera.com', type: 'email', req: true },
                    { id: '4', name: 'phone', label: 'Teléfono Directo', placeholder: '+51 999 999 999', type: 'tel', req: false },
                  ].map(f => (
                    <div key={f.id}>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-brand-ink/70 mb-2.5 flex items-center gap-1.5">
                        {f.label} {f.req && <span className="text-brand-terracotta">*</span>}
                      </label>
                      <input
                        id={f.id} name={f.name} type={f.type} required={f.req}
                        value={form[f.name]} onChange={handleChange} placeholder={f.placeholder}
                        className="w-full bg-white border border-brand-sand/80 rounded-xl px-5 py-4 text-brand-ink text-[15px] focus:outline-none focus:ring-2 focus:ring-brand-earth/20 focus:border-brand-earth transition-all shadow-sm placeholder:text-brand-ink/25 font-sans"
                      />
                    </div>
                  ))}
                </div>

                {/* Intuitive Pill Selector for Industry */}
                <div className="pt-2">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-brand-ink/70 mb-3 flex items-center gap-1.5">
                     Industria de su empresa <span className="text-brand-terracotta">*</span>
                  </label>
                  <div className="flex flex-wrap gap-2.5">
                    {['Hotelería', 'Clínicas y Salud', 'Eventos Especiales', 'Spa y Bienestar', 'Retail', 'Otro'].map(ind => (
                      <button
                        key={ind} type="button"
                        onClick={() => setForm({ ...form, industry: ind })}
                        className={clsx(
                          "px-5 py-2.5 rounded-full text-[13px] font-semibold transition-all duration-300 border focus:outline-none",
                          form.industry === ind
                            ? "bg-brand-ink text-brand-white border-brand-ink shadow-md"
                            : "bg-white text-brand-ink/60 border-brand-sand hover:border-brand-earth hover:text-brand-ink hover:bg-brand-nude-light"
                        )}
                      >
                        {ind}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-brand-ink/70 mb-2.5 flex items-center gap-1.5">
                    Mensaje o Requerimiento <span className="text-brand-terracotta">*</span>
                  </label>
                  <textarea id="contact-message" name="message" required rows={4} value={form.message} onChange={handleChange}
                    placeholder="Cuéntenos sobre el volumen que busca, fechas estimadas, o tipo de personalización (Ejem: 'Necesito 500 pares con bordado dorado para diciembre')..."
                    className="w-full bg-white border border-brand-sand/80 rounded-xl px-5 py-4 text-brand-ink text-[15px] focus:outline-none focus:ring-2 focus:ring-brand-earth/20 focus:border-brand-earth transition-all shadow-sm placeholder:text-brand-ink/25 font-sans resize-none"
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-5 pt-4 border-t border-brand-earth/10">
                  <p className="text-[12px] text-brand-ink/40 font-sans max-w-[32ch] leading-relaxed">Sus datos son confidenciales y se usarán estrictamente para responder a su consulta corporativa.</p>
                  <button id="contact-submit" type="submit"
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-brand-terracotta text-white px-10 py-4 rounded-full text-[14px] font-bold tracking-wide hover:bg-brand-ink hover:-translate-y-0.5 transition-all duration-300 flex-shrink-0 shadow-lg group">
                    Enviar Solicitud
                    <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
