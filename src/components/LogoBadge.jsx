const orbitNodes = Array.from({ length: 14 }, (_, index) => {
  const angle = (Math.PI * 2 * index) / 14;
  const cx = 110 + Math.cos(angle) * 74;
  const cy = 110 + Math.sin(angle) * 74;
  const rx = index % 2 === 0 ? 14 : 10;
  const ry = index % 2 === 0 ? 24 : 18;

  return { angle, cx, cy, rx, ry };
});

export function LogoBadge({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 220 220"
      role="img"
      aria-label="Logo Weed Land"
    >
      <defs>
        <radialGradient id="bgGlow" cx="50%" cy="40%" r="70%">
          <stop offset="0%" stopColor="#2b2415" />
          <stop offset="60%" stopColor="#17130d" />
          <stop offset="100%" stopColor="#070808" />
        </radialGradient>
        <linearGradient id="goldRing" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f0dc95" />
          <stop offset="45%" stopColor="#b38b3e" />
          <stop offset="100%" stopColor="#f8ecb9" />
        </linearGradient>
        <linearGradient id="leafTone" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#75874b" />
          <stop offset="100%" stopColor="#d7c57a" />
        </linearGradient>
      </defs>

      <circle cx="110" cy="110" r="101" fill="url(#bgGlow)" />
      <circle cx="110" cy="110" r="97" fill="none" stroke="url(#goldRing)" strokeWidth="3" />
      <circle
        cx="110"
        cy="110"
        r="83"
        fill="none"
        stroke="rgba(240, 220, 149, 0.24)"
        strokeWidth="1.5"
      />

      {orbitNodes.map((node, index) => (
        <ellipse
          key={index}
          cx={node.cx}
          cy={node.cy}
          rx={node.rx}
          ry={node.ry}
          fill="url(#leafTone)"
          opacity={index % 3 === 0 ? 0.95 : 0.72}
          transform={`rotate(${(node.angle * 180) / Math.PI + 90} ${node.cx} ${node.cy})`}
        />
      ))}

      <g transform="translate(110 103)">
        <ellipse
          cx="0"
          cy="14"
          rx="36"
          ry="12"
          fill="none"
          stroke="url(#goldRing)"
          strokeWidth="3"
        />
        <path
          d="M-30 16C-20 5 -13 -5 0 -9C13 -5 20 5 30 16"
          fill="none"
          stroke="url(#goldRing)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M0 -44C-6 -35 -8 -25 -6 -16C-12 -20 -18 -22 -24 -21C-18 -8 -11 0 0 5C11 0 18 -8 24 -21C18 -22 12 -20 6 -16C8 -25 6 -35 0 -44Z"
          fill="url(#leafTone)"
        />
      </g>

      <text
        x="110"
        y="136"
        textAnchor="middle"
        fill="#f6edcc"
        fontFamily="Bebas Neue, sans-serif"
        fontSize="34"
        letterSpacing="2"
      >
        WEED LAND
      </text>
      <text
        x="110"
        y="160"
        textAnchor="middle"
        fill="#bfa45f"
        fontFamily="Manrope, sans-serif"
        fontSize="11"
        letterSpacing="3.2"
      >
        CBD CHAUMONT
      </text>
    </svg>
  );
}
