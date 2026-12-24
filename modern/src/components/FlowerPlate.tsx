const flowers = [
  { x: 70, y: 44, scale: 1 },
  { x: 36, y: 62, scale: 0.72 },
  { x: 103, y: 54, scale: 0.72 },
]
const petalAngles = [0, 72, 144, 216, 288]

/** Decorative ink drawing of a blue mountain flower. */
export function FlowerPlate() {
  return (
    <svg
      className="plate"
      viewBox="0 0 140 170"
      aria-hidden="true"
      fill="none"
      stroke="#232430"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M70 138C67 112 74 96 70 62M70 112C58 104 46 96 38 74M71 98C84 92 96 84 101 66" />
      <path
        d="M70 138c-4 8-14 10-20 20M70 138c0 9-3 14-2 26M70 138c5 8 13 9 19 21M62 148c-6 1-10 0-15 3M77 146c5 2 9 1 14 3"
        strokeWidth="1.1"
      />
      <path
        d="M69 124C52 126 38 120 26 106c18-3 34 2 43 18ZM71 118c14 0 30-6 40-22-18-1-33 6-40 22Z"
        fill="#6f8f6c99"
      />
      <path
        d="M68 123C54 118 42 111 30 107M50 115l-6-7M58 119l-3-9M72 117c12-6 24-13 35-19M86 109l3-9M95 104l5-7"
        strokeWidth="0.8"
      />
      {flowers.map(({ x, y, scale }) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${scale})`}>
          {petalAngles.map((angle) => (
            <g key={angle} transform={`rotate(${angle})`}>
              <path d="M0-4C-13-12-13-27 0-33 13-27 13-12 0-4Z" fill="#4f6fa8b0" />
              <path d="M0-8V-26M-4-11-6-22M4-11 6-22" strokeWidth="0.8" />
            </g>
          ))}
          <circle r="5.5" fill="#e3bd5d" />
        </g>
      ))}
    </svg>
  )
}
