import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence, useInView } from "framer-motion"

export default function DressCode() {
  const [showGiftModal, setShowGiftModal] = useState(false)
  const [showBubble, setShowBubble] = useState(false)
  const [wasInView, setWasInView] = useState(false)

  const envelopeRef = useRef(null)
  const isInView = useInView(envelopeRef, { amount: 0.5 }) 
  const lastScrollY = useRef(0)
  const isScrollingDown = useRef(true)
  const ticking = useRef(false) 

  // 1. Detectar scroll general (Optimizado a 60fps)
  useEffect(() => {
    const handleScroll = () => {
      if (!ticking.current) {
        window.requestAnimationFrame(() => {
          isScrollingDown.current = window.scrollY > lastScrollY.current;
          lastScrollY.current = window.scrollY;
          ticking.current = false;
        });
        ticking.current = true;
      }
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // 2. Lógica inteligente de apertura automática
  useEffect(() => {
    if (isInView && !wasInView) {
      if (isScrollingDown.current) {
        setShowGiftModal(true)
        setShowBubble(false)
      } else {
        setShowBubble(true)
      }
    } else if (!isInView) {
      setShowBubble(false)
    }
    setWasInView(isInView)
  }, [isInView, wasInView])

  useEffect(() => {
    if (showGiftModal) setShowBubble(false)
  }, [showGiftModal])

  // 3. RECUPERADO: Lógica de CIERRE POR SCROLL general
  useEffect(() => {
    if (!showGiftModal) return;

    let isListening = false;
    
    const enableScrollClose = setTimeout(() => {
      isListening = true;
    }, 1000);

    const handleScrollToClose = () => {
      if (!isListening) return;
      isListening = false; 

      setShowGiftModal(false); 
      
      if (envelopeRef.current) {
        const y = envelopeRef.current.getBoundingClientRect().top + window.scrollY - 120;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    };

    window.addEventListener("wheel", handleScrollToClose, { passive: true });
    window.addEventListener("touchmove", handleScrollToClose, { passive: true });

    return () => {
      clearTimeout(enableScrollClose);
      window.removeEventListener("wheel", handleScrollToClose);
      window.removeEventListener("touchmove", handleScrollToClose);
    };
  }, [showGiftModal]);

  const lat = -0.93360
  const lng = -79.22379
  const churchMapsUrl = `https://maps.google.com/?q=${lat},${lng}`

  return (
    <section className="relative py-20 px-6 sm:px-12 md:px-20 lg:px-32 bg-gradient-to-b from-cream to-white overflow-hidden">
      
      {/* =========================================
          MODAL DE REGALOS (RESPONSIVO TOTAL CORREGIDO)
      ========================================= */}
      <AnimatePresence>
        {showGiftModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm cursor-pointer"
            onClick={() => setShowGiftModal(false)}
            style={{ willChange: "opacity" }}
          >
            {/* Contenedor Padre: Se hace ancho (max-w-2xl) en celular horizontal, pero vuelve a max-w-sm en PC (md:landscape) */}
            <motion.div 
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              className="relative flex items-center justify-center w-[88%] sm:w-full max-w-sm landscape:max-w-2xl md:landscape:max-w-sm"
              onClick={(e) => e.stopPropagation()} 
              style={{ willChange: "transform, opacity" }} 
            >
              
              {/* EFECTO RAYOS DORADOS */}
              <motion.div
                className="absolute z-[-1] pointer-events-none flex items-center justify-center opacity-80"
                style={{ 
                  width: "150vmin", 
                  height: "150vmin", 
                  maxWidth: "700px", 
                  maxHeight: "700px",
                  willChange: "transform" 
                }}
                animate={{ rotate: 360, scale: [1, 1.15, 1] }}
                transition={{
                  rotate: { duration: 25, ease: "linear", repeat: Infinity },
                  scale: { duration: 2.5, ease: "easeInOut", repeat: Infinity }
                }}
              >
                <svg viewBox="0 0 200 200" className="w-full h-full">
                  {Array.from({ length: 36 }).map((_, i) => (
                    <line
                      key={i} x1="100" y1="15" x2="100" y2="35"
                      stroke="#D4AF37" strokeWidth="2.5" strokeLinecap="round"
                      transform={`rotate(${i * 10} 100 100)`}
                    />
                  ))}
                </svg>
              </motion.div>

              {/* CAJA BLANCA */}
              <div 
                className="bg-white p-6 sm:p-10 landscape:p-4 md:landscape:p-10 rounded-3xl w-full text-center relative shadow-[0_0_50px_rgba(212,175,55,0.4)] flex flex-col items-center"
                onClick={() => setShowGiftModal(false)}
              >
                
                {/* Botón X */}
                <div className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 w-10 h-10 bg-navy text-white rounded-full flex items-center justify-center shadow-lg border-2 border-white z-50 hover:bg-gold hover:scale-110 transition-all cursor-pointer">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>

                <div className="w-12 h-12 sm:w-16 sm:h-16 landscape:w-10 landscape:h-10 md:landscape:w-16 md:landscape:h-16 mx-auto mb-3 sm:mb-4 landscape:mb-1 md:landscape:mb-4 bg-cream rounded-full flex items-center justify-center text-2xl sm:text-3xl landscape:text-xl md:landscape:text-3xl shadow-inner border border-gold/20 relative z-10">
                  ✉️
                </div>
                
                <h3 className="font-serif text-2xl sm:text-3xl landscape:text-xl md:landscape:text-3xl text-navy italic mb-2 landscape:mb-1 md:landscape:mb-2">Obsequios</h3>
                <div className="h-px w-12 sm:w-16 bg-gold/50 mx-auto mb-4 sm:mb-6 landscape:mb-2 md:landscape:mb-6" />

                <p className="text-xs sm:text-sm landscape:text-[11px] md:landscape:text-sm text-gray-600 mb-4 sm:mb-6 landscape:mb-2 md:landscape:mb-6 leading-relaxed px-2">
                  El mejor regalo para mí es tu presencia. Sin embargo, si deseas tener un detalle conmigo, puedes hacerlo a través de:
                </p>

                {/* CONTENEDOR DE REGALOS: Se pone lado a lado SOLO en celular horizontal */}
                <div className="w-full flex flex-col landscape:flex-row md:landscape:flex-col items-center justify-center gap-3 landscape:gap-4 md:landscape:gap-3">
                  
                  {/* Caja Lluvia de Sobres */}
                  <div className="bg-cream/50 rounded-xl p-4 sm:p-6 landscape:p-3 md:landscape:p-6 border border-blueSoft/10 relative z-10 w-full flex-1 flex flex-col justify-center">
                    <p className="font-serif text-2xl sm:text-3xl landscape:text-xl md:landscape:text-3xl italic text-navy mb-1 leading-tight">Lluvia de Sobres</p>
                    <p className="text-xs sm:text-base landscape:text-[10px] md:landscape:text-base text-gray-500 uppercase tracking-widest">(Sugerido: a partir de $20)</p>
                  </div>

                  <p className="text-base sm:text-lg landscape:text-xs md:landscape:text-lg text-gray-500 font-medium italic leading-none">
                    - y/o -
                  </p>

                  {/* Caja Regalo Sorpresa */}
                  <div className="bg-cream/50 rounded-xl p-4 sm:p-6 landscape:p-3 md:landscape:p-6 border border-blueSoft/10 relative z-10 w-full flex-1 flex items-center justify-center">
                    <p className="font-serif text-2xl sm:text-3xl landscape:text-xl md:landscape:text-3xl italic text-navy leading-tight">Regalo Sorpresa</p>
                  </div>

                </div>

                <p className="text-[10px] sm:text-xs landscape:text-[9px] md:landscape:text-xs text-gray-400 mt-4 landscape:mt-2 md:landscape:mt-4 w-full mx-auto">
                  * Habrá una mesa de regalos en la recepción.
                </p>

                {/* MENSAJE DE CIERRE ANIMADO */}
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 }} 
                  className="mt-6 landscape:mt-2 md:landscape:mt-6 text-[9px] sm:text-[10px] text-gray-400/80 uppercase tracking-[3px] flex items-center justify-center"
                >
                  <motion.div 
                    animate={{ y: [0, 4, 0] }} 
                    transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                    className="flex items-center gap-1"
                    style={{ willChange: "transform" }} 
                  >
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                    </svg>
                    Toca o desliza para cerrar
                  </motion.div>
                </motion.div>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>


      {/* Fondo decorativo principal */}
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-blueSoft/5 rounded-full -translate-x-1/2 translate-y-1/2 pointer-events-none" />
      <div className="absolute top-20 right-0 w-64 h-64 bg-gold/5 rounded-full translate-x-1/2 pointer-events-none" />

      <div className="relative max-w-2xl mx-auto flex flex-col items-center text-center">
        
        {/* =========================================
            SECCIÓN 1: EL SOBRE Y LOS PADRES
        ========================================= */}
        <motion.div 
          initial={{ opacity: 0.5, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 w-full flex flex-col items-center"
          style={{ willChange: "transform, opacity" }}
        >
          
          <div ref={envelopeRef} className="relative mb-12 flex flex-col items-center cursor-pointer group" onClick={() => setShowGiftModal(true)}>
            <AnimatePresence>
              {showBubble && !showGiftModal && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="absolute -top-12 bg-navy text-white px-4 py-2 rounded-full text-xs tracking-widest uppercase shadow-lg whitespace-nowrap z-10"
                  style={{ willChange: "transform, opacity" }}
                >
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                  >
                    ¡Abre el sobre!
                  </motion.div>
                  <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-navy rotate-45" />
                </motion.div>
              )}
            </AnimatePresence>

            <motion.div 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-24 h-24 sm:w-32 sm:h-32 bg-white rounded-full flex items-center justify-center shadow-lg border border-gold/30 relative overflow-hidden"
            >
              <motion.span 
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                className="text-5xl sm:text-7xl relative z-10"
                style={{ willChange: "transform" }}
              >
                ✉️
              </motion.span>
              <div className="absolute inset-0 bg-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
            <h3 className="font-serif text-xl sm:text-2xl text-navy italic mt-4">Mesa de Regalos</h3>
            <span className="text-[10px] tracking-[3px] uppercase text-gold font-medium mt-2 flex items-center gap-1">
              Ver detalles <span className="text-lg leading-none">›</span>
            </span>
          </div>

          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-12 bg-blueSoft/30" />
            <span className="text-gold text-lg">✦</span>
            <div className="h-px w-12 bg-blueSoft/30" />
          </div>

          <span className="text-[10px] tracking-[4px] uppercase text-blueSoft font-medium block mb-4">
            En compañía de mis padres
          </span>
          <h3 className="font-serif text-3xl sm:text-4xl text-navy font-light italic leading-tight">
            Wilfrido Cedeño
          </h3>
          <h3 className="font-serif text-3xl sm:text-4xl text-navy font-light italic leading-tight mb-8">
            & Isabel Altamirano
          </h3>

          <span className="text-[10px] tracking-[4px] uppercase text-blueSoft font-medium block mb-4">
            Y mi madrina
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl text-navy font-light italic">
            Emérita Altamirano
          </h3>
        </motion.div>

        {/* =========================================
            SECCIÓN 2: CEREMONIA RELIGIOSA
        ========================================= */}
        <motion.div 
          initial={{ opacity: 0.6, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl border border-silver p-8 sm:p-10 shadow-sm mb-16 w-full max-w-md relative overflow-hidden"
          style={{ willChange: "transform, opacity" }}
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
          
          <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-navy/5 flex items-center justify-center text-3xl">
            ⛪
          </div>
          <span className="text-[10px] tracking-[5px] uppercase text-gold font-medium block mb-2">
            La Bendición
          </span>
          <h3 className="font-serif text-4xl text-navy font-light italic mb-4">
            Ceremonia
          </h3>
          <p className="text-sm font-medium text-navy tracking-widest uppercase mb-2">
            7:00 PM
          </p>
          <p className="font-serif text-xl italic text-blueSoft leading-tight mb-1">
            Iglesia del Carmen
          </p>
          <p className="text-xs text-gray-400 mb-6">
            Venezuela, La Maná, Ecuador
          </p>

          <a
            href={churchMapsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-cream border border-gold/30 text-navy px-8 py-3 rounded-full text-xs tracking-[2px] uppercase font-medium hover:bg-gold hover:text-white transition-all duration-300 hover:scale-105 shadow-sm"
          >
            <span>📍</span> Cómo llegar
          </a>
        </motion.div>

        {/* =========================================
            SECCIÓN 3: CÓDIGO DE VESTIMENTA
        ========================================= */}
        <motion.div 
          initial={{ opacity: 0.5, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="w-full"
          style={{ willChange: "transform, opacity" }}
        >
          <span className="text-[10px] tracking-[5px] uppercase text-blue font-medium block mb-3">
            Sugerencia de Vestimenta
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-light italic text-navy leading-tight mb-5">
            Formal Elegante
          </h2>
          
          <p className="text-sm text-gray-500 leading-relaxed max-w-sm mx-auto">
            El código de vestimenta es una sugerencia. Para mí, el detalle más hermoso e importante será contar con tu valiosa presencia.
          </p>
          
          <div className="flex items-center justify-center gap-3 mt-8">
            <div className="h-px w-8 bg-gold/30" />
            <span className="text-gold/50 text-xs">✦</span>
            <div className="h-px w-8 bg-gold/30" />
          </div>
        </motion.div>

      </div>
    </section>
  )
}