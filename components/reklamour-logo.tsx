interface ReklamourLogoProps {
  className?: string
  textColor?: string
  accentColor?: string
}

export function ReklamourLogo({ className = "", textColor = "#000000", accentColor = "#3278f5" }: ReklamourLogoProps) {
  return (
    <svg viewBox="0 0 2048 500" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* R with triangle accent */}
      <path
        transform="translate(371,963) translate(-371,-800)"
        d="m0 0h19l15 1 9 4 8 6 6 9 2 4v19l-4 8-7 8-10 6-13 3v3h2l7 8 10 10v2l3 1 5 6 8 7 2 5-1 1h-20l-8-7-7-7-7-8-36-36 1-4 47-1 6-4 4-7v-7l-3-6-6-4-5-1-64-1-3-2v-9l2-6z"
        fill={textColor}
      />
      {/* Triangle accent on R */}
      <path
        transform="translate(332,1018) translate(-332,-855)"
        d="m0 0 4 1 7 8 7 6 7 8 29 29v4h-53l-2-2v-53z"
        fill={accentColor}
      />
      {/* E */}
      <path
        transform="translate(498,974) translate(-370,-800)"
        d="m0 0h74l2 2v6l-1 1-67 1-1 2v30l1 3 66 1 2 2v6l-4 1h-63l-2 3v34h67l2 2v6l-2 1h-73l-4-2v-95l1-3z"
        fill={textColor}
      />
      {/* K */}
      <path
        transform="translate(636,974) translate(-370,-800)"
        d="m0 0 6 1 1 4 1 34 6-2 8-7 11-8 26-20 4-2h8l1 4-18 14-28 21-7 6 2 4 17 14 11 9 3 2v2l4 2 14 12 10 8v2l-8 1-7-3-13-11-11-9-14-12-11-9-6-5h-2l-1 21v26l-2 2-7-1v-98z"
        fill={textColor}
      />
      {/* L */}
      <path
        transform="translate(771,974) translate(-370,-800)"
        d="m0 0h6l2 4 1 87 47 1 1 1v7l-1 1h-55l-3-2v-94z"
        fill={textColor}
      />
      {/* A */}
      <path
        transform="translate(928,974) translate(-370,-800)"
        d="m0 0h9l4 5 12 23 9 16 8 16 8 15 11 22v3l-6 1-3-1-9-17-10-19-9-17-7-14-10-19-3-3h-2l-1 4-8 16-13 25-20 38-4 6-1 1h-7l-2-1 2-6 12-23 10-19 14-27 9-16 4-7z"
        fill={textColor}
      />
      {/* M */}
      <path
        transform="translate(1046,974) translate(-370,-800)"
        d="m0 0h8l4 4 8 13 6 11 14 24 16 28 3 4 3 1 2-6 12-21 14-24 8-14 10-17 4-3h8l2 2v98l-7 1-3-2v-73l1-9h-3l-2 6-7 11-6 11-8 14-10 17-14 24h-6l-5-7-6-11-6-10-6-11-8-14-6-9-6-11-4-7v-2h-2v26l-1 14-1 42-5 1-4-2v-95z"
        fill={textColor}
      />
      {/* O */}
      <path
        transform="translate(1281,972) translate(-370,-800)"
        d="m0 0h19l15 3 13 5 6 4 10 9 6 9 4 12v21l-5 15-7 9-8 7-9 5-7 3-10 2-13 1h-12l-13-1-11-3-14-7-9-8-6-9-4-10v-28l5-12 6-8 9-8 12-6 8-3zm4 9-13 1-14 5-10 7-6 7-4 7-2 5-1 16 2 9 3 8 6 8h2v2l9 6 10 4 10 2h27l14-4 9-5 8-7 6-11 3-9v-15l-3-10-5-8-4-5-9-6-13-5-4-1z"
        fill={textColor}
      />
      {/* U */}
      <path
        transform="translate(1414,974) translate(-370,-800)"
        d="m0 0h5l1 1 1 61 2 12 4 8 5 5 7 4 8 2h24l11-4 4-3h2v-2h2l2-5 3-8 1-12 1-57 2-2h5l2 2v69l-4 13-7 9-7 5-12 4-21 1-13-1-9-3-9-5-7-8-3-5-2-8-1-13v-57z"
        fill={textColor}
      />
      {/* R2 */}
      <path
        transform="translate(1571,974) translate(-370,-800)"
        d="m0 0h56l14 2 9 4 8 7 2 5 1 13-2 10-4 6-7 5-5 2-12 2h-12l1 3 2 1v2l4 2 14 12 10 8v2l4 2 8 6v2l4 2v2l-2 1h-7l-7-3v-2l-4-2-10-9-11-9-3-2v-2l-4-2-10-9-6-5v-8l1-1 29-1 8-2 7-4 2-4 1-11-3-9-4-3-10-3h-54v89l-2 2h-6l-2-2v-94z"
        fill={textColor}
      />
    </svg>
  )
}
