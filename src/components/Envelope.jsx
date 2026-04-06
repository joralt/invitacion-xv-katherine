import { motion } from "framer-motion"

export default function Envelope({ onOpen }) {
  // Truco para leer el nombre desde el link (ej: ?invitado=Familia+Perez)
  const params = new URLSearchParams(window.location.search)
  const guestName = params.get("invitado") || "Nuestra Familia & Amigos"

  return (
    <motion.div 
      key="envelope"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.2, filter: "blur(10px)" }} // Animación brutal al abrir
      transition={{ duration: 1, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] bg-cream flex flex-col items-center justify-center p-4 sm:p-6 overflow-hidden"
    >
      {/* Fondo elegante para el sobre */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-0 left-0 w-64 h-64 md:w-80 md:h-80 lg:w-[400px] lg:h-[400px] bg-blueSoft/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-64 h-64 md:w-80 md:h-80 lg:w-[400px] lg:h-[400px] bg-gold/10 rounded-full blur-3xl" />
      </div>

      {/* Contenedor central adaptable */}
      <div className="relative z-10 text-center flex flex-col items-center justify-center w-full h-full max-h-screen">
        
        {/* Títulos (Ajustados para un tamaño perfecto en PC lg:text-6xl) */}
        <span className="font-serif text-4xl sm:text-5xl md:text-5xl lg:text-6xl landscape:text-3xl md:landscape:text-5xl lg:landscape:text-6xl italic text-navy mb-1 md:mb-3 leading-tight">
          Katherine
        </span>
        
        <span className="text-[10px] sm:text-xs md:text-xs lg:text-sm landscape:text-[9px] md:landscape:text-xs lg:landscape:text-sm tracking-[4px] md:tracking-[6px] uppercase text-blueSoft mb-6 sm:mb-10 md:mb-10 landscape:mb-4 md:landscape:mb-10">
          Mis XV Años
        </span>

        {/* El Sobre clickeable (NUEVO TAMAÑO PERFECTO md:400px y lg:480px) */}
        <motion.div 
          onClick={onOpen}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative w-[85%] max-w-[280px] sm:max-w-[340px] md:max-w-[400px] lg:max-w-[480px] landscape:max-w-[240px] md:landscape:max-w-[400px] lg:landscape:max-w-[480px] aspect-[3/2] bg-[#d1dce5] shadow-2xl rounded-lg cursor-pointer flex flex-col items-center justify-center border border-white/50 group shrink-0"
        >
          {/* Líneas simulando el sobre */}
          <div className="absolute top-0 left-0 w-full h-full border-[1.5px] border-[#a5bdcf] rounded-lg opacity-50" />
          <svg className="absolute inset-0 w-full h-full text-[#a5bdcf] opacity-50" preserveAspectRatio="none" viewBox="0 0 100 100">
            <path d="M0 0 L50 50 L100 0" fill="none" stroke="currentColor" strokeWidth="0.5" />
            <path d="M0 100 L50 50 L100 100" fill="none" stroke="currentColor" strokeWidth="0.5" />
          </svg>

          {/* Nombre del invitado */}
          <p className="font-serif text-xl sm:text-2xl md:text-2xl lg:text-3xl landscape:text-lg md:landscape:text-2xl lg:landscape:text-3xl italic text-navy/80 z-10 px-4 text-center line-clamp-2">
            {guestName}
          </p>
        </motion.div>

        {/* Indicador de click (Ajustado el espaciado y tamaño en PC) */}
        <motion.div 
          onClick={onOpen}
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="mt-6 sm:mt-8 md:mt-10 lg:mt-12 landscape:mt-3 md:landscape:mt-10 lg:landscape:mt-12 flex flex-col items-center gap-1 sm:gap-2 md:gap-2 text-blueSoft cursor-pointer hover:text-navy transition-colors shrink-0"
        >
          <svg className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 landscape:w-4 landscape:h-4 md:landscape:w-7 md:landscape:h-7 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
          </svg>
          <span className="text-[10px] sm:text-xs md:text-xs lg:text-sm landscape:text-[9px] md:landscape:text-xs lg:landscape:text-sm uppercase tracking-[2px] md:tracking-[3px]">
            Toca para abrir
          </span>
        </motion.div>

      </div>
    </motion.div>
  )
}