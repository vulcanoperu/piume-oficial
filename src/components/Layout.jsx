import React, { useState, useEffect, useRef } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, MessageCircle, ArrowUpRight } from 'lucide-react';
import clsx from 'clsx';
import { AnimatePresence, motion } from 'framer-motion';

/* ─── Nav data ─────────────────────────────────────────── */
const navLinks = [
  { name: 'Industrias', dropdown: [
    { name: 'Hoteles',     path: '/industrias/hoteles',      desc: 'Hospitalidad 5 estrellas',   img: '/foto-pantuflas-hotel.png' },
    { name: 'Clínicas',   path: '/industrias/clinicas',     desc: 'Higiene & confort',          img: 'https://images.unsplash.com/photo-1538108149393-cebb47ac0900?auto=format&fit=crop&q=80&w=400' },
    { name: 'Eventos',    path: '/industrias/eventos',      desc: 'Cada ocasión, perfecta',     img: 'https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&q=80&w=400' },
    { name: 'Hogar & Spa',path: '/industrias/hogar-premium',desc: 'Lujo en cada detalle',       img: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=400' },
  ]},
  { name: 'Personalización', path: '/personalizacion' },
  { name: 'Proceso',         path: '/proceso' },
  { name: 'La Empresa',      path: '/empresa' },
  { name: 'Contacto',        path: '/contacto' },
];

/* ─── Full-width submenu (same glass as navbar) ───────── */
const MegaMenu = ({ items, onEnter, onLeave }) => (
  <motion.div
    initial={{ opacity: 0, y: -8 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -6 }}
    transition={{ duration: 0.2, ease: 'easeOut' }}
    onMouseEnter={onEnter}
    onMouseLeave={onLeave}
    className="fixed left-0 right-0 top-[80px] z-40 bg-brand-dark/10 backdrop-blur-xl"
  >
    {/* Subtle dark gloss */}
    <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/5 to-transparent" />

    <div className="container mx-auto px-6 max-w-7xl py-3 relative">
      <div className="flex items-center justify-center gap-1">
        {items.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className="group flex items-center gap-1.5 px-4 py-2 text-[14px] font-sans font-semibold text-white hover:text-brand-sand transition-colors duration-200 whitespace-nowrap"
          >
            {item.name}
            <ArrowUpRight className="w-4 h-4 text-white/50 group-hover:text-brand-sand transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        ))}
      </div>
    </div>
  </motion.div>
);

/* ─── Layout ────────────────────────────────────────────── */
const Layout = () => {
  const [scrolled, setScrolled]         = useState(false);
  const [menuOpen, setMenuOpen]         = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const location  = useLocation();
  const isHome    = location.pathname === '/';
  const isTransparent = isHome && !scrolled;
  const dropdownTimer = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); setOpenDropdown(null); }, [location.pathname]);

  const handleMouseEnter = (name) => {
    clearTimeout(dropdownTimer.current);
    setOpenDropdown(name);
  };
  const handleMouseLeave = () => {
    dropdownTimer.current = setTimeout(() => setOpenDropdown(null), 150);
  };

  const activeMegaLink = navLinks.find(l => l.name === openDropdown && l.dropdown);

  return (
    <div className="flex flex-col min-h-screen">

      {/* ── NAV ─────────────────────────────────────────────── */}
      <header
        className={clsx(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          isTransparent
            ? 'bg-brand-dark/5 backdrop-blur-sm'
            : 'bg-brand-dark/20 backdrop-blur-lg'
        )}
      >
        {/* Gloss highlight */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/5 to-transparent" />

        {/* Row */}
        <div className="container mx-auto px-6 max-w-7xl h-[80px] flex items-center justify-between gap-8 relative">

          {/* Text Logo */}
          <Link to="/" className="flex-shrink-0 group flex items-center">
            <span className={clsx(
              'font-serif text-[34px] tracking-[0.15em] font-bold transition-colors duration-500',
              isTransparent ? 'text-white' : 'text-white shadow-sm'
            )}>
              PIUME
            </span>
          </Link>

          {/* Desktop nav — centered */}
          <nav className="hidden lg:flex flex-1 items-center justify-center gap-1">
            {navLinks.map((link) =>
              link.dropdown ? (
                <div
                  key={link.name}
                  className="relative"
                  onMouseEnter={() => handleMouseEnter(link.name)}
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    className={clsx(
                      'flex items-center gap-1.5 px-4 py-2 text-[14px] font-sans font-bold tracking-wide uppercase transition-all duration-200',
                      isTransparent
                        ? 'text-white/90 hover:text-white'
                        : openDropdown === link.name
                          ? 'text-white'
                          : 'text-white/90 hover:text-white'
                    )}
                  >
                    {link.name}
                    <ChevronDown className={clsx(
                      'w-3.5 h-3.5 transition-transform duration-300',
                      openDropdown === link.name ? 'rotate-180' : ''
                    )} />
                  </button>
                </div>
              ) : (
                <Link
                  key={link.name}
                  to={link.path}
                  className={clsx(
                    'relative px-4 py-2 text-[14px] font-sans font-bold tracking-wide uppercase transition-all duration-200 group',
                    isTransparent
                      ? 'text-white/90 hover:text-white'
                      : location.pathname === link.path
                        ? 'text-white'
                        : 'text-white/90 hover:text-white'
                  )}
                >
                  {link.name}
                  {location.pathname === link.path && !isTransparent && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-white" />
                  )}
                </Link>
              )
            )}
          </nav>

          {/* Right: CTA + toggle */}
          <div className="flex items-center gap-3 flex-shrink-0">
            {/* CTA pill */}
            <Link
              to="/contacto"
              className={clsx(
                'hidden lg:inline-flex items-center gap-2.5 px-8 py-3.5 border rounded-[2rem] text-[15px] font-sans font-bold tracking-widest uppercase transition-all duration-300 group',
                isTransparent
                  ? 'border-white/50 text-white hover:bg-white/10'
                  : 'border-white text-white hover:bg-white hover:text-brand-ink'
              )}
            >
              Cotizar
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-[2px] group-hover:-translate-y-[2px] transition-transform duration-200" />
            </Link>

            {/* Mobile toggle */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menú"
              className={clsx(
                'lg:hidden w-10 h-10 flex items-center justify-center transition-all duration-200',
                isTransparent ? 'text-white/90 hover:text-white' : 'text-white/90 hover:text-white'
              )}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* ── SUBMENU full-width ────────────────────────────── */}
      <AnimatePresence>
        {openDropdown && (() => {
          const link = navLinks.find(l => l.name === openDropdown && l.dropdown);
          return link ? (
            <MegaMenu
              items={link.dropdown}
              onEnter={() => handleMouseEnter(openDropdown)}
              onLeave={handleMouseLeave}
            />
          ) : null;
        })()}
      </AnimatePresence>

      {/* ── MOBILE MENU ─────────────────────────────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-40 bg-brand-ink/50 backdrop-blur-sm"
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 32 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-[80vw] max-w-sm bg-brand-white flex flex-col shadow-2xl overflow-y-auto"
            >
              <div className="flex items-center justify-between px-7 pt-7 pb-6 border-b border-brand-sand/60">
                <span className="font-serif text-[26px] tracking-[0.15em] font-bold text-gray-800">
                  PIUME
                </span>
                <button onClick={() => setMenuOpen(false)}
                  className="w-9 h-9 flex items-center justify-center text-gray-500 hover:text-gray-900 transition-colors">
                  <X size={18} />
                </button>
              </div>

              <nav className="flex-1 px-6 py-8 space-y-1">
                {navLinks.map((link) => (
                  <div key={link.name}>
                    {link.dropdown ? (
                      <div>
                        <p className="px-4 py-2.5 text-[11px] font-bold uppercase tracking-label text-gray-400 mb-1">
                          {link.name}
                        </p>
                        <div className="space-y-0.5 mb-4">
                          {link.dropdown.map((sub) => (
                            <Link key={sub.path} to={sub.path}
                              className="flex items-center gap-3 px-4 py-2.5 text-gray-500 hover:text-gray-900 transition-colors">
                              <span className="font-sans text-[15px] font-medium">{sub.name}</span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <Link to={link.path}
                        className={clsx(
                          'flex items-center px-4 py-2.5 font-sans text-[15px] font-medium transition-colors',
                          location.pathname === link.path
                            ? 'text-gray-800'
                            : 'text-gray-500 hover:text-gray-900'
                        )}>
                        {link.name}
                      </Link>
                    )}
                  </div>
                ))}
              </nav>

              <div className="px-6 pb-8 space-y-3 border-t border-brand-sand/60 pt-6">
                <Link to="/contacto"
                  className="flex items-center justify-center gap-2 bg-brand-ink text-white rounded-xl py-3.5 font-sans text-sm font-bold hover:bg-brand-terracotta transition-colors">
                  Solicitar Cotización <ArrowUpRight className="w-4 h-4" />
                </Link>
                <a href="https://wa.me/51987654321" target="_blank" rel="noreferrer"
                  className="flex items-center justify-center gap-2 border border-brand-sand rounded-xl py-3.5 font-sans text-sm font-medium text-brand-ink/70 hover:border-brand-earth transition-colors">
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  WhatsApp
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── MAIN ────────────────────────────────────────────── */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* ── FOOTER ──────────────────────────────────────────── */}
      <footer className="bg-brand-dark text-brand-sand/60 pt-20 pb-10">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

            <div className="space-y-5">
              <Link to="/" className="flex flex-col">
                <span className="font-serif text-[36px] tracking-[0.15em] font-semibold text-brand-sand/90 hover:text-white transition-colors">
                  PIUME
                </span>
              </Link>
              <p className="font-sans text-sm font-normal text-brand-sand/50 max-w-[28ch]" style={{lineHeight:'1.45'}}>
                Pantuflas corporativas de alta calidad para instituciones exigentes.
              </p>
            </div>

            <div>
              <p className="font-sans text-xs uppercase tracking-label text-brand-sand/40 mb-5">Industrias</p>
              <ul className="space-y-3 font-sans text-sm font-normal">
                {[['hoteles','Hoteles'],['clinicas','Clínicas'],['eventos','Eventos'],['hogar-premium','Hogar & Spa']].map(([slug, label]) => (
                  <li key={slug}>
                    <Link to={`/industrias/${slug}`} className="hover:text-brand-earth transition-colors">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-sans text-xs uppercase tracking-label text-brand-sand/40 mb-5">La Marca</p>
              <ul className="space-y-3 font-sans text-sm font-normal">
                {[['Personalización','/personalizacion'],['Proceso B2B','/proceso'],['La Empresa','/empresa'],['Contacto','/contacto']].map(([n,p]) => (
                  <li key={n}><Link to={p} className="hover:text-brand-earth transition-colors">{n}</Link></li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-sans text-xs uppercase tracking-label text-brand-sand/40 mb-5">Contacto</p>
              <ul className="space-y-3 font-sans text-sm font-normal mb-7">
                <li>b2b@piume.com</li>
                <li>+51 987 654 321</li>
                <li>Lima, Perú</li>
              </ul>
              <a href="https://wa.me/51987654321" target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 font-sans text-sm text-brand-earth hover:text-white transition-colors font-medium">
                <MessageCircle className="w-4 h-4" />
                WhatsApp institucional
              </a>
            </div>
          </div>

          <div className="pt-8 border-t border-brand-sand/10 flex flex-col md:flex-row justify-between items-center gap-4 font-sans text-xs text-brand-sand/30">
            <p>&copy; {new Date().getFullYear()} Piume Confort. Todos los derechos reservados.</p>
            <div className="flex gap-6">
              <span>Términos Comerciales</span>
              <span>Privacidad</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
