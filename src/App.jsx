import { useState } from "react"
import { AnimatePresence } from "framer-motion"
import Home from "./pages/Home"
import Envelope from "./components/Envelope"

export default function App() {
  const [isOpened, setIsOpened] = useState(false)

  return (
    /* Añadimos translate="no" aquí para que Google Chrome y otros 
      navegadores NO intenten traducir el contenido de la invitación.
      Esto evita que "Katherine" se convierta en "Catalina".
    */
    <div translate="no" className="min-h-screen bg-black">
      <AnimatePresence>
        {!isOpened && (
          <Envelope onOpen={() => setIsOpened(true)} />
        )}
      </AnimatePresence>

      {/* Al estar dentro del div con translate="no", 
         todo lo que pase en Home también está protegido. 
      */}
      <Home />
    </div>
  )
}