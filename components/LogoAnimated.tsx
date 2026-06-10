export default function LogoAnimated({ className = "h-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 248 48"
      className={`${className} w-auto`}
      role="img"
      aria-label="Bruno Aiub Show"
    >
      <defs>
        <linearGradient id="logo-fire" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffc933" />
          <stop offset="0.55" stopColor="#ff5a1f" />
          <stop offset="1" stopColor="#e8301a" />
        </linearGradient>
        <linearGradient id="logo-plate-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff5a1f" />
          <stop offset="1" stopColor="#e8301a" />
        </linearGradient>
      </defs>

      {/* traço de circuito, como as bordas da logo */}
      <path
        className="logo-trace"
        d="M2 30 h10 l6 -9 h8"
        fill="none"
        stroke="#ff5a1f"
        strokeWidth="1.5"
        opacity="0.7"
      />
      <circle cx="2.5" cy="30" r="2" fill="#ff5a1f" opacity="0.8" />

      {/* microfone */}
      <g>
        <circle
          className="logo-mic-glow"
          cx="38"
          cy="20"
          r="13"
          fill="#ff5a1f"
          opacity="0.4"
        />
        <rect x="32" y="8" width="12" height="19" rx="6" fill="url(#logo-fire)" stroke="#1c0b06" strokeWidth="1.6" />
        <line x1="34.5" y1="13" x2="41.5" y2="13" stroke="#1c0b06" strokeWidth="1.3" opacity="0.55" />
        <line x1="34.5" y1="17" x2="41.5" y2="17" stroke="#1c0b06" strokeWidth="1.3" opacity="0.55" />
        <line x1="34.5" y1="21" x2="41.5" y2="21" stroke="#1c0b06" strokeWidth="1.3" opacity="0.55" />
        <path
          d="M28 22 v3 a10 10 0 0 0 20 0 v-3"
          fill="none"
          stroke="#f5f1ea"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line x1="38" y1="35" x2="38" y2="40" stroke="#f5f1ea" strokeWidth="2" strokeLinecap="round" />
        <line x1="32" y1="40" x2="44" y2="40" stroke="#f5f1ea" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* lettering estilo adesivo */}
      <text
        x="56"
        y="33"
        style={{ fontFamily: "var(--font-lilita), sans-serif" }}
        fontSize="23"
        letterSpacing="0.5"
        fill="#f5f1ea"
        stroke="#1c0b06"
        strokeWidth="3.5"
        paintOrder="stroke"
      >
        BRUNO AIUB
      </text>

      {/* placa SHOW balançando */}
      <g className="logo-plate">
        <rect x="194" y="14" width="48" height="22" rx="5" fill="url(#logo-plate-bg)" stroke="#1c0b06" strokeWidth="2" />
        <text
          x="218"
          y="30.5"
          textAnchor="middle"
          style={{ fontFamily: "var(--font-lilita), sans-serif" }}
          fontSize="14"
          letterSpacing="0.8"
          fill="#ffc933"
          stroke="#1c0b06"
          strokeWidth="1.5"
          paintOrder="stroke"
        >
          SHOW
        </text>
      </g>

      {/* estrelinhas ✦ */}
      <path
        className="logo-star"
        style={{ animationDelay: "0s" }}
        d="M52 8 l1.6 4 4 1.6 -4 1.6 -1.6 4 -1.6 -4 -4 -1.6 4 -1.6 Z"
        fill="#f5f1ea"
      />
      <path
        className="logo-star"
        style={{ animationDelay: "0.9s" }}
        d="M186 6 l1.3 3.2 3.2 1.3 -3.2 1.3 -1.3 3.2 -1.3 -3.2 -3.2 -1.3 3.2 -1.3 Z"
        fill="#ffc933"
      />
      <path
        className="logo-star"
        style={{ animationDelay: "1.6s" }}
        d="M243 40 l1.1 2.7 2.7 1.1 -2.7 1.1 -1.1 2.7 -1.1 -2.7 -2.7 -1.1 2.7 -1.1 Z"
        fill="#f5f1ea"
        transform="translate(0 -4)"
      />
    </svg>
  );
}
