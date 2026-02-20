import { useState, useEffect } from 'react';
import { Play, Info, Zap, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const slides = [
  {
    id: 1,
    type: 'CORE FEATURE',
    title: 'Acceso a Canales en Vivo',
    description: 'Sincronización de Feeds Dinámicos en Tiempo Real: Acceso a nodos de difusión global con latencia optimizada.',
    image: '/assets/live-channels.png', // Local image uploaded by user in public/assets/
    meta: ['Zero Latency', 'Global Nodes', 'Live Sync'],
    accent: 'text-primary'
  },
  {
    id: 2,
    type: 'CORE FEATURE',
    title: 'Contenido 4K / UHD',
    description: 'Renderizado de Alta Densidad: Soporte nativo para activos multimedia con resolución UHD y profundidad de color extendida.',
    image: '/assets/4kuhd.png', // Family watching modern TV
    meta: ['UHD Native', 'HDR10+', '120fps Ready'],
    accent: 'text-white'
  },
  {
    id: 3,
    type: 'CORE FEATURE',
    title: 'Estabilidad\n(Sin cortes)',
    description: 'Protocolo Anti-Freeze™ 9.8: Infraestructura con redundancia de red para garantizar un flujo ininterrumpido de datos.',
    image: '/assets/server.png', // Rack of neat ethernet cables
    meta: ['Anti-Freeze™', '99.9% Uptime', 'Dual Redundancy'],
    accent: 'text-primary'
  },
  {
    id: 4,
    type: 'CORE FEATURE',
    title: 'Guía de Programación (EPG)',
    description: 'Módulo de Metadatos Cronológicos: Interfaz avanzada para la monitorización de horarios y eventos de difusión.',
    image: '/assets/programacion.png', // Uploaded timeline EPG image
    meta: ['Smart EPG', 'Real-Time Updates', 'Chronological AI'],
    accent: 'text-white'
  }
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isGlitching, setIsGlitching] = useState(false);
  const [promoConfig, setPromoConfig] = useState(() => {
    const saved = localStorage.getItem('tandem_promo_config');
    return saved ? JSON.parse(saved) : {
      style: 1,
      label: 'OFERTA ANUAL LIMITADA',
      url: '#promo-checkout',
      text1: '¡Todo el Mundial en 4K!',
      text2: 'Aprovecha el Pack Completo.'
    };
  });

  useEffect(() => {
    const handleStorage = () => {
      const saved = localStorage.getItem('tandem_promo_config');
      if (saved) {
        setPromoConfig(JSON.parse(saved));
      }
    };

    // Listen for changes from other tabs/windows
    window.addEventListener('storage', handleStorage);

    // Run once on mount in case it changed while unmounted
    handleStorage();

    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      triggerGlitch();
      setTimeout(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }, 600); // Change slide mid-glitch
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  const triggerGlitch = () => {
    setIsGlitching(true);
    setTimeout(() => setIsGlitching(false), 1500); // Longer, more brutal glitch
  };

  const slide = slides[currentSlide];

  return (
    <section className="relative w-full h-screen min-h-[700px] flex items-center justify-center overflow-hidden bg-black">
      {/* CRT Scanlines - Constant */}
      <div className="crt-scanlines" />
      {/* CRT Phosphor RGB Sub-pixels - Constant */}
      <div className="crt-phosphor" />
      {/* VHS Tracking Line - Constant */}
      <div className="vhs-tracking" />
      {/* Screen Vignette (dark edges) - Constant */}
      <div className="crt-vignette" />
      {/* TV Static Noise - Constant */}
      <div className="tv-noise" />

      {/* Intense White Screen Flares during glitch */}
      {isGlitching && <div className="flash-active" />}

      {/* Background Image with CRT Flicker, Glitch, and Rapid Scaling */}
      <div className={`absolute inset-0 z-0 transition-transform duration-[8000ms] ease-linear scale-105 bg-continuous-glitch crt-screen ${isGlitching ? 'glitch-active glitch-shake bg-rapid-scale scale-110' : ''}`}>
        <div
          className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000"
          style={{ backgroundImage: `url(${slide.image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1400px] px-6 lg:px-12 pt-20">
        <AnimatePresence mode='wait'>
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, x: -20, filter: 'blur(10px)' }}
            animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, x: 20, filter: 'blur(10px)' }}
            transition={{ duration: 0.5 }}
            className="flex flex-col lg:flex-row items-center justify-between w-full gap-12 xl:gap-24"
          >
            <div className="flex flex-col items-start flex-1 w-full max-w-4xl">
              {/* Meta Tags - No Glitch */}
              <div className="flex items-center gap-3 mb-6">
                <span className={`px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] font-bold uppercase tracking-widest rounded-sm flex items-center gap-2`}>
                  <Zap className={`w-3 h-3 ${slide.accent}`} fill="currentColor" />
                  {slide.type}
                </span>
                {slide.meta.map((item, i) => (
                  <span key={i} className="px-3 py-1 bg-black/40 text-gray-300 text-[10px] font-bold uppercase tracking-widest rounded-sm border border-white/5">
                    {item}
                  </span>
                ))}
              </div>

              {/* Title - With Glitch Shake */}
              <h1 className={`text-6xl md:text-8xl lg:text-9xl font-display font-black text-white leading-[0.85] tracking-tighter mb-8 drop-shadow-2xl uppercase max-w-5xl ${isGlitching ? 'glitch-shake' : ''}`}>
                {slide.title.split('\n').map((line, i) => (
                  <span key={i} className="block">{line}</span>
                ))}
              </h1>

              {/* Description - No Glitch */}
              <p className="text-lg md:text-xl text-gray-300 max-w-2xl mb-10 leading-relaxed font-light border-l-2 border-primary/50 pl-6">
                {slide.description}
              </p>

              {/* Buttons - No Glitch */}
              <div className="flex flex-wrap gap-4 mt-8">
                <button className="bg-primary hover:bg-primary-hover text-white h-14 px-8 rounded text-lg font-bold flex items-center gap-3 transition-all shadow-[0_0_20px_-5px_rgba(229,9,20,0.6)] hover:scale-105 active:scale-95 group">
                  <Download className="w-6 h-6 group-hover:translate-y-1 transition-transform" />
                  Download Now
                </button>
                <button className="bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 text-white h-14 px-8 rounded text-lg font-bold flex items-center gap-3 transition-all hover:scale-105 active:scale-95 hover:border-white/30">
                  <Info className="w-6 h-6" />
                  More Info
                </button>
              </div>
            </div>

            {/* Dynamic Promo Banner - Side aligned vertically */}
            <div className="hidden lg:flex flex-col shrink-0 w-full max-w-[320px] transition-all duration-500">
              {promoConfig.style === 1 && (
                <a href={promoConfig.url} className="bg-gradient-to-b from-primary to-primary-hover p-[1px] rounded-xl shadow-[0_10px_30px_-10px_rgba(229,9,20,0.5)] hover:shadow-[0_15px_40px_-5px_rgba(229,9,20,0.8)] transition-all cursor-pointer group hover:-translate-y-1 w-full flex flex-col justify-center">
                  <div className="bg-[#150202] px-6 py-8 rounded-xl flex flex-col items-center text-center border border-primary/30 group-hover:bg-[#2a0404] transition-colors h-full justify-center">
                    <span className="text-primary font-extrabold text-[10px] uppercase tracking-widest mb-4 group-hover:text-white transition-colors flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse group-hover:bg-white"></span>
                      {promoConfig.label}
                    </span>
                    <h4 className="text-white font-black text-3xl leading-tight mb-3">
                      {promoConfig.text1}
                    </h4>
                    <p className="text-gray-400 font-normal text-sm group-hover:text-gray-300 transition-colors">
                      {promoConfig.text2}
                    </p>
                  </div>
                </a>
              )}

              {promoConfig.style === 2 && (
                <a href={promoConfig.url} className="bg-primary hover:bg-primary-hover p-8 rounded-xl shadow-[0_15px_40px_-5px_rgba(229,9,20,0.6)] transition-all cursor-pointer group border border-white/20 w-full flex flex-col items-center text-center hover:-translate-y-1">
                  <span className="bg-black/80 px-3 py-1.5 rounded text-white font-black text-[10px] uppercase tracking-widest mb-6 flex items-center gap-2 border border-white/10 group-hover:bg-white group-hover:text-black transition-colors">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                    {promoConfig.label}
                  </span>
                  <div className="bg-black/20 p-4 rounded-lg mb-6 w-full border border-black/10">
                    <h3 className="text-white font-black text-3xl leading-none uppercase drop-shadow-md">
                      {promoConfig.text1}
                    </h3>
                  </div>
                  <p className="text-white/90 font-medium text-base mb-8">
                    {promoConfig.text2}
                  </p>
                  <span className="bg-white text-black text-sm font-bold uppercase tracking-widest px-8 py-3 rounded-lg group-hover:bg-black group-hover:text-white transition-colors shadow-lg w-full">Suscribirse Ahora</span>
                </a>
              )}

            </div>
          </motion.div>
        </AnimatePresence>

        {/* Slide Indicators - No Glitch */}
        <div className="absolute bottom-10 right-6 md:right-0 flex gap-2">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => {
                triggerGlitch();
                setTimeout(() => setCurrentSlide(idx), 300);
              }}
              className={`h-1 transition-all duration-300 ${currentSlide === idx ? 'w-8 bg-primary' : 'w-4 bg-white/20 hover:bg-white/40'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
