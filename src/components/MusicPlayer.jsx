import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [showFloating, setShowFloating] = useState(false)
  const audioRef = useRef(null)
  
  // NUEVO: Referencia para recordar si la música estaba sonando antes de cambiar de app
  const wasPlaying = useRef(false)

  // Sincronizamos wasPlaying con el estado actual
  useEffect(() => {
    wasPlaying.current = isPlaying
  }, [isPlaying])

  useEffect(() => {
    // 1. TRUCO DE AUTOPLAY: Intenta reproducir al primer toque o scroll
    const playMusicOnInteraction = () => {
      if (audioRef.current && audioRef.current.paused) {
        audioRef.current.play().then(() => {
          setIsPlaying(true)
          // Una vez que suena, quitamos los "escuchadores"
          window.removeEventListener("scroll", playMusicOnInteraction)
          window.removeEventListener("click", playMusicOnInteraction)
          window.removeEventListener("touchstart", playMusicOnInteraction)
        }).catch(() => {
          // Si el navegador aún lo bloquea, no hace nada
        })
      }
    }

    // Activamos los escuchadores para el truco
    window.addEventListener("scroll", playMusicOnInteraction, { once: true })
    window.addEventListener("click", playMusicOnInteraction, { once: true })
    window.addEventListener("touchstart", playMusicOnInteraction, { once: true })

    // 2. Lógica para mostrar el botón flotante al bajar
    const handleScroll = () => {
      if (window.scrollY > window.innerHeight + 150) {
        setShowFloating(true)
      } else {
        setShowFloating(false)
      }
    }
    window.addEventListener("scroll", handleScroll)

    // 3. NUEVO: Lógica inteligente de visibilidad (Cambio de app / Bloqueo)
    const handleVisibilityChange = () => {
      if (document.hidden) {
        // El usuario se fue a otra app, cambió de pestaña o bloqueó el celular
        if (audioRef.current) {
          audioRef.current.pause()
        }
      } else {
        // El usuario regresó a la invitación
        if (wasPlaying.current && audioRef.current) {
          audioRef.current.play().catch(() => {
            // Manejo silencioso por si el navegador bloquea el auto-play al regresar
          })
        }
      }
    }
    document.addEventListener("visibilitychange", handleVisibilityChange)

    // LIMPIEZA DE EVENTOS
    return () => {
      window.removeEventListener("scroll", playMusicOnInteraction)
      window.removeEventListener("click", playMusicOnInteraction)
      window.removeEventListener("touchstart", playMusicOnInteraction)
      window.removeEventListener("scroll", handleScroll)
      document.removeEventListener("visibilitychange", handleVisibilityChange)
    }
  }, [])

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause()
    } else {
      audioRef.current.play()
    }
    setIsPlaying(!isPlaying)
  }

  return (
    <div className="flex flex-col items-center w-full z-50">
      <audio ref={audioRef} src="/musica.mp3" loop />

      {/* MENSAJE ARREGLADO */}
      <span className="text-[9px] tracking-[3px] uppercase text-blueSoft/70 mb-3 italic text-center px-4">
        Controla la música de fondo aquí
      </span>

      {/* BARRA PRINCIPAL */}
      <div className="bg-[#8FAFCF] text-white px-8 py-3 rounded-2xl flex items-center gap-6 border border-white/20 shadow-lg shadow-navy/10">
        <button className="opacity-70 hover:opacity-100 transition-opacity">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/></svg>
        </button>
        
        <button onClick={togglePlay} className="text-white hover:scale-110 transition-transform">
          {isPlaying ? (
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
          ) : (
            <svg className="w-8 h-8 ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
          )}
        </button>

        <button className="opacity-70 hover:opacity-100 transition-opacity">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/></svg>
        </button>
      </div>

      {/* BOTÓN FLOTANTE */}
      <AnimatePresence>
        {showFloating && (
          <motion.button
            initial={{ opacity: 0, scale: 0, rotate: -90 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0, rotate: 90 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={togglePlay}
            className="fixed bottom-6 right-6 z-50 w-12 h-12 bg-navy/90 backdrop-blur-sm border border-gold/50 text-gold rounded-full shadow-[0_0_15px_rgba(201,168,76,0.3)] flex items-center justify-center"
          >
            {isPlaying ? (
               <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
            ) : (
               <svg className="w-6 h-6 ml-1 opacity-80" fill="currentColor" viewBox="0 0 24 24"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.11-.33 2.15-.84 3.09-1.47l2.18 2.18 1.27-1.27L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>
            )}
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}