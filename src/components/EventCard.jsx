import { motion } from "framer-motion"

export default function EventCard() {
  // Coordenadas actualizadas
  const lat = -0.931904
  const lng = -79.223955
  // Enlace oficial universal de Google Maps
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`

  return (
    <section className="relative py-20 px-6 sm:px-12 md:px-20 lg:px-32 bg-cream overflow-hidden">

      {/* Fondo decorativo */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-blueSoft/5 rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      <div className="relative max-w-2xl mx-auto">

        {/* Icono decorativo flotante tenue */}
        <motion.div 
          initial={{ scale: 0.85, opacity: 0.5 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: false, margin: "-50px" }}
          transition={{ duration: 0.6, ease: "backOut" }}
          className="w-20 h-20 mx-auto mb-10 rounded-full border-2 border-gold flex items-center justify-center bg-white shadow-md"
        >
          <span className="text-3xl">🥂</span>
        </motion.div>

        {/* Header de sección animado */}
        <motion.div 
          initial={{ opacity: 0.5, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center"
        >
          <span className="text-[10px] tracking-[5px] uppercase text-blue font-medium block mb-3">
            El Evento
          </span>
          <h2 className="font-serif text-5xl sm:text-6xl font-light italic text-navy leading-tight">
            Celebración
          </h2>
          <div className="flex items-center justify-center gap-3 mt-5">
            <div className="h-px w-10 bg-blueSoft" />
            <span className="text-gold text-base">✦</span>
            <div className="h-px w-10 bg-blueSoft/30" />
          </div>
        </motion.div>

        {/* Card principal animada tenumente */}
        <motion.div 
          initial={{ opacity: 0.6, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-50px" }}
          transition={{ duration: 0.7 }}
          className="bg-white rounded-3xl border border-silver shadow-sm overflow-hidden"
        >

          {/* Franja superior dorada */}
          <div className="h-1.5 bg-gradient-to-r from-blue via-gold to-blueSoft" />

          <div className="p-8 sm:p-10">

            {/* Fecha grande */}
            <div className="text-center mb-8 pb-8 border-b border-silver">
              <p className="text-[10px] tracking-[4px] uppercase text-blueSoft/70 mb-3">
                Fecha especial
              </p>
              <div className="flex items-end justify-center gap-3 sm:gap-5">
                <span className="font-serif text-7xl sm:text-8xl font-light text-navy leading-none">
                  18
                </span>
                <div className="text-left mb-3">
                  <p className="font-serif text-2xl sm:text-3xl italic text-blue leading-tight">
                    Abril
                  </p>
                  <p className="font-serif text-xl sm:text-2xl text-navy/50 leading-tight">
                    2026
                  </p>
                </div>
              </div>
              
              {/* Horarios añadidos */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 mt-6">
                <p className="text-xs text-navy/70 font-medium tracking-[2px] uppercase">
                  ⛪ Ceremonia: 7:00 PM
                </p>
                <div className="hidden sm:block w-1.5 h-1.5 bg-gold/50 rounded-full" />
                <p className="text-xs text-navy/70 font-medium tracking-[2px] uppercase">
                  🥂 Celebración: 8:00 PM
                </p>
              </div>
            </div>

            {/* Detalles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-navy/5 flex items-center justify-center flex-shrink-0 text-lg">
                  📍
                </div>
                <div>
                  <p className="text-[9px] tracking-[3px] uppercase text-blueSoft/60 mb-1">
                    Ubicación
                  </p>
                  <p className="text-navy font-medium text-sm leading-snug">
                    Cantón La Maná
                  </p>
                  <p className="text-gray-400 text-xs leading-relaxed mt-0.5">
                    El Carmen, Barrio El Masa<br />
                    Calles Venezuela y Bartolomé Ruiz
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-navy/5 flex items-center justify-center flex-shrink-0 text-lg">
                  🎉
                </div>
                <div>
                  <p className="text-[9px] tracking-[3px] uppercase text-blueSoft/60 mb-1">
                    Ocasión
                  </p>
                  <p className="text-navy font-medium text-sm leading-snug">
                    XV Años
                  </p>
                  <p className="text-gray-400 text-xs mt-0.5">
                    Katherine Nahomy<br />
                    Cedeño Altamirano
                  </p>
                </div>
              </div>

            </div>

            {/* Botón mapa */}
            <a
              href={mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-3 w-full bg-navy text-cream py-4 rounded-2xl text-xs tracking-[3px] uppercase font-medium hover:bg-blue transition-all duration-300 hover:scale-[1.02] shadow-sm"
            >
              <span>📍</span> Cómo llegar
            </a>

          </div>
        </motion.div>

        {/* Nota al pie animada */}
        <motion.p 
          initial={{ opacity: 0.5 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
          className="text-center text-[11px] text-gray-400 mt-5 tracking-wide"
        >
          Te esperamos puntual — la ceremonia comienza a las 7:00 PM
        </motion.p>

      </div>
    </section>
  )
}