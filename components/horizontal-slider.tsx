"use client"

import { useEffect, useRef } from "react"
import { TimelineMax } from "gsap"
import ScrollMagic from "scrollmagic"
import "scrollmagic/scrollmagic/uncompressed/plugins/animation.gsap"

export default function HorizontalSlider() {
  const pinContainerRef = useRef<HTMLDivElement>(null)
  const slideContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!pinContainerRef.current || !slideContainerRef.current) return

    const controller = new ScrollMagic.Controller()

    const wipeAnimation = new TimelineMax()
      .to(slideContainerRef.current, 0.5, { z: -150 })
      .to(slideContainerRef.current, 1, { x: "-25%" })
      .to(slideContainerRef.current, 0.5, { z: 0 })
      .to(slideContainerRef.current, 0.5, { z: -150, delay: 1 })
      .to(slideContainerRef.current, 1, { x: "-50%" })
      .to(slideContainerRef.current, 0.5, { z: 0 })
      .to(slideContainerRef.current, 0.5, { z: -150, delay: 1 })
      .to(slideContainerRef.current, 1, { x: "-75%" })
      .to(slideContainerRef.current, 0.5, { z: 0 })

    new ScrollMagic.Scene({
      triggerElement: pinContainerRef.current,
      triggerHook: "onLeave",
      duration: "500%",
    })
      .setPin(pinContainerRef.current)
      .setTween(wipeAnimation)
      .addTo(controller)

    return () => {
      controller.destroy(true)
    }
  }, [])

  return (
    <div ref={pinContainerRef} className="w-full h-screen overflow-hidden" style={{ perspective: "1000px" }}>
      <div ref={slideContainerRef} className="w-[400%] h-full">
        <section className="panel blue">
          <div className="text-center">
            <h2 className="text-6xl mb-4 font-bold">PIERWSZY</h2>
            <p className="text-xl max-w-md">Pierwsza sekcja naszego slidera z przykładową zawartością</p>
          </div>
        </section>
        <section className="panel turqoise">
          <div className="text-center">
            <h2 className="text-6xl mb-4 font-bold">DRUGI</h2>
            <p className="text-xl max-w-md">Druga sekcja pokazująca możliwości horizontalnego scrollowania</p>
          </div>
        </section>
        <section className="panel green">
          <div className="text-center">
            <h2 className="text-6xl mb-4 font-bold">TRZECI</h2>
            <p className="text-xl max-w-md">Trzecia sekcja z kolejnymi informacjami i treściami</p>
          </div>
        </section>
        <section className="panel bordeaux">
          <div className="text-center">
            <h2 className="text-6xl mb-4 font-bold">CZWARTY</h2>
            <p className="text-xl max-w-md">Ostatnia sekcja zamykająca nasz slider prezentacyjny</p>
          </div>
        </section>
      </div>
    </div>
  )
}
