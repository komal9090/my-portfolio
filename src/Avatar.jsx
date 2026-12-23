/* Original 3D-style developer with a laptop, drawn in SVG */
export default function Avatar() {
  return (
    <svg className="avatar" viewBox="0 0 400 420" role="img" aria-label="Developer working on a laptop">
      <defs>
        <radialGradient id="skin" cx="38%" cy="32%" r="75%">
          <stop offset="0" stopColor="#ffdcc0" /><stop offset="1" stopColor="#d99670" />
        </radialGradient>
        <radialGradient id="hair" cx="35%" cy="25%" r="80%">
          <stop offset="0" stopColor="#5a3b36" /><stop offset="1" stopColor="#24160f" />
        </radialGradient>
        <linearGradient id="hoodie" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#b9abf7" /><stop offset="1" stopColor="#7562d6" />
        </linearGradient>
        <linearGradient id="lap" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3d5523" /><stop offset="1" stopColor="#1b2811" />
        </linearGradient>
      </defs>
      <ellipse cx="200" cy="398" rx="150" ry="14" fill="#263719" opacity=".18" />
      <g className="breathe">
        <path d="M78 372C80 270 128 228 200 228s120 42 122 144z" fill="url(#hoodie)" />
        <path d="M160 232q40 52 80 0" fill="none" stroke="#6652c4" strokeWidth="10" strokeLinecap="round" />
        <rect x="177" y="190" width="46" height="52" rx="20" fill="url(#skin)" />
        <ellipse cx="200" cy="128" rx="92" ry="96" fill="url(#hair)" />
        <ellipse cx="200" cy="142" rx="70" ry="76" fill="url(#skin)" />
        <path d="M126 137C118 62 178 42 222 54c44 8 66 40 54 92-18-10-34-30-40-54-22 32-66 46-110 45z" fill="url(#hair)" />
        <g className="eyes" fill="#24160f">
          <circle cx="174" cy="146" r="7" /><circle cx="226" cy="146" r="7" />
        </g>
        <g fill="none" stroke="#263719" strokeWidth="4">
          <circle cx="174" cy="146" r="19" /><circle cx="226" cy="146" r="19" /><path d="M193 145h14" />
        </g>
        <path d="M181 182q19 15 38 0" fill="none" stroke="#9c4f3f" strokeWidth="5" strokeLinecap="round" />
        <g fill="#f08f80" opacity=".4"><circle cx="152" cy="172" r="10" /><circle cx="248" cy="172" r="10" /></g>
      </g>
      <rect x="104" y="268" width="192" height="112" rx="14" fill="url(#lap)" />
      <circle cx="200" cy="322" r="17" fill="#8abf61" />
      <text x="200" y="328" textAnchor="middle" fontSize="15" fontWeight="800" fill="#263719">KJ</text>
      <rect x="72" y="376" width="256" height="18" rx="9" fill="#8abf61" />
      <ellipse className="hand" cx="96" cy="372" rx="22" ry="14" fill="url(#skin)" />
      <ellipse className="hand late" cx="304" cy="372" rx="22" ry="14" fill="url(#skin)" />
    </svg>
  );
}
