import { motion } from "framer-motion"

export default function ThankYou() {
  // Función para hacer scroll suave al inicio
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <section className="relative bg-gradient-to-b from-navy via-navyMid to-[#1a2535] py-28 px-6 sm:px-12 md:px-20 overflow-hidden text-center">
      {/* Fondos decorativos */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-blueSoft/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold/5 rounded-full -translate-x-1/2 translate-y-1/2 blur-2xl" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue/10 rounded-full translate-x-1/2 translate-y-1/2 blur-2xl" />
      </div>

      <div className="relative max-w-xl mx-auto flex flex-col items-center">
        
        {/* Animación sutil (opacity de 0.5 a 1, no desde 0) */}
        <motion.div 
          initial={{ opacity: 0.5, width: "80%" }}
          whileInView={{ opacity: 1, width: "100%" }}
          viewport={{ once: false, margin: "-50px" }}
          transition={{ duration: 0.8 }}
          className="flex items-center justify-center gap-4 mb-10 w-full"
        >
          <div className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-gold/40" />
          <span className="text-gold text-2xl">✦</span>
          <div className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-gold/40" />
        </motion.div>

        <motion.span 
          initial={{ opacity: 0.4, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
          className="text-[10px] tracking-[5px] uppercase text-blueSoft/70 font-medium block mb-6"
        >
          Con todo mi cariño
        </motion.span>

        <motion.h2 
          initial={{ opacity: 0.5, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="font-serif text-7xl sm:text-8xl md:text-9xl font-light italic text-cream leading-none mb-4"
        >
          Gracias
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0.4 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8 }}
          className="font-serif text-xl sm:text-2xl italic text-gold mb-8 tracking-wide"
        >
          — Katherine Nahomy
        </motion.p>

        <motion.div 
          initial={{ opacity: 0.4 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-center gap-3 mb-8"
        >
          <div className="h-px w-8 bg-blueSoft/30" />
          <span className="text-blueSoft/40 text-xs">✦</span>
          <div className="h-px w-8 bg-blueSoft/30" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0.5, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-sm sm:text-base text-blueSoft/70 leading-relaxed max-w-sm mx-auto mb-6">
            Poder contar con tu presencia en este día tan especial hace que cada momento sea aún más mágico e inolvidable.
          </p>
          <p className="text-sm text-blueSoft/50 leading-relaxed max-w-xs mx-auto mb-14 font-light italic font-serif">
            "Los sueños se cumplen cuando los rodeamos de las personas que amamos."
          </p>
          
          <div className="inline-block border border-blueSoft/20 rounded-2xl px-8 py-4 bg-white/5 backdrop-blur-sm">
            <p className="text-[9px] tracking-[4px] uppercase text-blueSoft/50 mb-1">
              Nos vemos el
            </p>
            <p className="font-serif text-2xl sm:text-3xl font-light italic text-cream">
              18 de Abril, 2026
            </p>
          </div>
        </motion.div>

        {/* BOTÓN VOLVER ARRIBA */}
        <motion.button
          onClick={scrollToTop}
          initial={{ opacity: 0.3, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          whileHover={{ scale: 1.1, backgroundColor: "rgba(201,168,76,0.2)" }}
          whileTap={{ scale: 0.9 }}
          className="mt-20 w-14 h-14 rounded-full border border-gold/40 flex items-center justify-center bg-transparent text-gold transition-colors shadow-[0_0_15px_rgba(201,168,76,0.1)] group cursor-pointer"
        >
          <svg className="w-6 h-6 group-hover:-translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </motion.button>

      </div>
    </section>
  )
}