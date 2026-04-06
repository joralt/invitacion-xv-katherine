import Cover from "../components/Cover"
import Hero from "../components/Hero"
import EventCard from "../components/EventCard"
import DressCode from "../components/DressCode"
import Confirm from "../components/Confirm"
import ThankYou from "../components/ThankYou"
import ScrollArrow from "../components/ScrollArrow"

export default function Home() {
  return (
    <div className="relative w-full overflow-x-hidden bg-black">
      
      <Cover />
      
      {/* Elemento flotante global */}
      <ScrollArrow /> 

      <main className="relative z-10 w-full max-w-4xl mx-auto mt-[100vh] bg-cream shadow-[0_-15px_40px_rgba(0,0,0,0.5)]">
        <Hero />
        <EventCard />
        <DressCode />
        <Confirm />
        <ThankYou />
      </main>

    </div>
  )
}