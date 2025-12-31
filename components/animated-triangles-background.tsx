import type React from "react"
import "./animated-triangles-background.css"

const AnimatedTrianglesBackground: React.FC = () => {
  return (
    <div className="animated-triangles-bg">
      <svg
        viewBox="0 0 1920 1080"
        xmlns="http://www.w3.org/2000/svg"
        className="triangle-svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <g className="triangle-group">
          <path d="M1236.82 146.04L1434.77 321.98L1236.82 497.91L1038.86 321.98L1236.82 146.04Z" />
          <path d="M580.17 382.33L778.13 558.27L580.17 734.21L382.22 558.27L580.17 382.33Z" />
          <path d="M1132.24 649.94L1330.19 825.88L1132.24 1001.81L934.28 825.88L1132.24 649.94Z" />
          <path d="M295.12 656.45L493.07 832.39L295.12 1008.32L97.16 832.39L295.12 656.45Z" />
          <path d="M1620.4 442.89L1820.62 619.15L1620.4 795.42L1420.18 619.15L1620.4 442.89Z" />
        </g>
      </svg>
    </div>
  )
}

export default AnimatedTrianglesBackground
