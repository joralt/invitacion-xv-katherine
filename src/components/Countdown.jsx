import { useState, useEffect } from "react"

export default function Countdown() {
  const [time, setTime] = useState({ d: 0, h: 0, m: 0, s: 0 })

  useEffect(() => {
    const tick = () => {
      const target = new Date("2026-04-18T20:00:00")
      const diff = Math.max(0, target - new Date())
      setTime({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      })
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  const Unit = ({ n, label }) => (
    <div className="flex flex-col items-center gap-2 min-w-[60px] sm:min-w-[80px] md:min-w-[100px]">
      <div className="bg-white/10 border border-white/20 rounded-2xl px-3 py-4 sm:px-5 sm:py-5 md:px-8 md:py-6 w-full flex items-center justify-center backdrop-blur-sm">
        <span className="font-serif text-4xl sm:text-5xl md:text-6xl font-light text-cream leading-none tracking-tight">
          {String(n).padStart(2, "0")}
        </span>
      </div>
      <span className="text-[9px] sm:text-[10px] tracking-[3px] uppercase text-blueSoft font-medium">
        {label}
      </span>
    </div>
  )

  return (
    <div className="w-full flex flex-col items-center mt-10 px-4">
      <p className="text-gold italic font-serif text-lg sm:text-xl mb-6 tracking-wide">
        ¡Te espero! Faltan...
      </p>
      <div className="flex items-start gap-2 sm:gap-4 md:gap-6">
        <Unit n={time.d} label="Días" />
        <span className="text-blueSoft/60 text-3xl sm:text-4xl mt-4 sm:mt-5">:</span>
        <Unit n={time.h} label="Horas" />
        <span className="text-blueSoft/60 text-3xl sm:text-4xl mt-4 sm:mt-5">:</span>
        <Unit n={time.m} label="Min" />
        <span className="text-blueSoft/60 text-3xl sm:text-4xl mt-4 sm:mt-5">:</span>
        <Unit n={time.s} label="Seg" />
      </div>
    </div>
  )
}