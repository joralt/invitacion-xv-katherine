import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

export default function ScrollArrow() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // 1. Calculamos si el usuario ya bajó la portada
      const passedCover = window.scrollY > window.innerHeight * 0.8;
      
      // 2. Calculamos si el usuario está muy cerca del final de la página (a unos 200px del límite)
      const isNearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 200;
      
      // 3. Mostramos la flecha SOLAMENTE si ya pasó la portada Y NO ha llegado al final
      if (passedCover && !isNearBottom) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }
    
    // Escuchar el evento de scroll
    window.addEventListener("scroll", handleScroll)
    
    // Llamamos la función una vez al cargar por si el usuario recarga a mitad de página
    handleScroll()
    
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <AnimatePresence>
      {isVisible && (
        // Lo movimos a la esquina inferior izquierda (bottom-8 left-6)
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="fixed bottom-8 left-6 z-40 pointer-events-none"
        >
          <motion.div
            animate={{ 
              y: [0, 10, 0],
              opacity: [0.4, 1, 0.4] 
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            className="flex flex-col items-center gap-1"
          >
            {/* Texto más discreto para encajar en la esquina */}
            <span className="text-[8px] tracking-[3px] uppercase text-gold font-medium drop-shadow-md">
              Bajar
            </span>
            <svg 
              className="w-5 h-5 text-gold drop-shadow-lg" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M19 9l-7 7-7-7" 
              />
            </svg>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}