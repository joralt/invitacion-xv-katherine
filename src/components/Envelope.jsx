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
      className="fixed inset-0 z-[100] bg-cream flex flex-col items-center justify-center p-6 overflow-hidden"
    >
      {/* Fondo elegante para el sobre */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-0 left-0 w-64 h-64 bg-blueSoft/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-gold/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 text-center flex flex-col items-center">
        <span className="font-serif text-3xl sm:text-4xl italic text-navy mb-2">Katherine</span>
        <span className="text-[10px] tracking-[4px] uppercase text-blueSoft mb-10">Mis XV Años</span>

        {/* El Sobre clickeable */}
        <motion.div 
          onClick={onOpen}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative w-72 sm:w-80 h-48 sm:h-52 bg-[#d1dce5] shadow-2xl rounded-lg cursor-pointer flex flex-col items-center justify-center border border-white/50 group"
        >
          {/* Líneas simulando el sobre */}
          <div className="absolute top-0 left-0 w-full h-full border-[1.5px] border-[#a5bdcf] rounded-lg opacity-50" />
          <svg className="absolute inset-0 w-full h-full text-[#a5bdcf] opacity-50" preserveAspectRatio="none" viewBox="0 0 100 100">
            <path d="M0 0 L50 50 L100 0" fill="none" stroke="currentColor" strokeWidth="0.5" />
            <path d="M0 100 L50 50 L100 100" fill="none" stroke="currentColor" strokeWidth="0.5" />
          </svg>

          {/* Nombre del invitado */}
          <p className="font-serif text-2xl italic text-navy/80 z-10 px-4 text-center">
            {guestName}
          </p>
        </motion.div>

        {/* Indicador de click */}
        <motion.div 
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="mt-8 flex flex-col items-center gap-2 text-blueSoft"
        >
          <svg className="w-6 h-6 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
          </svg>
          <span className="text-xs uppercase tracking-[2px]">Toca para abrir</span>
        </motion.div>
      </div>
    </motion.div>
  )
}