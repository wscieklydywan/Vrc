"use client"

import { useEffect } from "react"

export default function DebugHelper() {
  useEffect(() => {
    // Log all section IDs to help debug
    const sections = ["hero", "uslugi", "onas", "realizacje", "kontakt"]

    console.log("Checking for sections:")
    sections.forEach((id) => {
      const element = document.getElementById(id)
      console.log(`Section ${id}: ${element ? "Found" : "NOT FOUND"}`)
      if (element) {
        console.log(`Position: ${element.getBoundingClientRect().top}`)
      }
    })
  }, [])

  return null // This component doesn't render anything
}
