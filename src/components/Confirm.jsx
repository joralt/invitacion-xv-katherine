import { motion } from "framer-motion"

export default function Confirm() {
  // Número de teléfono configurado con código de país (593) y sin el 0 inicial
  const numero = "593979641562" 
  const mensaje = encodeURIComponent(
    "Hola Katherine! Confirmo mi asistencia a tus XV años el 18 de abril 🎉"
  )

  return (
    <section className="relative bg-gradient-to-br from-navy via-navyMid to-[#3a5f82] py-20 px-6 sm:px-12 md:px-20 lg:px-32 overflow-hidden">
      <div className="absolute top-0 left-0 w-72 h-72 bg-blueSoft/5 rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blueSoft/5 rounded-full translate-x-1/3 translate-y-1/3 pointer-events-none" />

      <div className="relative max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0.5, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-50px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-[10px] tracking-[5px] uppercase text-blueSoft font-medium mb-4 border border-blueSoft/30 px-4 py-1.5 rounded-full">
            RSVP
          </span>
          <h2 className="font-serif text-5xl sm:text-6xl font-light italic text-cream mb-3 leading-tight">
            Confirmación
          </h2>
          <div className="flex items-center justify-center gap-3 my-6">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-blueSoft/50" />
            <span className="text-gold text-lg">✦</span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-blueSoft/50" />
          </div>
          <p className="text-sm sm:text-base text-blueSoft/80 leading-relaxed max-w-sm mx-auto mb-3">
            Tu presencia es el regalo más especial. Por favor confirma tu asistencia antes del
          </p>
          <p className="font-serif text-2xl sm:text-3xl italic text-cream mb-10">
            16 de abril de 2026
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0.6, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 mb-10 text-left grid grid-cols-1 sm:grid-cols-2 gap-5 backdrop-blur-sm"
        >
          <div className="flex gap-4 items-start">
            <span className="text-2xl mt-0.5">🗓️</span>
            <div>
              <p className="text-[10px] tracking-[3px] uppercase text-blueSoft/60 mb-1">Fecha</p>
              <p className="text-cream text-sm sm:text-base font-medium">18 de abril, 2026</p>
              <p className="text-blueSoft/70 text-xs mt-0.5">8:00 PM en adelante</p>
            </div>
          </div>
          <div className="flex gap-4 items-start">
            <span className="text-2xl mt-0.5">📍</span>
            <div>
              <p className="text-[10px] tracking-[3px] uppercase text-blueSoft/60 mb-1">Lugar</p>
              <p className="text-cream text-sm sm:text-base font-medium">Cantón La Maná</p>
              <p className="text-blueSoft/70 text-xs mt-0.5">El Carmen, Barrio El Masa</p>
            </div>
          </div>
          <div className="flex gap-4 items-start">
            <span className="text-2xl mt-0.5">👗</span>
            <div>
              <p className="text-[10px] tracking-[3px] uppercase text-blueSoft/60 mb-1">Vestimenta</p>
              <p className="text-cream text-sm sm:text-base font-medium">Formal Elegante</p>
              <p className="text-blueSoft/70 text-xs mt-0.5">Sugerencia opcional</p>
            </div>
          </div>
          <div className="flex gap-4 items-start">
            <span className="text-2xl mt-0.5">⏰</span>
            <div>
              <p className="text-[10px] tracking-[3px] uppercase text-blueSoft/60 mb-1">Confirmar antes del</p>
              <p className="text-cream text-sm sm:text-base font-medium">16 de abril, 2026</p>
              <p className="text-blueSoft/70 text-xs mt-0.5">Vía WhatsApp</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0.6, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-50px" }}
          transition={{ duration: 0.5 }}
        >
          <a
            href={`https://wa.me/${numero}?text=${mensaje}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 bg-cream text-navy px-10 sm:px-14 py-4 rounded-full text-xs sm:text-sm tracking-[2px] uppercase font-medium hover:bg-gold hover:text-white transition-all duration-300 shadow-lg hover:shadow-gold/30 hover:scale-105"
          >
            <span>💬</span> Confirmar por WhatsApp
          </a>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0.5 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
          className="text-[11px] text-blueSoft/60 mt-6 tracking-wide italic"
        >
          * Tu presencia hará que este día sea verdaderamente inolvidable
        </motion.p>
      </div>
    </section>
  )
}