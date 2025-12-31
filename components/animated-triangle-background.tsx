import type React from "react"
import "./animated-triangle-background.css"

const AnimatedTriangleBackground: React.FC = () => {
  return (
    <div className="animated-triangle-bg">
      <svg
        viewBox="0 0 1000 1000"
        xmlns="http://www.w3.org/2000/svg"
        className="triangle-svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          className="triangle"
          d="M500 100L900 800H100L500 100Z"
          style={{
            fill: "rgba(122, 58, 186, 0.05)",
            stroke: "rgba(122, 58, 186, 0.1)",
            strokeWidth: "2",
          }}
        />
      </svg>
    </div>
  )
}

export default AnimatedTriangleBackground
