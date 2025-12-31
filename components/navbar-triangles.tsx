"use client"

import type React from "react"
import "./navbar-triangles.css"

const NavbarTriangles: React.FC = () => {
  return (
    <div className="navbar-triangles-bg">
      <svg
        viewBox="0 0 1920 80"
        xmlns="http://www.w3.org/2000/svg"
        className="navbar-triangle-svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <g className="navbar-triangle-group">
          <path d="M150 10L180 40L150 70L120 40L150 10Z" />
          <path d="M400 5L435 35L400 65L365 35L400 5Z" />
          <path d="M700 15L725 45L700 75L675 45L700 15Z" />
          <path d="M1000 8L1028 38L1000 68L972 38L1000 8Z" />
          <path d="M1300 12L1330 42L1300 72L1270 42L1300 12Z" />
          <path d="M1600 6L1632 36L1600 66L1568 36L1600 6Z" />
        </g>
      </svg>
    </div>
  )
}

export default NavbarTriangles
