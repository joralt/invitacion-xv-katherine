import { motion } from "framer-motion"
import Countdown from "./Countdown"
import MusicPlayer from "./MusicPlayer" 

export default function Hero() {
  const fadeInUp = {
    hidden: { opacity: 0.4, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  }

  const staggerContainer = {
    hidden: { opacity: 0.6 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  }

  return (
    <section className="relative min-h-screen bg-gradient-to-b from-navy via-navyMid to-blue flex flex-col items-center justify-center text-center px-6 sm:px-12 md:px-20 py-24 overflow-hidden">

      {/* Fondos decorativos */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-100px] left-[-100px] w-80 h-80 bg-blueSoft/10 rounded-full blur-3xl" />
        <div className="absolute bottom-[-80px] right-[-80px] w-96 h-96 bg-blue/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-blueSoft/5 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-0 w-48 h-48 bg-gold/5 rounded-full blur-2xl" />
      </div>

      {/* REPRODUCTOR DE MÚSICA (Ya incluye su propio texto) */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="relative z-50 w-full mb-10"
      >
         <MusicPlayer />
      </motion.div>

      {/* Contenedor principal animado */}
      <motion.div 
        className="relative z-10 flex flex-col items-center w-full"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.1 }}
      >
        <motion.div variants={fadeInUp} className="flex items-center gap-4 mb-8">
          <div className="h-px w-12 sm:w-24 bg-gradient-to-r from-transparent to-gold/50" />
          <span className="text-gold text-xs sm:text-sm tracking-[6px] uppercase font-medium">
            XVIII
          </span>
          <div className="h-px w-12 sm:w-24 bg-gradient-to-l from-transparent to-gold/50" />
        </motion.div>

        <motion.span variants={fadeInUp} className="text-[10px] sm:text-xs tracking-[5px] uppercase text-blueSoft font-medium border border-blueSoft/30 px-5 py-2 rounded-full mb-6">
          Mis XV Años
        </motion.span>

        <div className="relative flex flex-col items-center justify-center w-full mb-12 mt-2">
          <motion.div variants={fadeInUp} className="relative z-10">
            <h1 className="font-serif text-7xl sm:text-8xl md:text-[9rem] lg:text-[11rem] font-light text-cream leading-none tracking-tight drop-shadow-md">
              Katherine
            </h1>
          </motion.div>
          <motion.div variants={fadeInUp} className="relative z-20 -mt-8 sm:-mt-12 md:-mt-16 ml-20 sm:ml-32 md:ml-48">
            <h1 className="font-serif text-6xl sm:text-7xl md:text-[7rem] lg:text-[9rem] font-medium italic text-gold leading-none drop-shadow-lg">
              Nahomy
            </h1>
          </motion.div>
          <motion.div variants={fadeInUp} className="relative z-30 mt-8 sm:mt-10">
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light tracking-[0.15em] sm:tracking-[0.2em] text-blueSoft uppercase drop-shadow-md">
              Cedeño Altamirano
            </h2>
          </motion.div>
        </div>

        <motion.div variants={fadeInUp} className="flex items-center gap-3 mb-8">
          <div className="h-px w-10 sm:w-20 bg-gradient-to-r from-transparent to-blueSoft/40" />
          <span className="text-gold text-xl">✦</span>
          <div className="h-px w-10 sm:w-20 bg-gradient-to-l from-transparent to-blueSoft/40" />
        </motion.div>

        {/* ESPACIO PARA LA FOTO PRINCIPAL */}
        <motion.div 
          variants={fadeInUp}
          className="relative w-64 h-80 sm:w-72 sm:h-96 md:w-80 md:h-[450px] mb-10 rounded-[4rem] sm:rounded-[6rem] p-1.5 bg-gradient-to-b from-gold/60 via-gold/20 to-transparent shadow-2xl"
        >
          <div className="w-full h-full rounded-[3.8rem] sm:rounded-[5.8rem] overflow-hidden bg-navy relative">
            <img 
              src="/Principal.png" 
              alt="Katherine" 
              className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity duration-500 scale-105 hover:scale-100"
            />
            <div className="absolute inset-0 shadow-[inset_0_-50px_50px_rgba(31,42,56,0.8)] pointer-events-none" />
          </div>
        </motion.div>

        <motion.p variants={fadeInUp} className="text-sm sm:text-base text-blueSoft/80 leading-relaxed font-light max-w-xs sm:max-w-sm md:max-w-md mx-auto">
          Acompáñame a celebrar mis XV años, una noche llena de magia, alegría y sueños por cumplir.
        </motion.p>

        <motion.div variants={fadeInUp} className="mt-6 mb-2 flex items-center gap-3">
          <div className="h-px w-8 bg-gold/30" />
          <p className="font-serif text-xl sm:text-2xl italic text-gold tracking-wide">
            18 de Abril, 2026
          </p>
          <div className="h-px w-8 bg-gold/30" />
        </motion.div>

        <motion.p variants={fadeInUp} className="text-[10px] tracking-[3px] uppercase text-blueSoft/40 mb-4">
          Cantón La Maná — Ecuador
        </motion.p>

        <motion.div variants={fadeInUp} className="w-full max-w-lg mx-auto mt-4">
          <Countdown />
        </motion.div>

        <motion.div variants={fadeInUp} className="mt-16 flex flex-col items-center gap-2 opacity-40">
          <span className="text-[9px] tracking-[4px] uppercase text-blueSoft">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-blueSoft to-transparent" />
          <div className="w-1.5 h-1.5 rounded-full bg-blueSoft/50" />
        </motion.div>

      </motion.div>

      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-0">
        <svg className="relative block w-full h-[40px] sm:h-[60px] md:h-[80px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118,137.45,123.63,205.28,105,245.41,94.02,284.14,71.74,321.39,56.44Z" className="fill-cream"></path>
        </svg>
      </div>

    </section>
  )
}