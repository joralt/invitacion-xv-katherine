import { motion } from "framer-motion"

export default function DressCode() {
  // Coordenadas para la Iglesia
  const lat = -0.93360
  const lng = -79.22379
  // Enlace oficial y corregido de Google Maps
  const churchMapsUrl = `https://www.google.com/maps?q=${lat},${lng}`

  return (
    <section className="relative py-20 px-6 sm:px-12 md:px-20 lg:px-32 bg-gradient-to-b from-cream to-white overflow-hidden">
      {/* Fondo decorativo */}
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-blueSoft/5 rounded-full -translate-x-1/2 translate-y-1/2 pointer-events-none" />
      <div className="absolute top-20 right-0 w-64 h-64 bg-gold/5 rounded-full translate-x-1/2 pointer-events-none" />

      <div className="relative max-w-2xl mx-auto flex flex-col items-center text-center">
        
        {/* =========================================
            SECCIÓN 1: PADRES Y MADRINA
        ========================================= */}
        <motion.div 
          initial={{ opacity: 0.5, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 w-full flex flex-col items-center"
        >
          {/* Decoración superior: Anillos entrelazados animados */}
          <div className="relative w-24 h-16 mb-8 flex items-center justify-center">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute w-12 h-12 rounded-full border border-gold/40 left-2"
            />
            <motion.div 
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute w-12 h-12 rounded-full border border-blueSoft/40 right-2"
            />
            <motion.div 
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute w-1.5 h-1.5 bg-gold rounded-full"
            />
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
        >
          {/* Brillo superior en la tarjeta */}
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

          {/* Botón mapa de la iglesia */}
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
            SECCIÓN 3: CÓDIGO DE VESTIMENTA (Opcional)
        ========================================= */}
        <motion.div 
          initial={{ opacity: 0.5, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="w-full"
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