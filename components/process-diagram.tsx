"use client"

import type React from "react"

import { forwardRef, useRef } from "react"
import { AnimatedBeam } from "@/components/ui/animated-beam"
import { MessageSquare, Palette, Code, Rocket } from "lucide-react"

const ProcessStep = forwardRef<
  HTMLDivElement,
  {
    icon: React.ReactNode
    title: string
    description: string
    className?: string
  }
>(({ icon, title, description, className }, ref) => {
  return (
    <div
      ref={ref}
      className={`relative z-10 bg-white rounded-2xl p-6 shadow-lg border-2 border-gray-100 hover:border-blue-200 transition-all duration-300 hover:shadow-xl ${className}`}
    >
      <div className="flex flex-col items-center text-center">
        <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mb-4 text-white">
          {icon}
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
      </div>
    </div>
  )
})

ProcessStep.displayName = "ProcessStep"

const CenterHub = forwardRef<HTMLDivElement>(({}, ref) => {
  return (
    <div
      ref={ref}
      className="relative z-10 w-24 h-24 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center shadow-2xl"
    >
      <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full animate-pulse"></div>
      </div>
    </div>
  )
})

CenterHub.displayName = "CenterHub"

export default function ProcessDiagram() {
  const containerRef = useRef<HTMLDivElement>(null)
  const centerRef = useRef<HTMLDivElement>(null)
  const step1Ref = useRef<HTMLDivElement>(null)
  const step2Ref = useRef<HTMLDivElement>(null)
  const step3Ref = useRef<HTMLDivElement>(null)
  const step4Ref = useRef<HTMLDivElement>(null)

  const processSteps = [
    {
      icon: <MessageSquare size={24} />,
      title: "Analiza potrzeb",
      description: "Poznajemy Twoje cele, grupę docelową i wymagania funkcjonalne",
    },
    {
      icon: <Palette size={24} />,
      title: "Projektowanie",
      description: "Tworzymy unikalny design dopasowany do Twojej marki i użytkowników",
    },
    {
      icon: <Code size={24} />,
      title: "Programowanie",
      description: "Budujemy stronę używając najnowszych technologii i standardów",
    },
    {
      icon: <Rocket size={24} />,
      title: "Wdrożenie",
      description: "Uruchamiamy stronę i zapewniamy wsparcie techniczne",
    },
  ]

  return (
    <div ref={containerRef} className="relative flex items-center justify-center min-h-[600px] w-full overflow-hidden">
      {/* Process Steps positioned around center */}
      <div className="relative w-full max-w-4xl">
        {/* Top */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-4">
          <ProcessStep
            ref={step1Ref}
            icon={processSteps[0].icon}
            title={processSteps[0].title}
            description={processSteps[0].description}
            className="w-64"
          />
        </div>

        {/* Right */}
        <div className="absolute top-1/2 right-0 transform translate-x-4 -translate-y-1/2">
          <ProcessStep
            ref={step2Ref}
            icon={processSteps[1].icon}
            title={processSteps[1].title}
            description={processSteps[1].description}
            className="w-64"
          />
        </div>

        {/* Bottom */}
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-4">
          <ProcessStep
            ref={step3Ref}
            icon={processSteps[2].icon}
            title={processSteps[2].title}
            description={processSteps[2].description}
            className="w-64"
          />
        </div>

        {/* Left */}
        <div className="absolute top-1/2 left-0 transform -translate-x-4 -translate-y-1/2">
          <ProcessStep
            ref={step4Ref}
            icon={processSteps[3].icon}
            title={processSteps[3].title}
            description={processSteps[3].description}
            className="w-64"
          />
        </div>

        {/* Center Hub */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <CenterHub ref={centerRef} />
        </div>
      </div>

      {/* Animated Beams */}
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={step1Ref}
        toRef={centerRef}
        curvature={0}
        gradientStartColor="#3b82f6"
        gradientStopColor="#8b5cf6"
        delay={0}
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={step2Ref}
        toRef={centerRef}
        curvature={0}
        gradientStartColor="#3b82f6"
        gradientStopColor="#8b5cf6"
        delay={0.5}
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={step3Ref}
        toRef={centerRef}
        curvature={0}
        gradientStartColor="#3b82f6"
        gradientStopColor="#8b5cf6"
        delay={1}
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={step4Ref}
        toRef={centerRef}
        curvature={0}
        gradientStartColor="#3b82f6"
        gradientStopColor="#8b5cf6"
        delay={1.5}
      />
    </div>
  )
}
