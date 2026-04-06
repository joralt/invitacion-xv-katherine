import { motion } from "framer-motion"

export default function Cover() {
  // Función personalizada para un scroll lento y súper elegante
  const handleScrollDown = () => {
    const targetPosition = window.innerHeight; // Hasta dónde queremos bajar
    const startPosition = window.scrollY;
    const distance = targetPosition - startPosition;
    const duration = 600; // Duración en milisegundos (1500 = 1.5 segundos). ¡Cámbialo si lo quieres más lento!
    let start = null;

    const animation = (currentTime) => {
      if (start === null) start = currentTime;
      const timeElapsed = currentTime - start;
      const progress = Math.min(timeElapsed / duration, 1);

      // Efecto "Ease In Out" (empieza suave, frena suave)
      const ease = progress < 0.5
        ? 4 * progress * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 3) / 2;

      window.scrollTo(0, startPosition + distance * ease);

      if (timeElapsed < duration) {
        requestAnimationFrame(animation);
      }
    };

    requestAnimationFrame(animation);
  };

  return (
    <div 
      onClick={handleScrollDown} 
      className="fixed top-0 left-0 w-full h-screen z-0 flex flex-col items-center justify-end pb-24 overflow-hidden bg-black cursor-pointer"
    >
      
      {/* 1. Fondo desenfocado (Solo se muestra en PC/Tablet para rellenar los bordes elegantemente) */}
      <img 
        src="/Portada.jpg" 
        alt="Fondo" 
        className="absolute inset-0 w-full h-full object-cover opacity-30 blur-2xl hidden sm:block pointer-events-none"
      />

      {/* 2. Imagen principal (cover en celular, contain en PC para que NO se corte) */}
      <img 
        src="/Portada.jpg" 
        alt="Katherine Nahomy" 
        className="absolute inset-0 w-full h-full object-cover sm:object-contain opacity-70 pointer-events-none"
      />
      
      {/* Gradiente oscuro en la parte baja */}
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent pointer-events-none" />

      {/* Contenido (Logo y Flecha) */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, delay: 0.5 }}
        className="relative z-10 text-center flex flex-col items-center pointer-events-none"
      >
        {/* AQUÍ ESTÁ TU NUEVO LOGO */}
        <img 
          src="/logo.png" 
          alt="Logo Katherine" 
          className="w-72 sm:w-80 h-auto mb-2 drop-shadow-xl" 
        />

        <h1 className="font-serif text-7xl sm:text-8xl md:text-9xl font-light italic text-cream leading-none drop-shadow-2xl">
          
        </h1>
        
        <motion.div 
          animate={{ y: [0, 10, 0] }} 
          transition={{ repeat: Infinity, duration: 2 }}
          className="mt-10"
        >
          <svg className="w-8 h-8 text-cream/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </motion.div>
      </motion.div>
    </div>
  )
}