import AnimatedTrianglesBackground from "@/components/animated-triangles-background"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function AnimatedTrianglesPage() {
  return (
    <>
      <AnimatedTrianglesBackground />
      <div className="container mx-auto px-4 py-24 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white">Animated Triangles Background</h1>
          <p className="text-xl mb-8 text-gray-300">
            A modern, subtle animated background with shimmering triangles that adds depth to your design.
          </p>
          <div className="space-y-8">
            <div className="p-6 bg-black/50 backdrop-blur-sm rounded-lg border border-gray-800">
              <h2 className="text-2xl font-bold mb-4 text-white">Features</h2>
              <ul className="text-left space-y-2 text-gray-300">
                <li>• SVG-based for optimal performance</li>
                <li>• Subtle animations that don't distract from content</li>
                <li>• Responsive design that works on all screen sizes</li>
                <li>• Customizable colors and animation speeds</li>
                <li>• Minimal impact on page load performance</li>
              </ul>
            </div>

            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <Button asChild className="bg-purple-600 hover:bg-purple-700">
                <Link href="/">Return to Homepage</Link>
              </Button>
              <Button asChild variant="outline" className="border-purple-600 text-purple-400 hover:text-purple-300">
                <Link href="/portfolio">View Portfolio</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
