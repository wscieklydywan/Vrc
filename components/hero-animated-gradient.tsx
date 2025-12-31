"use client"

import type { ReactNode } from "react"

interface HeroAnimatedGradientProps {
  children?: ReactNode
}

export default function HeroAnimatedGradient({ children }: HeroAnimatedGradientProps) {
  return <div className="hero relative overflow-hidden min-h-screen flex items-center justify-center">{children}</div>
}
