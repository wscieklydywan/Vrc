"use client"

import { useEffect, useRef } from "react"

export default function HeroReveal() {
  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    let gsap: any
    let ScrollTrigger: any

    const loadGSAP = async () => {
      try {
        // Dynamically import GSAP to avoid SSR issues
        const gsapModule = await import("gsap")
        const scrollTriggerModule = await import("gsap/ScrollTrigger")

        gsap = gsapModule.gsap
        ScrollTrigger = scrollTriggerModule.ScrollTrigger

        gsap.registerPlugin(ScrollTrigger)

        if (heroRef.current) {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: heroRef.current,
              start: "top top",
              end: "+=200%",
              scrub: true,
              pin: true,
            },
          })

          // 1. litery wjeżdżają
          tl.from(".headline span", {
            yPercent: 100,
            opacity: 0,
            stagger: 0.15,
            duration: 1,
            ease: "power4.out",
          })

          // 2. tło zmienia się na czarne, tekst na biały
          tl.to(
            heroRef.current,
            {
              backgroundColor: "#000",
              color: "#fff",
              duration: 1,
            },
            "-=0.5",
          )

          // 3. pokazujemy treść w środku
          tl.to(".parallax", {
            opacity: 1,
            y: -50,
            duration: 1,
          })
        }
      } catch (error) {
        console.log("[v0] GSAP loading failed, using CSS fallback")
        // CSS fallback animation
        if (heroRef.current) {
          heroRef.current.style.animation = "heroReveal 3s ease-out forwards"
        }
      }
    }

    loadGSAP()

    return () => {
      if (ScrollTrigger) {
        ScrollTrigger.getAll().forEach((trigger: any) => trigger.kill())
      }
    }
  }, [])

  return (
    <section ref={heroRef} className="hero-reveal">
      <h2 className="headline">
        <span>ROZBIJ</span>
      </h2>
      <h2 className="headline">
        <span>SCHEMATY</span>
      </h2>
      <div className="parallax">
        <p>🚀 Nowa treść tutaj</p>
        <p>Kreatywność bez granic</p>
        <p>Innowacje w każdym pixelu</p>
      </div>
    </section>
  )
}
